import { build } from "esbuild";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, "dist");

async function main() {
  // 1. Bundle browser auth client (@netlify/identity + local fallback) into root & dist
  await build({
    entryPoints: [path.join(__dirname, "src", "auth-client.js")],
    bundle: true,
    format: "iife",
    platform: "browser",
    target: ["es2020"],
    minify: true,
    outfile: path.join(__dirname, "auth-client.bundle.js"),
    define: {
      "process.env.NODE_ENV": '"production"',
    },
  });

  // 2. Assemble clean publish directory (dist/) without netlify/functions or node_modules
  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  fs.mkdirSync(DIST_DIR, { recursive: true });

  const staticFiles = [
    "index.html",
    "styles.css",
    "app.js",
    "features_pro.js",
    "auth-client.bundle.js",
    "manifest.webmanifest",
    "sw.js",
    "icon.svg",
  ];

  for (const file of staticFiles) {
    const src = path.join(__dirname, file);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(DIST_DIR, file));
    }
  }

  const dataSrc = path.join(__dirname, "data");
  if (fs.existsSync(dataSrc)) {
    fs.cpSync(dataSrc, path.join(DIST_DIR, "data"), { recursive: true });
  }

  console.log("Build complete: auth-client.bundle.js & dist/ ready.");
}

main().catch((err) => {
  console.error("Build failed:", err);
  process.exit(1);
});
