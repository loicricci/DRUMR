import type { GroupId } from "@/lib/content";

// Gate colour utilities, one set per gate (FR-045, D-021). The class names are
// written out in full so Tailwind can see them.
export const gateTone: Record<
  GroupId,
  { text: string; bg: string; border: string; bar: string }
> = {
  idea: {
    text: "text-gate-idea",
    bg: "bg-gate-idea",
    border: "border-gate-idea",
    bar: "from-gate-idea",
  },
  psf: {
    text: "text-gate-psf",
    bg: "bg-gate-psf",
    border: "border-gate-psf",
    bar: "from-gate-psf",
  },
  pmf: {
    text: "text-gate-pmf",
    bg: "bg-gate-pmf",
    border: "border-gate-pmf",
    bar: "from-gate-pmf",
  },
  governance: {
    text: "text-gate-governance",
    bg: "bg-gate-governance",
    border: "border-gate-governance",
    bar: "from-gate-governance",
  },
};
