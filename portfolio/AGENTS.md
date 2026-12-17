<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AI Collaboration & Architecture Guide

This portfolio is intentionally structured for fast, low-context, safe editing with AI coding assistants (Antigravity, Claude, Gemini, GitHub Copilot).

## Directory Map

- `types/portfolio.ts` — Strict TypeScript contracts for all portfolio data (`ProfileData`, `ProjectItem`, `GenAIData`, etc.).
- `content/*.json` — Modular, isolated data files (edit these without touching React components):
  - `content/profile.json` — Identity, headline, bio, nav links, hero metrics
  - `content/stack.json` — Layered architecture stack items
  - `content/experience.json` — Work history commits
  - `content/projects.json` — Featured project modules (drives Spotlight view & dynamic category filters)
  - `content/genai.json` — Gen AI applications, tools, and concepts
  - `content/education.json` — Education & achievements
- `lib/content.ts` — Typed content loader, category selector (`getProjectCategories`), and Markdown serializer (`formatPortfolioAsMarkdown` used by `/llms.txt`).
- `lib/theme.ts` — Day/Night theme helpers and `THEME_INIT_SCRIPT`.
- `lib/visits.ts` — Server-side visitor counter store (Supabase RPC in production + HMAC-signed visitor IDs + local dev file store fallback).
- `components/ui/` — Reusable primitives (`Section`, `SectionHeading`, `SurfaceCard`, `Tag`, `Reveal`, `VisitorCounter`).
- `components/layout/` — App chrome (`Nav`).
- `components/sections/` — Feature sections (`Hero`, `StackDiagram`, `Experience`, `Projects`, `GenAI`, `Education`, `Contact`).
- `app/api/visits/route.ts` — `GET` / `POST` endpoint for atomic visitor tracking with configurable 24h deduplication.
- `app/llms.txt/route.ts` — Static Markdown endpoint summarizing the portfolio for AI agents.
- `supabase/schema.sql` — PostgreSQL tables, RLS lockdown, and atomic `record_portfolio_visit` RPC for Supabase.
- `scripts/sync-github.mjs` — Compares live GitHub repositories against `content/projects.json`.

## Rules for AI Edits

1. **Content changes go in `content/*.json` only** unless a new UI field is required in `types/portfolio.ts`.
2. **Never hardcode colors in components.** Use semantic Tailwind tokens backed by CSS variables in `app/globals.css` (`bg-bg`, `bg-panel`, `bg-panel-soft`, `text-ink`, `text-muted`, `text-accent`, `text-wire`, `text-spark`, `text-mint`, `border-line`, `border-line-strong`) so both Day and Obsidian Night themes stay consistent.
3. **Reuse `components/ui/*` primitives** (`Section`, `SectionHeading`, `SurfaceCard`, `Tag`, `Reveal`) instead of duplicating card shells, badges, or section wrappers.
4. **Always verify after edits:**
   - `npm run typecheck`
   - `npm run lint`
   - `npm run build`
   - `npm run sync:github` (to check for new GitHub repos)
