import {
  renderShareImage,
  shareImageContentType,
  shareImageSize,
} from "@/lib/og/share-image";

export const dynamic = "force-static";
export const alt = "DrumR terms of use";
export const size = shareImageSize;
export const contentType = shareImageContentType;

export default function TwitterImage() {
  return renderShareImage({
    eyebrow: "Legal",
    title: "Terms of use",
    description:
      "An informational site. Each kit is licensed under the licence in its own repository.",
  });
}
