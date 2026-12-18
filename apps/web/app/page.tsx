import { Fragment, type CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  Clock,
  FileText,
  Link2,
  RotateCcw,
} from "lucide-react";
import { CopyButton } from "@/components/site/copy-button";
import { ExternalLink } from "@/components/site/external-link";
import { LandingMotion } from "@/components/site/landing-motion";
import { StepTabs } from "@/components/site/step-tabs";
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
} from "@/lib/content";
import { cn } from "@/lib/utils";
import "./landing.css";

// The landing page (specs/005-landing): hero, problem, how-it-works, proof, faq,
// final-cta, then the shared footer (FR-001). Copy comes from lib/content.ts,
// styles and motion from ./landing.css.

export const metadata: Metadata = {
  title: { absolute: SITE_TITLE },
  description: SITE_DESCRIPTION,
  // English only, at one URL (PB-09).
  alternates: { canonical: "/", languages: { en: "/", "x-default": "/" } },
};

// schema.org data: the site and the two available kits as free software, with
// no rating, review or count (PB-10, FR-021).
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

const { top, finding, scale } = sampleRun;
const vars = (values: Record<string, string | number>) => values as CSSProperties;
/** Position of a score on the fixed scale, from 0 to 1. */
const onScale = (score: number) => (score - scale.min) / (scale.max - scale.min);

// Ideas with near scores stack in lanes so no dot hides another. This is the
// lane of each dot at the desktop width; the page recomputes it in the browser.
const NEAR = 0.11;
const dotLanes = (() => {
  const placed: { score: number; lane: number }[] = [];
  const lanes = new Map<string, number>();
  [...sampleRun.ideas]
    .sort((a, b) => a.composite - b.composite)
    .forEach((idea) => {
      let lane = 0;
      while (
        placed.some(
          (other) => other.lane === lane && Math.abs(other.score - idea.composite) < NEAR
        )
      )
        lane++;
      placed.push({ score: idea.composite, lane });
      lanes.set(idea.id, lane);
    });
  return lanes;
})();

function Cta({ label }: { label: string }) {
  return (
    <ExternalLink href={IDEATION_REPO_URL} className="lp-cta">
      <span>{label}</span>
      <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
    </ExternalLink>
  );
}

// The two start commands, each with a Copy button (FR-026).
function Terminal({ variant }: { variant: "hero" | "final" }) {
  const hero = variant === "hero";
  return (
    <div className={cn("lp-term", !hero && "lp-term--final lp-rv")}>
      <ol className="lp-term__body">
        {home.hero.steps.map((step, index) => (
          <li
            key={step.text}
            className={cn(
              "lp-term__row",
              index === 0 && "lp-term__row--clone",
              hero && index === 1 && "lp-term__row--run"
            )}
          >
            {hero && <span className="lp-term__label">{step.label}</span>}
            <span className="lp-term__line">
              <ChevronRight
                className="lp-term__prompt"
                size={12}
                strokeWidth={2.6}
                aria-hidden="true"
              />
              <code className="lp-term__cmd">
                {step.parts[0]}
                {step.parts[1] && (
                  <>
                    <wbr />
                    <span className="lp-term__path">{step.parts[1]}</span>
                  </>
                )}
              </code>
              {hero && index === 1 && <span className="lp-term__caret" aria-hidden="true" />}
            </span>
            <CopyButton
              text={step.text}
              label={step.text}
              className="lp-copy"
              bare={{ idle: home.hero.copy, done: home.hero.copied }}
            />
          </li>
        ))}
      </ol>
    </div>
  );
}

function Composite({ className }: { className: string }) {
  return (
    <div className={className}>
      <p className="lp-composite">
        <span className="lp-composite__num">{top.composite}</span>
      </p>
      <p className="lp-composite__label">{top.compositeLabel}</p>
    </div>
  );
}

// The three dials of the top idea: desirability, viability, feasibility, out of 10.
function Rings() {
  return (
    <ul className="lp-rings">
      {top.scores.map((score) => (
        <li key={score.label} className="lp-ring" style={vars({ "--v": score.value * 10 })}>
          <svg viewBox="0 0 64 64" className="lp-ring__base-svg" aria-hidden="true">
            <circle cx="32" cy="32" r="28" pathLength="100" className="lp-ring__base" />
          </svg>
          <svg viewBox="0 0 64 64" className="lp-ring__svg" aria-hidden="true">
            <circle cx="32" cy="32" r="28" pathLength="100" className="lp-ring__arc" />
          </svg>
          <p className="lp-ring__text">
            <span className="lp-ring__label">{score.label}</span>{" "}
            <span className="lp-ring__num">{score.value}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}

function Sum({ className }: { className: string }) {
  return (
    <p className={className}>
      <code>{top.sum}</code> = <strong>{top.composite}</strong>
    </p>
  );
}

// The source of a claim, as the run wrote it. Shown as text: the page links
// only to the kit, the glossary and the legal pages.
function Source({ as: Tag = "p", className, icon }: { as?: "p" | "figcaption"; className: string; icon: number }) {
  return (
    <Tag className={className}>
      <Link2 className="lp-src__icon" size={icon} strokeWidth={1.8} aria-hidden="true" />
      <span className="lp-src__k">{finding.sourceLabel}</span>{" "}
      <span className="lp-src__url">{finding.source}</span>
    </Tag>
  );
}

// ---------- Hero: what DrumR is, and one run from command to decision (M-01) ----------
function Hero() {
  const { hero } = home;
  return (
    <section id="hero" data-section="hero" aria-labelledby="hero-title" className="lp-hero on-dark">
      <div className="lp-wrap">
        <div className="lp-hero__intro">
          <div className="lp-hero__text">
            <h1 id="hero-title" className="lp-hero__title">
              {hero.title[0]} <span className="lp-hero__accent">{hero.title[1]}</span>
            </h1>
            <p className="lp-hero__sub">{hero.sub}</p>
          </div>
          {/* Slot hero-backlog: decorative still, a stand-in until its media is approved. */}
          <figure className="lp-hero__media" data-slot="hero-backlog">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/landing/hero-backlog.webp"
              alt=""
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
            />
          </figure>
          <div className="lp-hero__action">
            <Cta label={hero.cta} />
            <div className="lp-hero__notes">
              <p className="lp-hero__time">
                <Clock size={20} strokeWidth={1.8} aria-hidden="true" />
                <span>{hero.noteTime}</span>
              </p>
              <p className="lp-note">{hero.noteFree}</p>
            </div>
          </div>
        </div>

        <div className="lp-run" data-motion="M-01">
          <div className="lp-run__start">
            <Terminal variant="hero" />
            {/* The run line: from /ideate past the four files the run writes, into the scorecard. */}
            <div className="lp-wire">
              <ol className="lp-wire__stops">
                {sampleRun.files.map((file, index) => {
                  const last = index === sampleRun.files.length - 1;
                  return (
                    <li key={file} className={cn("lp-wire__stop", last && "lp-wire__stop--last")}>
                      <span className="lp-wire__node" aria-hidden="true" />
                      <code className="lp-wire__file">{file}</code>
                      {last && (
                        <span className="lp-wire__tail" aria-hidden="true">
                          <span className="lp-wire__tail-lit" />
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
              <span className="lp-wire__lit" aria-hidden="true">
                <span className="lp-wire__lit-in">
                  <span className="lp-wire__line" />
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
              </span>
            </div>
          </div>

          {/* The run's rank-1 card, from its scorecard.md. */}
          <figure className="lp-card">
            <div className="lp-card__head">
              <div className="lp-card__meta">
                <span className="lp-card__id">{top.id}</span>
                <span className="lp-card__rank">{top.rank}</span>
              </div>
              <span className="lp-pill">{top.gate}</span>
            </div>
            <p className="lp-card__title">{top.title}</p>
            <div className="lp-card__scores">
              <Composite className="lp-card__composite" />
              <Rings />
            </div>
            <Sum className="lp-card__sum" />
          </figure>
        </div>
      </div>
    </section>
  );
}

// ---------- Problem: choosing on a feeling against choosing on research (M-03) ----------
function Problem() {
  const { problem } = home;
  return (
    <section id="problem" data-section="problem" aria-labelledby="problem-title" className="lp-problem">
      <div className="lp-wrap lp-problem__in" data-lp-reveal data-motion="M-03">
        <div className="lp-problem__text">
          <h2 id="problem-title" className="lp-h2 lp-problem__title">
            <span className="lp-problem__t1 lp-rv">{problem.title[0]}</span>{" "}
            <span className="lp-problem__t2 lp-rv">{problem.title[1]}</span>
          </h2>
        </div>
        <div className="lp-paths">
          <div className="lp-path lp-path--feeling">
            <span className="lp-path__track" aria-hidden="true" />
            <p className="lp-pains">
              {problem.pains.map((pain, index) => (
                <Fragment key={pain}>
                  {index > 0 && " "}
                  <span className="lp-pain lp-rv">{pain}</span>
                </Fragment>
              ))}
            </p>
            <span className="lp-path__end lp-path__end--loop lp-rv" aria-hidden="true">
              <RotateCcw size={28} strokeWidth={2.2} />
            </span>
          </div>
          <div className="lp-path lp-path--research on-dark">
            <span className="lp-path__track" aria-hidden="true" />
            <div className="lp-pstep lp-rv">
              <code className="lp-pstep__file">{sampleRun.files[2]}</code>
              <p className="lp-pstep__line">{finding.line}</p>
              <Source className="lp-src" icon={14} />
            </div>
            <div className="lp-pstep lp-rv">
              <code className="lp-pstep__file">{sampleRun.files[3]}</code>
              <Sum className="lp-pstep__line" />
            </div>
            <div className="lp-pstep lp-pstep--end lp-rv">
              <span className="lp-pill">{top.gate}</span>
            </div>
          </div>
        </div>
        <p className="lp-notfor lp-rv">{problem.notFor}</p>
      </div>
    </section>
  );
}

// ---------- How it works: four steps of one run, each opens the file it writes (I-01, M-04) ----------
function Pane({
  file,
  count,
  lines = false,
  children,
}: {
  file: string;
  count: string;
  lines?: boolean;
  children: React.ReactNode;
}) {
  return (
    <>
      <p className="lp-pane__tab">
        <code>{file}</code>
      </p>
      <div className="lp-pane__body">
        <div className={cn("lp-pane__main", lines && "lp-pane__main--lines")}>{children}</div>
      </div>
      <p className="lp-pane__foot">
        <span>{home.how.writtenBy}</span>
        <span className="lp-pane__count">{count}</span>
      </p>
    </>
  );
}

function HowItWorks() {
  const { how } = home;
  const [profileFile, , researchFile, scorecardFile] = sampleRun.files;
  const ideaHeading = <p className="lp-ln lp-ln--h">{`## ${top.id} ${top.title}`}</p>;

  const steps = how.steps.map((step, index) => ({
    // Research is the core step: open on load.
    lead: index === 1,
    body: (
      <>
        <span className="lp-stepbtn__title">{step.title}</span>
        <span className="lp-stepbtn__text">{step.text}</span>
        {index === 2 && <span className="lp-stepbtn__extra">{how.thresholds}</span>}
        {index === 3 && (
          <span className="lp-stepbtn__extra lp-stepbtn__files">
            {sampleRun.files.map((file, fileIndex) => (
              <span key={file}>
                {fileIndex > 0 && " · "}
                <code>{file}</code>
              </span>
            ))}
          </span>
        )}
      </>
    ),
  }));

  const panes = [
    <Pane key="profile" file={profileFile} count={how.steps[0].count} lines>
      {sampleRun.profile.map((line) =>
        "heading" in line ? (
          <p key={line.heading} className="lp-ln lp-ln--h">
            {line.heading}
          </p>
        ) : (
          <p key={line.key} className="lp-ln">
            <span className="lp-k">{line.key}</span> {line.value}
          </p>
        )
      )}
    </Pane>,
    <Pane key="research" file={researchFile} count={how.steps[1].count}>
      {ideaHeading}
      <figure className="lp-evi">
        <blockquote className="lp-evi__claim">
          <p>{finding.line}</p>
        </blockquote>
        <Source as="figcaption" className="lp-evi__src" icon={18} />
      </figure>
      <p className="lp-ln lp-ln--note lp-ln--split">
        <span>{finding.note}</span>
        <span className="lp-conf">{finding.confidence}</span>
      </p>
    </Pane>,
    <Pane key="scores" file={scorecardFile} count={how.steps[2].count}>
      {ideaHeading}
      <div className="lp-score">
        <Composite className="lp-card__composite" />
        <Rings />
      </div>
      <Sum className="lp-ln lp-ln--sum" />
      {/* The fixed scale with a marker at the composite. The thresholds are in the step's text. */}
      <div className="lp-mscale" aria-hidden="true">
        <span
          className="lp-mscale__mark"
          style={{ left: `${onScale(Number(top.composite)) * 100}%` }}
        >
          <b>{top.composite}</b>
        </span>
        <div className="lp-mscale__bar">
          <i />
          <i />
          <i />
        </div>
        <div className="lp-mscale__zones">
          {sampleRun.zones.map((zone) => (
            <span key={zone.id} className={cn(zone.id === "iterate" && "is-hit")}>
              {zone.name}
              <em>{zone.range}</em>
            </span>
          ))}
        </div>
      </div>
      <div className="lp-notes">
        {sampleRun.scoringNotes.map((note) => (
          <p key={note} className="lp-ln lp-ln--note">
            {note}
          </p>
        ))}
      </div>
    </Pane>,
    <Pane key="decision" file={scorecardFile} count={how.steps[3].count}>
      {ideaHeading}
      <div className="lp-verdict">
        <span className="lp-pill lp-pill--xl">{top.gate}</span>
        <Composite className="lp-verdict__score" />
      </div>
      <p className="lp-ln">
        <span className="lp-k">Gates:</span> {sampleRun.gatesLine}
      </p>
      <ul className="lp-tiles">
        {sampleRun.files.map((file) => (
          <li key={file} className="lp-tile">
            <FileText className="lp-tile__icon" size={20} strokeWidth={1.5} aria-hidden="true" />
            <span className="lp-tile__tick" aria-hidden="true">
              <Check size={12} strokeWidth={3} />
            </span>
            <code className="lp-tile__name">{file}</code>
          </li>
        ))}
      </ul>
    </Pane>,
  ];

  return (
    <section
      id="how-it-works"
      data-section="how-it-works"
      aria-labelledby="how-title"
      className="lp-how"
    >
      <div className="lp-wrap" data-lp-reveal data-motion="M-04">
        <h2 id="how-title" className="lp-h2 lp-how__title lp-rv">
          {how.title}
        </h2>
        <StepTabs label={how.tabsLabel} steps={steps} panes={panes} initial={1} />
        <p className="lp-scope lp-rv">
          <span>{how.scope}</span>{" "}
          <Link href={GLOSSARY_LINK.href} className="lp-textlink">
            <span>{how.glossary}</span>
            <ChevronRight size={14} strokeWidth={2.2} aria-hidden="true" />
          </Link>
        </p>
      </div>
    </section>
  );
}

// ---------- Proof: it can say no (M-02, replays each time it comes into view) ----------
function Proof() {
  const { proof } = home;
  return (
    <section id="proof" data-section="proof" aria-labelledby="proof-title" className="lp-proof">
      <div className="lp-wrap">
        <div className="lp-proof__head" data-lp-reveal>
          <h2 id="proof-title" className="lp-h2 lp-rv">
            {proof.title}
          </h2>
          <p className="lp-lead lp-rv">{proof.lead}</p>
        </div>

        <div className="lp-board on-dark" data-motion="M-02">
          <div className="lp-board__top">
            <code className="lp-board__file">{sampleRun.files[3]}</code>
          </div>

          <div className="lp-scale">
            <div className="lp-scale__zones" aria-hidden="true">
              {sampleRun.zones.map((zone) => (
                <span key={zone.id} className={`lp-zone lp-zone--${zone.id}`}>
                  <span className="lp-zone__name">{zone.name}</span>
                  <span className="lp-zone__range">{zone.range}</span>
                </span>
              ))}
            </div>
            <div className="lp-scale__field">
              {/* One dot per idea at its composite, in rank order. The result is stated in text below. */}
              <ol className="lp-dots" aria-hidden="true">
                {sampleRun.ideas.map((idea, index) => (
                  <li
                    key={idea.id}
                    className={cn("lp-dot", `is-${idea.gate}`, index === 0 && "is-top")}
                    data-x={onScale(idea.composite)}
                    style={vars({
                      "--s": idea.composite,
                      "--i": index,
                      "--lane": dotLanes.get(idea.id) ?? 0,
                    })}
                  />
                ))}
              </ol>
              <div className="lp-callout" style={vars({ "--s": top.composite })}>
                <p className="lp-callout__label">{proof.topLabel}</p>
                <p className="lp-callout__value">{proof.top}</p>
              </div>
            </div>
            <div className="lp-scale__axis" aria-hidden="true">
              {scale.ticks.map((tick) => (
                <span key={tick} style={vars({ "--s": tick })}>
                  {tick}
                </span>
              ))}
            </div>
          </div>

          <div className="lp-board__foot">
            <div className="lp-found">
              <code className="lp-found__file">{sampleRun.files[2]}</code>
              <p className="lp-found__line">{finding.line}</p>
              <Source className="lp-src" icon={14} />
            </div>
            <div className="lp-board__result">
              <p className="lp-board__label">{proof.resultLabel}</p>
              <p className="lp-board__value">{proof.result}</p>
              <p className="lp-board__weights">{proof.weights}</p>
            </div>
            <blockquote className="lp-quote">
              <p className="lp-quote__text">{proof.quote}</p>
              <p className="lp-quote__source">{proof.quoteSource}</p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- FAQ: native details, closed on load, readable without JavaScript (I-02, M-05) ----------
function Faq() {
  const { faq } = home;
  return (
    <section id="faq" data-section="faq" aria-labelledby="faq-title" className="lp-faq">
      <div className="lp-wrap lp-faq__in" data-lp-reveal data-motion="M-05">
        <h2 id="faq-title" className="lp-h2 lp-faq__title lp-rv">
          {faq.title}
        </h2>
        <div className="lp-faq__list">
          {faq.entries.map((entry) => (
            <details key={entry.question} className="lp-qa lp-rv">
              <summary className="lp-qa__q">
                <span>{entry.question}</span>
                <i className="lp-qa__icon" aria-hidden="true" />
              </summary>
              <p className="lp-qa__a">{entry.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- Final call to action: better to know now (M-06) ----------
function FinalCta() {
  const { finalCta } = home;
  return (
    <section
      id="final-cta"
      data-section="final-cta"
      aria-labelledby="final-title"
      className="lp-final"
    >
      <div className="lp-wrap">
        <div className="lp-final__panel" data-lp-reveal data-motion="M-06">
          <div className="lp-final__text">
            <h2 id="final-title" className="lp-final__title lp-rv">
              {finalCta.title}
            </h2>
            <p className="lp-final__body lp-rv">{finalCta.body}</p>
            <Terminal variant="final" />
            <div className="lp-final__action lp-rv">
              <Cta label={finalCta.cta} />
            </div>
          </div>
          {/* Slot final-sorted: decorative. A still stands in until the silent video is approved;
              the video then plays once in view, poster first, never looped (D-140, PB-06). */}
          <figure className="lp-final__media lp-rv" data-slot="final-sorted">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/landing/final-sorted.webp"
              alt=""
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="lp">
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
      <LandingMotion />
    </div>
  );
}
