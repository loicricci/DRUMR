import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BrandImage, type BrandRender } from "@/components/site/brand-image";
import { ExternalLink } from "@/components/site/external-link";
import {
  agentsIn,
  gates,
  KIT_LINK,
  repoLabel,
  repoUrl,
  type GateId,
} from "@/lib/content";
import { gateTone } from "@/lib/gate-tone";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "The three gates",
  description:
    "Ideation, Problem-Solution Fit and Product-Market Fit: what each DrumR gate asks, what happens in it and what it takes to pass.",
  alternates: { canonical: "/glossary" },
};

const gateRender: Record<GateId, BrandRender> = {
  idea: "stage-idea",
  psf: "stage-psf",
  pmf: "stage-pmf",
};

// "The three gates" (FR-035 to FR-037). Anchor pills replace a second diagram (UXD-10).
// Since specs/005-landing (FR-035) it also carries what left the home page: each
// gate's agents, kit, command and repository.
export default function GlossaryPage() {
  return (
    <>
      <section aria-labelledby="gates-title" className="on-dark panel-glow">
        <div className="mx-auto flex max-w-page flex-col items-center px-5 pt-14 pb-20 text-center lg:pt-16 lg:pb-24">
          <BrandImage
            name="hero-orbit"
            sizes="320px"
            priority
            className="h-36 w-72 max-w-full rounded-xl"
          />
          <p className="mt-8 text-lg font-semibold text-accent">The method</p>
          <h1
            id="gates-title"
            className="mt-3 text-mobile-display tracking-[-0.03em] md:text-4xl"
          >
            The three gates
          </h1>
          <p className="mt-6 max-w-text text-lg text-muted-foreground">
            DrumR splits the road from idea to product-market fit into three
            gates. Each gate asks one question, and you pass it only with
            evidence. A governance layer reviews every gate.
          </p>
          <nav aria-label="Gates" className="mt-10">
            <ul className="flex flex-wrap justify-center gap-3">
              {gates.map((gate) => (
                <li key={gate.id}>
                  <a
                    href={`#${gate.id}`}
                    className="inline-flex min-h-10 items-center gap-2 rounded-pill bg-surface px-4 text-sm font-semibold hover:bg-muted"
                  >
                    <span
                      className={cn("size-2 rounded-pill", gateTone[gate.id].bg)}
                      aria-hidden="true"
                    />
                    {gate.step} · {gate.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {gates.map((gate, index) => {
        const dark = index % 2 === 1;
        return (
          <section
            key={gate.id}
            id={gate.id}
            aria-labelledby={`${gate.id}-title`}
            className={dark ? "on-dark" : "bg-background"}
          >
            <div className="mx-auto grid max-w-page items-center gap-12 px-5 py-24 lg:grid-cols-2 lg:gap-20 lg:py-32">
              <div
                data-reveal
                className={cn(
                  "overflow-hidden rounded-xl",
                  dark && "lg:order-2"
                )}
              >
                <BrandImage
                  name={gateRender[gate.id]}
                  sizes="(min-width: 1024px) 480px, 100vw"
                  className="aspect-[6/5] w-full"
                />
              </div>

              <div data-reveal>
                <p className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                  <span
                    className={cn("size-2.5 rounded-pill", gateTone[gate.id].bg)}
                    aria-hidden="true"
                  />
                  Gate {gate.step} · Acronym: {gate.acronym}
                </p>
                <h2
                  id={`${gate.id}-title`}
                  className="mt-4 text-2xl tracking-[-0.025em] md:text-3xl"
                >
                  {gate.name}
                </h2>
                <p className="mt-5 text-lg font-semibold">{gate.question}</p>
                <p className="mt-4 text-muted-foreground">{gate.intro}</p>

                <h3 className="mt-7 text-sm font-semibold text-muted-foreground">
                  What happens
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {gate.happens.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check
                        className="mt-1 size-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 rounded-lg bg-brand-soft p-5">
                  <h3 className="text-xs font-semibold text-accent">
                    Gate condition
                  </h3>
                  <p className="mt-1.5">Advance when: {gate.condition}</p>
                </div>

                <h3 className="mt-7 text-sm font-semibold text-muted-foreground">
                  Agents
                </h3>
                <p className="mt-2">
                  {agentsIn(gate.id)
                    .map((agent) => agent.name)
                    .join(", ")}
                </p>

                <p className="mt-6 flex flex-wrap items-center gap-3">
                  <span className="font-semibold">{gate.kit.name}</span>
                  {gate.kit.command && (
                    <code className="font-mono text-sm text-accent">
                      {gate.kit.command}
                    </code>
                  )}
                  <Badge variant={gate.kit.available ? "default" : "secondary"}>
                    {gate.kit.available ? "Available" : "Coming soon"}
                  </Badge>
                </p>
                {gate.kit.repo && (
                  <p className="mt-3">
                    <ExternalLink
                      href={repoUrl(gate.kit.repo)}
                      className="inline-flex min-h-6 items-center gap-1 rounded-sm font-mono text-sm text-accent underline-offset-4 hover:underline"
                    >
                      {repoLabel(gate.kit.repo)}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </ExternalLink>
                  </p>
                )}
              </div>
            </div>
          </section>
        );
      })}

      <section aria-labelledby="gates-cta" className="bg-background">
        <div className="mx-auto max-w-page px-5 pb-24 lg:pb-32">
          <div
            data-reveal
            className="on-brand flex flex-col gap-8 rounded-xl p-8 sm:p-12 md:flex-row md:items-center md:justify-between"
          >
            <div>
              <h2
                id="gates-cta"
                className="text-xl tracking-[-0.02em] md:text-2xl"
              >
                Ready to run the first gate?
              </h2>
              <p className="mt-3 text-foreground">
                Free and open source. Runs locally with Claude Code.
              </p>
            </div>
            <Button asChild variant="inverse" className="shrink-0">
              <ExternalLink href={KIT_LINK.href}>
                {KIT_LINK.label}
                <ArrowUpRight aria-hidden="true" />
              </ExternalLink>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
