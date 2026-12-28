# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

The package manager is Bun (`bun.lock`).

```bash
bun install
bun run dev        # dev server at http://localhost:3000
bun run build      # production build
bun run start      # serve the production build
bun run lint       # ESLint over the whole project
bun run lint app/page.tsx   # lint a single file
bunx tsc --noEmit  # type-check without building
```

No test framework is set up, so there is no command to run tests.

## Architecture

A Next.js 16 App Router app (React 19, TypeScript strict, Tailwind CSS 4) with three static routes: `/` (advantages of Claude), `/commands` (Claude Code commands) and `/skills` (skills in `~/.claude/skills`, read from disk at build time by `lib/skills.ts`). There is no backend or client-side state. `SPEC.md` describes the product behavior and user scenarios.

- All three pages render through `app/components/card-list-page.tsx`, so change layout and styling there.
- Content lives in the `advantages` array in `app/page.tsx` and the `commands` array in `app/commands/page.tsx`. `SPEC.md` repeats both in tables, so update them together.
- Tailwind 4 is configured in CSS: theme tokens are declared with `@theme inline` in `app/globals.css`, and there is no `tailwind.config.*` file. PostCSS loads it through `@tailwindcss/postcss`.
- Dark mode follows `prefers-color-scheme`, both for the CSS variables in `globals.css` and for Tailwind's `dark:` variants. There is no theme toggle.
- Fonts: `app/layout.tsx` loads Geist with `next/font` and exposes it as CSS variables. `globals.css` sets `body` to Arial, so Geist applies only where the `font-sans` or `font-mono` classes are used.
- The `@/*` import alias resolves to the repository root.
