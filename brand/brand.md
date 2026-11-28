# Brand guideline — DrumR

> Output of the Brand stage. Describes **identity and rules, not layouts**.
> Items marked `ASSUMPTION` were not in the supplied guideline: the factory proposed a default.
> Items marked `MISSING` are required and still need an answer.
> Source column: `guideline` (from the supplied files/URL), `D-xxx` (an answer), or `ASSUMPTION`.

Supplied guideline: the `brand/` folder, v2 (`brand/README.md`, `brand/design-tokens/tokens.json`, `brand/logos/`, `brand/colors/drumr-palette.png`, `brand/images/`). Its summary: *"Rolex green, all greens, Apple-pure."* Machine-readable output: `brand/tokens.json`.

## Required

| Item | Value | Source |
|------|-------|--------|
| Logo | **Mark (orbit):** main `brand/logos/drumr-mark.svg` (+ `-512.png`, `-1024.png`), with a Rolex green arc, graphite rings and centre dot, for light grounds · on dark: `brand/logos/drumr-mark-on-dark.svg` (+ PNG), with a luminous green-300 arc, for the `#04140d` ground · app icon / favicon / social avatar: `brand/logos/drumr-app-icon.svg` (+ PNG), a white orbit on Rolex green with a green-200 centre dot. **Wordmark:** live text "DrumR" in Hanken Grotesk 600, letter-spacing -0.03em, 21px / 24px line height. Gap from mark to wordmark: 12px (`space-3`). | guideline, D-009 |
| Primary colour(s) | **Rolex green `#006039`**: "THE DrumR colour". Used for the primary CTA fill, brand panels, the logo arc, success and PMF on light. White on it is 7.7:1. Pressed / hover: green-800 `#00452a`. | guideline |
| Typography | Headings: **Inter** 600 with tight negative tracking (fallback `-apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif`) · Body: **Inter** 400, 17px / 1.47 · Wordmark only: **Hanken Grotesk** 600 · Code / slash commands: `ui-monospace, "SF Mono", Menlo, monospace` | guideline |
| Tone of voice | **Precise, technical, human, readable, evidence-led.** DrumR explains what the kits do in short, plain, declarative sentences and backs every claim with evidence instead of conviction. Writing rules: sentence case, no em dashes. | D-010, guideline (type samples), code: commit `cecbad7` |

## Recommended

| Item | Value | Source |
|------|-------|--------|
| Secondary / accent colours | **One hue: all greens, no orange.** Accent (green used as text: links, eyebrows, indices, icons, focus) is `#006039` on light and luminous green-300 `#5fd39a` on dark. Brand-soft tint (badges, selected rows, backing for green text) is green-100 `#e6f2eb` on light and green-850 `#0f2e20` on dark. Full scale: green-950 `#04140d`, 900 `#0a2318`, 850 `#0f2e20`, 800 `#00452a`, 600 `#1f7a4f`, 500 `#4f9f76`, 400 `#4fae7f`, 300 `#5fd39a`, 200 `#7ee0a8`, 100 `#e6f2eb`. In `tokens.json` the "secondary" slot is mapped to green-800 `#00452a` because the guideline names no separate secondary colour. | guideline; secondary-slot mapping ASSUMPTION |
| Stage colours (one per gate) | The green gets stronger as the evidence grows. **Idea** (light `#4f9f76` · dark `#457f61`): palest, "an idea is still faint"; for fills, dots and large labels only. **PSF** (light `#1f7a4f` · dark `#4fae7f`). **PMF** (light `#006039` · dark `#7ee0a8`): strongest, "proven". **Governance** (light `#6e6e73` · dark `#86868b`): neutral graphite, "oversight takes no side". | guideline |
| Neutrals (background, surface, text, muted text, border) | **Light:** background `#ffffff` (pure white, lots of it) · surface `#f5f5f7` · muted fill `#e8e8ed` · text `#1d1d1f` (never pure black) · muted text `#6e6e73` · border `#d2d2d7` (decorative hairline). **Night:** background green-950 `#04140d` (a green-black, never pure black) · surface `#0a2318` · muted fill `#0f2e20` · text `#f5f5f7` · muted text sage-300 `#a3b8ad` · border `#1c3a2c`. | guideline |
| Status colours (success, warning, error, info) | **Success** is the brand green: `#006039` light / `#5fd39a` dark ("passed gate"). **Warning** ("needs more evidence", a yellow, never orange): `#8a6d00` / `#ffd60a`. **Error / danger** (destructive actions, failed gates): `#d70015` / `#ff453a`. **Info:** `#0066cc` / `#2997ff`. Info is not in the guideline; these are Apple-system blues that match the Apple-derived danger and warning values. | guideline; info ASSUMPTION |
| Light / dark mode | **Both themes ship: Light (default) and Night.** Light is the default ground. Night is the green-black theme. | guideline, D-028 (overrides D-011) |
| Type feel (size impression, heading weight) | Large, airy, Apple-like display type. Every heading is weight 600 with negative tracking. Scale: display-xl 80px / 1.05 / -0.03em (hero, one per page; 48px on mobile) · display-lg 56px / 1.07 / -0.025em (section; 40px on mobile) · display-md 40px / 1.1 / -0.02em (tile) · stat 64px / 1 / -0.03em (big numbers) · title 28px / 1.14 / -0.015em · eyebrow 21px / 600 in accent · lead 21px / 1.38 in muted text · body 17px / 1.47 / -0.01em · body-strong 17px / 600 · button 17px / 400 · body-sm 14px / 1.43 · caption 12px (the smallest size) · command 14px mono in accent. | guideline |
| Shape & density (corners, spacing) | **Generous and calm: space separates, not lines or shadows.** Radius: sm 8px (inputs, chips, inline code) · md 12px (list panels, images in tiles) · **lg 18px (cards and tiles, the default)** · xl 28px (hero tiles, full-width visual panels) · full 980px (pill buttons, segmented controls, dots). Spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 96, 160px. Section padding is 160px on desktop and 96px on mobile. Tile padding is 40px (32px on mobile). Layout: container 1120px, centred headline + lead block 692px, thin translucent nav 52px high, 1px hairlines only inside lists. Shadow: none by default. `shadow-raise` (`0 4px 24px rgba(0,0,0,.08)`, `.4` on dark) is only for the active segmented-control pill and floating menus. | guideline |
| Iconography | Outline icons with round caps and joins, stroke 1.5–1.75px, to match the logo's stroked arcs (lucide-style). Colour is text or accent green, never a second hue. Sizes 16/20/24px, 4px gap to the label. | ASSUMPTION |
| Imagery | **The 12 supplied brand renders, used on the site** (`brand/images/web/*.webp`, full-res PNG in `brand/images/hi-res/`, overview in `brand/images/images-contact-sheet.jpg`). They are abstract, glossy 3D green objects with no people and no text. **Dark set** (luminous green on green-black, for Night surfaces and dark brand panels): hero-orbit, stage-idea, stage-psf, stage-pmf, fleet-constellation, og-share. **Light set** (frosted-glass and solid Rolex green objects on white/gray-50): method-loop, governance-gate, idea-scoring, market-intelligence, ceo-report, kits-open-source. `og-share` is the social share image. These images are AI-generated (gpt-image-2.6). | guideline, D-029 (overrides D-012) |

## Do's & don'ts
- Do use Rolex green `#006039` as the one brand colour, and keep every accent inside the green scale.
- Do use lots of pure white on light and the green-black `#04140d` on Night. Separate blocks with space and surface colour.
- Do use green as text through the accent token: Rolex green on light, luminous green-300 on dark.
- Do show the gates as a green ramp (Idea pale → PSF mid → PMF strongest) with Governance in neutral graphite.
- Do give every keyboard focus a 2px ring in accent green, offset 2px.
- Do keep one display-xl headline per page.
- Do use the dark image set on dark grounds and the light set on light grounds.
- Do write in sentence case, with short declarative sentences and evidence over hype.
- Don't use orange anywhere. Warning is a yellow.
- Don't use pure black for text or backgrounds (`#1d1d1f` on light, `#04140d` on dark).
- Don't use Hanken Grotesk for anything but the wordmark.
- Don't use green-500 (Idea, 3.2:1) for body text. It is for fills, dots and large text only.
- Don't add shadows to cards or tiles. Shadow is reserved for the active segmented pill and floating menus. Exception on dark panels only (D-038): a soft accent glow (blurred, 28 % opacity or less) behind a hero visual, a glow on the on-dark primary button, and a dark drop shadow for an overlapping card.
- Don't draw hairlines between sections. Use them only inside lists, and sparingly.
- Don't use em dashes in copy.

## Optional
- Motion feel: static and readable by default, subtle motion only, no auto-cycling, and no motion when `prefers-reduced-motion` is set (D-016).
- Reference products: "Apple-pure" (the Apple product-page look: white space, large Inter / SF-style display type, pill buttons, gray-50 tiles). Rolex green is the signature colour (guideline).
- Accessibility ambition: WCAG 2.2 AA, a mobile menu, no hover-only content, prefers-reduced-motion respected, no text under 12px (D-007). The guideline's token notes give contrast ratios for every text pairing.
- Existing UI kit: none stated: shadcn/ui (factory default)

## Contrast check
_Computed by Soft Factory (WCAG 2.2 AA). The brand is never changed automatically._

| Mode | Pair | Foreground | Background | Ratio | Needed | Result |
|------|------|-----------|------------|-------|--------|--------|
| light | Body text on background | `#1d1d1f` | `#FFFFFF` | 16.83:1 | 4.5:1 | ✅ pass |
| light | Body text on surface | `#1d1d1f` | `#f5f5f7` | 15.46:1 | 4.5:1 | ✅ pass |
| light | Muted text on background | `#6e6e73` | `#FFFFFF` | 5.07:1 | 4.5:1 | ✅ pass |
| light | Text on primary | `#FFFFFF` | `#006039` | 7.69:1 | 4.5:1 | ✅ pass |
| light | Primary (UI element / large text) on background | `#006039` | `#FFFFFF` | 7.69:1 | 3:1 | ✅ pass |
| light | Error text on background | `#d70015` | `#FFFFFF` | 5.38:1 | 4.5:1 | ✅ pass |
| light | Success indicator on background | `#006039` | `#FFFFFF` | 7.69:1 | 3:1 | ✅ pass |
| dark | Body text on background | `#f5f5f7` | `#04140d` | 17.36:1 | 4.5:1 | ✅ pass |
| dark | Body text on surface | `#f5f5f7` | `#0a2318` | 15.23:1 | 4.5:1 | ✅ pass |
| dark | Muted text on background | `#a3b8ad` | `#04140d` | 9.02:1 | 4.5:1 | ✅ pass |
| dark | Text on primary | `#FFFFFF` | `#006039` | 7.69:1 | 4.5:1 | ✅ pass |
| dark | Primary (UI element / large text) on background | `#006039` | `#04140d` | 2.46:1 | 3:1 | ⚠️ fails AA |
| dark | Error text on background | `#ff453a` | `#04140d` | 5.55:1 | 4.5:1 | ✅ pass |
| dark | Success indicator on background | `#5fd39a` | `#04140d` | 10.14:1 | 3:1 | ✅ pass |
