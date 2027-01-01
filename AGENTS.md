# AGENTS.md

The single source of truth for every coding agent in this repository. Rules for every task are here;
situational instructions are in [`docs/agents/`](docs/agents/). `CLAUDE.md` only imports this file.

## Project

**Felix Controls Limited**: the marketing website for an engineering firm in Bangladesh (building
management, SCADA, HVAC controls, fire and security, lighting, parking, home automation). Its
visitors are potential clients and partners. It covers the company, its solutions, sectors,
reference projects, partners, clients and contact details.

There is **no backend, API or database**. Content lives in `lib/` modules, and the live site is a
static export.

**Stack:** React 19, TypeScript, Next.js 16 (App Router), Tailwind CSS v4, shadcn/ui and Base UI,
class-variance-authority, OGL (WebGL, Home solutions carousel only). Package manager: pnpm. When you add technology (Drizzle, a database,
Better Auth and so on), update this line and the [architecture guide](docs/agents/architecture.md)
in the same change.

## Working agreements (all agents)

1. **Format every edit.** Run `pnpm exec prettier --write <file>` on each file you create or edit,
   immediately after writing it. Claude Code does this through a hook; every other agent does it
   manually. Do not reformat the whole repo unless asked.
2. **Keep the file tree current.** When a file or folder is added, removed, renamed or repurposed,
   update [Project file structure](#project-file-structure) in the same change.
3. **AGENTS.md is canonical.** `CLAUDE.md` imports it and adds only Claude Code notes. Never copy
   shared content into `CLAUDE.md`. Put situational instructions in `docs/agents/` and link them
   here.
4. **Ask when unclear.** If a request, these instructions or the existing code is even remotely
   unclear, ask the project owner before acting.
5. **Use Conventional Commits.** Follow the `conventional-commit` skill and the
   [commit guide](docs/agents/commits.md).
6. **Style with Tailwind utilities only.** Use `cn()` for conditional or merged classes (Prettier
   trims spaces inside class strings, so joining them by hand breaks), `cva` for variants, and a
   shared component or class string for patterns reused across files. `app/globals.css` holds only
   the Tailwind import and `@theme` tokens; element defaults are in
   `components/site/element-defaults.ts`. Any other stylesheet, selector or CSS module needs the
   owner's approval, with the reason in a comment beside it.
7. **Keep both lockfiles in step.** Install with pnpm. The deploy build runs `npm ci` from
   `package-lock.json`, so after any dependency change also run `npm install --package-lock-only`
   and commit both lockfiles.

## UI decisions

Before making any UI decision (layout, styling, components, motion, imagery or visible copy):

1. Read the [website brief](docs/agents/website-brief.md) and the `docs/agents/ui/` section that it
   links for your task.
2. Use the colours and fonts below.
3. Check [`DESIGN.md`](DESIGN.md) for how existing pages and components behave.

If `DESIGN.md` disagrees with this file or the code, this file and the code win; correct
`DESIGN.md` in the same change. Never upscale images; use genuine originals and list any gaps.

### Colour palette

Use the token (`bg-brand`, `text-muted`), not the hex value. Values live in `app/globals.css`; when
one changes, update this table.

| Token        | Hex       | When to use it                                                              |
| ------------ | --------- | --------------------------------------------------------------------------- |
| `paper`      | `#0c0c0c` | The black page canvas, and dark text on white sections.                     |
| `panel`      | `#0c0c0c` | Panels over the canvas: intro bands, the search dialog and select popups.   |
| `surface`    | `#ffffff` | The navbar, white sections, logo wells, and text on green or photographs.   |
| `ink`        | `#f6f6f3` | Default text on black.                                                      |
| `muted`      | `#dedfda` | Secondary text on black: captions, hints and field labels.                  |
| `rule`       | `#444b46` | Dividers, section borders and loading placeholders on black.                |
| `quiet-rule` | `#7c877e` | Borders of interactive controls: inputs, choice cards, secondary buttons.   |
| `brand`      | `#155430` | Solid fills (primary buttons, Contact, green band) and green text on white. |
| `brand-deep` | `#0f4025` | Hover and pressed state of `brand`.                                         |
| `brand-wash` | `#243a2b` | Selected or highlighted backgrounds on black.                               |
| `link`       | `#239b54` | Links, focus outlines, active states and green headings on black.           |
| `accent`     | `#239b54` | Technical data labels, form errors and single-word emphasis on black.       |
| `navy-wash`  | `#1a2a21` | Defined but unused; do not use it for new work.                             |

- `brand` is too dark for text on black, and `link`/`accent` are too light for small text on white.
- The white navbar in `studio-shell.tsx` writes its light-theme values literally: `#0c0c0c` text,
  `#edf4ee` hover wash and `#dedfda` rule.
- One dark design only: no theme switch, no gradient text and no glass cards.

### Fonts

All are self-hosted from `app/fonts/` and loaded in `app/layout.tsx`.

| Token             | Font          | When to use it                                                                |
| ----------------- | ------------- | ----------------------------------------------------------------------------- |
| `font-impact`     | Archivo Black | Big statements: the home hero, Home section titles and Contact headings.      |
| `font-display`    | Manrope       | All other headings; `h1`–`h4` use it by default.                              |
| `font-reading`    | Poppins       | Body copy, buttons, navigation and footer; inherited from `<body>`.           |
| `font-data`       | IBM Plex Mono | Factual data: technical labels, manufacturer names, phone and office details. |
| `font-contact-ui` | Public Sans   | Copy and form controls on the Contact page only.                              |

- `font-display` is Manrope, **not** Archivo Black.
- Manrope and Poppins ship 400 and 700 only; Archivo Black is used at 400 (`font-normal`).
- Never add Inter, Space Grotesk, Plus Jakarta Sans or Instrument Serif.

## Skills

| Skill                 | Source                                                                            | When to use it                                                            |
| --------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `frontend-design`     | [vercel-labs/agent-eval](https://github.com/vercel-labs/agent-eval)               | Building or restyling UI: pages, sections and components.                 |
| `tailwind-v4`         | [mastra-ai/mastra](https://github.com/mastra-ai/mastra)                           | Writing or reviewing Tailwind v4 classes and `@theme` config.             |
| `tailwind-4-docs`     | [Lombiq/Tailwind-Agent-Skills](https://github.com/Lombiq/Tailwind-Agent-Skills)   | Looking up exact Tailwind v4 API behaviour.                               |
| `conventional-commit` | [github/awesome-copilot](https://github.com/github/awesome-copilot)               | Writing every commit message.                                             |
| `create-readme`       | [github/awesome-copilot](https://github.com/github/awesome-copilot)               | Drafting or restructuring `README.md`.                                    |
| `seo-audit`           | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | Auditing technical SEO, crawlability, indexing and page metadata.         |
| `postgres-drizzle`    | [ccheney/robust-skills](https://github.com/ccheney/robust-skills)                 | Only once a Postgres and Drizzle backend is introduced (none exists yet). |

Skills live in `.agents/skills/<name>/`, are symlinked into `.claude/skills/` and are tracked in
`skills-lock.json`. Add one with
`pnpm dlx skills add <repo-url> --skill <name> -a claude-code -a codex -y`, then add it to this
table.

## Commands

| Command             | Purpose                                                   |
| ------------------- | --------------------------------------------------------- |
| `pnpm dev`          | Resize images, then start the dev server                  |
| `pnpm build`        | Resize images, then build for production (webpack)        |
| `pnpm start`        | Serve the production build                                |
| `pnpm lint`         | Run ESLint                                                |
| `pnpm format`       | Format the whole repo with Prettier (only when asked)     |
| `pnpm format:check` | Check formatting without writing                          |
| `pnpm test`         | No test script or suite is configured                     |
| `pnpm images`       | Resize new or changed images while the dev server runs    |
| `pnpm logos`        | Rebuild the home page logo strips; commit the SVG results |

## Project file structure

The annotated tree, with a purpose for every file and folder, is in
[`docs/agents/file_structure.md`](docs/agents/file_structure.md).

## Architecture and other guides

| Read                                              | Before                                                                   |
| ------------------------------------------------- | ------------------------------------------------------------------------ |
| [Architecture guide](docs/agents/architecture.md) | Changing code, styling, content, routes, images or dependencies.         |
| [Website brief](docs/agents/website-brief.md)     | Any product, design, copy or QA decision.                                |
| [Commit guide](docs/agents/commits.md)            | Committing.                                                              |
| [cPanel deployment](docs/cpanel-deployment.md)    | Deploying or changing the build. A push to `main` starts a deploy build. |

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
