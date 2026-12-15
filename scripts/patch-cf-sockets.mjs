import fs from "node:fs";
import path from "node:path";

const handlerPath = path.resolve(
  ".open-next/server-functions/default/handler.mjs"
);

if (!fs.existsSync(handlerPath)) {
  console.error(`patch-cf-sockets: handler not found at ${handlerPath}`);
  process.exit(1);
}

let contents = fs.readFileSync(handlerPath, "utf8");
const hasRequire =
  contents.includes('require("cloudflare:sockets")') ||
  contents.includes("require('cloudflare:sockets')");

if (!hasRequire) {
  console.log("patch-cf-sockets: no dynamic require('cloudflare:sockets') found.");
  process.exit(0);
}

if (!contents.includes("__cfSocketsConnect")) {
  contents =
    'import { connect as __cfSocketsConnect } from "cloudflare:sockets";\n' +
    contents;
}

contents = contents
  .replaceAll('require("cloudflare:sockets")', "({ connect: __cfSocketsConnect })")
  .replaceAll("require('cloudflare:sockets')", "({ connect: __cfSocketsConnect })");

fs.writeFileSync(handlerPath, contents, "utf8");
console.log("patch-cf-sockets: patched cloudflare:sockets static ESM import in handler.mjs.");
