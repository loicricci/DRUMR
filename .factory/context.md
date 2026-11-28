# DrumR: Discovery context

_Discovered on 2026-11-27 from the working tree of `C:\Users\Loic\Desktop\DrumR` (branch `main`, uncommitted changes present)._
_Requested evolution: "I want to review the design of the app"._

## Scope decision

- **D-001**: The baseline covers only the **static website** in the current working tree. The former SaaS app is staged for deletion and is out of scope. It had a dashboard, products, experiments, personas, reports, Supabase auth, a Prisma DB and an `apps/agent` worker.
- **D-002**: The Privacy and Terms pages still describe a waitlist, accounts and stored user content. This is recorded as a **known gap** (stale copy), not as current behaviour.

## Product summary

DrumR is the public marketing website for **three open source Claude Code kits**. The kits take a product from **Idea → Problem-Solution Fit (PSF) → Product-Market Fit (PMF)**. The site presents DrumR as "the agentic operating system for innovation": 12 specialist AI agents across 3 gated stages plus a governance layer. It also explains the Idea/PSF/PMF framework and sends visitors to the GitHub repos.

- **Audience**: founders, product teams and innovation leads who use (or could use) Claude Code.
- **Primary conversion**: click through to a GitHub kit repo (`loicricci/DrumR_Ideation`, `DrumR_PS_Fit`, `DrumR_PM_Fit`).
- **Operator**: Perceptron Labs (credited in the footer and the legal pages).
- **No accounts, no database, no environment variables, no forms, no analytics** (README.md).

## Tech stack

| Layer | Choice | Source |
|---|---|---|
| Monorepo | pnpm 9 workspaces + Turborepo 2 (`apps/*`) | `package.json`, `pnpm-workspace.yaml`, `turbo.json` |
| Framework | Next.js 15 (App Router), React 19, TypeScript 5 strict | `apps/web/package.json`, `apps/web/tsconfig.json` |
| Styling | Tailwind CSS v4 via `@tailwindcss/postcss`, `@theme` tokens in CSS | `apps/web/app/globals.css`, `postcss.config.mjs` |
| UI primitives | shadcn-style `Button` (cva + Radix Slot), Radix `Tabs` | `apps/web/components/ui/` |
| Icons | lucide-react; hand-drawn inline SVG brand logos | `components/landing/integration-logos.tsx` |
| Fonts | `next/font/google`: Newsreader (display serif), Inter (body), Hanken Grotesk (brand/UI) | `apps/web/app/layout.tsx` |
| Images | WebP backgrounds, produced by a `sharp` script | `apps/web/scripts/optimize-images.mjs` |
| Dev server | `next dev --turbopack -p 3002` | `apps/web/package.json`, `.claude/launch.json` |

## Repository map

```
package.json, pnpm-workspace.yaml, turbo.json   Monorepo root (build/dev/lint via turbo)
apps/web/
  app/
    layout.tsx         Root layout: fonts, metadata, favicon, hero image preload
    globals.css        Design tokens (@theme) + utilities (font-display, serif-em, landing-grain, landing-grid)
    page.tsx           Landing page (/) with all sections inline + `stages` data array
    glossary/page.tsx  Idea / PSF / PMF explainer (/glossary)
    privacy/page.tsx   Privacy Policy (/privacy)
    terms/page.tsx     Terms of Service (/terms)
    error.tsx          Global error boundary
    not-found.tsx      404 page
    loading.tsx        Route loading spinner
  components/
    landing/brand-logo.tsx               DrumR mark + wordmark (sm/md/lg)
    landing/project-lifecycle-visual.tsx Animated SVG pipeline diagram (hero, client component)
    landing/agent-fleet.tsx              "The fleet" tabbed agent list (client component)
    landing/integration-logos.tsx        Logo bar (GitHub, Claude, ChatGPT, Slack, GA, Google Ads, X Ads)
    legal/legal-page.tsx                 Shared layout for /privacy and /terms
    ui/button.tsx, ui/tabs.tsx           Primitives
  lib/utils.ts         `cn()` (clsx + tailwind-merge)
  public/
    icon.svg                             Favicon
    sections/hero.webp, platform.webp    Section backgrounds (green particle-wave imagery)
    sections/report-drumr-v2.jpg         Laptop photo showing a "DrumR report" (AI-generated, garbled text)
    stages/idea.webp, psf.webp, pmf.webp Stage card backgrounds
  scripts/optimize-images.mjs            PNG → WebP conversion
```

## Screens and routes

| Route | File | Content |
|---|---|---|
| `/` | `apps/web/app/page.tsx` | Sticky nav. Hero with an animated lifecycle visual. Logo bar. **01 The pipeline** (3 stage cards + Ideation Kit promo with report image). **02 The method** (paper-tone section: Design Thinking / Lean / Agile). **03 The fleet** (`AgentFleet` tabs: Idea 2, PSF 4, PMF 4, Governance 2). **04 The platform** (6 features). **05 Open source** (`#kits` list of 3 repos). Footer. |
| `/glossary` | `apps/web/app/glossary/page.tsx` | Own header ("Back to home"). Intro with gate-flow diagram. 3 alternating stage sections with SVG illustrations. Paper-tone "Why three steps" section. CTA to `/#kits`. Own footer. |
| `/privacy` | `apps/web/app/privacy/page.tsx` + `components/legal/legal-page.tsx` | 10 numbered sections, last updated "June 21, 2026" |
| `/terms` | `apps/web/app/terms/page.tsx` + `legal-page.tsx` | 14 numbered sections, last updated "June 21, 2026" |
| 404 | `apps/web/app/not-found.tsx` | "404 / Page not found / Back to dashboard" → `/dashboard` (route no longer exists) |
| error | `apps/web/app/error.tsx` | "Something went wrong" + error message + "Try again" |
| loading | `apps/web/app/loading.tsx` | Spinning ring |

In-page anchors on `/`: `#stages`, `#methodology`, `#agents`, `#features`, `#kits`.

## Data entities

No persisted data. All content is static, hard-coded in TypeScript arrays:
- `stages` (page.tsx): step, label, title, description, image, agents, kit, repo, command (`/ideate`, `/validate`, null), available.
- `methodologies`, `features` (page.tsx); `stageTabs` (agent-fleet.tsx); `STAGE_META` (project-lifecycle-visual.tsx); `stages` (glossary/page.tsx).
- The agent lists are duplicated across 3 files (page.tsx, agent-fleet.tsx, project-lifecycle-visual.tsx).

## Integrations, authentication, roles

- **None at runtime.** The site links out to GitHub repos, `perceptron-labs.com` and `mailto:hello@perceptron-labs.com`.
- Google Fonts are self-hosted at build time by `next/font`.
- No authentication, no roles: every visitor is anonymous.
- The logo bar shows GitHub, Claude, ChatGPT, Slack, Google Analytics, Google Ads and X Ads as integrations. This is marketing copy; nothing in the repo connects to them.

## Existing visual identity

**Themes.** There are two token sets in `apps/web/app/globals.css`:
1. **shadcn neutral light set** (`--color-background #ffffff`, `--color-foreground #0a0a0a`, `primary #0a0a0a`, `muted #f5f5f5`, `border #e5e5e5`, `destructive #ef4444`, `success #22c55e`, `warning #f59e0b`, `info #3b82f6`). Only `error.tsx`, `not-found.tsx`, `loading.tsx` and the `Button`/`Tabs` defaults use it. It is a leftover from the SaaS app.
2. **Landing dark "forest" set**, used by every real page:

| Token | Hex | Role |
|---|---|---|
| `landing-bg` | `#0c1512` | Page background (near-black green) |
| `landing-fg` | `#f4f3ef` | Primary text (warm off-white) |
| `landing-muted` | `#141f1a` | Muted surface |
| `landing-muted-fg` | `#9aa39c` | Secondary text |
| `landing-border` | `#243028` | Hairlines, dividers |
| `landing-accent` | `#7efcb8` | Mint accent: CTAs, markers, PMF colour |
| `landing-accent-soft` | `#1a2e24` | Soft accent fill (unused in pages) |
| `landing-surface` | `#121c17` | Cards and panels |
| `landing-ink` | `#08100d` | Text on accent buttons |
| `landing-paper` | `#ece6d8` | Light "paper" section background |
| `landing-paper-fg` | `#16201b` | Text on paper |
| `landing-paper-muted` | `#5a685d` | Secondary text on paper |
| `landing-paper-border` | `#d6cdb9` | Dividers on paper |
| `landing-clay` | `#d98b5f` | Terracotta accent on paper |

**Stage colour code.** These are hard-coded hex values and Tailwind palette classes, not tokens:
- Idea `#7dd3fc` (sky-300)
- PSF `#c4b5fd` (violet-300)
- PMF `#7efcb8` (= accent)
- Governance `#fcd34d` (amber-300)

They are used in `project-lifecycle-visual.tsx`, `agent-fleet.tsx` and `glossary/page.tsx`.

**Typography**
- `font-display`: Newsreader serif with optical sizing 72. Used for headings, numerals and section indices.
- `font-sans`: Inter. Used for body text.
- `font-brand`: Hanken Grotesk. Used for labels, buttons, the wordmark and agent names.
- `.serif-em`: italic serif emphasis utility (defined, currently unused).
- Headings are weight 400 with tight negative tracking. Hero h1 sizes: 2.75 / 3.25 / 4 rem.

**Shape and motion**
- Radius scale: sm 0.25rem … xl 0.75rem. The landing pages use `rounded-sm` almost everywhere (squared, editorial look).
- Hairline grids: `gap-px` on a border-coloured background.
- `landing-grain` and `landing-grid` utilities are defined but unused.
- Motion: SVG orbit animations, flow pulses, a 3.5 s auto-cycling stage highlight, and colour transitions on hover.

**Logo and assets**
- `components/landing/brand-logo.tsx`: inline SVG mark (concentric rings, a 3/4 mint arc, a centre dot, tick marks) with a "DrumR" wordmark in Hanken Grotesk semibold, tracking -0.03em.
- `public/icon.svg`: favicon version of the mark on a `#0c1512` rounded square.
- Imagery: green particle-wave abstract backgrounds (`sections/*.webp`, `stages/*.webp`) and one laptop photo (`sections/report-drumr-v2.jpg`).

**Art direction.** The most recent commits describe an "editorial, de-AI'd treatment": serif headlines, numbered section markers ("01 — The pipeline"), squared corners, and a cream "paper" section that breaks up the dark page. They also removed em dashes from copy.

## Conventions worth respecting

- **File layout**: App Router pages under `apps/web/app/<route>/page.tsx`; feature components in `components/<area>/kebab-case.tsx`; primitives in `components/ui/`.
- **Components**: named exports for components, default exports only for Next pages. Sub-sections of a page are local function components in the same file (`Hero`, `Nav`, `CTA`…).
- **Content as data**: copy lives in typed `const` arrays at module level and is rendered with `.map()`.
- **Styling**: Tailwind utility classes only. Use `cn()` for conditional classes. Theme colours come from `@theme` tokens (`bg-landing-*`). One-off inline `style` is used for gradients and per-stage colours.
- **Client components** only where interactivity is needed (`"use client"` in `agent-fleet.tsx`, `project-lifecycle-visual.tsx`, `error.tsx`).
- **External links**: `target="_blank" rel="noopener noreferrer"`. Decorative layers use `aria-hidden` and `pointer-events-none`.
- **Path alias**: `@/*` → `apps/web/*`.
- **Copy style**: no em dashes (commit `cecbad7`), sentence-case headings, short declarative sentences.
- **Tests**: none. The `next lint` script exists but there is no ESLint config in the working tree. No CI (the `.github/workflows/*` files are staged for deletion).
