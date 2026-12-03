# AGENTS.md

Guidance for agentic coding tools working in this repository.

## Project snapshot

- **Stack**: Next.js 16 (App Router), React 19, JavaScript (no TypeScript), Tailwind CSS v4, shadcn/base-nova UI.
- **Package manager**: npm (`package-lock.json` present).
- **Path alias**: `@/*` -> `./src/*` (`jsconfig.json`).
- **Key dirs**: `src/app` (routes/layout/styles), `src/components/ui` (shadcn primitives), `src/lib` (utilities), `src/assets` (static imported images), `public` (static public files).

## Commands

Run from repo root:

```bash
npm run dev      # Start Next dev server (http://localhost:3000)
npm run build    # Production build
npm run start    # Start production server
```

**Not configured**: no `lint`, `test`, or `typecheck` scripts in `package.json`. Do not invent them; add scripts only if requested.

**Single test**: no test runner is configured. If one is added, document the exact single-test command here.

## Code style and conventions

- **Language**: JavaScript/JSX (`.js`, `.jsx`); `tsx: false` in `components.json`. Match existing file extension/style.
- **Modules**: ES modules (`import`/`export`). Use `export default` for pages/layouts/components when that matches nearby files.
- **Imports**: prefer `@/` alias for app code. Keep external imports before local imports when editing; follow the surrounding file’s grouping.
- **Formatting**: follow existing formatting in the file. Current code uses double quotes, semicolons in most files, and Tailwind utility class strings.
- **Naming**: React components PascalCase; files in `src/components/ui` use lowercase names (e.g. `button.jsx`) per shadcn convention; route files follow Next App Router names (`page.jsx`, `layout.js`).
- **Styling**: Tailwind CSS v4 utilities; theme tokens/CSS vars live in `src/app/globals.css`. Prefer existing design tokens (`bg-background`, `text-foreground`, etc.) over ad-hoc colors.
- **UI components**: shadcn/base-nova style, `lucide-react` icons, Base UI primitives where used. Check `components.json` before adding components.
- **Utilities**: `cn` is exported from `src/lib/utils.js` (`export { cn } from "cn"`). Keep imports consistent with the file you edit; existing UI code imports from `cn` or `@/lib/utils` depending on context.
- **Types**: no TypeScript. Use clear prop names/JSDoc only when it materially helps; avoid large type-system migrations unless requested.

## Next.js / React patterns

- App Router conventions apply: server components by default; add `"use client"` only when needed.
- `next.config.mjs` enables `reactCompiler: true` and Tailwind turbopack CSS loader config; preserve unless task requires change.
- Use `next/image` for images when appropriate; local assets can be imported from `src/assets`.
- Metadata is exported from layout/page files as in existing Next patterns.

## Agent workflow

- Read nearby files before editing; preserve local patterns and unrelated user changes.
- Prefer `edit` for targeted changes; avoid broad rewrites.
- No Cursor rules (`.cursor/rules/`, `.cursorrules`) or Copilot instructions (`.github/copilot-instructions.md`) were found.
- After substantive code changes, run the most relevant available command (`npm run build` when practical). Report if you could not verify.
