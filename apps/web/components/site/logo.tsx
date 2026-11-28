import { cn } from "@/lib/utils";

// The orbit mark from brand/logos/drumr-mark.svg, drawn with theme tokens so the
// same component gives the light mark and the on-dark mark (FR-006).
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={cn("size-7 shrink-0", className)}
    >
      <circle
        cx="20"
        cy="20"
        r="19"
        className="stroke-foreground"
        strokeOpacity="0.2"
        strokeWidth="1"
      />
      <circle
        cx="20"
        cy="20"
        r="14"
        className="stroke-foreground"
        strokeOpacity="0.12"
        strokeWidth="0.75"
      />
      <path
        d="M12 20C12 15.5817 15.5817 12 20 12C24.4183 12 28 15.5817 28 20C28 24.4183 24.4183 28 20 28"
        className="stroke-accent"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx="20" cy="20" r="2.5" className="fill-foreground" />
      <path
        d="M20 8V10M20 30V32M8 20H10M30 20H32"
        className="stroke-muted-foreground"
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark />
      <span className="font-brand text-lg leading-6 font-semibold tracking-[-0.03em] text-foreground">
        DrumR
      </span>
    </span>
  );
}
