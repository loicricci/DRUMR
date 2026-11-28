# DrumR design tokens

The token list for the website and the kits' READMEs. Machine-readable source: [`tokens.json`](tokens.json).
On the site, the tokens live in `apps/web/app/globals.css` and are used through Tailwind utilities (`bg-background`, `text-accent`, `bg-gate-psf`...). Brand rules: [`brand.md`](brand.md).

## Colour

| Token | Light | Night | Role |
|-------|-------|-------|------|
| `background` | `#ffffff` | `#04140d` | Page ground |
| `surface` | `#f5f5f7` | `#0a2318` | Tiles, panels, code blocks |
| `muted` | `#e8e8ed` | `#0f2e20` | Muted fills, tracks, segmented controls |
| `foreground` | `#1d1d1f` | `#f5f5f7` | Body and heading text. Never pure black |
| `muted-foreground` | `#6e6e73` | `#a3b8ad` | Secondary text, leads, captions |
| `border` | `#d2d2d7` | `#1c3a2c` | Hairlines inside lists, outlines |
| `primary` | `#006039` | `#006039` | Rolex green, THE DrumR colour. Brand panels, logo arc |
| `primary-hover` | `#00452a` | `#00452a` | Pressed and hover state of the primary fill |
| `cta` | `#006039` | `#5fd39a` | Primary button fill. On dark it is the luminous accent |
| `cta-foreground` | `#ffffff` | `#04140d` | Primary button label |
| `accent` | `#006039` | `#5fd39a` | Green used as text: links, eyebrows, indices, icons |
| `brand-soft` | `#e6f2eb` | `#0f2e20` | Tinted backing for badges and callouts |
| `ring` | `#006039` | `#5fd39a` | Focus ring, 2 px, offset 2 px |
| `gate-idea` | `#4f9f76` | `#457f61` | Idea gate. Fills, dots and text of 24 px or more only |
| `gate-psf` | `#1f7a4f` | `#4fae7f` | PSF gate |
| `gate-pmf` | `#006039` | `#7ee0a8` | PMF gate, the strongest green |
| `gate-governance` | `#6e6e73` | `#86868b` | Governance layer, neutral graphite |
| `success` | `#006039` | `#5fd39a` | Passed gate |
| `warning` | `#8a6d00` | `#ffd60a` | Needs more evidence. A yellow, never orange |
| `error` | `#d70015` | `#ff453a` | Failed gate, errors |
| `info` | `#0066cc` | `#2997ff` | Information |

Dark panels (hero, What you get, header, footer, system states) always use the Night values, in both themes. The Get started panel uses Rolex green as its ground.

## Type

| Token | Value | Role |
|-------|-------|------|
| `font-sans` | Inter, then `-apple-system`, `SF Pro Display`, `system-ui` | Headings (600) and body (400) |
| `font-brand` | Hanken Grotesk 600 | The "DrumR" wordmark only |
| `font-mono` | `ui-monospace`, `SF Mono`, Menlo | Commands and code |
| `text-4xl` | 80 px / 1.05, tracking -0.03em | Display, one per page (48 px on phones) |
| `text-stat` | 64 px / 1 | Big numbers |
| `text-3xl` | 56 px / 1.07, tracking -0.025em | Section heading (40 px on phones) |
| `text-2xl` | 40 px / 1.1 | Tile heading |
| `text-xl` | 28 px / 1.14 | Title |
| `text-lg` | 21 px / 1.38 | Eyebrow (600, accent) and lead (muted) |
| `text-base` | 17 px / 1.47 | Body |
| `text-sm` | 14 px / 1.43 | Small body, labels, commands |
| `text-xs` | 12 px | Captions. The smallest size on the site |

## Shape, space and layout

| Token | Value | Role |
|-------|-------|------|
| `radius-sm` | 8 px | Inputs, chips, inline code |
| `radius-md` | 12 px | List panels, images in tiles |
| `radius-lg` | 18 px | Cards and tiles (default) |
| `radius-xl` | 28 px | Hero tiles, full-width panels |
| `radius-pill` | 980 px | Pill buttons, badges, segmented controls |
| Spacing | 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 96, 160 px | Section padding 160 px desktop, 96 px phone |
| `container-page` | 1120 px | Content width |
| `container-text` | 692 px | Text column (legal pages, centred leads) |
| `spacing-header` | 52 px | Header height |
| `shadow-raise` | `0 4px 24px rgb(0 0 0 / .08)`, `.4` on dark | Active segmented pill, floating menus, overlapping card on dark |

## Motion

| Token | Value | Role |
|-------|-------|------|
| `duration-fast` | 150 ms | Hover lift (buttons 1 px, tiles 2 px) |
| `duration-base` | 200 ms | Copy check pop |
| `duration-slow` | 400 ms | Section reveal, bar growth, score sweep. The longest allowed |
| `ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | All motion |

Motion plays only on load, scroll or interaction, never loops, and is off under `prefers-reduced-motion`.

## Logo files

In [`logos/`](logos/): `drumr-mark.svg` (light grounds), `drumr-mark-on-dark.svg` (dark grounds), `drumr-app-icon.svg` (favicon, avatar), each with 512 and 1024 px PNGs.
