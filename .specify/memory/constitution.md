<!--
Sync Impact Report
- Version change: 1.0.0 → 2.0.0 (MAJOR: Principles III and IV redefined for the rebrand in
  specs/002-drumr)
- Modified principles:
  I. Static, account-free website (observed) → I. Static, account-free website
     (ratified; no forms, accounts or analytics may be added, D-008)
  II. Content as typed data (observed) → II. Content as typed data, single source
     (agents, gates and kits defined once; brief ASSUMPTION)
  III. Token-driven editorial dark theme (observed) → III. Token-driven light brand system
     (REDEFINED: light only, new palette and gate tokens, brand guide; D-003, D-011, D-021, D-023)
  IV. Server-first, minimal client JavaScript (observed) → IV. Server-first, real imagery only
     (REDEFINED: decorative WebP and hero preload rule removed; no AI or stock imagery; real
     kit output as HTML/SVG; Lighthouse performance target; D-012, D-017, D-018)
  V. Accessible, honest presentation (observed) → V. Accessible, honest presentation
     (ratified; raised to WCAG 2.2 AA; honesty becomes MUST; D-006, D-007, D-018)
  VI. Plain, de-AI'd copy (observed) → unchanged except the PSF spelling rule (hyphen,
     D-006) and voice (D-010)
- Added sections: none
- Removed sections: none
- Development Workflow: the optimize:images step is retired or repurposed for share images
  (D-012, D-022); pre-launch WCAG and Lighthouse review added (D-007, D-018, D-019).
- Templates: plan/spec/tasks templates read this file at runtime; no template edits made.
- Follow-up TODOs: none. RATIFICATION_DATE kept at 2026-11-27.
-->

# DrumR Website Constitution

## Core Principles

### I. Static, account-free website

The DrumR website is a static Next.js site. It MUST NOT need a database, user accounts,
server-side secrets or environment variables to build and run (README.md, D-001). Every
visitor is anonymous. Conversion happens by linking out to the open source kit
repositories on GitHub, not by collecting data on the site. Forms, newsletters, accounts,
cookies and analytics MUST NOT be added (D-008).
**Rationale**: the product is the open source Claude Code kits. The site's job is to
explain them and send people to them ("No account, no sign-up. Everything runs on your
machine.").

### II. Content as typed data, single source

Page copy for repeated items (gates, agents, kits, FAQ entries, sample run, legal sections)
MUST live in typed module-level `const` arrays or records and be rendered with `.map()`.
Gates, agents and kits MUST be defined once, in a single content source used by every page
and diagram (specs/002-drumr). Kit links MUST be built from a single owner constant and
helper (`GITHUB_OWNER`, `repoUrl`). A section of a page is a local function component in
the same file (e.g. `Hero`, `Faq`). Reusable visuals and the shared header and footer live
in `components/<area>/kebab-case.tsx` as named exports.
**Rationale**: copy changes stay in one obvious place, and the "12 agents" story cannot drift
between pages (the agent lists were duplicated across three files in the baseline).

### III. Token-driven light brand system

The site uses one light theme only (D-011). Colours, type scale, spacing, radii and motion
durations MUST come from `@theme` tokens in `apps/web/app/globals.css` (D-021, D-023):
- an off-white base and an ink text colour
- exactly one brand accent
- one token colour per gate: Idea, PSF, PMF and Governance
- state colours (focus, error) as tokens

Raw hex values and Tailwind palette classes MUST NOT be used for brand or gate colours in
components. Every text and gate colour MUST meet WCAG AA contrast on the surfaces it is used
on, including on the accent (D-021). Fonts may change with the rebrand but MUST be
self-hosted through `next/font` (D-003). The brand guide and the design-token list
(D-023) are the reference for logo usage, palette, type scale, voice and imagery. Every page
and system state (404, error, loading) MUST use the shared header, footer and tokens (D-005).
**Rationale**: the rebrand (D-003) replaces the dark forest identity. Tokens keep the site and
the kits' READMEs on brand and remove the hard-coded stage colours of the baseline.

### IV. Server-first, real imagery only

Pages and sections MUST be React Server Components by default. `"use client"` is allowed
only for components that need browser interactivity (mobile menu, tabs or disclosures,
diagram interaction, error boundary). The site MUST NOT use AI-generated or stock imagery
(D-012). Visuals are limited to custom brand diagrams and real kit outputs. Kit outputs MUST
be rendered as HTML/SVG with selectable text, not as raster screenshots (D-017). Fonts MUST
load through `next/font`. Every page MUST score at least 90 for Lighthouse performance on
mobile (D-018).
**Rationale**: a marketing site lives or dies by first paint, and real output builds more
trust than decorative imagery.

### V. Accessible, honest presentation

Every page and state MUST meet WCAG 2.2 AA (D-007):
- visible focus styles on every interactive element
- full keyboard and touch parity; no content available only on hover
- `prefers-reduced-motion` stops all motion; nothing auto-cycles (D-016)
- no text smaller than 12 px
- a mobile menu below 768 px

Every page MUST score at least 95 for Lighthouse accessibility on mobile (D-018). Decorative
layers MUST be `aria-hidden`. Informational SVGs MUST carry `role="img"` and an accessible
name, or expose their content as text. External links MUST use
`target="_blank" rel="noopener noreferrer"`. Every page MUST declare `lang` and its own
`metadata` title, description and share image (D-022). Claims on the site (kit
availability, agent capabilities, integrations, legal statements) MUST reflect what the
kits actually do (D-006, D-014).
**Rationale**: the audience includes mobile and keyboard users, and trust is the condition
for the single GitHub conversion.

### VI. Plain, de-AI'd copy

Copy MUST be in English and use sentence-case headings. Sentences are short and
declarative, in a precise, technical and human voice (D-010). Em dashes MUST NOT appear in
prose (commit cecbad7). The stage vocabulary is fixed: Idea (Ideation), PSF
(Problem-Solution Fit, with a hyphen) and PMF (Product-Market Fit), with governance gates
between stages (D-006).
**Rationale**: the editorial voice sets DrumR apart from generic AI-product pages.

## Technical Constraints

- Monorepo: pnpm 9 workspaces + Turborepo; the single app is `apps/web` (`@drumr/web`).
- Stack: Next.js 15 App Router, React 19, TypeScript strict, Tailwind CSS v4 (CSS-first
  `@theme`), lucide-react icons, Radix primitives, `cn()` = clsx + tailwind-merge.
- Path alias `@/*` → `apps/web/*`. Dev server on port 3002.
- Node.js 22+ is required.
- No runtime third-party services. Outbound links only: GitHub, perceptron-labs.com and a
  mailto address. Social platforms only read Open Graph/Twitter metadata (D-022).
- Supported widths: 360 px to 1440 px and wider. Browsers: last two versions of Chrome,
  Edge, Firefox and Safari, mobile included.

## Development Workflow

- Run locally with `pnpm install && pnpm dev`. Build with `pnpm build` (turbo).
- There are no automated tests, no ESLint config and no CI in the working tree today.
  A change is checked by building it, reviewing it in the browser and running Lighthouse
  (mobile) on every page.
- Before a release that replaces the site, a review against the WCAG 2.2 AA and Lighthouse
  targets is mandatory (D-007, D-018, D-019).
- The `optimize:images` script is retired, or repurposed to produce share images (D-012,
  D-022). Decorative WebP backgrounds are no longer added.
- Commit messages are imperative and descriptive (e.g. "Redesign landing page with
  editorial, de-AI'd treatment").

## Governance

This constitution records how the DrumR website is built. Specifications and plans
produced by the factory MUST check compliance with the Core Principles. Any deviation MUST
be stated explicitly and justified in the plan's Complexity Tracking.

Amendments MUST be written in this file with a Sync Impact Report and a version bump:
- MAJOR: a principle is removed or redefined
- MINOR: a principle or section is added
- PATCH: wording only

Principles marked "(observed)" reflect current practice. A principle the user has ratified
MUST drop that marker. All principles were ratified in 2.0.0 through the decisions of
specs/002-drumr.

**Version**: 2.0.0 | **Ratified**: 2026-11-27 | **Last Amended**: 2026-11-27
