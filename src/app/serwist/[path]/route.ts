import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createSerwistRoute } from "@serwist/turbopack";

const offlineRevision = crypto
  .createHash("sha256")
  .update(fs.readFileSync(path.resolve("src/app/offline/page.tsx")))
  .digest("hex")
  .slice(0, 12);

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
