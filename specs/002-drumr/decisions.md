# Decision log — DrumR

Every answer given to the factory is recorded here. Requirements in `spec.md` cite these IDs as their source.

## D-001 · 1. What counts as 'the app' today?

- **Stage:** discover
- **Answer:** Static website only (working tree)
- **Recommended:** Yes: baseline = static website only, as in the working tree. The deleted SaaS app is out of scope.
- **When:** 2026-11-27T21:43:00.043Z

## D-002 · 2. Legal pages mention a waitlist and accounts

- **Stage:** discover
- **Answer:** Record as a known gap (stale copy)
- **Recommended:** Yes: record it as a known gap. The pages render as they are today, but their claims don't match the product.
- **When:** 2026-11-27T21:43:00.043Z

## D-003 · How deep should the design review go?

- **Stage:** grill
- **Answer:** (c) Full redesign / rebrand
- **Recommended:** Yes: (b) Refresh. Keep the dark forest editorial identity, rework weak layouts and components, and fix all known design gaps.
- **When:** 2026-11-27T21:52:57.137Z

## D-004 · What is the main problem you want solved?

- **Stage:** grill
- **Answer:** Clarity & conversion first
- **Recommended:** Yes: the main problem is clarity and conversion (understand DrumR fast, then click through to a kit). Generic look, inconsistency and mobile/accessibility are supporting problems.
- **When:** 2026-11-27T21:52:57.137Z

## D-005 · Which pages are in scope?

- **Stage:** grill
- **Answer:** All pages and states
- **Recommended:** Yes: all pages and system states, with one shared header, footer and visual system.
- **When:** 2026-11-27T21:52:57.137Z

## D-006 · Can the review change content and structure, not just visuals?

- **Stage:** grill
- **Answer:** Yes, content and structure too
- **Recommended:** Yes: the review may remove, merge, reorder or rewrite sections and copy so they match what the kits really do.
- **When:** 2026-11-27T21:52:57.137Z

## D-007 · Accessibility and mobile target

- **Stage:** grill
- **Answer:** Yes: WCAG 2.2 AA, mobile menu, no hover-only content, prefers-reduced-motion respected, no text under 12 px.
- **Recommended:** Yes: WCAG 2.2 AA, mobile menu, no hover-only content, prefers-reduced-motion respected, no text under 12 px. *(accepted)*
- **When:** 2026-11-27T21:52:57.137Z

## D-008 · Audience and conversion stay the same?

- **Stage:** grill
- **Answer:** Yes: same audience and the same single conversion (click to a GitHub kit repo). No forms, accounts or analytics are added.
- **Recommended:** Yes: same audience and the same single conversion (click to a GitHub kit repo). No forms, accounts or analytics are added. *(accepted)*
- **When:** 2026-11-27T21:52:57.137Z

## D-009 · Keep the name, redraw the logo?

- **Stage:** grill
- **Answer:** Yes: keep the name DrumR and the Perceptron Labs credit. Design a new logo mark, wordmark and favicon.
- **Recommended:** Yes: keep the name DrumR and the Perceptron Labs credit. Design a new logo mark, wordmark and favicon. *(accepted)*
- **When:** 2026-11-27T21:55:57.247Z

## D-010 · Brand personality

- **Stage:** grill
- **Answer:** Yes: (a) Precise & technical, with a human, readable voice. It fits Claude Code users and a GitHub conversion.
- **Recommended:** Yes: (a) Precise & technical, with a human, readable voice. It fits Claude Code users and a GitHub conversion. *(accepted)*
- **When:** 2026-11-27T21:55:57.247Z

## D-011 · Light or dark?

- **Stage:** grill
- **Answer:** Yes: light only. It reads better for long explanations and clearly breaks from the current dark look. Dark mode can come later.
- **Recommended:** Yes: light only. It reads better for long explanations and clearly breaks from the current dark look. Dark mode can come later. *(accepted)*
- **When:** 2026-11-27T21:55:57.247Z

## D-012 · Imagery

- **Stage:** grill
- **Answer:** Yes: no AI-generated or stock imagery. Use real kit outputs (terminal, sample report, scores) plus custom brand diagrams.
- **Recommended:** Yes: no AI-generated or stock imagery. Use real kit outputs (terminal, sample report, scores) plus custom brand diagrams. *(accepted)*
- **When:** 2026-11-27T21:55:57.247Z

## D-013 · New home page structure

- **Stage:** grill
- **Answer:** Yes: adopt this structure. Remove the integrations bar and the platform section, and fold the method into 'How it works'.
- **Recommended:** Yes: adopt this structure. Remove the integrations bar and the platform section, and fold the method into 'How it works'. *(accepted)*
- **When:** 2026-11-27T21:55:57.247Z

## D-014 · Fix the stale legal copy?

- **Stage:** grill
- **Answer:** Yes: rewrite Privacy and Terms to match the static site, with a new 'Last updated' date.
- **Recommended:** Yes: rewrite Privacy and Terms to match the static site, with a new 'Last updated' date. *(accepted)*
- **When:** 2026-11-27T21:55:57.247Z

## D-015 · What happens to the glossary page?

- **Stage:** grill
- **Answer:** Yes: keep it as a separate, redesigned page, linked from 'How it works' and the FAQ. Keep the /glossary URL working.
- **Recommended:** Yes: keep it as a separate, redesigned page, linked from 'How it works' and the FAQ. Keep the /glossary URL working. *(accepted)*
- **When:** 2026-11-27T21:56:55.880Z

## D-016 · Motion in the hero diagram

- **Stage:** grill
- **Answer:** Yes: static and readable by default, subtle motion only, no auto-cycle, and no motion with prefers-reduced-motion.
- **Recommended:** Yes: static and readable by default, subtle motion only, no auto-cycle, and no motion with prefers-reduced-motion. *(accepted)*
- **When:** 2026-11-27T21:56:55.880Z

## D-017 · Where does the real sample output come from?

- **Stage:** grill
- **Answer:** Yes: you provide one real Ideation Kit run; the site renders it as HTML/SVG (crisp, accessible, selectable text).
- **Recommended:** Yes: you provide one real Ideation Kit run; the site renders it as HTML/SVG (crisp, accessible, selectable text). *(accepted)*
- **When:** 2026-11-27T21:56:55.880Z

## D-018 · How do we know the redesign worked?

- **Stage:** grill
- **Answer:** Yes: 5-second test (4 of 5 understand), +30 % GitHub referrals over 30 days, Lighthouse accessibility ≥ 95 and performance ≥ 90 on mobile.
- **Recommended:** Yes: 5-second test (4 of 5 understand), +30 % GitHub referrals over 30 days, Lighthouse accessibility ≥ 95 and performance ≥ 90 on mobile. *(accepted)*
- **When:** 2026-11-27T21:56:55.880Z

## D-019 · Deadline and rollout

- **Stage:** grill
- **Answer:** Yes: one single release that replaces the whole site, no hard deadline.
- **Recommended:** Yes: one single release that replaces the whole site, no hard deadline. *(accepted)*
- **When:** 2026-11-27T21:56:55.880Z

## D-020 · PMF Kit 'Coming soon'

- **Stage:** grill
- **Answer:** Yes: show the PMF Kit as 'Coming soon' with no repo link until it ships.
- **Recommended:** Yes: show the PMF Kit as 'Coming soon' with no repo link until it ships. *(accepted)*
- **When:** 2026-11-27T21:56:55.880Z

## D-021 · Colour constraints for the new palette

- **Stage:** grill
- **Answer:** Yes: off-white/ink base, one accent, one token colour per gate, AA contrast, mint not required.
- **Recommended:** Yes: off-white/ink base, one accent, one token colour per gate, AA contrast, mint not required. *(accepted)*
- **When:** 2026-11-27T21:58:34.762Z

## D-022 · Social sharing and SEO basics

- **Stage:** grill
- **Answer:** Yes: include a branded share image per page, a sitemap and a robots file.
- **Recommended:** Yes: include a branded share image per page, a sitemap and a robots file. *(accepted)*
- **When:** 2026-11-27T21:58:34.762Z

## D-023 · Brand deliverables

- **Stage:** grill
- **Answer:** Yes: a short brand guide plus a design-token list, reusable by the kits' READMEs.
- **Recommended:** Yes: a short brand guide plus a design-token list, reusable by the kits' READMEs. *(accepted)*
- **When:** 2026-11-27T21:58:34.762Z

## D-024 · 1. Where does the gates diagram go?

- **Stage:** spec
- **Answer:** A) Diagram in the hero, gate details in How it works. Visitors see the method at first glance, and there is still only one diagram to keep accurate.
- **Recommended:** A) Diagram in the hero, gate details in How it works. Visitors see the method at first glance, and there is still only one diagram to keep accurate. *(accepted)*
- **When:** 2026-11-27T22:06:42.200Z

## D-025 · 2. What command does the hero show?

- **Stage:** spec
- **Answer:** A) Install step + /ideate, both copied word for word from the Ideation Kit README, each with a Copy button.
- **Recommended:** A) Install step + /ideate, both copied word for word from the Ideation Kit README, each with a Copy button. *(accepted)*
- **When:** 2026-11-27T22:06:42.201Z

## D-026 · 3. How are the 12 agents shown?

- **Stage:** spec
- **Answer:** A) All 12 visible at once, grouped by gate. Nothing is hidden, it works without JavaScript, and an innovation lead can scan the whole system.
- **Recommended:** A) All 12 visible at once, grouped by gate. Nothing is hidden, it works without JavaScript, and an innovation lead can scan the whole system. *(accepted)*
- **When:** 2026-11-27T22:06:42.201Z

## D-027 · 4. Where do the brand guide and token list live?

- **Stage:** spec
- **Answer:** A) Markdown files in the brand/ folder of this repository, with the logo files. Easy to copy into the kits' READMEs and adds no page to the site.
- **Recommended:** A) Markdown files in the brand/ folder of this repository, with the logo files. Easy to copy into the kits' READMEs and adds no page to the site. *(accepted)*
- **When:** 2026-11-27T22:06:42.201Z

## D-028 · 1. Night (dark) theme

- **Stage:** brand
- **Answer:** (b) Ship Light + Night now (overrides D-011)
- **Recommended:** Yes: (a) Light only for this release (D-011 stays). The Night values are recorded in tokens.json under color-dark for later, with darkMode=false.
- **When:** 2026-11-27T22:17:44.758Z

## D-029 · 2. AI-generated imagery

- **Stage:** brand
- **Answer:** (b) Use the images on the site (overrides D-012)
- **Recommended:** Yes: (a) Keep D-012. The images are an art-direction reference only and are not shipped on the site.
- **When:** 2026-11-27T22:17:44.758Z

## D-030 · 1. Open the design document

- **Stage:** ux
- **Answer:** done
- **Recommended:** done *(accepted)*
- **When:** 2026-11-27T22:20:24.215Z

## D-031 · 2. How does a visitor get the Night theme? (D-028 vs FR-007)

- **Stage:** ux
- **Answer:** (a) OS preference + switch
- **Recommended:** (a) OS preference + switch *(accepted)*
- **When:** 2026-11-27T22:20:24.215Z

## D-032 · 3. Where do the brand images go? (D-029 vs FR-016, NFR-017)

- **Stage:** ux
- **Answer:** Yes, as proposed
- **Recommended:** Yes, as proposed *(accepted)*
- **When:** 2026-11-27T22:20:24.215Z

## D-033 · Save the document as ux/design.pen

- **Stage:** ux
- **Answer:** done
- **Recommended:** done *(accepted)*
- **When:** 2026-11-27T22:21:15.109Z

## D-034 · Rename the exports

- **Stage:** ux
- **Answer:** done
- **Recommended:** done *(accepted)*
- **When:** 2026-11-28T10:00:43.209Z

## D-035 · 1. Overall direction: "Deep green, alive"

- **Stage:** ux
- **Answer:** Yes, go with this direction
- **Recommended:** Yes, go with this direction *(accepted)*
- **When:** 2026-11-28T10:05:56.119Z

## D-036 · 2. Brand render in the hero

- **Stage:** ux
- **Answer:** Yes, use hero-orbit in the hero
- **Recommended:** Yes, use hero-orbit in the hero *(accepted)*
- **When:** 2026-11-28T10:05:56.119Z

## D-037 · 3. Motion

- **Stage:** ux
- **Answer:** Yes, add this motion
- **Recommended:** Yes, add this motion *(accepted)*
- **When:** 2026-11-28T10:05:56.119Z

## D-038 · 4. Depth on dark panels

- **Stage:** ux
- **Answer:** Yes, allow the glow on dark panels
- **Recommended:** Yes, allow the glow on dark panels *(accepted)*
- **When:** 2026-11-28T10:05:56.119Z

## D-039 · 5. Order of delivery

- **Stage:** ux
- **Answer:** Yes, all screens in this order
- **Recommended:** Yes, all screens in this order *(accepted)*
- **When:** 2026-11-28T10:05:56.119Z

## D-040 · 1. Rename the exports

- **Stage:** ux
- **Answer:** done
- **Recommended:** done *(accepted)*
- **When:** 2026-11-28T10:25:46.208Z

## D-041 · 1. Keep the photo despite D-012?

- **Stage:** ux
- **Answer:** Yes, keep this one photo as an exception
- **Recommended:** Yes, keep this one photo as an exception *(accepted)*
- **When:** 2026-11-28T10:30:05.683Z

## D-042 · 2. Where on the Home page?

- **Stage:** ux
- **Answer:** A) What you get, under the sample run
- **Recommended:** A) What you get, under the sample run *(accepted)*
- **When:** 2026-11-28T10:30:05.683Z

## D-043 · 3. Garbled text in the photo

- **Stage:** ux
- **Answer:** Yes, add it as a release blocker
- **Recommended:** Yes, add it as a release blocker *(accepted)*
- **When:** 2026-11-28T10:30:05.683Z
