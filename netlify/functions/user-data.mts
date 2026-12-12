import { getUser } from "@netlify/identity";
import { getStore, getDeployStore } from "@netlify/blobs";
import type { Config, Context } from "@netlify/functions";

interface UserSyncPayload {
  version: number;
  updatedAt: string;
  profile: {
    displayName?: string;
    avatarColor?: string;
    targetExamDate?: string;
    targetScore?: number;
    dailyGoal?: number;
    accentTheme?: string;
    preferredMode?: "study" | "exam";
  };
  history: unknown[];
  proctorHistory: unknown[];
  sectionHistory: unknown[];
  seenQ: string[];
  seenDD: string[];
  seenLab: string[];
  bankProgress: Record<string, unknown>;
  bankBookmarks: string[];
}

function openUserStore(context: Context) {
  const isProd = context.deploy?.context === "production";
  return isProd
    ? getStore({ name: "ccna-user-data", consistency: "strong" })
    : getDeployStore({ name: "ccna-user-data", consistency: "strong" });
}

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

function sanitizeArray<T>(val: unknown, maxLen: number): T[] {
  if (!Array.isArray(val)) return [];
  return val.slice(0, maxLen) as T[];
}

export default async (req: Request, context: Context) => {
  const user = await getUser();
  if (!user || !user.id) {
    return jsonResponse({ error: "Unauthorized" }, 401);
  }

  const store = openUserStore(context);
  const key = `users/${user.id}`;

  if (req.method === "GET") {
    const data = await store.get(key, { type: "json", consistency: "strong" });
    return jsonResponse({
      user: {
        id: user.id,
        email: user.email ?? null,
        name: user.name ?? null,
        pictureUrl: user.pictureUrl ?? null,
        userMetadata: user.userMetadata ?? {},
      },
      data: data ?? null,
    });
  }

  if (req.method === "PUT") {
    let raw: Partial<UserSyncPayload>;
    try {
      raw = (await req.json()) as Partial<UserSyncPayload>;
    } catch {
      return jsonResponse({ error: "Invalid JSON body" }, 400);
    }

    const profileIn = raw.profile && typeof raw.profile === "object" ? raw.profile : {};
    const sanitized: UserSyncPayload = {
      version: 1,
      updatedAt: new Date().toISOString(),
      profile: {
        displayName:
          typeof profileIn.displayName === "string"
            ? profileIn.displayName.trim().slice(0, 64)
            : undefined,
        avatarColor:
          typeof profileIn.avatarColor === "string"
            ? profileIn.avatarColor.slice(0, 32)
            : undefined,
        targetExamDate:
          typeof profileIn.targetExamDate === "string"
            ? profileIn.targetExamDate.slice(0, 20)
            : "",
        targetScore:
          typeof profileIn.targetScore === "number" &&
          profileIn.targetScore >= 700 &&
          profileIn.targetScore <= 1000
            ? Math.round(profileIn.targetScore)
            : 825,
        dailyGoal:
          typeof profileIn.dailyGoal === "number" &&
          profileIn.dailyGoal >= 5 &&
          profileIn.dailyGoal <= 300
            ? Math.round(profileIn.dailyGoal)
            : 30,
        accentTheme:
          typeof profileIn.accentTheme === "string"
            ? profileIn.accentTheme.slice(0, 24)
            : "cisco",
        preferredMode: profileIn.preferredMode === "exam" ? "exam" : "study",
      },
      history: sanitizeArray(raw.history, 100),
      proctorHistory: sanitizeArray(raw.proctorHistory, 100),
      sectionHistory: sanitizeArray(raw.sectionHistory, 150),
      seenQ: sanitizeArray<string>(raw.seenQ, 5000),
      seenDD: sanitizeArray<string>(raw.seenDD, 500),
      seenLab: sanitizeArray<string>(raw.seenLab, 200),
      bankProgress:
        raw.bankProgress && typeof raw.bankProgress === "object" && !Array.isArray(raw.bankProgress)
          ? raw.bankProgress
          : {},
      bankBookmarks: sanitizeArray<string>(raw.bankBookmarks, 1000),
    };

    const serialized = JSON.stringify(sanitized);
    if (serialized.length > 2 * 1024 * 1024) {
      return jsonResponse({ error: "Payload exceeds 2MB limit" }, 413);
    }

    await store.setJSON(key, sanitized, {
      metadata: { updatedAt: sanitized.updatedAt },
    });

    return jsonResponse({ ok: true, updatedAt: sanitized.updatedAt });
  }

  return jsonResponse({ error: "Method not allowed" }, 405);
};

export const config: Config = {
  path: "/api/user-data",
  method: ["GET", "PUT"],
};
