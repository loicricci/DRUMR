import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Box,
  ChevronRight,
  Database,
  FileText,
  FlaskConical,
  GitBranch,
  Github,
  Hourglass,
  Layers,
  Lightbulb,
  Minus,
  Plus,
  Radar,
  Rocket,
  Scale,
  ShieldCheck,
  Terminal,
  TrendingUp,
  UserCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BrandImage, type BrandRender } from "@/components/site/brand-image";
import { CopyButton } from "@/components/site/copy-button";
import { ExternalLink } from "@/components/site/external-link";
import { SectionHeading } from "@/components/site/section-heading";
import {
  agentCount,
  agentGroups,
  agentsIn,
  faq,
  gates,
  governance,
  methodParagraph,
  repoLabel,
  repoUrl,
  sampleRun,
  SITE_DESCRIPTION,
  startSteps,
  totalAgents,
  type AgentIcon,
  type GateId,
} from "@/lib/content";
import { gateTone } from "@/lib/gate-tone";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: { absolute: "DrumR: evidence, not conviction" },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
};

const section = "mx-auto max-w-page px-5 py-24 lg:py-36";

const agentIcons: Record<AgentIcon, LucideIcon> = {
  lightbulb: Lightbulb,
  radar: Radar,
  flask: FlaskConical,
  users: Users,
  database: Database,
  box: Box,
  "user-check": UserCheck,
  layers: Layers,
  rocket: Rocket,
  activity: Activity,
  "file-text": FileText,
  scale: Scale,
};

const gateRender: Record<GateId, BrandRender> = {
  idea: "stage-idea",
  psf: "stage-psf",
  pmf: "stage-pmf",
};

// Bar heights of the hero diagram: the evidence grows gate after gate (UXD-05).
const barHeight: Record<GateId, string> = {
  idea: "h-16 lg:h-20",
  psf: "h-28 lg:h-36",
  pmf: "h-40 lg:h-52",
};

const plural = (count: number, word: string) =>
  `${count} ${word}${count === 1 ? "" : "s"}`;

export default function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <WhatYouGet />
      <Agents />
      <GetStarted />
      <Faq />
      <ClosingCta />
    </>
  );
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="on-dark panel-glow">
      <div className="mx-auto grid max-w-page items-center gap-14 px-5 pt-12 pb-20 lg:grid-cols-[1.2fr_0.9fr] lg:gap-12 lg:pt-14 lg:pb-20 [&>*]:min-w-0">
        <div>
          <Badge className="py-1.5 text-sm">
            <Terminal className="size-4" aria-hidden="true" />
            Open source kits for Claude Code
          </Badge>

          <h1
            id="hero-title"
            className="mt-6 text-mobile-display tracking-[-0.03em] md:text-4xl"
          >
            <span className="block text-accent">Evidence,</span>
            <span className="block">not conviction.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            DrumR is three free Claude Code kits that take founders, product
            teams and innovation leads from an idea to product-market fit, one
            gate at a time.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild>
              <a href="#kits">
                Get the kits
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="#how-it-works">
                <ArrowDown aria-hidden="true" />
                How it works
              </a>
            </Button>
          </div>

          <div className="mt-8 max-w-xl rounded-lg border border-border bg-surface">
            <p className="border-b border-border px-4 py-3 text-xs font-semibold text-muted-foreground">
              Start in two steps
            </p>
            <ol className="divide-y divide-border">
              {startSteps.map((step, index) => (
                <li key={step.text} className="flex items-center gap-3 px-4 py-3">
                  <span
                    className="font-mono text-sm text-accent"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  <span className="sr-only">
                    Step {index + 1}: {step.label}.
                  </span>
                  <code className="min-w-0 flex-1 font-mono text-sm [overflow-wrap:anywhere] text-foreground">
                    {step.text}
                  </code>
                  <CopyButton text={step.text} label={step.text} />
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 flex flex-wrap items-end gap-x-10 gap-y-4">
            <p className="flex items-baseline gap-2">
              <span className="text-stat font-semibold tracking-[-0.03em]">
                {gates.length}
              </span>
              <span className="text-base text-muted-foreground">gates</span>
            </p>
            <p className="flex items-baseline gap-2">
              <span className="text-stat font-semibold tracking-[-0.03em]">
                {totalAgents}
              </span>
              <span className="text-base text-muted-foreground">agents</span>
            </p>
            <p className="max-w-52 pb-2 text-sm text-muted-foreground">
              Free and open source. Runs locally with Claude Code.
            </p>
          </div>
        </div>

        <GatesDiagram />
      </div>
    </section>
  );
}

// The site's only gates diagram (FR-017, FR-018). Every label is real text and
// is readable at rest. The bars grow once on load (UXD-17 M2).
function GatesDiagram() {
  return (
    <figure
      aria-labelledby="diagram-title"
      className="overflow-hidden rounded-xl border border-border bg-surface"
    >
      <BrandImage
        name="hero-orbit"
        sizes="(min-width: 1024px) 440px, 100vw"
        priority
        className="h-36 w-full opacity-90 lg:h-40"
      />
      <div className="p-5 lg:p-7">
        <div className="flex items-center justify-between gap-4">
          <p id="diagram-title" className="text-sm font-semibold">
            The three gates
          </p>
          <p className="flex items-center gap-1.5 text-xs font-semibold text-accent">
            Evidence grows
            <TrendingUp className="size-4" aria-hidden="true" />
          </p>
        </div>

        <ol className="mt-6 grid grid-cols-3 items-end gap-3">
          {gates.map((gate, index) => (
            <li key={gate.id} className="flex flex-col">
              <p className="text-xs text-muted-foreground">Gate {gate.step}</p>
              <p
                className={cn(
                  "mt-1 text-xl font-semibold tracking-[-0.02em] lg:text-2xl",
                  gateTone[gate.id].text
                )}
              >
                {gate.label}
              </p>
              <p
                className={cn(
                  "text-lg font-semibold lg:text-xl",
                  gateTone[gate.id].text
                )}
              >
                {plural(agentCount(gate.id), "agent")}
              </p>
              <p className="mt-1 text-sm text-foreground">
                {gate.shortQuestion}
              </p>
              <div
                aria-hidden="true"
                style={{ animationDelay: `${index * 120}ms` }}
                className={cn(
                  "mt-3 origin-bottom animate-grow rounded-t-md bg-linear-to-b to-transparent",
                  gateTone[gate.id].bar,
                  barHeight[gate.id]
                )}
              />
            </li>
          ))}
        </ol>

        <p className="mt-3 flex items-center justify-between gap-3 rounded-md border border-dashed border-gate-governance px-4 py-3 text-sm">
          <span className="flex items-center gap-2 font-semibold">
            <ShieldCheck
              className="size-4 shrink-0 text-gate-governance"
              aria-hidden="true"
            />
            Governance across all three gates
          </span>
          <span className="shrink-0 text-muted-foreground">
            {plural(agentCount("governance"), "agent")}
          </span>
        </p>
        <figcaption className="mt-4 text-xs text-muted-foreground">
          The green deepens as the evidence grows.
        </figcaption>
      </div>
    </figure>
  );
}

function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="bg-background">
      {/* Legacy anchors land here (FR-034). */}
      <span id="stages" />
      <span id="methodology" />
      <div id="how-it-works" className={section}>
        <SectionHeading
          id="how-title"
          eyebrow="How it works"
          title="Three gates. Each one asks for evidence."
          lead="You only move to the next gate when the evidence says so. A governance layer watches all three."
        />

        <ol
          aria-label="The journey"
          data-reveal
          className="mt-14 hidden items-center gap-4 md:flex"
        >
          {gates.map((gate, index) => (
            <li
              key={gate.id}
              className={cn(
                "flex items-center gap-4",
                index < gates.length - 1 && "flex-1"
              )}
            >
              <span
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-pill text-lg font-semibold text-background",
                  gateTone[gate.id].bg
                )}
              >
                {gate.step}
              </span>
              <span className="font-semibold">{gate.label}</span>
              {index < gates.length - 1 && (
                <>
                  <span
                    className={cn("h-px flex-1", gateTone[gate.id].bg)}
                    aria-hidden="true"
                  />
                  <ChevronRight
                    className={cn("-ml-5 size-4", gateTone[gate.id].text)}
                    aria-hidden="true"
                  />
                </>
              )}
            </li>
          ))}
        </ol>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {gates.map((gate, index) => (
            <article
              key={gate.id}
              data-reveal
              style={{ "--reveal-index": index } as React.CSSProperties}
              className="on-dark flex flex-col overflow-hidden rounded-xl"
            >
              <div className="relative">
                <BrandImage
                  name={gateRender[gate.id]}
                  sizes="(min-width: 1024px) 360px, 100vw"
                  className="h-48 w-full"
                />
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
                  <Badge>
                    Gate {gate.step} · {gate.label}
                  </Badge>
                  <span className="rounded-pill bg-background px-2.5 py-1 text-xs font-semibold">
                    {plural(agentCount(gate.id), "agent")}
                  </span>
                </div>
              </div>
              <div
                className={cn("h-1", gateTone[gate.id].bg)}
                aria-hidden="true"
              />
              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-xl tracking-[-0.015em]">{gate.name}</h3>
                <p className="mt-4 text-lg font-semibold text-accent">
                  {gate.question}
                </p>
                <p className="mt-5 text-xs font-semibold text-muted-foreground">
                  To pass the gate
                </p>
                <p className="mt-1 text-sm">{gate.condition}</p>
                <ul className="mt-5 flex-1 space-y-1.5 text-sm">
                  {agentsIn(gate.id).map((agent) => (
                    <li key={agent.name} className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          "size-2 shrink-0 rounded-pill",
                          gateTone[gate.id].bg
                        )}
                        aria-hidden="true"
                      />
                      {agent.name}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 flex items-center gap-2 border-t border-border pt-5 font-mono text-sm text-accent">
                  {gate.kit.available ? (
                    <Terminal className="size-4" aria-hidden="true" />
                  ) : (
                    <Hourglass className="size-4" aria-hidden="true" />
                  )}
                  {gate.kit.name} · {gate.kit.command ?? "coming soon"}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <article
            data-reveal
            className="grid overflow-hidden rounded-xl border border-dashed border-gate-governance bg-surface sm:grid-cols-[14rem_1fr]"
          >
            <div className="h-44 sm:h-full">
              <BrandImage
                name="governance-gate"
                sizes="(min-width: 640px) 224px, 100vw"
                className="light-only h-full w-full"
              />
              <BrandImage
                name="fleet-constellation"
                sizes="(min-width: 640px) 224px, 100vw"
                className="night-only h-full w-full"
              />
            </div>
            <div className="p-7">
              <div className="flex items-center justify-between gap-3">
                <Badge variant="secondary">Across all gates</Badge>
                <span className="text-sm text-muted-foreground">
                  {plural(agentCount("governance"), "agent")}
                </span>
              </div>
              <h3 className="mt-4 text-xl tracking-[-0.015em]">
                {governance.name}
              </h3>
              <p className="mt-3 text-lg font-semibold">{governance.question}</p>
              <p className="mt-3 text-sm text-muted-foreground">
                {governance.description}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {agentsIn("governance").map((agent) => (
                  <li key={agent.name}>
                    <Badge variant="secondary" className="bg-background text-sm">
                      <ShieldCheck
                        className="size-3.5 text-gate-governance"
                        aria-hidden="true"
                      />
                      {agent.name}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article data-reveal className="rounded-xl bg-brand-soft p-7">
            <div className="flex items-center gap-4">
              <div className="size-16 shrink-0 overflow-hidden rounded-md">
                <BrandImage
                  name="method-loop"
                  sizes="64px"
                  className="light-only h-full w-full"
                />
                <BrandImage
                  name="hero-orbit"
                  sizes="64px"
                  className="night-only h-full w-full"
                />
              </div>
              <h3 className="text-xl tracking-[-0.015em]">
                One loop, three proven methods
              </h3>
            </div>
            <p className="mt-5">{methodParagraph}</p>
            <Button asChild variant="link" size="link" className="mt-5">
              <Link href="/glossary">
                Learn the three gates
                <ChevronRight aria-hidden="true" />
              </Link>
            </Button>
          </article>
        </div>
      </div>
    </section>
  );
}

function ScoreDial({
  label,
  value,
  scale,
}: {
  label: string;
  value: number;
  scale: number;
}) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className="flex flex-col items-center">
      <div className="relative size-28">
        <svg
          viewBox="0 0 120 120"
          aria-hidden="true"
          className="size-full -rotate-90"
        >
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            strokeWidth="6"
            className="stroke-border"
          />
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            strokeWidth="6"
            strokeLinecap="round"
            className="dial-arc stroke-accent"
            style={
              {
                "--dial-length": (circumference * value) / scale,
              } as React.CSSProperties
            }
          />
        </svg>
        <p className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            data-count={value}
            className="text-2xl font-semibold tracking-[-0.02em]"
          >
            {value}
          </span>
          <span className="text-sm text-muted-foreground">/ {scale}</span>
        </p>
      </div>
      <p className="mt-3 text-base font-semibold">{label}</p>
    </div>
  );
}

// One real Ideation Kit run, rendered as text and vector only (FR-021 to FR-024).
function WhatYouGet() {
  const ideationRepo = gates[0].kit.repo ?? "";
  const { top } = sampleRun;
  return (
    <section
      id="what-you-get"
      aria-labelledby="get-title"
      className="on-dark panel-glow"
    >
      <div className={section}>
        <SectionHeading
          id="get-title"
          eyebrow="What you get"
          title="A real run, start to finish."
          lead="This is the output of one real Ideation Kit run, taken from the kit's repo. It is text, so you can select and copy it."
        >
          <ExternalLink
            href={repoUrl(ideationRepo)}
            className="mt-4 inline-flex min-h-6 items-center gap-1.5 rounded-sm font-semibold text-accent underline-offset-4 hover:underline"
          >
            Open the Ideation Kit on GitHub
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </ExternalLink>
        </SectionHeading>

        <div className="mt-14 grid items-start gap-6 lg:grid-cols-[1.25fr_1fr]">
          <div data-reveal className="rounded-xl border border-border bg-surface">
            <p className="border-b border-border px-6 py-4 text-sm font-semibold text-muted-foreground">
              Run {sampleRun.id}
            </p>
            <div className="space-y-5 p-6 font-mono text-sm">
              <p>
                <span className="text-muted-foreground" aria-hidden="true">
                  &gt;{" "}
                </span>
                <span className="text-accent">{sampleRun.command}</span>
              </p>
              <ol className="space-y-4">
                {sampleRun.steps.map((step) => (
                  <li key={step.agent}>
                    <p className="text-muted-foreground">{step.agent}</p>
                    <p className="mt-1 pl-4">
                      <span className="text-accent" aria-hidden="true">
                        ✓{" "}
                      </span>
                      {step.does}
                    </p>
                    <p className="pl-4 break-all text-accent">
                      <span aria-hidden="true">→ </span>
                      {sampleRun.folder}
                      {step.output}
                    </p>
                  </li>
                ))}
              </ol>
              <p className="border-t border-border pt-5">
                Result: {sampleRun.result}
              </p>
            </div>
          </div>

          <div
            data-reveal
            style={{ "--reveal-index": 1 } as React.CSSProperties}
            className="rounded-xl border border-border bg-muted p-7 shadow-raise lg:mt-16"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                <FileText className="size-4" aria-hidden="true" />
                Scorecard · {top.rank}
              </p>
              <Badge variant="solid">Gate decision: {top.gate}</Badge>
            </div>
            <h3 className="mt-5 text-xl tracking-[-0.015em]">
              {top.id} · {top.title}
            </h3>
            <p className="mt-3 text-muted-foreground">{top.summary}</p>

            <p className="mt-7 text-sm font-semibold text-muted-foreground">
              Gate scores
            </p>
            <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {top.scores.map((score) => (
                <ScoreDial key={score.label} {...score} />
              ))}
            </div>
            <p className="mt-7 border-t border-border pt-5 text-sm">
              Composite score:{" "}
              <strong className="font-semibold">
                {top.composite.toFixed(2)} / 10
              </strong>
              . {sampleRun.thresholds}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {sampleRun.headline}
            </p>
          </div>
        </div>

        {/* Report photo band (UXD-23). Decorative. Replace the file before launch (UXD-24). */}
        <figure data-reveal className="mt-16">
          <Image
            src="/sections/report-drumr-v2.jpg"
            alt=""
            width={1536}
            height={1024}
            sizes="(min-width: 1120px) 1120px, 100vw"
            className="aspect-[4/3] w-full rounded-xl border border-border object-cover sm:aspect-[2/1]"
          />
          <figcaption className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <span className="text-lg font-semibold">
              Your report, ready to share with your team.
            </span>
            <span className="text-muted-foreground">
              Run /report to get a print-ready summary in your run folder.
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Agents() {
  return (
    <section id="agents" aria-labelledby="agents-title" className="bg-background">
      <div className={section}>
        <SectionHeading
          id="agents-title"
          eyebrow="The agents"
          title="Twelve agents, grouped by gate."
          lead="Each agent does one job. Here is what each one does, in one sentence."
        />

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[20rem_1fr] lg:gap-14">
          <div data-reveal className="on-dark overflow-hidden rounded-xl">
            <BrandImage
              name="fleet-constellation"
              sizes="(min-width: 1024px) 320px, 100vw"
              className="h-56 w-full lg:h-72"
            />
            <div className="p-7">
              <p className="flex items-end gap-3">
                <span className="text-4xl leading-none font-semibold tracking-[-0.03em] text-accent">
                  {totalAgents}
                </span>
                <span className="pb-1 font-semibold">
                  agents, one
                  <br />
                  job each
                </span>
              </p>
              <dl className="mt-6 space-y-3 text-sm">
                {agentGroups.map((group) => {
                  const count = agentCount(group.id);
                  return (
                    <div
                      key={group.id}
                      className="grid grid-cols-[6rem_1fr_1.5rem] items-center gap-3"
                    >
                      <dt className="font-semibold">{group.label}</dt>
                      <dd className="contents">
                        <span
                          className="h-2 rounded-pill bg-muted"
                          aria-hidden="true"
                        >
                          <span
                            className={cn(
                              "block h-full rounded-pill",
                              gateTone[group.id].bg
                            )}
                            style={{ width: `${(count / 4) * 100}%` }}
                          />
                        </span>
                        <span className="text-right font-semibold">{count}</span>
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>

          <div className="divide-y divide-border">
            {agentGroups.map((group) => (
              <section
                key={group.id}
                data-reveal
                aria-labelledby={`agents-${group.id}`}
                className="py-9 first:pt-0 last:pb-0"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span
                    className={cn("h-7 w-1 rounded-pill", gateTone[group.id].bg)}
                    aria-hidden="true"
                  />
                  <h3
                    id={`agents-${group.id}`}
                    className="text-xl tracking-[-0.015em]"
                  >
                    {group.label}
                  </h3>
                  <p className="text-sm font-semibold text-muted-foreground">
                    {plural(agentCount(group.id), "agent")} · {group.kitLabel}
                  </p>
                  {group.comingSoon && (
                    <Badge variant="secondary">Coming soon</Badge>
                  )}
                </div>
                <ul className="mt-6 grid gap-x-10 gap-y-7 sm:grid-cols-2">
                  {agentsIn(group.id).map((agent) => {
                    const Icon = agentIcons[agent.icon];
                    return (
                      <li key={agent.name} className="flex gap-4">
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-brand-soft text-accent">
                          <Icon
                            className="size-5"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </span>
                        <div>
                          <h4 className="text-lg">{agent.name}</h4>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {agent.description}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function GetStarted() {
  return (
    <section id="kits" aria-labelledby="kits-title" className="on-brand">
      <div className={section}>
        <SectionHeading
          id="kits-title"
          eyebrow="Get started"
          title="Three kits. One for each gate."
          lead="Each kit is a GitHub repo. Clone it, open it in Claude Code and run one command. No account, no sign-up."
          className="[&_p]:text-foreground"
        />

        <ol className="mt-14 grid gap-6 lg:grid-cols-3">
          {gates.map((gate, index) => {
            const { kit } = gate;
            const body = (
              <>
                <span className="flex items-center justify-between gap-3">
                  <span
                    className="text-stat font-semibold tracking-[-0.03em] text-accent"
                    aria-hidden="true"
                  >
                    {String(gate.step).padStart(2, "0")}
                  </span>
                  <Badge>
                    Gate {gate.step} · {gate.label}
                  </Badge>
                </span>
                <span className="mt-6 block text-xl font-semibold tracking-[-0.015em]">
                  {kit.name}
                </span>
                <span className="mt-2 block text-sm text-muted-foreground">
                  {kit.purpose}
                </span>
                <span className="mt-6 flex items-center gap-3 rounded-md bg-muted px-5 py-4 font-mono text-xl">
                  {kit.command ? (
                    <>
                      <ChevronRight
                        className="size-5 text-muted-foreground"
                        aria-hidden="true"
                      />
                      <span className="text-accent">{kit.command}</span>
                    </>
                  ) : (
                    <>
                      <Hourglass className="size-5" aria-hidden="true" />
                      Coming soon
                    </>
                  )}
                </span>
                {kit.repo ? (
                  <>
                    <span className="mt-5 flex items-center gap-2 font-mono text-sm break-all">
                      <Github className="size-4 shrink-0" aria-hidden="true" />
                      {repoLabel(kit.repo)}
                    </span>
                    <span className="mt-6 flex h-12 items-center justify-center gap-2 rounded-pill bg-cta font-semibold text-cta-foreground">
                      Open on GitHub
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                  </>
                ) : (
                  <span className="mt-5 flex items-start gap-2 text-sm">
                    <GitBranch
                      className="mt-0.5 size-4 shrink-0"
                      aria-hidden="true"
                    />
                    No repository yet. It ships when it is ready.
                  </span>
                )}
              </>
            );
            return (
              <li
                key={gate.id}
                data-reveal
                style={{ "--reveal-index": index } as React.CSSProperties}
                className="flex"
              >
                {kit.repo ? (
                  <ExternalLink
                    href={repoUrl(kit.repo)}
                    className="lift lift-tile flex w-full flex-col rounded-xl bg-surface p-7"
                  >
                    {body}
                  </ExternalLink>
                ) : (
                  <div className="flex w-full flex-col rounded-xl border border-dashed border-foreground p-7">
                    {body}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-background">
      <div
        className={cn(section, "grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20")}
      >
        <div data-reveal>
          <p className="text-lg font-semibold text-accent">FAQ</p>
          <h2
            id="faq-title"
            className="mt-3 text-2xl tracking-[-0.025em] md:text-3xl"
          >
            Questions, answered.
          </h2>
          <div className="mt-8 rounded-lg bg-brand-soft p-6">
            <BookOpen className="size-6 text-accent" aria-hidden="true" />
            <p className="mt-3 text-sm">
              New to PSF and PMF? The three gates page explains each one in
              plain words.
            </p>
            <Button asChild variant="link" size="link" className="mt-3">
              <Link href="/glossary">
                Learn the three gates
                <ChevronRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Native disclosures: every answer works without JavaScript (FR-032, UXD-08). */}
        <div data-reveal className="border-t border-border">
          {faq.map((entry, index) => (
            <details
              key={entry.question}
              open={index === 0}
              className="group border-b border-border"
            >
              <summary className="flex items-center justify-between gap-6 rounded-sm py-6 text-lg font-semibold">
                {entry.question}
                <Plus
                  className="size-5 shrink-0 text-accent group-open:hidden"
                  aria-hidden="true"
                />
                <Minus
                  className="hidden size-5 shrink-0 text-accent group-open:block"
                  aria-hidden="true"
                />
              </summary>
              <div className="pb-6 text-muted-foreground">
                <p>{entry.answer}</p>
                {entry.link && (
                  <Button asChild variant="link" size="link" className="mt-3">
                    <Link href={entry.link.href}>
                      {entry.link.label}
                      <ChevronRight aria-hidden="true" />
                    </Link>
                  </Button>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function ClosingCta() {
  const command = gates[0].kit.command ?? "";
  return (
    <section aria-labelledby="closing-title" className="on-dark panel-glow">
      <div
        data-reveal
        className="mx-auto flex max-w-page flex-col items-center px-5 py-24 text-center lg:py-32"
      >
        <BrandImage
          name="hero-orbit"
          sizes="320px"
          className="h-40 w-80 max-w-full rounded-xl"
        />
        <h2
          id="closing-title"
          className="mt-8 max-w-2xl text-2xl tracking-[-0.025em] md:text-3xl"
        >
          Your next idea deserves evidence.
        </h2>
        <p className="mt-5 text-lg text-muted-foreground">
          Clone the Ideation Kit, open it in Claude Code and run {command}.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
          <Button asChild>
            <a href="#kits">
              Get the kits
              <ArrowRight aria-hidden="true" />
            </a>
          </Button>
          <p className="flex items-center gap-3 rounded-pill border border-border bg-surface py-1.5 pr-1.5 pl-5">
            <code className="font-mono text-base text-accent">{command}</code>
            <CopyButton text={command} label={command} />
          </p>
        </div>
      </div>
    </section>
  );
}
