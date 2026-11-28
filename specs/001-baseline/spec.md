# Feature Specification: DrumR website (as-is baseline)

**Feature Branch**: `001-baseline`

**Created**: 2026-11-27

**Status**: As-is baseline, reverse-engineered from the code on 2026-11-27

**Input**: Discovery of the existing product before the evolution "I want to review the design of the app".

**Scope**: Only the static website in the current working tree: `/`, `/glossary`, `/privacy`, `/terms`, plus the 404, error and loading states (D-001). The former SaaS app (dashboard, auth, experiments…) is staged for deletion and is out of scope. All file paths below are relative to `apps/web/`.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Understand what DrumR is and how it works (Priority: P1)

A founder or product lead lands on the home page. They learn that DrumR is "the agentic operating system for innovation": AI agents running a gated process from Idea to Problem-Solution Fit to Product-Market Fit. They can see an animated diagram of the pipeline and scroll through numbered sections:
- 01 The pipeline
- 02 The method
- 03 The fleet
- 04 The platform
- 05 Open source

**Why this priority**: the home page is the whole pitch. If the visitor does not understand the offer, nothing else matters.

**Independent Test**: open `/` and read top to bottom. The value proposition, the three stages, the agents and the open source offer are all visible without leaving the page.

**Acceptance Scenarios**:

1. **Given** a visitor on `/`, **When** the page loads, **Then** they see:
   - the sticky header with logo, section links and a "Get the kits" button
   - the hero headline "Turning ideas into useful solutions."
   - three stats: 3 gated stages, 12 specialist agents, 10 max grade
   - the animated lifecycle visual
2. **Given** a visitor in the hero, **When** they click "See the pipeline", **Then** the page scrolls to the pipeline section (`#stages`).
3. **Given** a visitor in "03 The fleet", **When** they select the PSF tab, **Then** the four PSF agents are listed with numbers 03–06 and descriptions.

---

### User Story 2 - Get an open source kit (Priority: P1)

A convinced visitor wants to try DrumR. They click "Get the kits" (header, hero, method section or footer) and land on the "05 Open source" list, which shows the three kits and their GitHub repos. Clicking a kit opens its repository in a new tab.

**Why this priority**: sending visitors to the GitHub repos is the site's only conversion.

**Independent Test**: from any "Get the kits" button, reach `#kits`, then click each kit row and check that the matching `github.com/loicricci/<repo>` opens in a new tab.

**Acceptance Scenarios**:

1. **Given** a visitor anywhere on `/`, **When** they click a "Get the kits" link, **Then** the page scrolls to `#kits`.
2. **Given** the kits list, **When** the visitor views it, **Then**:
   - the Ideation Kit shows `/ideate`
   - the PSF Kit shows `/validate`
   - the PMF Kit shows "Coming soon"
3. **Given** a stage card or kit row, **When** the visitor clicks it, **Then** the repository opens in a new browser tab.

---

### User Story 3 - Learn what Idea, PSF and PMF mean (Priority: P2)

A visitor who does not know the jargon clicks "Ideation, PSF, PMF… what's that??" under the hero diagram. They read the glossary page, which explains each gate: the question it answers, what happens in it, and the condition to advance. The page ends with a link back to the kits.

**Why this priority**: it removes a comprehension barrier for non-expert visitors. It is secondary to the main pitch.

**Independent Test**: open `/glossary` directly. Check that it shows three stage sections plus the "Why three steps" section, and that both "Back to home" and "Get the kits" work.

**Acceptance Scenarios**:

1. **Given** a visitor on `/`, **When** they click the glossary link under the hero visual, **Then** `/glossary` opens.
2. **Given** a visitor on `/glossary`, **When** they click "Get the kits", **Then** they land on `/#kits`.

---

### User Story 4 - Read the legal terms (Priority: P3)

A visitor clicks "Privacy" or "Terms" in the footer. They read the policy, which has numbered sections, a "Last updated" date and a contact email.

**Why this priority**: it is required for trust and compliance, but few visitors use it.

**Independent Test**: open `/privacy` and `/terms`. Check the title, the "Last updated" date, the numbered sections and that the mailto link works.

**Acceptance Scenarios**:

1. **Given** a visitor on any page footer, **When** they click "Privacy", **Then** `/privacy` shows the "Privacy Policy" with 10 numbered sections.
2. **Given** a visitor on `/terms`, **When** they click "Back to home", **Then** they return to `/`.

---

### User Story 5 - Recover from a wrong URL or an error (Priority: P3)

A visitor follows a broken link or hits a runtime error. They see a 404 page or an error page with a way out.

**Why this priority**: an edge path, but every visitor who lands on a bad URL sees it.

**Independent Test**: open `/does-not-exist` and observe the 404 page and its button.

**Acceptance Scenarios**:

1. **Given** an unknown URL, **When** it loads, **Then** "404 / Page not found" is shown with a "Back to dashboard" button. That button points to `/dashboard`, which does not exist (see Known gaps).
2. **Given** a runtime error, **When** the error boundary catches it, **Then** "Something went wrong", the error message and a "Try again" button are shown.

---

### Edge Cases

- **Narrow screens (< 768 px)**: the header section links (Pipeline / Agents / Platform) are hidden and there is no menu to replace them. Only the logo and "Get the kits" remain.
- **PMF Kit**: it is marked "Coming soon" but still links to `DrumR_PM_Fit` on GitHub.
- **Touch devices**: agent names in the hero diagram appear only on mouse hover over the orbiting dots, so touch users cannot see them. Stage chips do work on tap.
- **Reduced motion**: the hero diagram animates (orbits, pulses, 3.5 s auto-cycle) whether or not the visitor prefers reduced motion.
- **No JavaScript**: server-rendered content shows. The diagram's SVG animations still run, but the auto-cycle and the fleet tabs need JavaScript (the fleet shows the Idea tab by default).

## Requirements *(mandatory)*

### Functional Requirements

**Global shell and navigation**

- **FR-001**: System MUST serve a static website with four routes: `/`, `/glossary`, `/privacy`, `/terms`. *(Source: code: app/page.tsx, app/glossary/page.tsx, app/privacy/page.tsx, app/terms/page.tsx; README.md)*
- **FR-002**: System MUST set the document language to English and give every page a title and meta description. The site default is "DrumR, the agentic operating system for innovation". *(Source: code: app/layout.tsx, app/glossary/page.tsx, app/privacy/page.tsx, app/terms/page.tsx)*
- **FR-003**: System MUST display the DrumR favicon (`/icon.svg`). *(Source: code: app/layout.tsx, public/icon.svg)*
- **FR-004**: System MUST show a sticky, translucent, blurred header on every content page. The header contains the DrumR logo, which links to `/`. *(Source: code: app/page.tsx `Nav`, app/glossary/page.tsx, components/legal/legal-page.tsx)*
- **FR-005**: On `/`, the header MUST show anchor links "Pipeline" (`#stages`), "Agents" (`#agents`) and "Platform" (`#features`) at widths ≥ 768 px only, plus an always-visible "Get the kits" button (`#kits`). *(Source: code: app/page.tsx `Nav`)*
- **FR-006**: On `/glossary`, `/privacy` and `/terms`, the header MUST show a "Back to home" link instead of the section links. *(Source: code: app/glossary/page.tsx, components/legal/legal-page.tsx)*
- **FR-007**: Every content page MUST end with a footer showing the small logo, "© {current year} DrumR" and these page links:
  - home: Get the kits, Glossary, Privacy, Terms
  - glossary: Home, Privacy, Terms
  - legal pages: Privacy, Terms

  *(Source: code: app/page.tsx `Footer`, app/glossary/page.tsx, components/legal/legal-page.tsx)*
- **FR-008**: The home footer MUST credit "A Perceptron Labs solution", with a link to `https://perceptron-labs.com` that opens in a new tab. *(Source: code: app/page.tsx `Footer`)*
- **FR-009**: The brand logo MUST render as an SVG mark (rings, mint arc, centre dot) plus the "DrumR" wordmark, in three sizes (sm, md, lg). The wordmark can be hidden. *(Source: code: components/landing/brand-logo.tsx)*

**Home: hero**

- **FR-010**: The hero MUST show:
  - the eyebrow "The agentic operating system for innovation"
  - the H1 "Turning ideas into useful solutions."
  - a supporting paragraph
  - the note "Free and open source. Runs locally with Claude Code."

  *(Source: code: app/page.tsx `Hero`)*
- **FR-011**: The hero MUST offer a primary "Get the kits" button (GitHub icon, `#kits`) and a secondary "See the pipeline" button (`#stages`). *(Source: code: app/page.tsx `Hero`)*
- **FR-012**: The hero MUST show three stats: "3 Gated stages", "12 Specialist agents", "10 Max grade". *(Source: code: app/page.tsx `Hero`)*
- **FR-013**: The hero MUST display a decorative background image (`/sections/hero.webp`) at 30 % opacity under a left-to-right dark gradient. The image MUST be preloaded. *(Source: code: app/page.tsx `Hero`, app/layout.tsx)*
- **FR-014**: The hero MUST show a link under the lifecycle visual: "Ideation, PSF, PMF… what's that??" → `/glossary`. *(Source: code: app/page.tsx `Hero`)*

**Home: lifecycle visual**

- **FR-015**: System MUST render an animated SVG diagram:
  - three stage nodes (Idea, PSF, PMF) on a gradient flow line, with travelling pulses
  - orbiting agent dots: one dot per agent of the stage
  - a dashed "Governance" frame around the nodes
  - an accessible label: "DrumR innovation pipeline: Idea to PSF to PMF with governance oversight"

  *(Source: code: components/landing/project-lifecycle-visual.tsx)*
- **FR-016**: The diagram MUST cycle the highlighted stage automatically every 3.5 s in the order Idea → PSF → PMF → Governance. When Governance is active, it highlights all three nodes and the frame. *(Source: code: components/landing/project-lifecycle-visual.tsx)*
- **FR-017**: The diagram MUST show four stage chips (Idea 2, PSF 4, PMF 4, Governance 2). Hovering or clicking a chip MUST select that stage and pause the cycle. Leaving the chip with the mouse MUST resume the cycle. *(Source: code: components/landing/project-lifecycle-visual.tsx)*
- **FR-018**: Hovering an orbiting agent dot MUST freeze all animations and show a tooltip with the stage name ("<Stage> agent") and the agent name, in the stage colour. Leaving the dot MUST hide the tooltip and resume the animations. *(Source: code: components/landing/project-lifecycle-visual.tsx)*
- **FR-019**: The diagram MUST show:
  - an overlay card: the active stage label, its agent count, its agent tags and an "All agents" link to `#agents`
  - below the diagram, a static sample result: "Ideator · Top ranked idea / AI workflow automation for SMBs" with a "Gate ready" badge and scores Viability 8.4, Desirability 7.9, Feasibility 8.1

  *(Source: code: components/landing/project-lifecycle-visual.tsx)*

**Home: integrations bar**

- **FR-020**: System MUST show the line "Plugs into the stack you already run on" followed by monochrome logos and names: GitHub, Claude, ChatGPT, Slack, Google Analytics, Google Ads, X Ads. Each logo brightens on hover. *(Source: code: app/page.tsx `LogoBar`, components/landing/integration-logos.tsx)*

**Home: 01 The pipeline**

- **FR-021**: System MUST show section "01 · The pipeline" (`#stages`) with the headline "Three stages, one continuous loop." and an intro paragraph. *(Source: code: app/page.tsx `InnovationStages`)*
- **FR-022**: System MUST show three stage cards in a hairline grid (one column on mobile, three at ≥ 768 px). Each card has:
  - the step number, label, title and description
  - the agent names
  - a blurred background image that brightens on hover
  - a GitHub repo button that opens in a new tab and shows an arrow if the kit is available, or "Coming soon" if not

  *(Source: code: app/page.tsx `stages`, `InnovationStages`)*
- **FR-023**: System MUST show an Ideation Kit promo panel:
  - text: "Run the Idea stage today and get a report", "Free and open source", a description, and a "Get the kit" link to the `DrumR_Ideation` repo
  - an image of a laptop showing a "DrumR CEO progress report"

  *(Source: code: app/page.tsx `InnovationStages`, public/sections/report-drumr-v2.jpg)*

**Home: 02 The method**

- **FR-024**: System MUST show section "02 · The method" (`#methodology`) on the cream paper background:
  - the headline "Design Thinking, Lean, and Agile, fused into a single loop."
  - three method columns (Design Thinking / Desirability, Lean Startup / Validated learning, Agile / Continuous iteration)
  - a closing line "One loop. You only scale what the data confirms." with a dark "Get the kits" button

  *(Source: code: app/page.tsx `Methodology`)*

**Home: 03 The fleet**

- **FR-025**: System MUST show section "03 · The fleet" (`#agents`) with the headline "Twelve agents, one gated pipeline." over a background image (`/sections/platform.webp`). *(Source: code: components/landing/agent-fleet.tsx)*
- **FR-026**: System MUST provide keyboard-accessible tabs (Idea 2, PSF 4, PMF 4, Governance 2), each with its own active colour. The Idea tab is selected by default. *(Source: code: components/landing/agent-fleet.tsx, components/ui/tabs.tsx)*
- **FR-027**: Each tab MUST list its agents with a global number (01–12), name and description:
  - Idea: Ideator, Market Intelligence
  - PSF: Hypothesis Builder, Persona Profiler, Early Data Manager, POC Agent
  - PMF: Persona Refiner, MVP Architect, Go-to-Market Agent, KPI Analyst
  - Governance: CEO Agent, Governance Agent

  *(Source: code: components/landing/agent-fleet.tsx)*

**Home: 04 The platform**

- **FR-028**: System MUST show section "04 · The platform" (`#features`) with the headline "One system for the whole journey." and six numbered features in a two-column hairline grid:
  - Idea scoring
  - PSF validation
  - PMF acceleration
  - CEO progress reports
  - Governance gates
  - Market intelligence

  *(Source: code: app/page.tsx `features`, `Features`)*

**Home: 05 Open source (kits)**

- **FR-029**: System MUST show section "05 · Open source" (`#kits`) with the headline "Three kits. One for each gate.", an explanation, and the note "No account, no sign-up. Everything runs on your machine." *(Source: code: app/page.tsx `CTA`)*
- **FR-030**: System MUST list the three kits (Ideation Kit, PSF Kit, PMF Kit). Each row shows the step number, kit name, command (`/ideate`, `/validate`) or "Coming soon", and the URL `github.com/loicricci/<repo>`. Each row is a link that opens the repo in a new tab. *(Source: code: app/page.tsx `CTA`, `stages`, `repoUrl`)*

**Glossary**

- **FR-031**: `/glossary` MUST show:
  - the intro "Idea, PSF, PMF. The three gates of validation." with an explanatory paragraph
  - a gate-flow diagram: three numbered circles in the stage colours on a gradient line, under "Governance oversight at every gate"

  *(Source: code: app/glossary/page.tsx `GateFlow`)*
- **FR-032**: `/glossary` MUST show one section per stage (Ideation, Problem–Solution Fit, Product–Market Fit). Each section has:
  - a stage label and acronym
  - the guiding question in italic serif, in the stage colour
  - a body paragraph
  - three bullet points
  - a "Gate" callout
  - a stage-specific SVG illustration

  The text/illustration sides alternate on large screens. *(Source: code: app/glossary/page.tsx `stages`, `StageIllustration`)*
- **FR-033**: `/glossary` MUST show a paper-tone "Why three steps" section with three risk columns and a closing paragraph, then a CTA card "See the three gates in action." linking to `/#kits`. *(Source: code: app/glossary/page.tsx)*

**Legal pages**

- **FR-034**: `/privacy` and `/terms` MUST share one layout:
  - a "Legal" eyebrow, the H1 title and "Last updated: June 21, 2026"
  - an intro paragraph
  - sections numbered 01…n, with headings in serif

  *(Source: code: components/legal/legal-page.tsx)*
- **FR-035**: `/privacy` MUST present 10 sections, from "Who we are" to "Contact us". `/terms` MUST present 14 sections, from "Agreement to terms" to "Contact us". Both name Perceptron Labs as operator and give `hello@perceptron-labs.com` as a mailto contact. *(Source: code: app/privacy/page.tsx, app/terms/page.tsx)*

**System states**

- **FR-036**: For unknown routes, System MUST show a 404 page ("404", "Page not found") with a "Back to dashboard" button linking to `/dashboard`. It uses the light neutral theme. *(Source: code: app/not-found.tsx)*
- **FR-037**: On an unhandled render error, System MUST show "Something went wrong" with the error message (or "An unexpected error occurred") and a "Try again" button that retries the render. *(Source: code: app/error.tsx)*
- **FR-038**: While a route segment loads, System MUST show a centred spinning ring. *(Source: code: app/loading.tsx)*

**Build and assets**

- **FR-039** `[no-ui]`: System MUST provide an `optimize:images` script that converts five source PNGs into resized, compressed WebP files and prints the size savings. Missing sources are skipped. *(Source: code: scripts/optimize-images.mjs, package.json)*
- **FR-040** `[no-ui]`: System MUST build and run without environment variables, a database or authentication. The dev server runs on port 3002. *(Source: code: package.json, README.md, .claude/launch.json)*

### Non-Functional Requirements

- **NFR-001 (Performance)**:
  - Decorative images MUST be served as WebP, resized to at most 1920 / 1600 / 1000 px wide at quality 65–70. *(Source: code: scripts/optimize-images.mjs)*
  - The hero background MUST be preloaded. *(Source: code: app/layout.tsx)*
  - The report image MUST use `next/image` with responsive `sizes`. *(Source: code: app/page.tsx)*
- **NFR-002 (Performance)**: Web fonts MUST be self-hosted through `next/font/google` (Inter, Newsreader 400/500/600 normal and italic, Hanken Grotesk 400–700). *(Source: code: app/layout.tsx)*
- **NFR-003 (Responsiveness)**: Layouts MUST adapt at Tailwind breakpoints sm (640 px), md (768 px) and lg (1024 px). Content is capped at `max-w-6xl` on home, `max-w-5xl` on glossary and `max-w-4xl` on legal pages. *(Source: code: app/page.tsx, app/glossary/page.tsx, components/legal/legal-page.tsx)*
- **NFR-004 (Accessibility)**:
  - Decorative layers MUST be `aria-hidden`.
  - The lifecycle SVG MUST have `role="img"` and an `aria-label`.
  - Tabs MUST be keyboard-navigable (Radix).
  - Stage chips MUST be native `<button>`s.

  No reduced-motion handling, skip link or custom focus styling exists on the landing pages. *(Source: code: components/landing/project-lifecycle-visual.tsx, components/landing/agent-fleet.tsx)*
- **NFR-005 (Security)**: External links MUST open with `rel="noopener noreferrer"`. The site collects no user data and has no forms. *(Source: code: app/page.tsx)*
- **NFR-006 (i18n)**: The site is English only (`lang="en"`). There is no localisation. *(Source: code: app/layout.tsx)*
- **NFR-007 (Visual identity)**: Pages MUST use the `landing-*` design tokens, the three font families and `rounded-sm` corners defined in `globals.css`. See `.factory/context.md` for the full token table. *(Source: code: app/globals.css)*
- Timeouts, rate limits, SEO artefacts (sitemap, robots, Open Graph images) and analytics: Not specified today.

### Key Entities *(content only, no persistence)*

- **Stage**: Idea / PSF / PMF. Has a step number, label, title, description, background image, agents, kit name, repo, command and availability.
- **Agent**: name, description, icon and stage (Idea, PSF, PMF or Governance). There are 12 in total.
- **Kit**: a GitHub repository per stage, with its launch command.
- **Legal section**: heading and body.

## Success Criteria *(mandatory)*

### Measurable Outcomes

These describe the baseline behaviour that can be verified today:

- **SC-001**: All four content routes render with no runtime error and no required configuration.
- **SC-002**: Every "Get the kits" control (header, hero, method section, footer, glossary CTA) reaches the `#kits` list in one click.
- **SC-003**: Each of the 3 kit rows and 3 stage-card buttons opens the correct `github.com/loicricci/<repo>` in a new tab.
- **SC-004**: The fleet section lists exactly 12 agents across 4 tabs, which matches the "12 Specialist agents" stat.

## Assumptions

- The baseline is the working tree as of 2026-11-27, including uncommitted modifications to `page.tsx`, `layout.tsx` and `glossary/page.tsx` (D-001).
- The GitHub repos `DrumR_Ideation` and `DrumR_PS_Fit` exist and are public. `DrumR_PM_Fit` may not exist yet ("Coming soon"). This was not verified, since it is outside the repo.
- The site is deployed as a standard Next.js app. No hosting configuration exists in the repo.

## Known gaps / unclear behaviour

**Broken or stale behaviour**

1. **Broken 404 exit**: `not-found.tsx` links "Back to dashboard" to `/dashboard`, a route that no longer exists. It sends visitors to another 404.
2. **Stale legal copy (D-002)**: Privacy and Terms describe things the static site no longer has:
   - a waitlist and user accounts
   - stored user content (products, personas, experiments)
   - usage analytics
   - connected integrations

**Visual and copy inconsistencies**

3. **Off-brand system pages**: 404, error and loading use the leftover light shadcn theme (white background, black button, Inter bold). They do not use the dark editorial identity. The whole neutral token set in `globals.css` exists only for them.
4. **Inconsistent PSF name**:
   - "Problem-Solution Fit" in the README, kits section and glossary
   - "product-solution fit" in the home pipeline intro, the PSF card description and the site meta description
5. **Unverified claims**: several items describe features that are not in the open source kits as described:
   - the integrations bar (Slack, Google Ads, X Ads…)
   - agent copy mentioning the "platform's structured experiment builder" and "connecting GitHub, analytics, and ad platforms"
   - the "04 The platform" section

   These look like leftovers from the deleted SaaS app.
6. **AI-generated report image**: `report-drumr-v2.jpg` shows garbled text ("DrumR Mestion Report", "MedBook"). This works against the "de-AI'd" art direction.

**Accessibility and responsiveness**

7. **No mobile navigation**: below 768 px, the section links disappear and nothing replaces them.
8. **Hover-only content**: agent tooltips in the hero diagram need a mouse. There is no keyboard or touch equivalent. Chips select a stage on hover, which can move the content under the pointer.
9. **Motion**: continuous SVG animation and a 3.5 s auto-cycle, with no `prefers-reduced-motion` handling.
10. **Focus styles**: landing links and buttons rely on browser default focus rings. Some text is very small: agent tags at 0.5625 rem (9 px) and chip labels at 0.625 rem.

**Code duplication and unused tokens**

11. **Duplicated headers and footers**: home, glossary and legal pages each define their own header and footer. Link sets, max widths and border styles differ (`border-landing-border` vs `border-white/[0.06]`). The Perceptron Labs credit appears only on home.
12. **Hard-coded stage colours**: sky `#7dd3fc`, violet `#c4b5fd` and amber `#fcd34d` are repeated as hex and Tailwind palette classes in three files instead of tokens. The agent lists are duplicated in three files too.
13. **Unused utilities and tokens**: `serif-em`, `landing-grain`, `landing-grid` and `landing-accent-soft` are defined but never used.

**Missing items and small issues**

14. **Missing section marker**: the integrations bar has no number. The method section (`#methodology`) has no header link.
15. **SEO and social sharing**: there are no Open Graph or Twitter images, no sitemap and no robots file.
16. **Copy nits**: "what's that??" uses a double question mark. The glossary uses en dashes ("Problem–Solution Fit") while the rest of the site uses hyphens.
17. **No quality gates**: there are no tests, no ESLint config and no CI in the working tree.
