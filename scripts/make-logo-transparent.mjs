import sharp from "sharp";
import { fileURLToPath } from "url";
import path from "path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(__dirname, "..", "public", "brand", "logo.jpg");
const OUT = path.join(__dirname, "..", "public", "brand", "logo.png");

const THRESHOLD = 240;
const FEATHER = 30;

const { data, info } = await sharp(SRC)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
const px = Buffer.from(data);

for (let i = 0; i < px.length; i += channels) {
  const r = px[i];
  const g = px[i + 1];
  const b = px[i + 2];
  const luma = Math.min(r, g, b);
  if (luma >= THRESHOLD) {
    const t = (luma - THRESHOLD) / (255 - THRESHOLD);
    px[i + 3] = Math.round(255 * (1 - t));
  } else if (luma >= THRESHOLD - FEATHER) {
    const t = (luma - (THRESHOLD - FEATHER)) / FEATHER;
    px[i + 3] = Math.round(255 * (1 - t * 0.5));
  }
}

await sharp(px, { raw: { width, height, channels } })
  .png({ compressionLevel: 9 })
  .toFile(OUT);

console.log(`Wrote ${OUT}`);
