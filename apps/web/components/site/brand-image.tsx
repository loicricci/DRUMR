import Image from "next/image";
import { cn } from "@/lib/utils";

// The brand renders allowed on the site (UXD-02, UXD-16). They are decorative,
// so they always carry an empty alt text.
const renders = {
  "hero-orbit": { src: "/v2/hero-orbit.webp", width: 1536, height: 1024 },
  "stage-idea": { src: "/v2/stage-idea.webp", width: 1536, height: 1024 },
  "stage-psf": { src: "/v2/stage-psf.webp", width: 1536, height: 1024 },
  "stage-pmf": { src: "/v2/stage-pmf.webp", width: 1536, height: 1024 },
  "fleet-constellation": {
    src: "/v2/fleet-constellation.webp",
    width: 1536,
    height: 1024,
  },
  "method-loop": { src: "/v2/method-loop.webp", width: 1536, height: 1024 },
  "governance-gate": {
    src: "/v2/governance-gate.webp",
    width: 1536,
    height: 1024,
  },
} as const;

export type BrandRender = keyof typeof renders;

export function BrandImage({
  name,
  sizes,
  priority = false,
  className,
}: {
  name: BrandRender;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const render = renders[name];
  return (
    <Image
      src={render.src}
      width={render.width}
      height={render.height}
      alt=""
      sizes={sizes}
      priority={priority}
      className={cn("object-cover", className)}
    />
  );
}
