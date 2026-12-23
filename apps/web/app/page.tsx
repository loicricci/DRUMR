import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, Clock, Plus, RotateCcw } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { CopyButton } from "@/components/site/copy-button";
import { ExternalLink } from "@/components/site/external-link";
import { RunControl } from "@/components/site/run-control";
import {
  gates,
  GLOSSARY_LINK,
  home,
  IDEATION_REPO_URL,
  repoUrl,
  sampleRun,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  type RunGate,
} from "@/lib/content";
import { cn } from "@/lib/utils";
import "./landing.css";

// The landing page: hero, problem, how it works, proof, FAQ and a closing call to
// action, between the shared header and footer. One point per section, each exhibit
// of the real run once. Copy and the run's values come from lib/content.ts; the
// page's own pieces and its motion are in ./landing.css.

export const metadata: Metadata = {
  title: { absolute: SITE_TITLE },
  description: SITE_DESCRIPTION,
  // English only, at one URL.
  alternates: { canonical: "/", languages: { en: "/", "x-default": "/" } },
};

// schema.org data: the site and the two available kits as free software, with
// no rating, review or count.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
    },
    ...gates
      .filter((gate) => gate.kit.available && gate.kit.repo)
      .map((gate) => ({
        "@type": "SoftwareApplication",
        name: `${SITE_NAME} ${gate.kit.name}`,
        description: gate.kit.purpose,
        url: repoUrl(gate.kit.repo ?? ""),
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Windows, macOS, Linux",
        license: "https://opensource.org/licenses/MIT",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      })),
  ],
};

const { top, scale, zones, ideas, files } = sampleRun;
const vars = (values: Record<string, string | number>) => values as CSSProperties;

/** Place of a score on the part of the scale the page shows, from 0 to 1. */
const onScale = (score: number) => (score - scale.min) / (scale.max - scale.min);

// The three zones share the scale in proportion to the scores they cover.
const zoneColumns = zones
  .map((zone, index) => `${(zones[index + 1]?.from ?? scale.max) - zone.from}fr`)
  .join(" ");
const countIn = (gate: RunGate) => ideas.filter((idea) => idea.gate === gate).length;

// Lowest score first: the order in which the dots land on the board.
const landing = new Map(
  [...ideas].sort((a, b) => a.composite - b.composite).map((idea, index) => [idea.id, index])
);

// Ideas with near scores stack in lanes so no dot hides another. `near` is the
// score distance one dot covers: larger on a narrow field than on a wide one.
function lanesFor(near: number) {
  const placed: { score: number; lane: number }[] = [];
  const lanes = new Map<string, number>();
  [...ideas]
    .sort((a, b) => a.composite - b.composite)
    .forEach((idea) => {
      let lane = 0;
      while (
        placed.some(
          (other) => other.lane === lane && Math.abs(other.score - idea.composite) < near
        )
      )
        lane++;
      placed.push({ score: idea.composite, lane });
      lanes.set(idea.id, lane);
    });
  return lanes;
}
const lanesNarrow = lanesFor(0.27);
const lanesWide = lanesFor(0.16);

const zoneGround: Record<RunGate, string> = {
  park: "bg-surface",
  iterate: "lp-zone--iterate",
  advance: "lp-zone--advance rounded-r-lg border border-dashed border-border",
};
const dotTone: Record<RunGate, string> = {
  park: "bg-gate-governance",
  iterate: "is-iterate bg-accent",
  advance: "bg-foreground",
};

const sectionTitle = "text-[2rem] leading-[1.1] tracking-[-0.025em] md:text-3xl";
const twoColumns = "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-x-12";

// The one action of the page. The label wraps on the narrowest phones instead of
// running out of its panel.
function Cta({
  label,
  variant,
  className,
}: {
  label: string;
  variant?: ButtonProps["variant"];
  className?: string;
}) {
  return (
    <Button
      asChild
      variant={variant}
      className={cn(
        "lp-cta max-sm:h-auto max-sm:min-h-12 max-sm:w-full max-sm:px-4 max-sm:py-2.5 max-sm:text-center max-sm:whitespace-normal",
        className
      )}
    >
      <ExternalLink href={IDEATION_REPO_URL}>
        {label}
        <ArrowUpRight aria-hidden="true" />
      </ExternalLink>
    </Button>
  );
}

// ---------- Hero: what DrumR is, the action, and one run from command to decision ----------
// Three rows on desktop, two equal columns: the promise beside the picture, the action
// beside its two notes, then the run itself: the commands and the four files /ideate
// writes on the left, and the scorecard they end in on the right.
function Hero() {
  const { hero } = home;
  return (
    <section id="hero" aria-labelledby="hero-title" className="lp-hero on-dark panel-glow">
      <div className="lp-hero__grid" aria-hidden="true" />
      <div className="lp-hero__glow" aria-hidden="true" />
      <div
        id="hero-run"
        className="lp-run mx-auto grid max-w-page gap-x-16 px-5 pt-10 pb-20 lg:grid-cols-2 lg:pt-14 lg:pb-24"
      >
        <div className="lg:self-center">
          <h1
            id="hero-title"
            className="text-[2.125rem] leading-[1.08] tracking-[-0.03em] sm:text-[2.5rem] md:text-3xl"
          >
            {hero.title[0]} <span className="block text-accent">{hero.title[1]}</span>
          </h1>
          <p className="mt-5 text-muted-foreground md:mt-6 md:text-lg">{hero.sub}</p>
        </div>
        {/* Decorative: the unsorted backlog. Its sorted pair closes the page. */}
        <div className="lp-hero__pic lp-settle order-last mt-10 self-center rounded-xl lg:order-none lg:mt-0">
          <Image
            src="/landing/hero-backlog.webp"
            width={1280}
            height={720}
            alt=""
            priority
            sizes="(min-width: 1024px) 508px, 100vw"
            className="aspect-video w-full object-cover"
          />
        </div>

        <div className="mt-8">
          <Cta label={hero.cta} />
        </div>
        <p className="mt-4 flex items-center gap-2.5 text-sm text-muted-foreground lg:mt-8">
          <Clock className="size-4 shrink-0 text-accent" strokeWidth={2} aria-hidden="true" />
          {hero.note}
        </p>

        {/* The run starts here. The clone command and the Copy buttons are for a desk, so
            they show from tablet width up. */}
        <div className="mt-10">
          <ol className="divide-y divide-border rounded-lg border border-border bg-surface/60">
            {hero.steps.map((step, index) => {
              const run = index === hero.steps.length - 1;
              return (
                <li
                  key={step.text}
                  className={cn("px-4 py-2.5", run ? "lp-term__run" : "max-md:hidden")}
                >
                  <div className="flex min-h-7 items-center justify-between gap-4">
                    <p className="text-xs text-muted-foreground">{step.label}</p>
                    <CopyButton
                      text={step.text}
                      label={step.text}
                      bare={{ idle: hero.copy, done: hero.copied }}
                      className="lift h-7 shrink-0 cursor-pointer rounded-pill bg-muted px-3 text-xs font-semibold text-foreground hover:bg-border max-md:hidden"
                    />
                  </div>
                  <p className="mt-0.5 flex items-start gap-2 font-mono text-[0.8125rem] leading-5 text-accent">
                    <ChevronRight
                      className="lp-term__prompt mt-1 size-3 shrink-0"
                      strokeWidth={2.6}
                      aria-hidden="true"
                    />
                    <code className="[overflow-wrap:anywhere]">
                      {step.parts[0]}
                      {step.parts[1] && (
                        <>
                          <wbr />
                          {step.parts[1]}
                        </>
                      )}
                      {run && <span className="lp-caret" aria-hidden="true" />}
                    </code>
                  </p>
                </li>
              );
            })}
          </ol>

          <div className="relative">
            <ol className="lp-rail">
              {files.map((file, index) => (
                <li key={file} className="lp-rail__stop" style={vars({ "--i": index })}>
                  <span className="lp-rail__node" aria-hidden="true" />
                  <code className="lp-rail__file">{file}</code>
                  {index === files.length - 1 && (
                    <span className="lp-rail__tail" aria-hidden="true">
                      <span className="lp-rail__tail-lit" />
                      <span className="lp-rail__tail-pulse" />
                    </span>
                  )}
                </li>
              ))}
            </ol>
            <span className="lp-rail__lit" aria-hidden="true" />
            <span className="lp-rail__pulse" aria-hidden="true" />
            <RunControl
              target="hero-run"
              pause={hero.pause}
              replay={hero.replay}
              className="absolute top-3 right-0 inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-pill border border-border px-3 text-xs font-semibold text-muted-foreground hover:border-accent hover:text-foreground"
            />
          </div>
        </div>

        {/* The card of the run's rank-1 idea, from its scorecard.md. */}
        <figure className="lp-card mt-10 self-start rounded-xl p-5 md:p-6">
          <figcaption className="flex items-center justify-between gap-4 text-xs text-muted-foreground">
            <span>{hero.cardLabel}</span>
            <span>{top.rank}</span>
          </figcaption>

          <div className="mt-4 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="font-mono text-xs text-accent">{top.id}</p>
              <p className="mt-0.5 text-xl font-semibold tracking-[-0.02em]">{top.name}</p>
              <p className="text-sm text-muted-foreground">{top.kind}</p>
            </div>
            <span className="lp-pill mt-1">{top.gate}</span>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-5 border-t border-border pt-5">
            <p className="lp-count">
              <span
                data-run-count={top.composite}
                data-decimals="2"
                className="block text-[3.25rem] leading-none font-semibold tracking-[-0.04em] tabular-nums"
              >
                {top.composite}
              </span>
              <span className="mt-2 block text-sm text-muted-foreground">
                {top.compositeLabel}
              </span>
            </p>
            <ul className="flex gap-3 md:gap-5">
              {top.scores.map((score, index) => (
                <li
                  key={score.label}
                  className="w-[4.5rem] text-center"
                  style={vars({ "--v": score.value * 10, "--i": index })}
                >
                  <span className="lp-dial__ring">
                    <svg viewBox="0 0 64 64" aria-hidden="true">
                      <circle cx="32" cy="32" r="28" pathLength={100} className="lp-dial__base" />
                      <circle cx="32" cy="32" r="28" pathLength={100} className="lp-dial__arc" />
                    </svg>
                    <span className="lp-dial__num">{score.value}</span>
                  </span>
                  <span className="mt-2 block text-xs">{score.label}</span>
                  <span className="block font-mono text-xs text-muted-foreground">
                    {score.weight}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <p className="lp-sum mt-4 font-mono text-xs text-muted-foreground">
            {top.sum} = <span className="text-foreground">{top.composite}</span>
          </p>
        </figure>
      </div>
    </section>
  );
}

// ---------- Problem: why an idea needs a test before the build ----------
function Problem() {
  const { problem } = home;
  return (
    <section
      id="problem"
      aria-labelledby="problem-title"
      className="relative z-10 -mt-7 rounded-t-xl bg-background"
    >
      <div className="mx-auto max-w-page px-5 py-16 lg:py-20">
        <h2 id="problem-title" data-reveal className={sectionTitle}>
          <span className="text-muted-foreground">{problem.title[0]}</span>{" "}
          <span className="md:block">{problem.title[1]}</span>
        </h2>
        {/* Three pains on a dashed path that ends by turning back on itself. */}
        <div data-reveal className="lp-loop mt-8 md:mt-14">
          <ol className="lp-loop__list">
            {problem.pains.map((pain, index) => (
              <li
                key={pain}
                className="lp-loop__item font-medium md:text-lg"
                style={vars({ "--i": index })}
              >
                <span className="lp-loop__node" aria-hidden="true" />
                {pain}
              </li>
            ))}
          </ol>
          <p className="lp-loop__back" aria-hidden="true">
            <RotateCcw size={26} strokeWidth={2} />
          </p>
        </div>
        <p
          data-reveal
          className="mt-8 inline-block rounded-lg bg-brand-soft px-4 py-2.5 text-sm font-semibold text-accent md:mt-12"
        >
          {problem.notFor}
        </p>
      </div>
    </section>
  );
}

// ---------- How it works: four steps, and the line each one wrote in a real run ----------
function RunLine({ line }: { line: (typeof sampleRun.lines)[number] }) {
  return (
    <div>
      <p className="flex items-center gap-2 font-mono text-xs text-accent">
        <span className="size-1.5 rounded-pill bg-accent" aria-hidden="true" />
        {line.file}
      </p>
      {line.rows && (
        <dl className="mt-2.5 space-y-1.5 text-sm">
          {line.rows.map((row) => (
            <div key={row.key}>
              <dt className="inline font-semibold">{row.key}</dt>{" "}
              <dd className="inline text-muted-foreground">{row.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {line.quote && (
        <div className="mt-2.5">
          <p className="text-sm">{line.quote}</p>
          <p className="mt-2 text-xs text-muted-foreground">
            <span className="font-semibold">{line.sourcesLabel}</span> {line.sources?.join(" · ")}
          </p>
        </div>
      )}
    </div>
  );
}

function HowItWorks() {
  const { how } = home;
  const last = how.steps.length - 1;
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="bg-background">
      <div className="mx-2 rounded-xl bg-surface md:mx-4">
        <div className="mx-auto max-w-page px-3 py-14 md:px-5 lg:py-20">
          <div data-reveal>
            <h2 id="how-title" className={sectionTitle}>
              {how.title}
            </h2>
            <p className="mt-4 max-w-text text-muted-foreground md:mt-5 md:text-lg">{how.lead}</p>
          </div>

          {/* On desktop the four files join into one run log beside the steps. */}
          <div data-reveal className={cn("mt-10 hidden lg:grid", twoColumns)}>
            <span />
            <p className="on-dark flex items-center gap-2 rounded-t-xl border-b border-border px-7 py-3.5 font-mono text-xs text-muted-foreground">
              <span className="size-1.5 rounded-pill bg-accent" aria-hidden="true" />
              {how.runLabel} {sampleRun.id}
            </p>
          </div>
          <ol className="max-lg:mt-8 max-lg:space-y-8">
            {how.steps.map((step, index) => (
              <li
                key={step.title}
                data-reveal
                style={vars({ "--reveal-index": index * 2 })}
                className={cn("lp-step grid gap-4", twoColumns)}
              >
                <div className="relative flex gap-4 md:gap-5 lg:py-6">
                  <span
                    className="lp-step__num flex size-9 shrink-0 items-center justify-center rounded-pill bg-brand-soft text-sm font-semibold text-accent"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  {index < last && <span className="lp-step__rail" aria-hidden="true" />}
                  <div>
                    <h3 className="text-lg tracking-[-0.015em]">{step.title}</h3>
                    <p className="mt-1.5 text-muted-foreground">{step.text}</p>
                  </div>
                </div>
                <div
                  className={cn(
                    "lp-step__out on-dark px-5 py-5 max-lg:rounded-xl md:px-7 lg:py-6",
                    index < last ? "lg:border-b lg:border-border" : "lg:rounded-b-xl"
                  )}
                >
                  <RunLine line={sampleRun.lines[index]} />
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
            <span>{how.scope}</span>
            <Link
              href={GLOSSARY_LINK.href}
              className="inline-flex min-h-6 items-center gap-1 rounded-sm font-semibold text-accent underline-offset-4 hover:underline"
            >
              {how.glossary}
              <ChevronRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

// ---------- Proof: the run's ten ideas on the fixed scale. None passed. ----------
function Proof() {
  const { proof } = home;
  return (
    <section id="proof" aria-labelledby="proof-title" className="bg-background">
      <div className="mx-auto max-w-page px-5 py-16 lg:py-20">
        <div data-reveal className="max-w-text">
          <h2 id="proof-title" className={sectionTitle}>
            {proof.title}
          </h2>
          <p className="mt-4 text-muted-foreground md:mt-5 md:text-lg">{proof.lead}</p>
        </div>

        <figure
          data-reveal
          className="on-dark panel-glow mt-8 rounded-xl border border-border p-5 md:mt-12 md:p-10"
        >
          <figcaption className="flex items-center gap-2 font-mono text-xs text-accent">
            <span className="size-1.5 rounded-pill bg-accent" aria-hidden="true" />
            {files[3]}
          </figcaption>

          {/* How many ideas ended in each gate, over the part of the scale that gate covers. */}
          <dl className="mt-6 grid" style={{ gridTemplateColumns: zoneColumns }}>
            {zones.map((zone, index) => (
              <div
                key={zone.id}
                className={cn(
                  "flex flex-col-reverse pb-4",
                  index > 0 && "border-l border-dashed border-border pl-2 md:pl-5"
                )}
              >
                <dt>
                  <span className="block text-xs font-semibold md:text-base">{zone.name}</span>
                  <span className="block font-mono text-xs text-muted-foreground">
                    {zone.range}
                  </span>
                </dt>
                <dd
                  className={cn(
                    "text-2xl font-semibold tracking-[-0.04em] tabular-nums md:text-stat",
                    countIn(zone.id) === 0 && "text-muted-foreground"
                  )}
                >
                  <span data-count={countIn(zone.id)}>{countIn(zone.id)}</span>
                  <span className="sr-only"> {proof.ideas}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="relative h-24 md:h-28">
            <div
              className="grid h-full overflow-hidden rounded-lg"
              style={{ gridTemplateColumns: zoneColumns }}
              aria-hidden="true"
            >
              {zones.map((zone) => (
                <span key={zone.id} className={zoneGround[zone.id]} />
              ))}
            </div>
            <ol className="absolute inset-0" aria-hidden="true">
              {ideas.map((idea, index) => (
                <li
                  key={idea.id}
                  className={cn("lp-dot", dotTone[idea.gate], index === 0 && "is-top")}
                  style={vars({
                    "--x": onScale(idea.composite),
                    "--n": landing.get(idea.id) ?? 0,
                    "--lane-narrow": lanesNarrow.get(idea.id) ?? 0,
                    "--lane-wide": lanesWide.get(idea.id) ?? 0,
                  })}
                />
              ))}
            </ol>
          </div>
          <div
            className="relative mt-2 h-4 font-mono text-xs text-muted-foreground"
            aria-hidden="true"
          >
            {scale.ticks.map((tick, index) => (
              <span
                key={tick}
                className={cn("absolute top-0", index > 0 && "-translate-x-1/2")}
                style={{ left: `${onScale(tick) * 100}%` }}
              >
                {tick}
              </span>
            ))}
          </div>
          {/* The same ten ideas as text, for people who do not see the board. */}
          <div className="sr-only">
            <p>{proof.boardLabel}</p>
            <ol>
              {ideas.map((idea) => (
                <li key={idea.id}>
                  {idea.id} {idea.name}: {idea.composite.toFixed(2)},{" "}
                  {zones.find((zone) => zone.id === idea.gate)?.name}
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-[auto_1fr] md:items-end md:gap-16">
            <p className="lp-board__top flex items-center gap-4">
              <span
                className="ml-1 size-3 shrink-0 rounded-pill bg-accent ring-2 ring-accent ring-offset-2 ring-offset-background"
                aria-hidden="true"
              />
              <span>
                <span className="block text-xs text-muted-foreground">{proof.topLabel}</span>
                <span className="block font-semibold">{proof.top}</span>
              </span>
            </p>
            <blockquote className="lp-board__quote md:text-right">
              <p className="text-xl font-semibold tracking-[-0.02em]">{proof.quote}</p>
              <p className="mt-2 font-mono text-xs text-muted-foreground">{proof.quoteSource}</p>
            </blockquote>
          </div>
        </figure>
      </div>
    </section>
  );
}

// ---------- FAQ: native details, closed on load, readable without JavaScript ----------
function Faq() {
  const { faq } = home;
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-background">
      <div className="mx-auto grid max-w-page gap-8 px-5 pb-16 lg:grid-cols-[1fr_1.8fr] lg:gap-16 lg:pb-20">
        <h2 id="faq-title" data-reveal className={sectionTitle}>
          {faq.title}
        </h2>
        <div data-reveal className="border-t border-border">
          {faq.entries.map((entry) => (
            <details key={entry.question} className="border-b border-border">
              <summary className="flex min-h-16 items-center justify-between gap-6 rounded-sm py-4 text-lg font-semibold hover:text-accent">
                <span>{entry.question}</span>
                <Plus
                  className="lp-faq-icon size-5 shrink-0 text-accent"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </summary>
              <p className="lp-answer max-w-text pb-6 text-muted-foreground">{entry.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Closing call to action: better to know now ----------
function FinalCta() {
  const { finalCta } = home;
  return (
    <section
      id="final-cta"
      aria-labelledby="final-title"
      className="relative z-10 -mb-7 rounded-b-xl bg-background"
    >
      <div className="mx-auto max-w-page px-5 pb-16 lg:pb-20">
        <div
          data-reveal
          className="on-brand grid items-center gap-8 rounded-xl p-6 md:gap-10 md:p-10 lg:grid-cols-2 lg:gap-16"
        >
          <div>
            <h2
              id="final-title"
              className="text-[2rem] leading-[1.1] tracking-[-0.025em] md:text-[2.75rem] md:leading-[1.08]"
            >
              {finalCta.title}
            </h2>
            <p className="mt-4 text-muted-foreground md:mt-5 md:text-lg">{finalCta.body}</p>
            <Cta label={finalCta.cta} variant="inverse" className="mt-8" />
          </div>
          {/* Decorative: the backlog, sorted. */}
          <div className="lp-settle rounded-lg">
            <Image
              src="/landing/final-sorted.webp"
              width={1280}
              height={720}
              alt=""
              sizes="(min-width: 1024px) 488px, 100vw"
              className="aspect-video w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Problem />
      <HowItWorks />
      <Proof />
      <Faq />
      <FinalCta />
    </>
  );
}
