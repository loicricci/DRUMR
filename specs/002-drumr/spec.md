# Feature Specification: DrumR website redesign and rebrand

**Feature Branch**: `002-drumr`

**Created**: 2026-11-27

**Status**: Draft

**Input**: Approved evolution brief `specs/002-drumr/brief.md` ("I want to review the design of the app", which became a full redesign and rebrand, D-003). Decisions D-001 to D-023 in `specs/002-drumr/decisions.md`.

**Baseline**: `specs/001-baseline/spec.md` (static website only, D-001). This spec describes the evolution only. Behaviour of the baseline that is not mentioned here is unchanged. Constitution: `.specify/memory/constitution.md` v2.0.0.

## Clarifications

### Session 2026-11-27

- Q: Where should the one gates diagram appear on the home page? → A: In the hero, next to the value proposition (below it on phones); "How it works" explains each gate in text cards plus the method paragraph (D-024).
- Q: What should the hero show as "the command"? → A: Two steps: the install step copied word for word from the Ideation Kit README, then `/ideate`, each with a Copy button (D-025).
- Q: How should "The agents" section display the 12 agents? → A: All 12 visible at once, in four gate groups, no tabs (D-026).
- Q: Where should the brand guide and the design-token list be delivered? → A: As Markdown files in the `brand/` folder of this repository, with the logo files, linked from the README (D-027).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Understand DrumR in seconds from the hero (Priority: P1)

A founder lands on `/`. Without scrolling on a desktop, and with at most one scroll on a phone, they read one sentence that says what DrumR is and who it is for, see the gates diagram, the "Get the kits" button and the two steps to start (install the Ideation Kit, then run `/ideate`), and know what to do next (D-024, D-025).

**Why this priority**: clarity and conversion is the main problem the redesign solves (D-004).

**Independent Test**: show `/` to a visitor for 5 seconds, hide it, and ask what DrumR is and how to start.

**Acceptance Scenarios**:

1. **Given** a visitor opens `/` on a 1440 px wide screen, **When** the page loads, **Then** the value proposition sentence, the audience, the "Get the kits" button, the install step, the `/ideate` command and the gates diagram are visible without scrolling.
2. **Given** a visitor in the hero, **When** they activate the Copy button of the install step or of `/ideate`, **Then** that exact text is copied and a "Copied" message is shown and announced.
3. **Given** a visitor in the hero, **When** they activate "Get the kits", **Then** the page moves to the "Get started" section (`#kits`).
4. **Given** a visitor in the hero, **When** they look for background imagery, **Then** there is no photo, particle-wave or AI-generated image.

---

### User Story 2 - Grasp the method from one gates diagram (Priority: P1)

A product team member sees one diagram in the hero that shows the three gates in order (Idea, PSF, PMF) and the governance layer across them. Every label is readable at rest, with no hover and no animation needed. The "How it works" section then explains each gate in a text card and the method in one paragraph (D-024).

**Why this priority**: understanding the gated method is the core of the pitch (D-013, D-016).

**Independent Test**: open `/` with reduced motion turned on and with a touch-only device; all gate names, agent counts, questions and conditions are readable.

**Acceptance Scenarios**:

1. **Given** the hero diagram, **When** it is displayed, **Then** it shows Idea, PSF and PMF in order, each with its name and agent count in its gate colour, and governance spanning all three gates.
2. **Given** the "How it works" section, **When** it is displayed, **Then** each gate has a text card with its name, guiding question, gate condition and agents, in its gate colour.
3. **Given** the hero diagram, **When** the visitor waits 10 seconds without interacting, **Then** nothing changes on its own (no auto-cycle).
4. **Given** the operating system setting "reduce motion" is on, **When** the visitor scrolls from the hero through "How it works", **Then** no animation plays.
5. **Given** "How it works", **When** the visitor activates "Learn the three gates", **Then** `/glossary` opens.

---

### User Story 3 - Open the right kit repo in one click (Priority: P1)

A convinced visitor reaches "Get started", sees the three kits with their gate, command and status, and opens the right GitHub repo.

**Why this priority**: the click to a kit repo is the site's only conversion (D-008).

**Independent Test**: from every "Get the kits" control on every page, reach `#kits`, then open each available kit.

**Acceptance Scenarios**:

1. **Given** the "Get started" section, **When** it is displayed, **Then** it lists the Ideation Kit (`/ideate`), the PSF Kit (`/validate`) and the PMF Kit ("Coming soon"), in gate order.
2. **Given** the Ideation Kit row, **When** the visitor activates it, **Then** `github.com/loicricci/DrumR_Ideation` opens in a new tab.
3. **Given** the PMF Kit row, **When** the visitor tries to activate it, **Then** nothing opens, because the row is not a link.
4. **Given** an old link to `/#kits`, **When** it is opened, **Then** the page lands on "Get started".

---

### User Story 4 - Use the whole site on a phone or with a keyboard (Priority: P1)

A visitor on a 360 px phone, or using only a keyboard, can reach every section, read every text and use every control.

**Why this priority**: the baseline has no mobile menu, hover-only content and 9 px text (D-007).

**Independent Test**: navigate every page at 360 px width by touch, then at desktop width with the keyboard only.

**Acceptance Scenarios**:

1. **Given** a screen narrower than 768 px, **When** the visitor opens the menu button in the header, **Then** a menu lists every home section and "Get the kits".
2. **Given** the mobile menu is open, **When** the visitor presses Escape or picks a link, **Then** the menu closes and focus returns to the menu button (Escape) or moves to the target section (link).
3. **Given** a keyboard user on any page, **When** they press Tab from the top of the page, **Then** the first focusable element is "Skip to content", and every focused element shows a visible focus indicator.
4. **Given** any page, **When** the visitor zooms to 200 %, **Then** no content is clipped or hidden.

---

### User Story 5 - Trust the kits through a real sample output (Priority: P2)

A sceptical visitor reads "What you get" and sees a real Ideation Kit run: the terminal transcript, the report summary and the gate scores, as real text they can select.

**Why this priority**: real output replaces the AI-generated laptop photo and builds trust (D-012, D-017).

**Independent Test**: select and copy text from the transcript and the report; check there is no raster image in the section.

**Acceptance Scenarios**:

1. **Given** "What you get", **When** it is displayed, **Then** it shows a terminal transcript, a report summary and gate scores from one real Ideation Kit run.
2. **Given** the scores, **When** the visitor reads them, **Then** each score shows a label, a number and its scale (for example "8.4 / 10"), not only a colour or a bar.
3. **Given** a screen reader user, **When** they reach the section, **Then** the transcript and report are read as text.

---

### User Story 6 - Browse the 12 agents by gate (Priority: P2)

An innovation lead reviews "The agents" and sees all 12 agents grouped by gate (Idea 2, PSF 4, PMF 4, Governance 2), each with a short, honest description.

**Why this priority**: it shows the depth of the system to the people who recommend it (D-013).

**Independent Test**: count the agents on the page and compare each description with the kit READMEs.

**Acceptance Scenarios**:

1. **Given** "The agents", **When** it is displayed, **Then** all 12 agents are visible with name, gate and description, without hover.
2. **Given** an agent of the PMF gate, **When** it is displayed, **Then** it is marked as part of the PMF Kit, which is coming soon.
3. **Given** any agent description, **When** it is read, **Then** it does not mention a platform, an experiment builder or connections to GitHub, analytics or ad platforms.

---

### User Story 7 - Get objections answered in an FAQ (Priority: P2)

Before clicking, a visitor reads a short FAQ: what they need, what it costs, where their data goes, and what PSF and PMF mean.

**Why this priority**: it removes the last doubts before the conversion (D-013).

**Independent Test**: read the FAQ with JavaScript disabled; every answer is reachable.

**Acceptance Scenarios**:

1. **Given** the FAQ, **When** it is displayed, **Then** it has 4 to 6 entries covering requirements (Claude Code), cost (free, open source), data stays local, and the meaning of PSF and PMF.
2. **Given** the PSF/PMF entry, **When** the visitor activates its link, **Then** `/glossary` opens.
3. **Given** an FAQ entry that can collapse, **When** a keyboard user activates its question, **Then** the answer expands and its expanded state is announced.

---

### User Story 8 - Learn the method in depth on "The three gates" (Priority: P2)

A visitor new to the jargon opens `/glossary`, now titled "The three gates", and learns what each gate means, what happens in it and what it takes to pass.

**Why this priority**: it serves the visitors who need more than the home page (D-015).

**Independent Test**: open `/glossary` directly and from "How it works" and the FAQ.

**Acceptance Scenarios**:

1. **Given** `/glossary`, **When** it loads, **Then** it shows the shared header, the title "The three gates" and one section per gate with name, acronym, guiding question, what happens, gate condition, kit and kit status.
2. **Given** the page, **When** the visitor reads the PSF name, **Then** it reads "Problem-Solution Fit", with a hyphen.
3. **Given** the end of the page, **When** the visitor activates "Get the kits", **Then** they land on `/#kits`.

---

### User Story 9 - Feel one consistent brand on every page and state (Priority: P2)

On any page, including 404, error and loading, the visitor sees the same header, footer, logo, colours and type, and always has a way back home.

**Why this priority**: inconsistent and off-brand pages hurt trust (D-005, D-009).

**Independent Test**: open `/`, `/glossary`, `/privacy`, `/terms`, `/does-not-exist`, trigger an error and a slow load; compare.

**Acceptance Scenarios**:

1. **Given** an unknown URL, **When** it loads, **Then** the branded 404 page shows "Page not found" and a "Back to home" link to `/`.
2. **Given** a runtime error, **When** the error state shows, **Then** it is in the brand, says "Something went wrong" and offers "Try again" and "Back to home".
3. **Given** any page, **When** the visitor reaches the footer, **Then** it shows the credit "A Perceptron Labs solution" linking to `perceptron-labs.com` in a new tab.

---

### User Story 10 - Read legal pages that match the site (Priority: P3)

A visitor opens Privacy or Terms and reads that the site collects no data, sets no cookies and has no accounts.

**Why this priority**: the baseline legal copy describes a waitlist, accounts and analytics that do not exist (D-002, D-014).

**Independent Test**: read both pages and search for "waitlist", "account", "analytics", "cookie".

**Acceptance Scenarios**:

1. **Given** `/privacy`, **When** it loads, **Then** it states that no personal data is collected, no cookies are set and no analytics run, and it shows the new "Last updated" date.
2. **Given** `/terms`, **When** it is read, **Then** it does not mention a waitlist, user accounts or stored user content, and it says each kit is licensed under the licence in its own repository.

---

### User Story 11 - Share a DrumR link with a branded preview (Priority: P3)

Someone pastes a DrumR link in X, LinkedIn or Slack and sees a branded preview with the page title and image.

**Why this priority**: shared links are a discovery channel; a blank preview looks untrustworthy (D-022).

**Independent Test**: check each page URL with a social preview validator.

**Acceptance Scenarios**:

1. **Given** any public page URL, **When** it is shared on X, LinkedIn or Slack, **Then** the preview shows the page title, description and that page's branded image.

---

### User Story 12 - Reuse the brand in the kits (Priority: P3)

A maintainer of the kits opens the brand guide and the design-token list and applies the logo, palette and voice to a kit README.

**Why this priority**: the rebrand makes the kits' READMEs off-brand until they are updated (D-023).

**Independent Test**: from the brand guide alone, a maintainer can pick the logo file, the accent and gate colours, and the type scale.

**Acceptance Scenarios**:

1. **Given** the `brand/` folder of this repository (D-027), **When** a maintainer reads the brand guide, **Then** it covers logo usage, palette, type scale, voice and imagery rules.
2. **Given** the design-token list, **When** a maintainer reads it, **Then** each token has a name, a value and a role.

---

### Edge Cases

- **Reduced motion**: with "reduce motion" on, no animation or transition runs anywhere, including the loading indicator and the mobile menu.
- **No JavaScript**: all text, the gates diagram, the agents, the FAQ answers and the kit links are readable and usable. The mobile menu stays usable (see FR-003). The hero Copy buttons may be unavailable, but the install step and `/ideate` stay selectable text (D-025).
- **Sample run not yet provided**: the site cannot be released without the "What you get" section, because the user must provide one real Ideation Kit run first (D-017). No placeholder or invented output is allowed (D-006).
- **PMF Kit ships during the redesign**: the PMF row, the PMF agents and the glossary PMF section switch from "Coming soon" to available at the same time, from the single content source (D-020).
- **Old anchors**: links to `/#stages` and `/#methodology` land on "How it works"; `/#agents` and `/#kits` keep working; `/#features` lands on the top of `/` (ASSUMPTION).
- **Long agent or kit names at 360 px**: text wraps; nothing is truncated or overflows horizontally.
- **Very wide screens (> 1440 px)**: content stays in a capped, centred column.
- **Visitor prefers dark mode**: the site still shows the light theme (D-011).

## Requirements *(mandatory)*

### Functional Requirements

**Global shell and brand**

- **FR-001**: System MUST show one shared header and one shared footer on `/`, `/glossary`, `/privacy`, `/terms`, the 404 page and the error state. *(Source: D-005)*
- **FR-002**: The shared header MUST contain the new DrumR logo linking to `/`, links to the home sections (How it works, What you get, Agents, Get started, FAQ) that point to `/#<section>` from other pages, and a primary "Get the kits" button to `/#kits`. *(Source: D-005, D-013)*
- **FR-003**: Below 768 px wide, the header MUST replace the section links with a menu button that opens a menu listing every header link; the menu MUST close on Escape (focus returns to the button) and on link selection, and MUST remain usable without JavaScript. *(Source: D-007, ASSUMPTION for no-JS)*
- **FR-004**: The shared footer MUST show the logo, "© {current year} DrumR", links to Home, Get the kits, The three gates (`/glossary`), Privacy, Terms and `mailto:hello@perceptron-labs.com`, and the credit "A Perceptron Labs solution" linking to `https://perceptron-labs.com` in a new tab. *(Source: D-005, D-009, ASSUMPTION for the credit on every page)*
- **FR-005**: Every page and state MUST offer a "Skip to content" link as its first focusable element. *(Source: D-007)*
- **FR-006**: System MUST display the new DrumR logo mark and wordmark, keeping the name "DrumR", and the new favicon in place of the baseline mark. *(Source: D-009)*
- **FR-007**: System MUST use the light theme only, whatever the visitor's colour-scheme preference, with no theme toggle. *(Source: D-011)*
- **FR-008**: Every page MUST have its own title and meta description, and the site description MUST say "Problem-Solution Fit". *(Source: D-006, D-022)*
- **FR-009**: Every public page MUST declare Open Graph and Twitter card metadata with its own branded share image. *(Source: D-022)*
- **FR-010**: System MUST publish a sitemap listing `/`, `/glossary`, `/privacy` and `/terms`. *(Source: D-022)* `[no-ui]`
- **FR-011**: System MUST publish a robots file that allows all crawlers and points to the sitemap. *(Source: D-022)* `[no-ui]`

**Home: hero**

- **FR-012**: The hero MUST state in one sentence what DrumR is and name its audience (founders, product teams, innovation leads). *(Source: D-004, D-008, D-013)*
- **FR-013**: The hero MUST offer a primary "Get the kits" button to `#kits` and a secondary "How it works" link to `#how-it-works`. *(Source: D-013, ASSUMPTION for the secondary link)*
- **FR-014**: The hero MUST show two numbered steps as selectable monospaced text, the Ideation Kit install step copied word for word from the kit's README and then `/ideate`, each with a "Copy" button that copies exactly that text and confirms with a visible and screen-reader-announced "Copied" message. *(Source: D-013, D-025)*
- **FR-015**: The hero MUST show the note "Free and open source. Runs locally with Claude Code." and only stats that are true and self-explanatory ("3 gates", "12 agents"); the "10 Max grade" stat MUST be removed. *(Source: D-006, D-013, ASSUMPTION)*
- **FR-016**: The hero MUST NOT use a background photo or any decorative raster image. *(Source: D-012)*
- **FR-017**: The hero MUST show the site's only gates diagram, beside the value proposition from 1024 px wide and below it on narrower screens, showing Idea, PSF and PMF in order, each with its name and agent count in its gate colour as text, and governance spanning all three. *(Source: D-016, D-021, D-024, ASSUMPTION for the 1024 px breakpoint)*
- **FR-018**: The gates diagram MUST be complete and readable at rest; motion MAY play only on scroll or visitor interaction, MUST NOT auto-cycle and MUST NOT play under `prefers-reduced-motion`. *(Source: D-016, D-007)*

**Home: How it works**

- **FR-019**: System MUST show a "How it works" section (`#how-it-works`) with one text card per gate (Idea, PSF, PMF) and one for governance, each showing its name, guiding question, gate condition and agents in its gate colour, followed by one paragraph of at most 60 words on the method (Design Thinking, Lean, Agile). *(Source: D-013, D-021, D-024, ASSUMPTION for the word limit)*
- **FR-020**: "How it works" MUST link to `/glossary` with the label "Learn the three gates". *(Source: D-015, ASSUMPTION for the label)*

**Home: What you get**

- **FR-021**: System MUST show a "What you get" section (`#what-you-get`) that renders one real Ideation Kit run, provided by the user and anonymised where needed: a terminal transcript, a report summary and gate scores. *(Source: D-012, D-017)*
- **FR-022**: The sample run MUST be rendered as text and vector graphics with selectable text, with no raster screenshot. *(Source: D-017, D-012)*
- **FR-023**: Each gate score MUST show its label, its number and its scale (for example "8.4 / 10"), not colour or length alone. *(Source: D-007, D-017)*
- **FR-024**: "What you get" MUST state that the output comes from a real Ideation Kit run and link to the Ideation Kit repo in a new tab. *(Source: D-006, D-008, D-017)*

**Home: The agents**

- **FR-025**: System MUST show "The agents" section (`#agents`) listing all 12 agents grouped by gate (Idea 2, PSF 4, PMF 4, Governance 2), each with name, gate and one-sentence description, all visible at once with no tabs and no hover. *(Source: D-013, D-007, D-026)*
- **FR-026**: Agent descriptions MUST describe only what the kits do, with no mention of a platform, a structured experiment builder or connections to GitHub, analytics or ad platforms. *(Source: D-006)*
- **FR-027**: The PMF agents MUST be marked as part of the PMF Kit, shown as "Coming soon". *(Source: D-006, D-020)*

**Home: Get started**

- **FR-028**: System MUST show a "Get started" section at anchor `#kits` listing the Ideation Kit, PSF Kit and PMF Kit in gate order, each with kit name, gate, command or status, and repo address. *(Source: D-013, D-020, ASSUMPTION for keeping `#kits`)*
- **FR-029**: The Ideation Kit (`/ideate`) and PSF Kit (`/validate`) rows MUST link to `github.com/loicricci/DrumR_Ideation` and `github.com/loicricci/DrumR_PS_Fit` in a new tab. *(Source: D-008)*
- **FR-030**: The PMF Kit row MUST show "Coming soon" and MUST NOT link to any repository. *(Source: D-020)*

**Home: FAQ and removed sections**

- **FR-031**: System MUST show an FAQ section (`#faq`) with 4 to 6 entries covering requirements (Claude Code), cost (free, open source), data stays local, and the meaning of PSF and PMF, the last one linking to `/glossary`. *(Source: D-013, D-015, ASSUMPTION for the count)*
- **FR-032**: FAQ answers MUST be readable without JavaScript; collapsible entries MUST be operable by keyboard and expose their expanded state. *(Source: D-007)*
- **FR-033**: The home page MUST NOT contain the integrations logo bar, the "04 The platform" section, the standalone "02 The method" section, or any claim of integration with GitHub, Claude, ChatGPT, Slack, Google Analytics, Google Ads or X Ads. *(Source: D-006, D-013)*
- **FR-034**: Links to the legacy anchors `#stages` and `#methodology` MUST land on "How it works". *(Source: ASSUMPTION)*

**The three gates (`/glossary`)**

- **FR-035**: `/glossary` MUST stay served at the same URL, redesigned under the title "The three gates", with one section per gate showing name, acronym, guiding question, what happens, gate condition, kit and kit status. *(Source: D-015, D-020)*
- **FR-036**: All pages MUST name the gates "Ideation", "Problem-Solution Fit" and "Product-Market Fit", with hyphens and no en dashes. *(Source: D-006)*
- **FR-037**: `/glossary` MUST end with a "Get the kits" call to action linking to `/#kits`. *(Source: D-008, D-015)*

**Legal pages**

- **FR-038**: `/privacy` MUST be rewritten to state that the site collects no personal data, sets no cookies, runs no analytics and has no accounts or forms, that links to GitHub are covered by GitHub's own policy, and how to contact Perceptron Labs. *(Source: D-002, D-014)*
- **FR-039**: `/terms` MUST be rewritten for an informational static site, with no waitlist, accounts or stored user content, and MUST say each kit is licensed under the licence in its own repository. *(Source: D-002, D-014)*
- **FR-040**: `/privacy` and `/terms` MUST keep a shared legal layout with numbered sections and show a "Last updated" date equal to the release date. *(Source: D-014)*

**System states**

- **FR-041**: The 404 page MUST use the brand, say "Page not found" and offer a "Back to home" link to `/` and a "Get the kits" link to `/#kits`. *(Source: D-005, ASSUMPTION for the labels)*
- **FR-042**: The error state MUST use the brand, say "Something went wrong" with a plain-language message, and offer "Try again" (retries) and "Back to home". *(Source: D-005, ASSUMPTION for hiding raw error messages)*
- **FR-043**: The loading state MUST show a branded indicator with an accessible "Loading" status and no motion under `prefers-reduced-motion`. *(Source: D-005, D-007)*

**Content, tokens and brand deliverables**

- **FR-044**: Gates, agents and kits MUST be defined once in a single content source that every page, diagram and count reads, so the agent count shown always equals the number of agents defined. *(Source: ASSUMPTION, constitution v2.0.0 Principle II)* `[no-ui]`
- **FR-045**: System MUST define design tokens for the base, ink, one accent, the four gate colours (Idea, PSF, PMF, Governance), state colours, type scale, spacing, radius and motion durations, and every page MUST use only these tokens for colour and type. *(Source: D-021, D-023)* `[no-ui]`
- **FR-046**: The repository MUST include, in its `brand/` folder, a short Markdown brand guide (logo usage, palette, type scale, voice, imagery rules), a Markdown design-token list (name, value, role) and the logo files, linked from the README. *(Source: D-023, D-027)* `[no-ui]`
- **FR-047**: The decorative images (hero, platform and stage backgrounds, the AI-generated laptop photo), the legacy colour tokens and the unused style utilities MUST be removed, and no page may reference them. *(Source: D-012, ASSUMPTION)* `[no-ui]`
- **FR-048**: The image optimisation script MUST either be removed or repurposed to produce the share images. *(Source: D-012, D-022, ASSUMPTION)* `[no-ui]`

### Non-Functional Requirements

- **NFR-001** (Accessibility): Every page and state (`/`, `/glossary`, `/privacy`, `/terms`, 404, error, loading) passes a WCAG 2.2 AA audit: 0 violations in an automated audit and a pass on a manual keyboard and screen-reader review. *(Source: D-007)*
- **NFR-002** (Accessibility): Lighthouse accessibility score ≥ 95 on mobile for each of `/`, `/glossary`, `/privacy`, `/terms` and the 404 page. *(Source: D-018)*
- **NFR-003** (Performance): Lighthouse performance score ≥ 90 on mobile for each of `/`, `/glossary`, `/privacy`, `/terms` and the 404 page. *(Source: D-018)*
- **NFR-004** (Contrast): Text contrast is ≥ 4.5:1 (≥ 3:1 for text at 24 px, or 18.7 px bold, and larger), and gate colours used for graphics, borders or focus are ≥ 3:1 against their background, including text on the accent. *(Source: D-021, D-007)*
- **NFR-005** (Readability): No rendered text is smaller than 12 px at any viewport width. *(Source: D-007)*
- **NFR-006** (Motion): With `prefers-reduced-motion: reduce`, 0 animations or transitions run; without it, no element changes without a scroll or interaction trigger, and each animation lasts ≤ 400 ms. *(Source: D-016, ASSUMPTION for the 400 ms limit)*
- **NFR-007** (Input parity): 100 % of content and actions are reachable by keyboard alone and by touch alone, and 0 content is available only on hover. *(Source: D-007)*
- **NFR-008** (Focus): Every interactive element shows a focus indicator with ≥ 3:1 contrast against adjacent colours that is never fully hidden by the sticky header. *(Source: D-007)*
- **NFR-009** (Target size): Every pointer target is at least 24 × 24 CSS px. *(Source: D-007)*
- **NFR-010** (Responsiveness): At widths of 360, 768, 1024 and 1440 px, and at 200 % zoom, no page scrolls horizontally and no content is clipped. *(Source: D-007, ASSUMPTION for the widths)*
- **NFR-011** (Privacy): Loading any page sets 0 cookies, makes 0 requests to third-party domains and contains 0 forms. *(Source: D-008, D-014)*
- **NFR-012** (Security): 100 % of external links open in a new tab with `rel="noopener noreferrer"`. *(Source: D-008, specs/001-baseline NFR-005)*
- **NFR-013** (Resilience): With JavaScript disabled, 100 % of text content and kit links on every page are readable and usable. *(Source: ASSUMPTION)*
- **NFR-014** (Compatibility): 100 % of the acceptance scenarios of US-1 to US-12 pass, with 0 blocking layout or interaction defects, on every page (`/`, `/glossary`, `/privacy`, `/terms`, 404) in 12 browser versions: the 2 latest stable major versions, on the test date, of each of 6 browsers (Chrome, Edge, Firefox and Safari on desktop, Safari on iOS, Chrome on Android). Measured before each release by an automated end-to-end run on the Chromium, Firefox and WebKit engines plus a manual pass on 1 real iOS device and 1 real Android device (pass/fail per browser version). *(Source: ASSUMPTION)*
- **NFR-015** (Share preview): Each public page has a share image of 1200 × 630 px that renders correctly in the X, LinkedIn and Slack link previews (pass/fail). *(Source: D-022)*
- **NFR-016** (Honesty): A pre-launch review finds 0 claims on the site that the kit repositories cannot back up (pass/fail, checked against each kit's README and licence). *(Source: D-006, D-014)*
- **NFR-017** (Imagery): The site contains 0 AI-generated, stock or decorative raster images. *(Source: D-012)*
- **NFR-018** (Copy): All copy is in English, contains 0 em dashes and uses sentence-case headings (pass/fail review). *(Source: D-010, ASSUMPTION, specs/001-baseline NFR-006)*

### Key Entities *(content only, no persistence)*

- **Gate**: Idea, PSF, PMF. Step number, name, acronym, guiding question, description, gate condition, kit, command, availability and a gate colour token. PMF has availability "coming soon" and no repo (D-020, D-021).
- **Governance layer**: spans the three gates; has 2 agents and its own colour token (D-021).
- **Agent**: 12 in total. Name, one-sentence description, gate (Idea 2, PSF 4, PMF 4, Governance 2). Defined once (FR-044).
- **Kit**: name, gate, GitHub repo (none for PMF), command (`/ideate`, `/validate`) and status (D-020).
- **Sample run** (new): one real Ideation Kit run, made of a terminal transcript, a report summary and gate scores (label, value, scale). Anonymised where needed (D-017).
- **FAQ entry** (new): question, answer, optional link (D-013).
- **Legal section**: heading and body, rewritten (D-014).
- **Design token** (new): name, value, role. Groups: colour, type scale, spacing, radius, motion (D-021, D-023).
- **Share image** (new): one per public page (D-022).

## Changes to Existing Behaviour

All requirement IDs below refer to `specs/001-baseline/spec.md`. Paths are relative to `apps/web/`.

**Global shell**

- Modifies FR-001: the four routes stay; `/glossary` is retitled "The three gates" (see FR-035). A sitemap and a robots file are added (see FR-010, FR-011).
- Modifies FR-002: titles and descriptions stay per page; the site description says "Problem-Solution Fit" and every page gains Open Graph/Twitter metadata and a share image (see FR-008, FR-009).
- Replaces FR-003 and FR-009: new logo mark, wordmark and favicon (see FR-006).
- Replaces FR-004 to FR-007: one shared header (with mobile menu) and one shared footer on every page and state, replacing the per-page headers, footers and "Back to home" header links (see FR-001 to FR-004).
- Modifies FR-008: the Perceptron Labs credit moves to the shared footer on every page, not only home (see FR-004).

**Home page**

- Replaces FR-010 to FR-014: new hero copy, "Get the kits" plus "How it works", the install step and `/ideate` with Copy buttons (D-025), the gates diagram (D-024), honest stats; the "10 Max grade" stat, the `hero.webp` background and its preload, and the "what's that??" glossary link are removed (see FR-012 to FR-016, FR-020).
- Replaces FR-015 to FR-019: the animated lifecycle visual (orbits, pulses, 3.5 s auto-cycle, hover-only tooltips, overlay card, static sample result card) is replaced by a static gates diagram in the hero (D-024) and by the real sample run in "What you get" (see FR-017, FR-018, FR-021 to FR-024).
- Removes FR-020: the integrations logo bar (see FR-033).
- Replaces FR-021 to FR-023: "01 The pipeline", its stage card backgrounds and the Ideation Kit promo with the laptop photo are merged into "How it works", "What you get" and "Get started" (see FR-019, FR-021, FR-028).
- Replaces FR-024: "02 The method" becomes one paragraph in "How it works" (see FR-019).
- Modifies FR-025 to FR-027: "03 The fleet" becomes "The agents", with all 12 agents visible at once, without tabs or hover (D-026), the `platform.webp` background removed, descriptions rewritten and PMF agents marked "Coming soon" (see FR-025 to FR-027).
- Removes FR-028: "04 The platform" (see FR-033).
- Modifies FR-029 and FR-030: "05 Open source" becomes "Get started" at the same `#kits` anchor; the PMF row no longer links to `DrumR_PM_Fit` (see FR-028 to FR-030).
- Adds an FAQ section (see FR-031, FR-032).
- Anchors: `#stages` and `#methodology` now land on "How it works" (FR-034); `#features` no longer exists; `#agents` and `#kits` are kept.

**Other pages**

- Replaces FR-031 to FR-033: the glossary is redesigned as "The three gates" at the same URL, with hyphenated stage names (see FR-035 to FR-037).
- Modifies FR-034 and FR-035: the legal layout is kept and restyled; the text is rewritten and the "Last updated" date changes; the section counts (10 and 14) may change (see FR-038 to FR-040). Closes Known gap 2 (D-002).
- Modifies FR-036: the 404 page uses the brand and links to `/` instead of `/dashboard` (see FR-041). Closes Known gaps 1 and 3.
- Modifies FR-037: the error state uses the brand and adds "Back to home"; the raw error message is no longer shown (see FR-042).
- Modifies FR-038: the loading spinner uses the brand and respects reduced motion (see FR-043).

**Build, tokens and assets**

- Modifies FR-039: the `optimize:images` script is removed or repurposed for share images (see FR-048).
- FR-040 is unchanged: no environment variables, database or authentication.
- Replaces NFR-001: decorative WebP images and the hero preload no longer exist; performance is measured by Lighthouse (see NFR-003, NFR-017).
- Modifies NFR-002: font families may change with the rebrand but stay self-hosted (constitution v2.0.0 Principle III).
- Modifies NFR-003: responsive behaviour is now defined from 360 px to 1440 px and wider (see NFR-010).
- Replaces NFR-004: accessibility is raised to WCAG 2.2 AA (see NFR-001 to NFR-009).
- Extends NFR-005: adds 0 cookies and 0 third-party requests (see NFR-011, NFR-012).
- Replaces NFR-007: the `landing-*` and leftover neutral token sets, the unused utilities and the hard-coded stage colours are replaced by the new token set (see FR-045, FR-047). Closes Known gaps 12 and 13.

**Data migration**

- No persisted data exists, so there is nothing to migrate.
- The content arrays `stages` (home and glossary), `stageTabs`, `STAGE_META`, `methodologies` and `features` are consolidated into one content source; `methodologies` and `features` are retired (see FR-044).
- Files removed: `public/sections/hero.webp`, `public/sections/platform.webp`, `public/sections/report-drumr-v2.jpg`, `public/stages/*.webp`, `components/landing/integration-logos.tsx`; `public/icon.svg` and `components/landing/brand-logo.tsx` are replaced (see FR-006, FR-047).
- URL continuity: `/glossary`, `/privacy`, `/terms`, `/#kits` and `/#agents` keep working.

## Out of Scope

- New conversions: forms, newsletter, accounts or analytics (D-008).
- Dark mode (D-011).
- Renaming the product (D-009).
- Changing the audience (D-008).
- A/B testing or a feature flag; the redesign ships as one release (D-019).
- Changes to the kits themselves (the GitHub repos) (ASSUMPTION).
- Localisation; the site stays English only (ASSUMPTION).
- Shipping the PMF Kit (D-020).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In a 5-second test with 5 people from the target audience, at least 4 can say what DrumR is and how to start (D-018).
- **SC-002**: Visits to the kit repos referred by the DrumR site rise by 30 % over the 30 days after launch, compared with the 30 days before (D-018).
- **SC-003**: Every page scores at least 95 for accessibility and 90 for performance on mobile (D-018).
- **SC-004**: A pre-launch review finds 0 claims the kits cannot back up (D-006).
- **SC-005**: From any page, a visitor reaches an available kit repo in at most 2 activations (ASSUMPTION).

## Assumptions

- The kits' GitHub repos are not changed by this evolution.
- The site stays English only, and the copy conventions continue (no em dashes, sentence-case headings, short sentences).
- Supported widths are 360 px to 1440 px and wider; supported browsers are the last two versions of Chrome, Edge, Firefox and Safari, mobile included; there are no offline needs.
- The stack stays the same (constitution v2.0.0, Technical Constraints).
- Gates, agents and kits are defined once and shared by every page and diagram.
- `#kits` and `/glossary` keep working; legacy anchors map as in FR-034.
- The Perceptron Labs credit appears in the shared footer on every page.
- Hero stats are kept only if true and self-explanatory; "10 Max grade" is dropped.
- The 404 page offers "Back to home" to `/`.
- The FAQ has 4 to 6 entries.
- Retired items: legacy token sets, unused utilities, decorative images, the `methodologies` and `features` arrays.
- The error state shows a plain-language message instead of the raw technical error.

## Dependencies and Risks

- **Sample run**: "What you get" cannot be built until the user provides one real, anonymised Ideation Kit run (D-017).
- **Conversion baseline**: GitHub traffic data covers only the last 14 days; two snapshots at least 14 days apart must be captured before launch to measure SC-002 (D-018).
- **Attribution noise**: GitHub referrer data is aggregated by domain; other channels may move the numbers (D-018).
- **Licence and command accuracy**: the Terms and the hero install step and command must match each kit's real licence and README, defined in the kit repos; any README change must be mirrored on the site (D-013, D-014, D-025).
- **PMF timing**: if the PMF Kit ships during the redesign, the "Coming soon" states change together (D-020).
- **Single release**: with no flag (D-019), the pre-launch review against NFR-001 to NFR-003 and NFR-016 is the main safeguard.
- **Rebrand reach**: the kits' READMEs and existing social assets stay off-brand until updated with the brand guide (D-023).

## UX Decisions

_Added at the UX stage (2026-11-27). Design: `ux/design.pen`, index: `ux/manifest.json`. Where a decision below conflicts with an earlier line of this spec, the decision below wins._

- **UXD-01 Night theme (D-028, D-031)**: the site ships Light and Night. It follows the OS colour-scheme preference by default. A Light / Night / System switch sits in the header and in the mobile menu, and the choice is saved in the browser's `localStorage` (no cookie, so NFR-011 still holds). Night uses the `color-dark` tokens and the on-dark logo mark. This replaces FR-007, the edge case "Visitor prefers dark mode" and the "Dark mode" line of Out of Scope. The switch has 3 options with text labels in the menu and icons with accessible names in the header. Screens: S-01 · night, S-02 · menu-open.
- **UXD-02 Brand images (D-029, D-032)**: the brand renders are used as framed, decorative tiles (`alt=""`), never as backgrounds: `method-loop` next to the method paragraph, `governance-gate` on the governance card, `kits-open-source` in Get started, `stage-idea`, `stage-psf` and `stage-pmf` on the gate sections of `/glossary`, and `og-share` as the base of the share images. Light renders on Light; on Night they swap to `fleet-constellation`, `hero-orbit` and `og-share`. The hero stays image-free (FR-016 holds) and "What you get" stays text only (FR-022 holds). NFR-017 is amended to allow these renders only; the legacy images of FR-047 are still removed.
- **UXD-03 Hero copy**: H1 "Evidence, not conviction." The value proposition and audience (FR-012) are in the sentence below it: "DrumR is three free Claude Code kits that take founders, product teams and innovation leads from an idea to product-market fit, one gate at a time." Stats show as "3 gates" and "12 agents" (FR-015). The install step in the design is a stand-in until it is copied word for word from the Ideation Kit README (D-025).
- **UXD-04 Copy confirmation (FR-014)**: after Copy, the button reads "Copied" with a check icon for 2 seconds, the step gets an accent outline, and a polite live region says "Copied <text> to the clipboard". Screen: S-01 · copied.
- **UXD-05 Gates diagram (FR-017, FR-018)**: three columns with rising "evidence" bars in the gate colours (Idea short, PSF medium, PMF tall), each with its gate number, name (40 px) and agent count (24 px) in the gate colour, plus its guiding question. A dashed graphite band below spans all three for governance. Gate-coloured text is at least 24 px so the Idea green (3.2:1) meets the 3:1 large-text ratio of NFR-004.
- **UXD-06 Gate colour on cards (FR-019, NFR-004)**: the gate cards carry their gate colour in a top bar and a dot. Card text stays in the ink colour, because the Idea green fails 4.5:1 for small text.
- **UXD-07 Governance card**: in How it works, governance is one full-width card under the three gate cards, to show it spans them.
- **UXD-08 FAQ (FR-031, FR-032)**: 5 entries built on native `<details>`/`<summary>`, so answers work without JavaScript. The first entry is open on load.
- **UXD-09 Mobile menu (FR-003)**: below 768 px, the menu opens as a sheet under the header. It lists the five home sections, "The three gates", the theme switch and a full-width "Get the kits". Without JavaScript it is a `<details>` disclosure.
- **UXD-10 One diagram only (FR-017)**: `/glossary` uses three anchor pills (`#idea`, `#psf`, `#pmf`) instead of a second gates diagram.
- **UXD-11 Legal pages (FR-038 to FR-040)**: a short "In short" summary opens each page, above the numbered sections. The privacy page says that the theme choice stays in the browser's `localStorage` (follows from UXD-01).
- **UXD-12 Share images (FR-009, NFR-015)**: one 1200 × 630 image per public page (home, glossary, privacy, terms): Night ground with `og-share`, the on-dark logo, the page title and a one-line description. Screens: S-08.
- **UXD-13 Sample run placeholder (D-017)**: the transcript, report and scores drawn in S-01 are illustrative only. They must be replaced by the user's real, anonymised run before release.
- **UXD-14 Loading indicator (FR-043)**: a ring with an accent arc and a "Loading" status text. Under `prefers-reduced-motion` the arc does not rotate.

_Engaging redesign, added 2026-11-28 after the UX review ("flat and not engaging"). Decisions D-035 to D-039. Where these conflict with UXD-01 to UXD-14, these win._

- **UXD-15 Visual direction "Deep green, alive" (D-035)**: the home alternates dark and light grounds: dark hero → light How it works → dark What you get → light The agents → Rolex green Get started → light FAQ → dark closing CTA and footer. Dark panels always use the `color-dark` tokens (Night values), in both themes. The header sits on the dark hero (on-dark logo, accent "Get the kits"). The header and footer are dark on every page. The legal pages open with a dark title band. The 404, error and loading states are dark. Headings are left-aligned with a 56 px H2 and a lead on the right. The H1 is two lines, with "Evidence," in the accent colour. In Night, the light sections take the Night ground and their tiles switch to the surface colour.
- **UXD-16 Brand renders, extended (D-036)**: the hero shows the `hero-orbit` render (`alt=""`) at the top of the gates diagram panel, blended into the ground, above the gate labels so no label sits on the image. This replaces "The hero stays image-free" in UXD-02 and amends FR-016 and NFR-017 for this render. Also decorative (`alt=""`): `stage-idea`, `stage-psf` and `stage-pmf` at the top of the three gate tiles in How it works, `fleet-constellation` in The agents, and `hero-orbit` above the closing CTA, the `/glossary` intro, the 404 and the error state. The loading state shows no image.
- **UXD-17 Motion (D-037)**: motion plays only on load, scroll or interaction, lasts 400 ms or less, never loops and is fully replaced by the final state under `prefers-reduced-motion` (FR-018, NFR-006). M1: sections fade in and rise 16 px once, when 20 % in view, with a 60 ms stagger. M2: the hero evidence bars grow once on load, Idea, then PSF, then PMF; the labels are visible from the start. M3: the score arcs sweep and the numbers count up once when the report enters view; the final values are in the page from the start for screen readers. M4: the Copy check pops in over 200 ms (UXD-04). M5: buttons lift 1 px and kit tiles 2 px on hover, in 150 ms; focus rings never animate. M6: the terminal cursor does not blink. Spec frame: "Row · motion spec (D-037)".
- **UXD-18 Depth on dark panels (D-038)**: dark panels may use a soft green glow (a blurred accent light at 28 % opacity or less) behind the hero diagram and the What you get showcase. The on-dark primary button has an accent glow, and the report card casts a dark shadow over the terminal. Light sections stay flat and shadow-free. This amends the brand rule "Don't add shadows to cards or tiles" for dark panels only.
- **UXD-19 Primary button on dark (`Button/default · on-dark`)**: on dark panels, the primary button uses the accent fill (`#5fd39a`) with a green-black label (`#04140d`, 10:1), so that it is the brightest element. On light grounds, `Button/default` (Rolex green) is unchanged.
- **UXD-20 Closing CTA (FR-013, FR-014)**: before the footer, the home ends with "Your next idea deserves evidence.", a "Get the kits" button to `#kits` and a `/ideate` chip with a Copy button that works like FR-014.
- **UXD-21 Kit tiles (FR-028 to FR-030)**: Get started is a full-width Rolex green panel with three tiles. Each tile shows its number, gate badge, kit name, a one-line purpose, the command in large monospace, the repo address and "Open on GitHub". The whole tile of an available kit is the link, in a new tab (FR-029). The PMF tile has a dashed outline, shows "Coming soon" instead of a command, and is not a link (FR-030). The purpose lines must pass the NFR-016 honesty review.
- **UXD-22 How it works and The agents (FR-019, FR-025, FR-027)**: How it works shows a numbered journey track (1 Idea → 2 PSF → 3 PMF) above three dark gate tiles (render, gate colour bar, name, question, condition, agents, kit and command), then a bento row with the governance tile (dashed graphite outline, spanning the gates) and the method paragraph. The agents section puts a dark "12 agents" tile, with per-gate counts as text and bars, beside four gate groups. Each agent has an outline icon. PMF agents keep full text contrast and are marked by the "Coming soon" badge in their group header.

_Report photo, added 2026-11-28 after the second UX review ("add the report-drumr-v2 image somewhere in the page"). Decisions D-041 to D-043. Where these conflict with earlier lines of this spec, these win._

- **UXD-23 Report photo in What you get (D-041, D-042)**: `public/sections/report-drumr-v2.jpg` (a laptop showing a DrumR report) is kept as the one exception to the removal of legacy images. It sits in "What you get", under the terminal and report card: a full-width photo band (1120 × 560 on desktop, `object-fit: cover`, `radius.xl`, 1 px border), decorative (`alt=""`), with the caption "Your report, ready to share with your team." and the note "The Ideation Kit writes it to reports/ in your repo." below it. The sample run itself stays text and vector (FR-022 holds), and the hero stays free of this photo (FR-016 holds). This amends FR-047 and NFR-017 for this file only, and removes `public/sections/report-drumr-v2.jpg` from the "Files removed" list. `hero.webp`, `platform.webp` and `stages/*.webp` are still removed. Screens: S-01 · default, S-01 · night.
- **UXD-24 Release blocker: clean report photo (D-043)**: the current photo is AI-generated and shows garbled text ("DrumR Mestion Report", "MedBook"). Before launch it MUST be replaced by a clean version (a real photo, or the same scene with a legible, real report), with the same file name and framing. The NFR-016 honesty review checks this.
