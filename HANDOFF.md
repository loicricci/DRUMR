# HANDOFF — DrumR

> Produced by **Soft Factory**: a spec-driven software factory. **Read this file first, then build.**
> Everything here was clarified with the product owner, specified and approved before any code was written.
> The specification is the source of truth: if the code and the spec disagree, the spec wins.
> This is an **evolution of an existing product**. The code in this repository is the current product.
> Implement **only** feature `specs/002-drumr`, on top of what exists. Do not rewrite unchanged parts.

**Request:** "I want to review the design of the app"

## What is in this package

| Artifact | Path | What it is |
|----------|------|------------|
| Constitution | `.specify/memory/constitution.md` | Project principles and non-negotiable constraints |
| Existing product | `.factory/context.md`, `specs/001-baseline/spec.md` | What the product does today (as-is baseline, approved at Checkpoint 0) |
| Brief | `specs/002-drumr/brief.md` | What the owner wants, in their own terms (approved) |
| Decision log | `specs/002-drumr/decisions.md` | 43 decisions (D-xxx). Every requirement cites them |
| Specification | `specs/002-drumr/spec.md` | 48 functional (FR) + 18 non-functional (NFR) requirements, acceptance criteria, and "Changes to Existing Behaviour" (approved) |
| Brand | `brand/brand.md`, `brand/tokens.json` | Brand guideline and design tokens (W3C format) |
| UX | `ux/design.pen` | pen.dev document: 12 flows, 8 screens (approved) |
| UX exports | `ux/exports/*.png`, `ux/manifest.json` | Image of every flow and screen state, and the screen → FR map (the "as-is" state shows today's screen) |
| Traceability | `specs/002-drumr/traceability.md` | Decision → FR/NFR → flow → screen matrix (coherence check passed) |

## How to build it (instructions for the IDE agent)

1. Read `.specify/memory/constitution.md`, `.factory/context.md`, the existing spec(s), then `specs/002-drumr/spec.md` in full.
2. Look at the UX: `ux/manifest.json` lists every screen with its FRs and states. Open the PNGs in `ux/exports/`
   (or `ux/design.pen` in pen.dev with its MCP server, for exact layout, components and variables).
3. Map the design tokens in `brand/tokens.json` onto the product's existing theme and use them everywhere.
   Do not hard-code colours, fonts, radii or spacing. Follow `brand/brand.md`, including its do's and don'ts.
4. Build the UI with **shadcn/ui** components: the screens are designed with them, and `ux/manifest.json` lists the components of each screen.
   Theme them with the design tokens (step 3). Do not hand-roll a component shadcn/ui provides, and do not add a second component library.
   Use another library only if:
   - `brand/brand.md` names another UI kit or component library ("Existing UI kit")
   - the constitution, `specs/002-drumr/spec.md` or a decision (D-xxx) imposes another library or a stack that cannot host it
   - the existing product already uses another component library (see `.factory/context.md`): stay with it
5. With Spec Kit (the `speckit-*` skills are in `.claude/skills/`):
   - `/speckit-plan`: technical plan (use the existing stack and architecture unless the spec says otherwise)
   - `/speckit-tasks`: task breakdown. Each task references its FR/NFR IDs and the screen IDs (S-xx)
   - `/speckit-analyze`: consistency check
   - `/speckit-implement`: build
6. Each FR's acceptance scenarios (Given/When/Then) become tests. Each NFR becomes a measurable check.
   Existing tests must keep passing, except where "Changes to Existing Behaviour" says otherwise.
7. If something is ambiguous, do NOT guess: raise it with the product owner, so it can go back through Soft Factory as a change request.

## Coherence check

- ⚠️ dark: Primary (UI element / large text) on background is 2.46:1 (needs 3:1)
