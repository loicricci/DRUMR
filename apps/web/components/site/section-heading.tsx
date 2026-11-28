import { cn } from "@/lib/utils";

// Section heading used on every home section (UXD-15): eyebrow, a large
// left-aligned H2 and a lead on the right.
export function SectionHeading({
  eyebrow,
  title,
  lead,
  id,
  children,
  className,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  /** id for the h2, used by aria-labelledby on the section. */
  id: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      data-reveal
      className={cn(
        "grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-16",
        className
      )}
    >
      <div>
        <p className="text-lg font-semibold text-accent">{eyebrow}</p>
        <h2
          id={id}
          className="mt-3 text-2xl tracking-[-0.025em] text-foreground md:text-3xl"
        >
          {title}
        </h2>
      </div>
      {(lead || children) && (
        <div>
          {lead && <p className="text-lg text-muted-foreground">{lead}</p>}
          {children}
        </div>
      )}
    </div>
  );
}
