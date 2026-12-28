# SelfCAD App (frontend)

Redesigned SelfCAD frontend: coming-soon page, projects dashboard and editor UI.
Built to be shown to the client first, then moved into the real SelfCAD React app.

## Tech stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4**: design tokens live in `src/app/globals.css` (see `DESIGN.md`)
- **shadcn/ui** style components on **Radix UI** (`src/components/ui`)
- **lucide-react** icons, **zustand** for UI state, **next-themes** for light/dark

## Getting started

```bash
npm install
cp .env.example .env.local     # Windows: copy .env.example .env.local
npm run dev
```

Open http://localhost:3000.

| Script | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run lint` | ESLint |
| `npm run format` | Prettier (sorts Tailwind classes too) |

## Folder structure

```
src/
├── app/                 # routes only (Next.js specific)
│   ├── (marketing)/     # / → coming soon
│   └── (app)/           # /dashboard, /editor/[projectId]
├── components/
│   ├── ui/              # shadcn primitives (button, dialog, dropdown-menu …)
│   ├── common/          # app-wide blocks (logo, icon-button …)
│   └── icons/
├── features/            # dashboard/, new-project/, editor/ (one folder per feature)
├── services/            # data layer: mocks now, real API later
├── hooks/  lib/  config/  types/  providers/
```

## Conventions

- File and folder names: **kebab-case** (`project-card.tsx`, `use-projects.ts`)
- Component names in code: **PascalCase** (`export function ProjectCard()`)
- Hooks start with `use-`, stores end with `-store`, services with `-service`
- Import with the `@/` alias, never long relative paths
- Next.js-only APIs (`next/link`, `next/navigation`) stay in `app/` or thin wrappers,
  so `components/` and `features/` can move into the SelfCAD React app unchanged

## Mock data vs real backend

All data goes through `src/services`. With `NEXT_PUBLIC_USE_MOCKS=true` the
services return mock data from `src/services/mocks`. To use the real API set
`NEXT_PUBLIC_USE_MOCKS=false` and `NEXT_PUBLIC_API_URL` in `.env.local`.

## Adding shadcn components

`components.json` is configured, so on your machine you can run:

```bash
npx shadcn@latest add tabs
```
