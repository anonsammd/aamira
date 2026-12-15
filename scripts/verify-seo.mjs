import fs from "node:fs";
import path from "node:path";

// Parse all seoTitle / seoDescription / buildMetadata title & description strings across src/
const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (/\.(ts|tsx)$/.test(entry.name)) files.push(p);
  }
}
walk(path.join(process.cwd(), "src"));

const violations = [];
let checked = 0;

for (const file of files) {
  const txt = fs.readFileSync(file, "utf8");
  const titleMatches = [...txt.matchAll(/(?:seoTitle|title):\s*"([^"]+)"/g)];
  const descMatches = [...txt.matchAll(/(?:seoDescription|description):\s*\n?\s*"([^"]+)"/g)];

  for (const m of titleMatches) {
    // skip component props like title: "End-to-End..." inside non-metadata objects unless inside buildMetadata or seoTitle
    const val = m[1];
    const linePrefix = txt.slice(Math.max(0, m.index - 80), m.index);
    if (m[0].startsWith("seoTitle:") || linePrefix.includes("buildMetadata(")) {
      checked++;
      if (val.length >= 60) {
        violations.push(`TITLE >= 60 (${val.length}): "${val}" in ${path.relative(process.cwd(), file)}`);
      }
    }
  }

  for (const m of descMatches) {
    const val = m[1];
    const linePrefix = txt.slice(Math.max(0, m.index - 220), m.index);
    if (m[0].startsWith("seoDescription:") || linePrefix.includes("buildMetadata(")) {
      checked++;
      if (val.length >= 160) {
        violations.push(`DESC >= 160 (${val.length}): "${val}" in ${path.relative(process.cwd(), file)}`);
      }
    }
  }
}

console.log(`Checked ${checked} SEO metadata fields across ${files.length} files.`);
if (violations.length) {
  console.error("VIOLATIONS FOUND:");
  for (const v of violations) console.error(" -", v);
  process.exit(1);
} else {
  console.log("ALL TITLES < 60 CHARS AND ALL DESCRIPTIONS < 160 CHARS!");
}
