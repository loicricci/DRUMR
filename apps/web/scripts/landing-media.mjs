// Prepares the landing page's decorative pictures (005 FR-036, NFR-008: WebP, 200 KB at most each).
// Run from apps/web:  node scripts/landing-media.mjs
// Input:  brand/moodboard/pick-1.png, pick-2.png (the owner's approved mood-board picks, stand-ins
//         for the slots hero-backlog and final-sorted until their media is approved, D-094).
// Output: public/landing/hero-backlog.webp, public/landing/final-sorted.webp
import sharp from "sharp";
import { mkdir, stat } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const slots = [
  ["pick-1.png", "hero-backlog.webp"],
  ["pick-2.png", "final-sorted.webp"],
];
const LIMIT = 200 * 1024;

await mkdir(resolve(root, "public/landing"), { recursive: true });
for (const [from, to] of slots) {
  const output = resolve(root, "public/landing", to);
  await sharp(resolve(root, "../../brand/moodboard", from))
    .resize(1280, 720, { fit: "cover", position: "centre" })
    .webp({ quality: 80 })
    .toFile(output);
  const { size } = await stat(output);
  if (size > LIMIT) throw new Error(`${to} weighs ${size} bytes, over ${LIMIT}`);
  console.log(`Wrote ${output} (${Math.round(size / 1024)} KB)`);
}
