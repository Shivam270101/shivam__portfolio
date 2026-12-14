# Shivam Ambekar — Portfolio

A Next.js 16 (App Router) + Tailwind CSS v4 portfolio with a bright Day & Obsidian Night theme, spotlight project switcher, Generative AI showcase, and an AI-ready modular architecture.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Visit `http://localhost:3000/llms.txt` for the machine-readable Markdown version of the portfolio.

## Scripts

```bash
npm run typecheck    # Run TypeScript compiler check
npm run lint         # Run ESLint
npm run build        # Production build
npm run sync:github  # Compare GitHub repos against content/projects.json
```

## Architecture

- `AGENTS.md` / `CLAUDE.md` — Instructions and editing playbooks for AI assistants
- `types/portfolio.ts` — Strict TypeScript interfaces
- `content/*.json` — Modular content files (`profile`, `stack`, `experience`, `projects`, `genai`, `education`)
- `lib/` — Typed content loader (`content.ts`) and theme helpers (`theme.ts`)
- `components/ui/` — Reusable primitives (`Section`, `SectionHeading`, `SurfaceCard`, `Tag`, `Reveal`)
- `components/layout/` — Navigation (`Nav`)
- `components/sections/` — Page sections (`Hero`, `StackDiagram`, `Experience`, `Projects`, `GenAI`, `Education`, `Contact`)
- `app/llms.txt/route.ts` — Static AI-readable Markdown endpoint
