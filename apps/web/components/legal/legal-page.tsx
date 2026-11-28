import { LEGAL_LAST_UPDATED } from "@/lib/content";

export type LegalSection = {
  heading: string;
  body: React.ReactNode;
};

// Shared legal layout (FR-040, UXD-11): dark title band, "In short" summary,
// then numbered sections.
export function LegalPage({
  title,
  summary,
  sections,
}: {
  title: string;
  summary: React.ReactNode;
  sections: LegalSection[];
}) {
  return (
    <>
      <section aria-labelledby="legal-title" className="on-dark panel-glow">
        <div className="mx-auto max-w-text px-5 pt-16 pb-16 lg:pt-20">
          <p className="text-lg font-semibold text-accent">Legal</p>
          <h1
            id="legal-title"
            className="mt-3 text-mobile-display tracking-[-0.03em] md:text-3xl"
          >
            {title}
          </h1>
          <p className="mt-5 text-sm text-muted-foreground">
            Last updated: {LEGAL_LAST_UPDATED}
          </p>
        </div>
      </section>

      <div className="bg-background">
        <div className="mx-auto max-w-text px-5 py-16 lg:py-20">
          <div className="rounded-lg bg-brand-soft p-6">
            <p className="text-xs font-semibold text-accent">In short</p>
            <div className="mt-2 font-semibold">{summary}</div>
          </div>

          <ol className="mt-14 space-y-12">
            {sections.map((section, index) => (
              <li key={section.heading}>
                <h2 className="flex items-baseline gap-3 text-xl tracking-[-0.015em]">
                  <span className="font-mono text-sm font-normal text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-muted-foreground">
                  {section.body}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}
