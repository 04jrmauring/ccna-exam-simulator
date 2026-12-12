import {
  login,
  signup,
  logout,
  getUser,
  oauthLogin,
  handleAuthCallback,
  acceptInvite,
  requestPasswordRecovery,
  updateUser,
  getSettings,
  onAuthChange,
  AuthError,
} from "@netlify/identity";

const LOCAL_USERS_KEY = "ccna_local_accounts_v1";
const LOCAL_SESSION_KEY = "ccna_local_session_v1";
const NETLIFY_IDENTITY_DASHBOARD =
  "https://app.netlify.com/projects/ccna-200-301-simulator/identity";

const isLocalEnv = () => {
  const host = window.location.hostname;
  return (
    window.location.protocol === "file:" ||
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "[::1]"
  );
};

async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  if (window.crypto && window.crypto.subtle) {
    const hashBuf = await window.crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(hashBuf))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }
  // Fallback deterministic hash for non-secure contexts
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16);
}

function loadLocalUsers() {
  try {
    const raw = JSON.parse(localStorage.getItem(LOCAL_USERS_KEY) || "{}");
    return raw && typeof raw === "object" ? raw : {};
  } catch {
    return {};
  }
}

function saveLocalUsers(users) {
  try {
    localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
  } catch {
    // ignore storage errors
  }
}

function loadLocalSession() {
  try {
    const raw = JSON.parse(localStorage.getItem(LOCAL_SESSION_KEY) || "null");
    return raw && typeof raw === "object" ? raw : null;
  } catch {
    return null;
  }
}

function saveLocalSession(session) {
  try {
    if (!session) {
      localStorage.removeItem(LOCAL_SESSION_KEY);
    } else {
      localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(session));
    }
  } catch {
    // ignore storage errors
  }
}

function normalizeIdentityUser(u) {
  if (!u) return null;
  const meta = u.userMetadata || u.user_metadata || {};
  const appMeta = u.appMetadata || u.app_metadata || {};
  const email = u.email || "";
  const fallbackName = email ? email.split("@")[0] : "CCNA Candidate";
  const avatarUrl = u.pictureUrl || meta.avatar_url || meta.picture || "";
  const provider =
    u.provider ||
    appMeta.provider ||
    (avatarUrl && String(avatarUrl).includes("googleusercontent") ? "google" : "email");
  return {
    id: u.id,
    email,
    name: u.name || meta.full_name || meta.name || fallbackName,
    avatarUrl,
    provider,
    source: "netlify",
    metadata: meta,
  };
}

function createAuthBridge() {
  const authState = {
    initialized: false,
    isLocal: isLocalEnv(),
    identityAvailable: false,
    settings: null,
    providers: {
      google: false,
      github: false,
      gitlab: false,
      bitbucket: false,
      email: true,
    },
    disableSignup: false,
    currentUser: null,
    pendingCallback: null, // { type: 'invite' | 'recovery' | 'confirmation' | 'email_change', token?, user? }
    listeners: new Set(),
  };

  function emit(event, payload) {
    authState.listeners.forEach((fn) => {
      try {
        fn(event, payload, authState);
      } catch (err) {
        console.error("Auth listener error:", err);
      }
    });
  }

  async function init() {
    if (authState.initialized) return authState;

    // 1. Check Netlify Identity settings (never hardcode enabled providers)
    if (!authState.isLocal) {
      try {
        const settings = await getSettings();
        if (settings && typeof settings === "object") {
          authState.identityAvailable = true;
          authState.settings = settings;
          authState.disableSignup = Boolean(settings.disableSignup ?? settings.disable_signup);
          const ext = settings.providers || settings.external || {};
          authState.providers = {
            google: Boolean(ext.google),
            github: Boolean(ext.github),
            gitlab: Boolean(ext.gitlab),
            bitbucket: Boolean(ext.bitbucket),
            email: ext.email !== false,
          };
        }
      } catch {
        authState.identityAvailable = false;
      }
    }

    // 2. Mandatory: handleAuthCallback() on page load for OAuth, email confirmation, recovery & invites
    if (authState.identityAvailable) {
      try {
        const cbResult = await handleAuthCallback();
        if (cbResult) {
          authState.pendingCallback = cbResult;
          if (cbResult.user) {
            authState.currentUser = normalizeIdentityUser(cbResult.user);
            saveLocalSession(null);
          }
        }
      } catch (err) {
        console.warn("Netlify Identity callback error:", err);
        authState.pendingCallback = {
          type: "error",
          message: err instanceof Error ? err.message : "Authentication callback failed.",
        };
      }

      // 3. Read current Netlify Identity user if not already set by callback
      if (!authState.currentUser) {
        try {
          const existing = await getUser();
          if (existing) {
            authState.currentUser = normalizeIdentityUser(existing);
            saveLocalSession(null);
          }
        } catch {
          // ignore
        }
      }

      // 4. Subscribe to live Netlify Identity auth events
      try {
        onAuthChange((event, user) => {
          if (user) {
            authState.currentUser = normalizeIdentityUser(user);
            saveLocalSession(null);
          } else if (event === "logout") {
            authState.currentUser = null;
          }
          emit(event, authState.currentUser);
        });
      } catch {
        // ignore
      }
    }

    // 5. Fallback: restore local or guest session if no Netlify Identity session
    if (!authState.currentUser) {
      const localSess = loadLocalSession();
      if (localSess && localSess.id) {
        authState.currentUser = localSess;
      }
    }

    authState.initialized = true;
    emit("init", authState.currentUser);
    return authState;
  }

  async function loginWithEmail(email, password) {
    const cleanEmail = String(email || "").trim().toLowerCase();
    if (!cleanEmail || !password) {
      throw new Error("Please enter both your email address and password.");
    }

    if (authState.identityAvailable) {
      try {
        const user = await login(cleanEmail, password);
        authState.currentUser = normalizeIdentityUser(user);
        saveLocalSession(null);
        emit("login", authState.currentUser);
        return authState.currentUser;
      } catch (err) {
        if (err instanceof AuthError || err instanceof Error) {
          throw new Error(err.message || "Invalid email or password.");
        }
        throw new Error("Login failed. Please check your credentials.");
      }
    }

    // Local browser account fallback (when running on localhost or before Identity is enabled)
    const users = loadLocalUsers();
    const record = users[cleanEmail];
    if (!record) {
      throw new Error("No local account found for that email. Click 'Create account' or continue with Guest.");
    }
    const hash = await sha256Hex(`${cleanEmail}:${password}`);
    if (record.passwordHash !== hash) {
      throw new Error("Incorrect password. Please try again.");
    }
    const sessionUser = {
      id: record.id,
      email: record.email,
      name: record.name,
      avatarUrl: "",
      provider: "local",
      source: "local",
      metadata: record.metadata || {},
    };
    authState.currentUser = sessionUser;
    saveLocalSession(sessionUser);
    emit("login", sessionUser);
    return sessionUser;
  }

  async function signupWithEmail(email, password, fullName) {
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanName = String(fullName || "").trim() || cleanEmail.split("@")[0];
    if (!cleanEmail || !cleanEmail.includes("@")) {
      throw new Error("Please enter a valid email address.");
    }
    if (!password || password.length < 6) {
      throw new Error("Password must be at least 6 characters.");
    }

    if (authState.identityAvailable) {
      if (authState.disableSignup) {
        throw new Error("Signups are currently invite-only on this site.");
      }
      try {
        const user = await signup(cleanEmail, password, { full_name: cleanName });
        // If autoconfirm is on, user may be logged in immediately; otherwise confirmation email is sent
        const active = await getUser().catch(() => null);
        if (active) {
          authState.currentUser = normalizeIdentityUser(active);
          saveLocalSession(null);
          emit("login", authState.currentUser);
          return { user: authState.currentUser, needsConfirmation: false };
        }
        return { user: normalizeIdentityUser(user), needsConfirmation: true };
      } catch (err) {
        if (err instanceof AuthError || err instanceof Error) {
          throw new Error(err.message || "Could not create account.");
        }
        throw new Error("Account creation failed.");
      }
    }

    // Local browser account registration fallback
    const users = loadLocalUsers();
    if (users[cleanEmail]) {
      throw new Error("An account with this email already exists on this browser. Please sign in.");
    }
    const hash = await sha256Hex(`${cleanEmail}:${password}`);
    const id = `local_${await sha256Hex(`${cleanEmail}:${Date.now()}`)}`.slice(0, 26);
    const record = {
      id,
      email: cleanEmail,
      name: cleanName,
      passwordHash: hash,
      createdAt: new Date().toISOString(),
      metadata: { full_name: cleanName },
    };
    users[cleanEmail] = record;
    saveLocalUsers(users);

    const sessionUser = {
      id: record.id,
      email: record.email,
      name: record.name,
      avatarUrl: "",
      provider: "local",
      source: "local",
      metadata: record.metadata,
    };
    authState.currentUser = sessionUser;
    saveLocalSession(sessionUser);
    emit("login", sessionUser);
    return { user: sessionUser, needsConfirmation: false };
  }

  function loginWithGoogle() {
    if (authState.isLocal) {
      const err = new Error(
        "Google Sign-In via Netlify Identity only runs on your deployed Netlify site (not localhost). Deploy to Netlify and enable Identity + Google OAuth in the Netlify dashboard, or sign in locally / as Guest to preview."
      );
      err.code = "LOCAL_ENV";
      err.dashboardUrl = NETLIFY_IDENTITY_DASHBOARD;
      throw err;
    }
    if (!authState.identityAvailable) {
      const err = new Error(
        "Netlify Identity is not enabled yet on this site. Open the Netlify Identity dashboard, click 'Enable Identity', and enable the Google external provider."
      );
      err.code = "IDENTITY_DISABLED";
      err.dashboardUrl = NETLIFY_IDENTITY_DASHBOARD;
      throw err;
    }
    if (!authState.providers.google) {
      const err = new Error(
        "Google OAuth is not enabled yet in Netlify Identity. Enable Google under Registration > External providers in your Netlify Identity settings."
      );
      err.code = "GOOGLE_DISABLED";
      err.dashboardUrl = `${NETLIFY_IDENTITY_DASHBOARD}?tab=registration#external-providers`;
      throw err;
    }
    oauthLogin("google");
  }

  function loginWithProvider(provider) {
    if (!authState.identityAvailable || !authState.providers[provider]) {
      throw new Error(`${provider} login is not enabled in Netlify Identity.`);
    }
    oauthLogin(provider);
  }

  async function requestRecovery(email) {
    const cleanEmail = String(email || "").trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes("@")) {
      throw new Error("Enter the email address associated with your account.");
    }
    if (!authState.identityAvailable) {
      throw new Error(
        "Password recovery emails require Netlify Identity on your deployed site. For local preview accounts, create a new local account or sign in as Guest."
      );
    }
    try {
      await requestPasswordRecovery(cleanEmail);
      return true;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : "Could not send recovery email.");
    }
  }

  async function finishPasswordReset(newPassword) {
    if (!newPassword || newPassword.length < 6) {
      throw new Error("New password must be at least 6 characters.");
    }
    const updated = await updateUser({ password: newPassword });
    authState.currentUser = normalizeIdentityUser(updated);
    authState.pendingCallback = null;
    emit("login", authState.currentUser);
    return authState.currentUser;
  }

  async function finishInvite(token, password, fullName) {
    if (!password || password.length < 6) {
      throw new Error("Password must be at least 6 characters.");
    }
    const user = await acceptInvite(token, password);
    if (fullName && fullName.trim()) {
      await updateUser({ data: { full_name: fullName.trim() } }).catch(() => {});
    }
    const refreshed = (await getUser().catch(() => null)) || user;
    authState.currentUser = normalizeIdentityUser(refreshed);
    authState.pendingCallback = null;
    emit("login", authState.currentUser);
    return authState.currentUser;
  }

  function signInAsGuest() {
    const guestUser = {
      id: "guest",
      email: "guest@local.device",
      name: "Guest Candidate",
      avatarUrl: "",
      provider: "guest",
      source: "guest",
      metadata: {},
    };
    authState.currentUser = guestUser;
    saveLocalSession(guestUser);
    emit("login", guestUser);
    return guestUser;
  }

  async function signOut() {
    const wasNetlify = authState.currentUser && authState.currentUser.source === "netlify";
    authState.currentUser = null;
    saveLocalSession(null);
    if (wasNetlify && authState.identityAvailable) {
      try {
        await logout();
      } catch {
        // ignore logout error
      }
    }
    emit("logout", null);
  }

  async function updateUserProfile(profilePatch) {
    if (!authState.currentUser) return null;
    const nextMeta = { ...(authState.currentUser.metadata || {}), ...profilePatch };
    if (profilePatch.displayName) {
      nextMeta.full_name = profilePatch.displayName;
      authState.currentUser.name = profilePatch.displayName;
    }
    authState.currentUser.metadata = nextMeta;

    if (authState.currentUser.source === "netlify" && authState.identityAvailable) {
      try {
        await updateUser({ data: nextMeta });
      } catch (err) {
        console.warn("Could not update Netlify Identity metadata:", err);
      }
    } else if (authState.currentUser.source === "local") {
      const users = loadLocalUsers();
      const rec = users[authState.currentUser.email];
      if (rec) {
        rec.name = authState.currentUser.name;
        rec.metadata = nextMeta;
        saveLocalUsers(users);
      }
      saveLocalSession(authState.currentUser);
    } else {
      saveLocalSession(authState.currentUser);
    }

    emit("profile", authState.currentUser);
    return authState.currentUser;
  }

  async function fetchCloudData() {
    if (!authState.currentUser || authState.currentUser.source !== "netlify") {
      return null;
    }
    try {
      const res = await fetch("/api/user-data", {
        method: "GET",
        credentials: "include",
        headers: { accept: "application/json" },
      });
      if (!res.ok) return null;
      const body = await res.json();
      return body && body.data ? body.data : null;
    } catch {
      return null;
    }
  }

  async function saveCloudData(payload) {
    if (!authState.currentUser || authState.currentUser.source !== "netlify") {
      return false;
    }
    try {
      const res = await fetch("/api/user-data", {
        method: "PUT",
        credentials: "include",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  return {
    state: authState,
    dashboardUrl: NETLIFY_IDENTITY_DASHBOARD,
    init,
    loginWithEmail,
    signupWithEmail,
    loginWithGoogle,
    loginWithProvider,
    requestRecovery,
    finishPasswordReset,
    finishInvite,
    signInAsGuest,
    signOut,
    updateUserProfile,
    fetchCloudData,
    saveCloudData,
    subscribe(fn) {
      authState.listeners.add(fn);
      return () => authState.listeners.delete(fn);
    },
  };
}

window.NetCertAuth = createAuthBridge();
