# Agent Instructions

## Competition rules first

This repository is an Aethermind 2026 entry.

- Until **December 11, 2026, 12:00 PM**, it may contain only the static frontend mockup and documentation. Do not add backend logic, database schemas, API routes, API integrations or AI/ML code before then.
- From December 11 to 20, every member who writes code commits from their own GitHub account, on at least 8 of the 10 days. Commit small, real increments. Never bulk-upload pre-written code.
- List every AI tool, outside API and open-source tool in `README.md`.
- Code freeze: December 21, 2:00 PM.

## Stack

- Next.js 16 App Router with `output: "export"`, React 19, TypeScript
- HeroUI v3 (`@heroui/react`, `@heroui/styles`), Motion, Tailwind CSS 4
- Biome, Vitest
- **Bun only.** Do not use npm, pnpm, yarn or npx.

## Structure

```
app/                  Routes: /, /plant, /alarms, /copilot, /impact
components/           Page components, HMI building blocks (hmi.tsx), logo and animated SVG scenes
hooks/                Client hooks (demo clock)
lib/                  Scripted demo data and utilities
tests/                Unit tests
```

## Commands

- `bun install`, `bun run dev`, `bun run build`, `bun run start`
- `bun run typecheck`, `bun run check`, `bun run test`

Run `bun run typecheck`, `bun run check`, `bun run test` and `bun run build` before reporting work as done.

## UI

- Read `app/globals.css` before any UI change. It is the source of truth for color, radius and spacing tokens.
- Use semantic spacing utilities: `gap-layout`, `px-layout-sm`, `gap-element`.
- Use `text-md` or larger for body copy.
- Control Room palette, following ISA-101 HMI practice: white or night `#16191c` grounds, steel `#d5dbe0` panels and borders, black ink. Colour only for real status: alarm red `#e8251a`, warning amber `#c98a1a`, OK green `#2e7d4f`. No blue accents, gradients or soft shadows.
- Headings use Inter Tight, body text Inter.
- Mobile-first: every page must work at 360px.
- Bangla text uses the `font-bengali` utility.
- Use HeroUI compound components (`Card.Header`, `Meter.Fill`, `Slider.Thumb`). Read `node_modules/@heroui/react/docs/components/<name>.md` before using one.
- HeroUI buttons take `onPress`, not `onClick`. Style a `Link` as a button with `buttonVariants()`.
- Graphics are code: SVG plus Motion. Animate SVG with transforms (`x`, `y`, `scale`, `rotate`), not `cx`, `cy` or `height`, so Safari animates them too.
- Respect `prefers-reduced-motion` with `useReducedMotion`.

## Next.js 16

This version has breaking changes. Read the relevant guide in `node_modules/next/dist/docs/` before writing code.
