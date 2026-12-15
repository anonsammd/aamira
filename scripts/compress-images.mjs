import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const TARGET_DIRS = [
  "public/images/services",
  "public/images/stock",
  "public/images/leadership",
];
const MAX_BYTES = 250 * 1024; // 250 KB
const MAX_WIDTH = 1600;

async function compressFile(filePath) {
  const stat = await fs.stat(filePath);
  const beforeKb = Math.round(stat.size / 1024);
  if (stat.size <= MAX_BYTES) {
    console.log(`SKIP  ${filePath} (${beforeKb} KB <= 250 KB)`);
    return;
  }

  const input = await fs.readFile(filePath);
  const meta = await sharp(input).metadata();
  const widthCandidates = [
    Math.min(meta.width ?? MAX_WIDTH, MAX_WIDTH),
    Math.min(meta.width ?? 1400, 1400),
    Math.min(meta.width ?? 1280, 1280),
  ];
  const qualityCandidates = [80, 75, 70, 65];

  let bestBuffer = null;

  outer: for (const w of widthCandidates) {
    for (const q of qualityCandidates) {
      const buf = await sharp(input)
        .rotate()
        .resize({ width: w, withoutEnlargement: true })
        .jpeg({ quality: q, mozjpeg: true, progressive: true })
        .toBuffer();

      bestBuffer = buf;
      if (buf.length <= MAX_BYTES) {
        break outer;
      }
    }
  }

  if (bestBuffer && bestBuffer.length < stat.size) {
    await fs.writeFile(filePath, bestBuffer);
    const afterKb = Math.round(bestBuffer.length / 1024);
    console.log(`OK    ${filePath}: ${beforeKb} KB -> ${afterKb} KB`);
  } else {
    console.log(`KEEP  ${filePath}: already optimal (${beforeKb} KB)`);
  }
}

async function main() {
  for (const dir of TARGET_DIRS) {
    const absDir = path.resolve(process.cwd(), dir);
    const entries = await fs.readdir(absDir, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isFile()) continue;
      if (!/\.(jpe?g)$/i.test(entry.name)) continue;
      await compressFile(path.join(dir, entry.name));
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
