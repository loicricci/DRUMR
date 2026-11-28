import {
  renderShareImage,
  shareImageContentType,
  shareImageSize,
} from "@/lib/og/share-image";

export const dynamic = "force-static";
export const alt = "DrumR privacy policy";
export const size = shareImageSize;
export const contentType = shareImageContentType;

export default function TwitterImage() {
  return renderShareImage({
    eyebrow: "Legal",
    title: "Privacy policy",
    description:
      "This site collects no personal data. No cookies, no analytics, no accounts.",
  });
}
