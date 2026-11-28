import {
  renderShareImage,
  shareImageContentType,
  shareImageSize,
} from "@/lib/og/share-image";

export const dynamic = "force-static";
export const alt = "DrumR: evidence, not conviction";
export const size = shareImageSize;
export const contentType = shareImageContentType;

export default function TwitterImage() {
  return renderShareImage({
    eyebrow: "Open source kits for Claude Code",
    title: "Evidence, not conviction.",
    description:
      "Three free kits that take you from an idea to product-market fit, one gate at a time.",
  });
}
