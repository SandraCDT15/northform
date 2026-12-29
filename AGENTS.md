## NORTHFORM Frontend Specification

### Source of Truth

- Before implementing any frontend feature or making visual design decisions, consult docs/LANDING_PAGE_SPEC.md. This document is the authoritative source of truth for NORTHFORM's brand identity, visual direction, visual design, website structure, motion, responsive behavior, accessibility, and technical requirements.
- Respect its existing decisions. Do not independently redefine the brand identity, color palette, typography direction, or visual language. New visual decisions must be consistent with the specification.
- For typography, layout, photography, animation, responsive behavior, and accessibility, follow the requirements in the specification; do not create alternative or competing guidance here.
- When a requirement is unclear, inspect both the specification and the existing implementation before deciding. If it remains unclear, ask for clarification rather than inventing a design decision.
- No separate landing-page specification was found in the repository during this update. If it is still unavailable when frontend work begins, ask the user to provide it or identify its location before making specification-dependent design decisions.

### Palette Reference

Use these established palette values from the NORTHFORM design direction; do not replace them with independently selected colors:

- Warm Ivory: `#F3F0E9`
- Soft Stone: `#D9D2C5`
- Muted Olive: `#9A9A80`
- Charcoal: `#45463F`
- Deep Ink: `#252622`

### Implementation Guidelines

- Work in controlled milestones; do not implement multiple milestones in one task.
- Inspect the relevant existing code before modifying it.
- Preserve the landing-page specification and reuse existing dependencies, architecture, and conventions.
- Avoid unnecessary dependencies and unrelated refactoring.
- Verify changes after implementation.
- The upcoming design-foundation milestone translates the specification into CSS design tokens, global theme variables, typography configuration, spacing and layout foundations, responsive breakpoints, and base styling conventions. Do not implement those elements as part of documentation-only work.

### Technical Boundaries

The project uses the Next.js App Router, TypeScript, React, and its existing styling and dependency setup. Preserve the existing architecture and conventions; do not change frameworks or introduce dependencies without a task-specific need.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
