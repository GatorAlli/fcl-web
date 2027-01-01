<div align="center">

<img src="public/assets/felix-logo-web.png" alt="Felix Controls Limited logo" width="96" />

# Felix Controls Limited

**The website of an engineering firm in Bangladesh: building management, automation, energy controls and safety systems.**

[![Build website for cPanel](https://github.com/GatorAlli/fcl-web/actions/workflows/cpanel-build.yml/badge.svg?branch=main)](https://github.com/GatorAlli/fcl-web/actions/workflows/cpanel-build.yml)
![Next.js 16](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=nextdotjs)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)
![Node.js 22.13 or newer](https://img.shields.io/badge/Node.js->=22.13-3c873a?style=flat-square)

[felixbd.com](https://felixbd.com)

[Overview](#overview) • [Getting started](#getting-started) • [Commands](#commands) • [Configuration](#configuration) • [Checking changes](#checking-changes) • [Deployment](#deployment) • [Project layout](#project-layout)

</div>

## Overview

A content-led, image-led site for potential clients and partners, built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 and Base UI. All content lives in `lib/`. There is no backend, database or API, and the live site is a static export.

It has 53 pages:

| Section       | Pages                                                                                        |
| ------------- | -------------------------------------------------------------------------------------------- |
| Company       | Home, About, Services, Partners, Clients, Contact, Careers, Resources, Privacy Policy, Terms |
| Solutions     | Index and 11 solutions                                                                       |
| Sectors       | Index and 8 sectors                                                                          |
| Projects      | Index and 15 reference projects                                                              |
| Partner pages | 6 brands                                                                                     |

### Features

- **Guided contact form.** One question per step. It posts to a configured endpoint, or opens an email draft and says that nothing was delivered.
- **Site search** over solutions, partners, sectors and projects, run entirely in the browser.
- **Project filters** by category, kept in the URL.
- **Pre-sized images.** WebP copies (and AVIF for the hero) are made before each build, because the host cannot resize.
- **Opt-in analytics** that load only after the visitor accepts.
- **Company profile** as a downloadable PDF.

> [!NOTE]
> The Privacy Policy and Terms of Service are drafts awaiting review by Felix Controls.

## Getting started

You need [Node.js](https://nodejs.org) 22.13 or newer and [pnpm](https://pnpm.io/installation) 11.

```bash
pnpm install
pnpm dev
```

Open [localhost:3000](http://localhost:3000). To use another port, run `pnpm dev --port 3001`. No environment variables or API keys are required.

To run a production build:

```bash
pnpm build
pnpm start
```

The build uses webpack, because Turbopack could not reach its CSS worker on the original Windows setup. Development uses the Next.js default compiler.

## Commands

| Command             | Purpose                                                   |
| ------------------- | --------------------------------------------------------- |
| `pnpm dev`          | Resize images, then start the dev server                  |
| `pnpm build`        | Resize images, then build for production                  |
| `pnpm start`        | Serve the production build                                |
| `pnpm lint`         | Run ESLint                                                |
| `pnpm format`       | Format the whole repository with Prettier                 |
| `pnpm format:check` | Check formatting without writing                          |
| `pnpm images`       | Resize images added while the dev server is running       |
| `pnpm logos`        | Rebuild the home page logo strips; commit the SVG results |

## Configuration

All variables are optional and read at build time.

| Variable                                     | Effect                                                           |
| -------------------------------------------- | ---------------------------------------------------------------- |
| `NEXT_PUBLIC_CONTACT_ENDPOINT`               | URL the contact form posts to. Unset, it opens an email draft.   |
| `NEXT_PUBLIC_GA4_MEASUREMENT_ID`             | Google Analytics measurement ID                                  |
| `NEXT_PUBLIC_CLOUDFLARE_WEB_ANALYTICS_TOKEN` | Cloudflare Web Analytics token                                   |
| `FCL_PUBLIC_URL`                             | Base URL for page metadata. Defaults to the production site.     |
| `FCL_CPANEL_EXPORT`                          | `1` writes a static export to `out/`                             |
| `FCL_STATIC_EXPORT`                          | `1` asks search engines not to index the pages                   |
| `FCL_DIST_DIR`                               | Alternative build directory, for a second build beside the first |

> [!WARNING]
> `NEXT_PUBLIC_` values are visible in the published JavaScript. Never put a secret in them.

## Checking changes

There is no test suite. Lint and type-check:

```bash
pnpm lint
pnpm exec tsc --noEmit
```

The site checker crawls the built pages, validates internal links and public assets, and checks the profile download. With `pnpm start` running, use a second terminal:

```bash
node scripts/verify-frontend.mjs http://localhost:3000
```

Or check the static export that gets deployed:

```bash
FCL_CPANEL_EXPORT=1 pnpm build
node scripts/verify-frontend.mjs --static
```

The report is saved to `references/analysis/frontend-verification.json`. The checker currently treats `/apple-icon.png` as a page and reports errors for it; those are false positives. Check layout and interactions in a browser as well.

## Deployment

A push to `main` makes [GitHub Actions](.github/workflows/cpanel-build.yml) build the static export. Publishing it is a separate step in cPanel: **Update from Remote**, then **Deploy HEAD Commit**. See the [deployment guide](docs/cpanel-deployment.md) for the full steps, caching, redirects and rollback.

> [!IMPORTANT]
> The deploy build runs `npm ci` from `package-lock.json`. After changing dependencies, run `npm install --package-lock-only` and commit both lockfiles.

## Project layout

| Path               | Contents                                                    |
| ------------------ | ----------------------------------------------------------- |
| `app/`             | Routes, root layout, local fonts and Tailwind theme tokens  |
| `components/site/` | Page sections, navigation, footer, search and contact form  |
| `lib/`             | Site content and shared logic                               |
| `public/`          | Images, logos, font licences and the company profile        |
| `scripts/`         | Image, logo, font, checking and deployment scripts          |
| `references/`      | Source material and archived work, not imported by the site |

The [annotated file tree](docs/agents/file_structure.md) describes every file.

## Documentation

- [AGENTS.md](AGENTS.md): rules for coding agents, including the colour palette and fonts
- [DESIGN.md](DESIGN.md): layout, components and motion
- [Architecture guide](docs/agents/architecture.md): content modules, styling and the image pipeline
- [Website brief](docs/agents/website-brief.md): product, design and QA requirements
- [Profile analysis](references/PROFILE_ANALYSIS.md): how each section of the company profile is used

Project photographs are of the actual sites. Other photography is illustrative and is never presented as a Felix installation. Sources and credits are recorded in [`public/assets/projects/sources.json`](public/assets/projects/sources.json) and [`public/assets/photography/sources.json`](public/assets/photography/sources.json).
