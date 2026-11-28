# Traceability — DrumR

Generated 2026-11-28T10:33:02.886Z. Status: **PASSED**

## Functional requirements → UX

| FR | Requirement | Source decisions | Flows | Screens |
|----|-------------|------------------|-------|---------|
| FR-001 | System MUST show one shared header and one shared footer on `/`, `/glossary`, `/privacy`, `/terms`, the 404 pa | D-005 | F-09 | S-01, S-03, S-04, S-05, S-06, S-07 |
| FR-002 | The shared header MUST contain the new DrumR logo linking to `/`, links to the home sections (How it works, Wh | D-005, D-013 | F-03 | S-01, S-02 |
| FR-003 | Below 768 px wide, the header MUST replace the section links with a menu button that opens a menu listing ever | D-007 | F-04 | S-02 |
| FR-004 | The shared footer MUST show the logo, "© {current year} DrumR", links to Home, Get the kits, The three gates ( | D-005, D-009 | F-09 | S-01 |
| FR-005 | Every page and state MUST offer a "Skip to content" link as its first focusable element. *(Source: D-007)* | D-007 | F-04 | S-01, S-02 |
| FR-006 | System MUST display the new DrumR logo mark and wordmark, keeping the name "DrumR", and the new favicon in pla | D-009 | — | S-01 |
| FR-007 | System MUST use the light theme only, whatever the visitor's colour-scheme preference, with no theme toggle. * | D-011 | — | S-01 |
| FR-008 | Every page MUST have its own title and meta description, and the site description MUST say "Problem-Solution F | D-006, D-022 | F-11 | S-01, S-08 |
| FR-009 | Every public page MUST declare Open Graph and Twitter card metadata with its own branded share image. *(Source | D-022 | F-11 | S-08 |
| FR-010 | System MUST publish a sitemap listing `/`, `/glossary`, `/privacy` and `/terms`. *(Source: D-022)* `[no-ui]` | D-022 | — | _no UI_ |
| FR-011 | System MUST publish a robots file that allows all crawlers and points to the sitemap. *(Source: D-022)* `[no-u | D-022 | — | _no UI_ |
| FR-012 | The hero MUST state in one sentence what DrumR is and name its audience (founders, product teams, innovation l | D-004, D-008, D-013 | F-01 | S-01, S-02 |
| FR-013 | The hero MUST offer a primary "Get the kits" button to `#kits` and a secondary "How it works" link to `#how-it | D-013 | F-01, F-03 | S-01, S-02 |
| FR-014 | The hero MUST show two numbered steps as selectable monospaced text, the Ideation Kit install step copied word | D-013, D-025 | F-01 | S-01, S-02 |
| FR-015 | The hero MUST show the note "Free and open source. Runs locally with Claude Code." and only stats that are tru | D-006, D-013 | F-01 | S-01 |
| FR-016 | The hero MUST NOT use a background photo or any decorative raster image. *(Source: D-012)* | D-012 | F-01 | S-01 |
| FR-017 | The hero MUST show the site's only gates diagram, beside the value proposition from 1024 px wide and below it  | D-016, D-021, D-024 | F-01, F-02 | S-01, S-02 |
| FR-018 | The gates diagram MUST be complete and readable at rest; motion MAY play only on scroll or visitor interaction | D-016, D-007 | F-02 | S-01 |
| FR-019 | System MUST show a "How it works" section (`#how-it-works`) with one text card per gate (Idea, PSF, PMF) and o | D-013, D-021, D-024 | F-02 | S-01 |
| FR-020 | "How it works" MUST link to `/glossary` with the label "Learn the three gates". *(Source: D-015, ASSUMPTION fo | D-015 | F-02 | S-01 |
| FR-021 | System MUST show a "What you get" section (`#what-you-get`) that renders one real Ideation Kit run, provided b | D-012, D-017 | F-05 | S-01 |
| FR-022 | The sample run MUST be rendered as text and vector graphics with selectable text, with no raster screenshot. * | D-017, D-012 | F-05 | S-01 |
| FR-023 | Each gate score MUST show its label, its number and its scale (for example "8.4 / 10"), not colour or length a | D-007, D-017 | F-05 | S-01 |
| FR-024 | "What you get" MUST state that the output comes from a real Ideation Kit run and link to the Ideation Kit repo | D-006, D-008, D-017 | F-05 | S-01 |
| FR-025 | System MUST show "The agents" section (`#agents`) listing all 12 agents grouped by gate (Idea 2, PSF 4, PMF 4, | D-013, D-007, D-026 | F-06 | S-01 |
| FR-026 | Agent descriptions MUST describe only what the kits do, with no mention of a platform, a structured experiment | D-006 | F-06 | S-01 |
| FR-027 | The PMF agents MUST be marked as part of the PMF Kit, shown as "Coming soon". *(Source: D-006, D-020)* | D-006, D-020 | F-06 | S-01 |
| FR-028 | System MUST show a "Get started" section at anchor `#kits` listing the Ideation Kit, PSF Kit and PMF Kit in ga | D-013, D-020 | F-03 | S-01 |
| FR-029 | The Ideation Kit (`/ideate`) and PSF Kit (`/validate`) rows MUST link to `github.com/loicricci/DrumR_Ideation` | D-008 | F-03 | S-01 |
| FR-030 | The PMF Kit row MUST show "Coming soon" and MUST NOT link to any repository. *(Source: D-020)* | D-020 | F-03 | S-01 |
| FR-031 | System MUST show an FAQ section (`#faq`) with 4 to 6 entries covering requirements (Claude Code), cost (free,  | D-013, D-015 | F-07 | S-01 |
| FR-032 | FAQ answers MUST be readable without JavaScript; collapsible entries MUST be operable by keyboard and expose t | D-007 | F-07 | S-01 |
| FR-033 | The home page MUST NOT contain the integrations logo bar, the "04 The platform" section, the standalone "02 Th | D-006, D-013 | — | S-01 |
| FR-034 | Links to the legacy anchors `#stages` and `#methodology` MUST land on "How it works". *(Source: ASSUMPTION)* | — | — | S-01 |
| FR-035 | `/glossary` MUST stay served at the same URL, redesigned under the title "The three gates", with one section p | D-015, D-020 | F-08 | S-03 |
| FR-036 | All pages MUST name the gates "Ideation", "Problem-Solution Fit" and "Product-Market Fit", with hyphens and no | D-006 | F-08 | S-01, S-03 |
| FR-037 | `/glossary` MUST end with a "Get the kits" call to action linking to `/#kits`. *(Source: D-008, D-015)* | D-008, D-015 | F-03, F-08 | S-03 |
| FR-038 | `/privacy` MUST be rewritten to state that the site collects no personal data, sets no cookies, runs no analyt | D-002, D-014 | F-10 | S-04 |
| FR-039 | `/terms` MUST be rewritten for an informational static site, with no waitlist, accounts or stored user content | D-002, D-014 | F-10 | S-04 |
| FR-040 | `/privacy` and `/terms` MUST keep a shared legal layout with numbered sections and show a "Last updated" date  | D-014 | F-10 | S-04 |
| FR-041 | The 404 page MUST use the brand, say "Page not found" and offer a "Back to home" link to `/` and a "Get the ki | D-005 | F-03, F-09 | S-05 |
| FR-042 | The error state MUST use the brand, say "Something went wrong" with a plain-language message, and offer "Try a | D-005 | F-09 | S-06 |
| FR-043 | The loading state MUST show a branded indicator with an accessible "Loading" status and no motion under `prefe | D-005, D-007 | F-09 | S-07 |
| FR-044 | Gates, agents and kits MUST be defined once in a single content source that every page, diagram and count read | — | — | _no UI_ |
| FR-045 | System MUST define design tokens for the base, ink, one accent, the four gate colours (Idea, PSF, PMF, Governa | D-021, D-023 | — | _no UI_ |
| FR-046 | The repository MUST include, in its `brand/` folder, a short Markdown brand guide (logo usage, palette, type s | D-023, D-027 | F-12 | _no UI_ |
| FR-047 | The decorative images (hero, platform and stage backgrounds, the AI-generated laptop photo), the legacy colour | D-012 | — | _no UI_ |
| FR-048 | The image optimisation script MUST either be removed or repurposed to produce the share images. *(Source: D-01 | D-012, D-022 | — | _no UI_ |

## Non-functional requirements

| NFR | Requirement | Source decisions | Measurable |
|-----|-------------|------------------|------------|
| NFR-001 | Every page and state (`/`, `/glossary`, `/privacy`, `/terms`, 404, error, loading) passes a WCAG 2.2 AA audit: | D-007 | yes |
| NFR-002 | Lighthouse accessibility score ≥ 95 on mobile for each of `/`, `/glossary`, `/privacy`, `/terms` and the 404 p | D-018 | yes |
| NFR-003 | Lighthouse performance score ≥ 90 on mobile for each of `/`, `/glossary`, `/privacy`, `/terms` and the 404 pag | D-018 | yes |
| NFR-004 | Text contrast is ≥ 4.5:1 (≥ 3:1 for text at 24 px, or 18.7 px bold, and larger), and gate colours used for gra | D-021, D-007 | yes |
| NFR-005 | No rendered text is smaller than 12 px at any viewport width. *(Source: D-007)* | D-007 | yes |
| NFR-006 | With `prefers-reduced-motion: reduce`, 0 animations or transitions run; without it, no element changes without | D-016 | yes |
| NFR-007 | 100 % of content and actions are reachable by keyboard alone and by touch alone, and 0 content is available on | D-007 | yes |
| NFR-008 | Every interactive element shows a focus indicator with ≥ 3:1 contrast against adjacent colours that is never f | D-007 | yes |
| NFR-009 | Every pointer target is at least 24 × 24 CSS px. *(Source: D-007)* | D-007 | yes |
| NFR-010 | At widths of 360, 768, 1024 and 1440 px, and at 200 % zoom, no page scrolls horizontally and no content is cli | D-007 | yes |
| NFR-011 | Loading any page sets 0 cookies, makes 0 requests to third-party domains and contains 0 forms. *(Source: D-008 | D-008, D-014 | yes |
| NFR-012 | 100 % of external links open in a new tab with `rel="noopener noreferrer"`. *(Source: D-008, specs/001-baselin | D-008 | yes |
| NFR-013 | With JavaScript disabled, 100 % of text content and kit links on every page are readable and usable. *(Source: | — | yes |
| NFR-014 | 100 % of the acceptance scenarios of US-1 to US-12 pass, with 0 blocking layout or interaction defects, on eve | — | yes |
| NFR-015 | Each public page has a share image of 1200 × 630 px that renders correctly in the X, LinkedIn and Slack link p | D-022 | yes |
| NFR-016 | A pre-launch review finds 0 claims on the site that the kit repositories cannot back up (pass/fail, checked ag | D-006, D-014 | yes |
| NFR-017 | The site contains 0 AI-generated, stock or decorative raster images. *(Source: D-012)* | D-012 | yes |
| NFR-018 | All copy is in English, contains 0 em dashes and uses sentence-case headings (pass/fail review). *(Source: D-0 | D-010 | yes |

## Screens

| Screen | Name | FRs | States |
|--------|------|-----|--------|
| S-01 | Home | FR-001, FR-002, FR-004, FR-005, FR-006, FR-007, FR-008, FR-012, FR-013, FR-014, FR-015, FR-016, FR-017, FR-018, FR-019, FR-020, FR-021, FR-022, FR-023, FR-024, FR-025, FR-026, FR-027, FR-028, FR-029, FR-030, FR-031, FR-032, FR-033, FR-034, FR-036 | as-is, default, night, copied, keyboard-focus |
| S-02 | Mobile home and menu (360 px) | FR-002, FR-003, FR-005, FR-012, FR-013, FR-014, FR-017 | default, menu-open |
| S-03 | The three gates | FR-001, FR-035, FR-036, FR-037 | as-is, default |
| S-04 | Legal pages | FR-001, FR-038, FR-039, FR-040 | as-is, default |
| S-05 | Not found (404) | FR-001, FR-041 | as-is, default |
| S-06 | Error state | FR-001, FR-042 | as-is, default |
| S-07 | Loading state | FR-001, FR-043 | as-is, default |
| S-08 | Share images (1200 × 630) | FR-008, FR-009 | home, glossary, privacy, terms |

## Issues

- ⚠️ **contrast**: dark: Primary (UI element / large text) on background is 2.46:1 (needs 3:1)
