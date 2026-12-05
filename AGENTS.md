# Agent Instructions

## Competition rules first

This repository is an Aethermind 2026 entry.

- Until **December 11, 2026, 12:00 PM**, it may contain only the static frontend mockup and documentation. Do not add backend logic, database schemas, API routes, API integrations or AI/ML code before then.
- From December 11 to 20, every member who writes code commits from their own GitHub account, on at least 8 of the 10 days. Commit small, real increments. Never bulk-upload pre-written code.
- List every AI tool, outside API and open-source tool in `README.md`.
- Code freeze: December 21, 2:00 PM.

## Stack

- Next.js 16 App Router with `output: "export"`, React 19, TypeScript
- shadcn/ui on Base UI, Tailwind CSS 4
- Biome, Vitest
- **Bun only.** Do not use npm, pnpm, yarn or npx.

## Structure

```
app/                  Routes: /, /plant, /alarms, /copilot, /impact
components/           Page components, shared UI and shadcn primitives in components/ui/
hooks/                Client hooks (demo clock)
lib/                  Scripted demo data and utilities
tests/                Unit tests
```

## Commands

- `bun install`, `bun run dev`, `bun run build`, `bun run start`
- `bun run typecheck`, `bun run check`, `bun run test`
- `bunx shadcn@latest add <component>`

Run `bun run typecheck`, `bun run check`, `bun run test` and `bun run build` before reporting work as done.

## UI

- Read `app/globals.css` before any UI change. It is the source of truth for color, radius and spacing tokens.
- Use semantic spacing utilities: `gap-layout`, `px-layout-sm`, `gap-element`.
- Use `text-md` or larger for body copy.
- No purple gradients. Off-white and dark gray surfaces.
- Mobile-first: every page must work at 360px.
- Bangla text uses the `font-bengali` utility.
- Base UI uses the `render` prop instead of `asChild`. A `Button` rendered as a link needs `nativeButton={false}`.

## Next.js 16

This version has breaking changes. Read the relevant guide in `node_modules/next/dist/docs/` before writing code.
