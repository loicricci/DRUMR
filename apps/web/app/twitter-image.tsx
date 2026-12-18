import {
  renderShareImage,
  shareImageContentType,
  shareImageSize,
} from "@/lib/og/share-image";

export const dynamic = "force-static";
export const alt = "DrumR: test your idea before you build it";
export const size = shareImageSize;
export const contentType = shareImageContentType;

export default function TwitterImage() {
  return renderShareImage({
    eyebrow: "Free, open source Claude Code kit",
    title: "Test your idea before you build it.",
    description:
      "Web research with sources, fixed scores and a written decision: Advance, Iterate or Park.",
  });
}
