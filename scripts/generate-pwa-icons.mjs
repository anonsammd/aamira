import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const MONOGRAM_PATH = path.resolve("public/brand/monogram.png");
const OUT_DIR = path.resolve("public/icons");
const LIMESTONE = { r: 248, g: 247, b: 243, alpha: 1 };

async function makeIcon(size, innerRatio, outPath) {
  const innerSize = Math.round(size * innerRatio);
  const monogramBuf = await sharp(MONOGRAM_PATH)
    .trim()
    .resize(innerSize, innerSize, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  await sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: LIMESTONE,
    },
  })
    .composite([{ input: monogramBuf, gravity: "center" }])
    .png({ compressionLevel: 9 })
    .toFile(outPath);

  console.log(`Generated ${outPath} (${size}x${size}, inner=${innerSize}px)`);
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });

  // Standard PWA icons (comfortable 10% margin)
  await makeIcon(192, 0.8, path.join(OUT_DIR, "icon-192x192.png"));
  await makeIcon(512, 0.8, path.join(OUT_DIR, "icon-512x512.png"));

  // Maskable PWA icons (content fits strictly inside central 64% safe zone)
  await makeIcon(192, 0.64, path.join(OUT_DIR, "icon-maskable-192x192.png"));
  await makeIcon(512, 0.64, path.join(OUT_DIR, "icon-maskable-512x512.png"));

  // Apple touch icon (180x180)
  const appleOut = path.join(OUT_DIR, "apple-touch-icon.png");
  await makeIcon(180, 0.78, appleOut);
  await fs.copyFile(appleOut, path.resolve("src/app/apple-icon.png"));
  console.log("Updated src/app/apple-icon.png (180x180)");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
