import {
  renderShareImage,
  shareImageContentType,
  shareImageSize,
} from "@/lib/og/share-image";

export const dynamic = "force-static";
export const alt = "DrumR: the three gates";
export const size = shareImageSize;
export const contentType = shareImageContentType;

export default function TwitterImage() {
  return renderShareImage({
    eyebrow: "The method",
    title: "The three gates",
    description:
      "Ideation, Problem-Solution Fit and Product-Market Fit, explained in plain words.",
  });
}
