import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createSerwistRoute } from "@serwist/turbopack";

let offlineRevision = "offline-v1";
try {
  const offlinePagePath = path.resolve("src/app/offline/page.tsx");
  if (fs.existsSync(offlinePagePath)) {
    offlineRevision = crypto
      .createHash("sha256")
      .update(fs.readFileSync(offlinePagePath))
      .digest("hex")
      .slice(0, 12);
  }
} catch {
  // Fallback revision when source files are unavailable in edge/worker runtime
}

export const { dynamic, dynamicParams, revalidate, generateStaticParams, GET } =
  createSerwistRoute({
    swSrc: "src/app/sw.ts",
    globIgnores: [
      "public/images/**/*",
      "public/llms*.txt",
      "public/file.svg",
      "public/globe.svg",
      "public/next.svg",
      "public/vercel.svg",
      "public/window.svg",
    ],
    additionalPrecacheEntries: [{ url: "/offline", revision: offlineRevision }],
  });
