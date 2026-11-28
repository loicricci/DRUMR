# Evolution brief — DrumR

> Output of the Grill stage. Every line cites the decision(s) it comes from (D-xxx, see `decisions.md`).

Evolution requested: "I want to review the design of the app". It became a **full redesign and rebrand** of the DrumR static website (D-003). The baseline is the static site only (D-001).

## 1. Problem

- The main problem is **clarity and conversion**. A visitor does not quickly understand what DrumR is or what to do next, and the path to a kit on GitHub is not obvious enough (D-004).
- There are three supporting problems (D-004):
  - **Generic, "AI-made" look**: particle-wave backgrounds, and an AI-generated laptop photo with garbled text (existing: specs/001-baseline/spec.md FR-023, Known gap 6).
  - **Inconsistent pages**: each page has its own header and footer, and the 404, error and loading pages use an off-brand light theme (existing: specs/001-baseline/spec.md FR-036, Known gaps 3 and 11).
  - **Weak on mobile and accessibility**: no mobile menu, content that only shows on hover, motion that ignores reduced-motion settings, 9 px text (existing: specs/001-baseline/spec.md Known gaps 7–10).
- Some sections claim things the open source kits do not do: the integrations bar and "04 The platform". This hurts trust (existing: specs/001-baseline/spec.md Known gap 5) (D-006).
- The legal pages describe a waitlist, accounts and analytics that no longer exist (D-002, D-014).

## 2. Users & personas

The audience does not change (D-008):
- **Founders**: evaluate whether DrumR can take an idea to validation. They usually visit once or twice before deciding to try a kit.
- **Product teams**: look for a structured, gated method they can run inside Claude Code. They come back when moving to the next gate.
- **Innovation leads**: assess the method (Design Thinking, Lean, Agile) and its governance before recommending it to teams.

All of them are anonymous visitors. There are no accounts or roles (existing: specs/001-baseline/spec.md FR-040) (D-008). They use (or could use) Claude Code, which supports a precise, technical tone (D-010).

## 3. Core jobs

1. Understand in seconds what DrumR is, who it is for and how it works: 3 gates plus governance, 12 agents (D-004, D-013).
2. See what the kits really produce, through a real sample output (D-012, D-017).
3. Start: pick the right kit and reach its GitHub repo, with its command (D-008, D-013).
4. Learn what Idea, PSF and PMF mean, in depth, if needed (D-015).
5. Check trust information: honest claims, data stays local, accurate legal pages (D-006, D-014).

## 4. User stories

- **US-1 (P1)**: As a founder, I want the hero to tell me in one sentence what DrumR is and who it is for, with a "Get the kits" button and the run command, so that I can decide in seconds whether to try it (D-004, D-013).
- **US-2 (P1)**: As a product team member, I want one clear diagram of the 3 gates and governance, readable without hover or animation, so that I understand the method at a glance (D-013, D-016, D-007).
- **US-3 (P1)**: As a visitor, I want a "Get started" section listing the 3 kits with their repo, command and status, so that I can open the right repo in one click (D-008, D-013, D-020).
- **US-4 (P1)**: As a mobile or keyboard user, I want a mobile menu, visible focus, readable text and no hover-only content, so that I can use the whole site on any device (D-007).
- **US-5 (P2)**: As a sceptical visitor, I want to see a real Ideation Kit output (terminal run, report, scores) rendered as text, so that I trust what the kit produces (D-012, D-017).
- **US-6 (P2)**: As an innovation lead, I want to browse the 12 agents grouped by gate, readable without hover, so that I can judge the depth of the system (D-013, D-007).
- **US-7 (P2)**: As a visitor, I want a short FAQ (requirements, cost, data stays local, what PSF/PMF mean), so that my objections are answered before I click (D-013).
- **US-8 (P2)**: As a visitor new to the jargon, I want a redesigned "three gates" page at /glossary, linked from "How it works" and the FAQ, so that I can learn the method in depth (D-015).
- **US-9 (P2)**: As a visitor, I want consistent branding on every page, including 404, error and loading, with a working way back home, so that the site feels trustworthy (D-005, D-009).
- **US-10 (P3)**: As a visitor, I want Privacy and Terms that match the static site, so that I know no data is collected (D-014).
- **US-11 (P3)**: As someone sharing a DrumR link on X, LinkedIn or Slack, I want a branded preview image, so that the link looks credible (D-022).
- **US-12 (P3)**: As a maintainer of the kits, I want a short brand guide and a design-token list, so that the kits' READMEs and future pages reuse the brand (D-023).

## 5. Scope

### In scope

- **Rebrand** (D-003, D-009):
  - keep the name "DrumR" and the "A Perceptron Labs solution" credit
  - new logo mark, wordmark and favicon
- **Brand direction** (D-010, D-011, D-021):
  - "precise & technical" personality, with a human, readable voice
  - light theme only
  - off-white/ink base, one brand accent, one token colour per gate (Idea, PSF, PMF, Governance)
  - AA contrast; today's mint green is not required
- **Imagery** (D-012): no AI-generated or stock imagery. Only real kit outputs and custom brand diagrams.
- **All pages and states** (D-005): `/`, `/glossary`, `/privacy`, `/terms`, 404, error, loading. One shared header, one shared footer and one visual system.
- **New home structure** (D-013, D-006):
  1. Hero
  2. How it works (3 gates and governance; the method becomes one short paragraph here)
  3. What you get (real sample output)
  4. The agents (12, grouped by gate)
  5. Get started (3 kits)
  6. FAQ
- **Removed home sections** (D-013, D-006): the integrations logo bar, "04 The platform" and the standalone "02 The method" section.
- **Copy and structure** may be rewritten, merged or reordered to match what the kits really do (D-006).
- **Hero diagram** (D-016): static and readable by default, subtle motion only on scroll or interaction, no auto-cycle, no motion under `prefers-reduced-motion`.
- **Sample output** (D-017): one real Ideation Kit run, provided by the user, rendered as HTML/SVG with selectable text.
- **Glossary** (D-015): kept as a separate, redesigned page (working title "The three gates"), still served at `/glossary`.
- **PMF Kit** (D-020): shown as "Coming soon" with no repo link.
- **Legal pages** (D-014): Privacy and Terms rewritten to match the static site, with a new "Last updated" date.
- **Accessibility** (D-007): WCAG 2.2 AA, mobile menu, no hover-only content, reduced motion respected, no text under 12 px.
- **Sharing and SEO** (D-022): a branded Open Graph/Twitter image per page, a sitemap and a robots file.
- **Brand deliverables** (D-023): a short brand guide (logo usage, palette, type scale, voice, imagery rules) and a design-token list.

### Out of scope

- New conversions: no forms, newsletter, accounts or analytics (D-008).
- Dark mode, which may come later (D-011).
- Renaming the product (D-009).
- Changing the audience (D-008).
- A/B testing or a feature flag (D-019).
- Changes to the kits themselves (the GitHub repos) (ASSUMPTION).
- Localisation: the site stays English only (ASSUMPTION).

## 6. Data & entities

Content only, no persistence (existing: specs/001-baseline/spec.md Key Entities) (D-008).

- **Stage / Gate**: Idea, PSF, PMF.
  - Each has a step number, name, guiding question, description, gate condition, kit, command and availability.
  - Each gains a **gate colour token** (D-021).
  - PMF has `available = false` and no repo link (D-020).
- **Agent**: 12 in total, each with a name, description and gate (Idea 2, PSF 4, PMF 4, Governance 2) (existing: specs/001-baseline/spec.md FR-027). They are defined once, as a single source used by every page and diagram (ASSUMPTION).
- **Kit**: name, GitHub repo, command (`/ideate`, `/validate`) and status (existing: specs/001-baseline/spec.md FR-030) (D-020).
- **Sample run (new)**: one real Ideation Kit run, made of a terminal transcript, a generated report summary and gate scores. Anonymised where needed (D-017).
- **FAQ entry (new)**: question and answer. Topics: requirements, cost, data stays local, PSF/PMF meaning (D-013).
- **Legal section**: heading and body, rewritten (D-014).
- **Design tokens (new)**: colours (base, ink, accent, 4 gate colours, states), type scale, spacing, radius and motion durations (D-021, D-023).
- **Share images (new)**: one per page (D-022).

## 7. Integrations

- No runtime integrations, as today (existing: specs/001-baseline/spec.md FR-040) (D-008).
- Outbound links to the GitHub kit repos (`DrumR_Ideation`, `DrumR_PS_Fit`), `perceptron-labs.com` and `mailto:hello@perceptron-labs.com` stay (D-008, D-009). The `DrumR_PM_Fit` link is removed until the kit ships (D-020).
- The integrations logo bar (GitHub, Claude, ChatGPT, Slack, Google Analytics, Google Ads, X Ads) is removed because it claims connections that do not exist (D-013, D-006).
- Social platforms read the Open Graph/Twitter metadata and images (D-022).

## 8. Non-functional expectations

- **Accessibility** (D-007, D-021):
  - WCAG 2.2 AA on every page and state
  - visible focus styles
  - full keyboard and touch parity, with no hover-only content
  - `prefers-reduced-motion` stops all motion
  - minimum text size 12 px
  - AA contrast for every text and gate colour, including on the accent
- **Performance** (D-018): Lighthouse performance ≥ 90 on mobile, on every page. Rendering the sample output as HTML/SVG instead of images supports this (D-017).
- **Accessibility score** (D-018): Lighthouse accessibility ≥ 95 on mobile, on every page.
- **Motion** (D-016): no auto-cycling, subtle motion only.
- **Privacy and security**: no data collected, no cookies, no analytics. External links keep `rel="noopener noreferrer"` (D-008, D-014) (existing: specs/001-baseline/spec.md NFR-005).
- **Language**: English only (ASSUMPTION; existing: specs/001-baseline/spec.md NFR-006).
- **Copy style**: no em dashes, sentence-case headings, short declarative sentences. Kept from the current conventions and fits the "human, readable voice" (D-010) (ASSUMPTION).

## 9. Platforms

- Web only, responsive from 360 px wide phones to 1440 px+ desktops (D-007) (ASSUMPTION for the exact widths).
- Browsers: the last two versions of Chrome, Edge, Firefox and Safari, including iOS Safari and Android Chrome (ASSUMPTION).
- No offline needs (ASSUMPTION).

## 10. Success metrics

- **Clarity** (D-018): in a 5-second test with 5 people from the target audience, at least 4 can say what DrumR is and how to start.
- **Conversion** (D-018): visits to the kit repos referred by the DrumR site (GitHub Insights > Traffic) rise by 30 % over the 30 days after launch, compared with the 30 days before.
- **Quality** (D-018): Lighthouse accessibility ≥ 95 and performance ≥ 90 on mobile, on every page.
- **Honesty**: no claim on the site that the kits cannot back up (D-006).

## 11. Constraints

- One single release that replaces the whole site. No feature flag, no A/B test, no hard deadline (D-019).
- No forms, accounts or analytics may be added (D-008).
- The user must provide one real Ideation Kit run before the "What you get" section can be built (D-017).
- The stack stays the same: Next.js 15 App Router, React 19, Tailwind CSS v4 `@theme` tokens, self-hosted fonts through `next/font` (code: apps/web/package.json, apps/web/app/globals.css) (ASSUMPTION).

## 12. Impact on the existing product

All paths below are relative to `apps/web/`. Requirement IDs refer to `specs/001-baseline/spec.md`.

**Global shell**

- **FR-004 to FR-007** (header, nav, footer) are replaced by one shared header and one shared footer on every page (D-005).
  - The header gains a mobile menu below 768 px (D-007).
  - The section links change to match the new home sections (D-013).
  - The "A Perceptron Labs solution" credit (FR-008) appears in the shared footer on every page (D-009) (ASSUMPTION: on every page, not only home).
- **FR-009** (brand logo) and **FR-003** (favicon) are replaced by the new logo mark, wordmark and favicon (D-009). `components/landing/brand-logo.tsx` and `public/icon.svg` change.
- **FR-002** (titles and meta) is kept and extended with Open Graph/Twitter images, a sitemap and robots (D-022). The meta description is corrected to "Problem-Solution Fit" (D-006) (existing: Known gap 4).

**Home page**

- **FR-010 to FR-014** (hero) are rewritten: a one-sentence value proposition, the audience, "Get the kits" and the run command (D-013).
  - The `hero.webp` background and its preload (FR-013) are removed (D-012).
  - The three stats (FR-012) are kept only if they stay true and understandable. "10 Max grade" is dropped unless it is explained (ASSUMPTION).
  - The glossary link (FR-014) moves to "How it works" and the FAQ (D-015). The copy "what's that??" goes away (existing: Known gap 16).
- **FR-015 to FR-019** (lifecycle visual) are replaced by a static, readable gates diagram (D-016, D-007).
  - The 3.5 s auto-cycle (FR-016) and the hover-only agent tooltips (FR-018) are removed.
  - The static sample result card (FR-019) is replaced by the real sample run (D-017).
- **FR-020** (integrations bar) is removed (D-013).
- **FR-021 to FR-023** (01 The pipeline) are merged into "How it works" and "Get started" (D-013).
  - The stage background images (`public/stages/*.webp`) are removed (D-012).
  - The promo panel and `report-drumr-v2.jpg` (FR-023) are replaced by "What you get" with the real run (D-012, D-017).
- **FR-024** (02 The method) is reduced to one short paragraph inside "How it works" (D-013).
- **FR-025 to FR-027** (03 The fleet) become "The agents", redesigned.
  - The 12 agents and their gate grouping stay (D-013).
  - The `platform.webp` background is removed (D-012).
  - Agent descriptions that mention platform features the kits do not have are rewritten (D-006) (existing: Known gap 5).
- **FR-028** (04 The platform) is removed (D-013).
- **FR-029 and FR-030** (05 Open source) become "Get started". The PMF row no longer links to `DrumR_PM_Fit` (D-020). The `#kits` anchor is kept so existing links keep working (ASSUMPTION).
- **New**: an FAQ section (D-013).

**Other pages**

- **FR-031 to FR-033** (glossary) are redesigned under the working title "The three gates", at the same `/glossary` URL (D-015). The PSF name is unified as "Problem-Solution Fit", with hyphens, not en dashes (D-006) (existing: Known gaps 4 and 16).
- **FR-034 and FR-035** (legal) keep the shared layout, restyled. The text is rewritten to match the static site, with a new "Last updated" date. The section counts (10 and 14) may change (D-014).
- **FR-036 to FR-038** (404, error, loading) are restyled in the new brand (D-005). The 404 button links to `/` instead of `/dashboard` (existing: Known gap 1) (ASSUMPTION for the exact label).

**Tokens, assets and build**

- **NFR-007** (visual identity) is replaced by the new token set (D-021, D-023).
  - The `landing-*` tokens and the leftover shadcn neutral set in `app/globals.css` are retired.
  - So are the unused `serif-em`, `landing-grain`, `landing-grid` and `landing-accent-soft` (existing: Known gap 13) (ASSUMPTION).
  - The hard-coded stage colours become gate tokens (D-021) (existing: Known gap 12).
- **NFR-002** (fonts): font families may change with the rebrand. They stay self-hosted (D-003) (ASSUMPTION).
- **NFR-004** (accessibility) is raised to WCAG 2.2 AA (D-007).
- **FR-039** (`optimize:images` script) loses its purpose once the decorative WebP backgrounds are removed. It can be dropped or repurposed for share images (D-012, D-022) (ASSUMPTION).

**Existing data**: there is no persisted data, so nothing needs migrating. Content arrays (`stages`, `methodologies`, `features`, `stageTabs`, `STAGE_META`) are consolidated into one content source. `methodologies` and `features` are retired (D-013) (ASSUMPTION).

## 13. Assumptions

- Out of scope: the kits' GitHub repos are not changed by this evolution (ASSUMPTION).
- Language: the site stays English only (ASSUMPTION).
- Copy style: the current conventions continue (no em dashes, sentence-case headings, short sentences) (ASSUMPTION).
- Devices and browsers:
  - supported widths are 360 px to 1440 px+ (ASSUMPTION)
  - supported browsers are the last two versions of Chrome, Edge, Firefox and Safari, mobile included (ASSUMPTION)
  - there are no offline needs (ASSUMPTION)
- The tech stack (Next.js 15, React 19, Tailwind v4, `next/font`) stays (ASSUMPTION).
- Agents and gates are defined once, as a single content source used by every page and diagram (ASSUMPTION).
- The `#kits` anchor and the `/glossary` URL keep working. `/glossary` is required by D-015 (ASSUMPTION for `#kits`).
- The "A Perceptron Labs solution" credit appears in the shared footer on every page (ASSUMPTION).
- Hero stats are kept only if true and self-explanatory. "10 Max grade" is dropped unless it is explained (ASSUMPTION).
- The 404 page offers a "Back to home" link to `/` (ASSUMPTION).
- Retired items (ASSUMPTION):
  - the `landing-*` and shadcn neutral token sets
  - the unused utilities
  - the decorative WebP backgrounds and the AI laptop photo
  - the `methodologies` and `features` arrays
- Font families may change, but stay self-hosted through `next/font` (ASSUMPTION).
- The `optimize:images` script is dropped or repurposed for share images (ASSUMPTION).
- The FAQ has 4 to 6 entries: requirements (Claude Code), cost (free, open source), data stays local, PSF/PMF meaning (D-013) (ASSUMPTION for the count).

## 13. Open risks

- **Sample run dependency**: "What you get" cannot be built until the user provides a real, anonymised Ideation Kit run (D-017).
- **Conversion baseline**: GitHub Insights keeps only the last 14 days of traffic. The "30 days before" baseline (D-018) must be captured manually: take two snapshots, at least 14 days apart, before launch. Otherwise the +30 % target cannot be measured.
- **Attribution noise**: GitHub referrer data is aggregated by domain. Other traffic sources (social posts, launches) may move the numbers independently of the redesign (D-018).
- **Licence and command accuracy**: the rewritten Terms and the hero command must match each kit's real licence and install/run steps. These are defined in the kit repos, outside this repository (D-014, D-013).
- **PMF timing**: if the PMF Kit ships during the redesign, the "Coming soon" state and the "12 agents" story must be updated at the same time (D-020).
- **Big-bang release**: replacing the whole site in one release, with no flag (D-019), means problems show up only after launch. A pre-launch review against the WCAG and Lighthouse targets (D-007, D-018) is the main safeguard.
- **Rebrand reach**: a new logo and palette (D-009, D-021) make the kits' READMEs and any existing social assets off-brand until they are updated with the brand guide (D-023).
