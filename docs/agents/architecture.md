# Stack and architecture

## Stack

- [React](https://react.dev) 19
- [TypeScript](https://www.typescriptlang.org)
- [Next.js](https://nextjs.org) 16 (App Router, `app/` directory)
- [Tailwind CSS](https://tailwindcss.com) v4 (CSS-first config via `@theme` in `app/globals.css`, no `tailwind.config.*`)
- [shadcn/ui](https://ui.shadcn.com) + [Base UI](https://base-ui.com) primitives, [class-variance-authority](https://cva.style) for variants
- [OGL](https://github.com/oframe/ogl) for WebGL, used only by `components/site/flex-carousel.tsx` and loaded when Home's
  Solutions & services section comes near
- [lucide-react](https://lucide.dev) is installed but unused; icons are inline SVG
- [pnpm](https://pnpm.io) locally; the deploy build uses `npm ci`, so `package-lock.json` must be
  kept in step with `pnpm-lock.yaml`

> When new stack pieces are added (Drizzle, a database, BetterAuth, etc.), update this section,
> and the stack summary in `AGENTS.md`, in the same change that introduces them.

## Architecture notes

- **No backend yet.** All content is authored directly in `lib/*.ts`/`.json` modules and consumed
  by `app/**/page.tsx` at build/render time. The site deploys as a static export, so there is no
  server of its own.
- **Contact form.** `components/site/contact-form.tsx` is a guided multi-step form. The questions,
  the path each first answer opens and the validation live in `lib/contact-flow.ts`; to add or
  change a question, edit that file. `lib/contact-submission.ts` decides how a finished request
  leaves the browser: when `NEXT_PUBLIC_CONTACT_ENDPOINT` is set at build time it POSTs JSON there
  (a 2xx response means "received"); when it is unset the form opens an email draft and says
  nothing was delivered. The endpoint must allow cross-origin `POST` with `Content-Type:
application/json` and should drop repeats of the same `submissionId`.
- **Styling is Tailwind v4, CSS-first, utilities only.** There is no `tailwind.config.*`; theme
  tokens (colors, the black-canvas/white-nav brand palette, fonts, animations) are defined via
  `@theme` in `app/globals.css`, which otherwise holds only the Tailwind import. Element defaults
  are a class list in `components/site/element-defaults.ts`, applied on `<html>`; its selectors sit
  inside `:where()` so any class on an element overrides them. All other styling lives in
  `className` utilities; there are no component classes or CSS modules. See [`DESIGN.md`](../../DESIGN.md) for the full spec (colors, type, spacing,
  motion).
- **Images.** The static host cannot resize images, so `scripts/optimize-images.mjs` makes WebP
  copies of everything in `public/assets` at the widths in `lib/image-widths.json`, and
  `lib/image-loader.ts` points every `next/image` at them. The hero photos also get AVIF copies,
  which `components/site/hero.tsx` offers first. It runs before `pnpm run dev` and
  `pnpm run build`; after adding or replacing an image while the dev server is running, run
  `pnpm run images`. Copies are never larger than the original, and the loader serves the original
  when a copy would not be smaller. The copies and `lib/image-manifest.json` are generated and
  ignored by git. Do not set `unoptimized` except for SVGs, and give every `fill` or
  fluid-width image a `sizes` that matches its drawn width. With `object-cover`, count the width
  that is cropped away too (`cropScale` in `lib/project-photography.ts`).
- **Logo strips.** The home page strips each show one SVG from `public/assets/logo-strips/`, with the
  links laid over it by `components/site/partner-strip.tsx`. After changing a logo, its entry in
  `lib/company-logos.json` or the order in `lib/logo-strips.json`, run `pnpm run logos` and commit
  the result. The Clients and Partners pages use the separate files in `public/assets/logos/`.
- **Inline links in copy.** Solution page copy in `lib/profile-content.ts` (`profileSolutions`)
  may contain `[label](href)` links; `ProfileProse` renders internal paths with `next/link` and
  external URLs in a new tab. Use `stripLinks`/`solutionPlainText` wherever that text is used
  as plain text (search, metadata). External links go only to manufacturers, standards bodies
  and official client/project sites.
- **Deployment.** A push to `main` runs `.github/workflows/cpanel-build.yml`, which builds the
  static export (`FCL_CPANEL_EXPORT=1`) for the cPanel host. The export cannot redirect, so a
  redirect in `next.config.ts` also needs a rule on the host. See
  [cPanel deployment](../cpanel-deployment.md).
- **Text wrappers.** `AnimatedCopy` and `DisplayText` no longer animate: the first returns its
  children, the second applies title case.
- **Path alias:** `@/*` resolves to the repo root (`tsconfig.json`), e.g. `@/lib/company-data`.
- **Routing:** every content section (`solutions`, `sectors`, `projects`) follows the same
  index + `[slug]` + `loading.tsx` pattern under `app/` (partners too, as `[brand]`). Each `loading.tsx`
  mirrors its page's layout through class strings in `components/site/styles.ts`; change both
  together. It is shared by every slug, so only text common to all of them is written out.
- **`references/`** is historical/reference-only material (old PDFs, retired CSS/components,
  one-off extraction scripts) and is never imported by live app code.
