# DrumR website

The public website for DrumR. It presents the three open source Claude Code kits
that take a product from Idea to Problem-Solution Fit to Product-Market Fit:

| Gate | Kit | Repo |
|------|-----|------|
| Ideation | Ideation Kit (`/ideate`) | [DrumR_Ideation](https://github.com/loicricci/DrumR_Ideation) |
| Problem-Solution Fit | PSF Kit (`/validate`) | [DrumR_PS_Fit](https://github.com/loicricci/DrumR_PS_Fit) |
| Product-Market Fit | PMF Kit | Coming soon |

It is a static Next.js site: no database, no accounts, no cookies, no environment variables.

## Getting started

Requires Node.js 22+ and pnpm 9+.

```bash
pnpm install
pnpm dev
```

The site runs at `http://localhost:3002`.

## Project structure

```
apps/web/
  app/              Pages (home, /glossary, /privacy, /terms, 404, error),
                    share images, sitemap and robots
  components/site/  Shared header, footer, logo, theme switch, copy button
  components/ui/    shadcn/ui primitives (button, badge, toggle group)
  lib/content.ts    The single content source: gates, agents, kits, FAQ, sample run
  public/v2/        Brand renders
  scripts/          share-images.mjs (prepares the share image background)
brand/              Brand guide, design tokens and logo files
specs/              Specifications (002-drumr is the current redesign)
```

Copy, kit links, agents and the sample run all live in `apps/web/lib/content.ts`.
When the PMF Kit ships, set its `repo`, `command` and `available` there and every
page updates.

## Brand

- [Brand guide](brand/brand.md): logo usage, palette, type scale, voice and imagery rules
- [Design tokens](brand/tokens.md): every token with its value and role ([JSON](brand/tokens.json))
- [Logo files](brand/logos/)
