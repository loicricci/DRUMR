// Prepares the background of the share images (FR-048, UXD-12).
// It replaces the old optimize-images script. Run from apps/web:
//   pnpm share:images
// Input:  public/v2/og-share.webp (brand render)
// Output: lib/og/og-share.jpg, 1200 x 630, read by lib/og/share-image.tsx at build time.
import sharp from "sharp";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const input = resolve(root, "public/v2/og-share.webp");
const output = resolve(root, "lib/og/og-share.jpg");

await sharp(input)
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(output);

console.log(`Wrote ${output}`);
