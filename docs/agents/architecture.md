# Stack and architecture

## Stack

- [React](https://react.dev) 19
- [TypeScript](https://www.typescriptlang.org)
- [Next.js](https://nextjs.org) 16 (App Router, `app/` directory)
- [Tailwind CSS](https://tailwindcss.com) v4 (CSS-first config via `@theme` in `app/globals.css`, no `tailwind.config.*`)
- [shadcn/ui](https://ui.shadcn.com) + [Base UI](https://base-ui.com) primitives, [class-variance-authority](https://cva.style) for variants, [lucide-react](https://lucide.dev) for icons

> When new stack pieces are added (Drizzle, a database, BetterAuth, etc.), update this section,
> and the stack summary in `AGENTS.md`, in the same change that introduces them.

## Architecture notes

- **No backend yet.** All content is authored directly in `lib/*.ts`/`.json` modules and consumed
  by `app/**/page.tsx` at build/render time. The `enquiry-form.tsx` component validates locally
  and drafts an email — it does not call an API.
- **Styling is Tailwind v4, CSS-first, utilities only.** There is no `tailwind.config.*`; theme
  tokens (colors, the black-canvas/white-nav brand palette, fonts, animations) are defined via
  `@theme` in `app/globals.css`, which otherwise holds only the Tailwind import and element
  defaults in `@layer base` (see the Tailwind-first rule in `AGENTS.md`). All component styling
  lives in `className` utilities; there are no component classes or CSS modules. See [`DESIGN.md`](../../DESIGN.md) for the full spec (colors, type, spacing,
  motion).
- **Path alias:** `@/*` resolves to the repo root (`tsconfig.json`), e.g. `@/lib/company-data`.
- **Routing:** every content section (`solutions`, `sectors`, `projects`) follows the same
  index + `[slug]` + `loading.tsx` pattern under `app/`.
- **`references/`** is historical/reference-only material (old PDFs, retired CSS/components,
  one-off extraction scripts) and is never imported by live app code.
