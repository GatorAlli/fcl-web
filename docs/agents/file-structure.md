# Project file structure

Whenever a file or folder is added, removed, renamed, or repurposed, update this tree in the
_same_ change.

```text
fcl-web/
├── AGENTS.md                        # canonical agent instructions: core rules + index of docs/agents
├── CLAUDE.md                        # Claude Code pointer: imports AGENTS.md + Claude-only notes
├── README.md                        # project readme (setup, scripts, route count)
├── DESIGN.md                        # design system spec: colors, type, spacing, motion values
├── PROJECT_SCOPE.md                 # current scope/ownership notes from the project owner
├── FOUNDATION_PROMPT.md             # original brief used to scaffold the site
├── .gitignore                       # git ignore rules
├── .cpanel.yml                       # cPanel Git deployment task for the public website
├── .prettierrc                      # Prettier config (prettier-plugin-tailwindcss, cn/cva sorting)
├── .prettierignore                  # paths excluded from Prettier
├── components.json                  # shadcn/ui CLI config
├── eslint.config.mjs                # ESLint flat config (eslint-config-next)
├── next.config.ts                   # Next.js config
├── package.json                     # dependencies + npm scripts
├── package-lock.json                # npm lockfile
├── postcss.config.mjs               # PostCSS config (@tailwindcss/postcss)
├── skills-lock.json                 # lockfile for `npx skills add`-installed agent skills
├── tsconfig.json                    # TypeScript config (`@/*` path alias to repo root)
│
├── docs/
│   ├── agents/                       # situational agent instructions, linked from AGENTS.md
│   │   ├── architecture.md           # stack, content model, styling, routing, path alias
│   │   ├── commits.md                # commit message rules
│   │   ├── file-structure.md         # annotated project file tree
│   │   └── skills.md                 # installed agent skills and when to use them
│   ├── cpanel-deployment.md          # initial cutover, routine deployment, and rollback
│   ├── seo-copy-review.md            # titles, descriptions and claims awaiting owner review
│   ├── seo-keyword-research.md       # competitor/keyword research and per-page keyword map
│   ├── seo-plan.md                   # SEO audit of the live site and prioritized action plan
│   └── website-readiness-plan.md     # privacy, analytics, SEO, performance, and form plan
│
├── .github/
│   └── workflows/cpanel-build.yml    # build and release each main revision for cPanel
│
├── .claude/                         # Claude Code-specific config (see CLAUDE.md)
│   ├── launch.json                  # dev-server preview config for the Claude desktop app
│   ├── settings.json                # project settings: PostToolUse format-on-save hook
│   ├── hooks/
│   │   └── format.mjs               # PostToolUse hook: Prettier-formats the edited/written file
│   └── skills/                      # symlinks into ../.agents/skills (Claude Code skill discovery)
│       ├── conventional-commit -> ../../.agents/skills/conventional-commit
│       ├── create-readme -> ../../.agents/skills/create-readme
│       ├── frontend-design -> ../../.agents/skills/frontend-design
│       ├── postgres-drizzle -> ../../.agents/skills/postgres-drizzle
│       ├── tailwind-4-docs -> ../../.agents/skills/tailwind-4-docs
│       └── tailwind-v4 -> ../../.agents/skills/tailwind-v4
│
├── .agents/
│   └── skills/                      # actual skill content (source of truth for .claude/skills symlinks)
│       ├── conventional-commit/     # Conventional Commits message-writing skill
│       ├── create-readme/           # README-authoring skill
│       ├── frontend-design/         # frontend/UI visual-design-quality skill
│       ├── postgres-drizzle/        # Postgres + Drizzle ORM skill (for future DB work)
│       ├── tailwind-4-docs/         # Tailwind v4 docs reference skill
│       └── tailwind-v4/             # Tailwind v4 best-practices skill
│
├── app/                              # Next.js App Router routes
│   ├── layout.tsx                    # root layout: fonts, <StudioShell>, metadata
│   ├── page.tsx                       # home page
│   ├── globals.css                    # Tailwind v4 import + @theme tokens only
│   ├── fonts/                          # Latin-only WOFF2 fonts for layout.tsx (made by subset-fonts.py)
│   ├── not-found.tsx                  # 404 page
│   ├── favicon.ico                    # browser-tab icon: company logo on white (16/32/48px)
│   ├── apple-icon.png                 # 180px home-screen / touch icon: company logo on white
│   ├── robots.ts                      # robots.txt route handler
│   ├── sitemap.ts                     # sitemap.xml route handler
│   ├── about/page.tsx                 # About page
│   ├── careers/page.tsx               # Careers page
│   ├── clients/page.tsx               # Clients page
│   ├── contact/page.tsx               # Contact page
│   ├── partners/
│   │   ├── page.tsx                    # Partners page
│   │   └── [brand]/
│   │       ├── page.tsx                # Partner brand page
│   │       └── loading.tsx             # Loading skeleton for brand page
│   ├── privacy/page.tsx               # Privacy Policy page
│   ├── terms/page.tsx                 # Terms of Service page
│   ├── services/page.tsx              # Services page
│   ├── resources/page.tsx             # Resources page
│   ├── projects/
│   │   ├── page.tsx                    # Projects index/listing
│   │   └── [slug]/
│   │       ├── page.tsx                # Single project detail page
│   │       └── loading.tsx             # Loading skeleton for project detail
│   ├── sectors/
│   │   ├── page.tsx                    # Sectors index/listing
│   │   └── [slug]/
│   │       ├── page.tsx                # Single sector detail page
│   │       └── loading.tsx             # Loading skeleton for sector detail
│   └── solutions/
│       ├── page.tsx                    # Solutions index/listing
│       └── [slug]/
│           ├── page.tsx                # Single solution detail page
│           └── loading.tsx             # Loading skeleton for solution detail
│
├── components/
│   ├── ui/
│   │   └── button.tsx                  # shadcn/ui Button primitive
│   └── site/                           # site-specific composed components
│       ├── analytics-consent.tsx       # analytics consent notice, saved choice, footer policy links
│       ├── animated-copy.tsx           # animated text/copy reveal
│       ├── brand-select.tsx            # brand/manufacturer selector UI
│       ├── brochure-products.tsx       # solution product range from the company profile
│       ├── company-data-sheet.tsx      # company data-sheet display block
│       ├── company-logo.tsx            # Felix Controls logo component
│       ├── company.tsx                 # company profile section component
│       ├── contact-form.tsx            # guided multi-step contact form: state, step navigation, focus, submission
│       ├── contact-form-confirmation.tsx # post-submit confirmation (received, or email draft ready)
│       ├── contact-form-fields.tsx     # form primitives: radio choice cards, text inputs, textarea, field errors
│       ├── count-up-number.tsx         # animated number counter
│       ├── direction-icon.tsx          # directional icons (menu chevron, card wide chevron)
│       ├── element-defaults.ts         # element default classes applied on <html>
│       ├── display-text.tsx            # large display typography component
│       ├── hero.tsx                     # page hero section
│       ├── home-expertise.tsx          # home page "expertise/solutions" section
│       ├── home-sectors.tsx            # home page sectors section
│       ├── leadership-profile.tsx      # About page leadership row: circular photo (left/right), bio, optional inline "Read More"
│       ├── json-ld.tsx                 # renders a JSON-LD structured data script
│       ├── manufacturer-links.tsx      # manufacturer/partner link list
│       ├── page-canvas.tsx             # shared black-canvas page layout wrapper
│       ├── page-parts.tsx              # shared page section building blocks
│       ├── partner-strip.tsx           # home page partner and client logo strips, with links over one SVG each
│       ├── policy-page.tsx             # Privacy/Terms layout: page tabs, contents, text, summary card
│       ├── product-gallery.tsx         # manufacturer photograph for a solution page
│       ├── profile-prose.tsx           # long-form company profile prose renderer
│       ├── project-gallery.tsx         # project image gallery
│       ├── project-showcase.tsx        # featured project showcase block
│       ├── related-links.tsx           # linked list section for related solutions, sectors and projects
│       ├── route-loading.tsx           # shimmer placeholder parts for the detail routes' loading.tsx
│       ├── site-analytics.tsx          # consented GA4 + Cloudflare loading and click events
│       ├── studio-shell.tsx            # app shell (header/footer/nav wrapper)
│       ├── solution-card.tsx           # solution photo card and order (/solutions grid, header menus)
│       ├── styles.ts                   # shared Tailwind class strings (container, buttonVariants, links, profile type)
│       └── text-entrances.tsx          # text entrance animation wrapper
│
├── lib/
│   ├── brochure-products.ts            # solution → company-profile product images
│   ├── business-details.ts             # address, phones, hours and Facebook link (page + JSON-LD)
│   ├── company-data.ts                 # structured company data (offices, contacts, etc.)
│   ├── contact-flow.ts                 # contact form questions, per-reason paths, validation, submission payload
│   ├── contact-submission.ts           # POST to NEXT_PUBLIC_CONTACT_ENDPOINT, or email-draft fallback
│   ├── company-logos.json              # client/partner logo metadata
│   ├── company-profile.ts              # company profile content model
│   ├── image-loader.ts                 # next/image loader: picks a resized copy for each width
│   ├── logo-strips.json                # logo order and spacing of the home page strips
│   ├── image-manifest.json             # generated, not in git: resized copies available per image
│   ├── image-widths.json               # widths shared by next.config.ts and optimize-images.mjs
│   ├── leadership.ts                   # Managing Director + Director profile data and the Director's message
│   ├── media-policy.ts                 # rules for selecting/using media assets
│   ├── official-sites.ts               # official manufacturer/partner site links
│   ├── profile-content.ts              # long-form profile content
│   ├── partners.ts                     # partner brand page content
│   ├── project-photography.ts          # project image metadata/mapping
│   ├── related-links.ts                # cross-links between solution, sector and project pages
│   ├── seo-copy.ts                     # search titles and descriptions per page
│   ├── site-metadata.ts                # site origin, canonical URLs, page + share metadata
│   ├── structured-data.ts              # JSON-LD builders (organization, breadcrumbs, service)
│   ├── solution-photography.ts         # solution image metadata/mapping
│   ├── technology-context.ts           # technology/solution descriptive content
│   ├── title-case.ts                   # titleCase() helper: Title Case for headings (keeps acronyms/brand spellings)
│   └── utils.ts                        # shared utilities (re-exports `cn` from the `cn` package)
│
├── public/
│   ├── downloads/
│   │   └── felix-company-profile.pdf   # downloadable company profile PDF
│   └── assets/
│       ├── director-mostafa-kamal-ahmed.webp # director portrait (About page)
│       ├── managing-director-jubaer-hossain.webp # original 269×346 Managing Director portrait from his CV
│       ├── managing-director-jubaer-hossain-restored.webp # 768×768 Managing Director portrait framed for the About page
│       ├── felix-social-preview.jpg    # 1200×630 Open Graph / Twitter share image
│       ├── *.ttf / *.txt               # original fonts (sources for app/fonts) + OFL/license text
│       ├── optimized/                  # generated, not in git: resized WebP copies (`npm run images`)
│       ├── hero/                       # 3 hero background images
│       ├── logo-strips/                # partners.svg and clients.svg, made by build-logo-strips.mjs from logos/
│       ├── logos/                      # 76 files — client logos (`client-NN.{svg,png,jpg,webp}`) and partner logos (`partner-<name>.{svg,png,webp}`)
│       ├── photography/                # 37 files — sector/solution/technology photography, plus `solution-media.json` + `sources.json` metadata
│       ├── projects/                   # 16 files — one showcase photo per project, plus `sources.json` metadata
│       └── brochure/                   # 158 files, mostly extracted from the company brochure: `client-01..64.webp` (client logo crops), `profile-page-01..20.webp` (full brochure pages), one-off sector/partner/project/product crops (e.g. `sector-healthcare.webp`, `partner-siemens.webp`, `project-beacon.webp`, `bms-dashboard.webp`, `fire-detection-inspection.webp` — owner-supplied photo for the /solutions card, `fire-detection-fike-wide.webp` — wide supplied Fike artwork for the fire detection page hero), plus `manifest.json`
│
├── references/                         # research/handoff material — not imported by app code, dev reference only
│   ├── Company Profile_Felix.pdf       # source company profile PDF
│   ├── DELIVERY_NOTES.md               # delivery/handoff notes
│   ├── FRONTEND_HANDOFF.md             # frontend handoff notes
│   ├── FRONTEND_VERIFICATION.md        # frontend verification notes
│   ├── IMAGE_RESTORATION.md            # notes on recovering/restoring images
│   ├── PHOTOGRAPHY.md                  # photography sourcing notes
│   ├── PROFILE_ANALYSIS.md             # analysis of the company profile document
│   ├── extract_additional_assets.py    # script: extract extra assets from source material
│   ├── extract_web_assets.py           # script: extract assets scraped from the web
│   ├── inspect_brochure.py             # script: inspect brochure PDF contents
│   ├── recover_images.py               # script: recover/restore images
│   └── retired-runtime/                # retired app code kept for reference only, not imported
│       ├── files.json                  # manifest of retired files
│       ├── app__brand-system.css.retired        # retired global stylesheet variant
│       ├── app__carbon.css.retired              # retired global stylesheet variant
│       ├── app__editorial-grid.css.retired      # retired global stylesheet variant
│       ├── app__editorial.css.retired           # retired global stylesheet variant
│       ├── app__globals.css.retired             # retired global stylesheet variant
│       ├── app__project-showcase.css.retired    # retired global stylesheet variant
│       ├── app__refinement.css.retired          # retired global stylesheet variant
│       ├── app__site-system.css.retired         # retired global stylesheet variant
│       ├── components__site__contact.tsx.retired         # retired component
│       ├── components__site__dialogs.tsx.retired         # retired component
│       ├── components__site__film-layer.tsx.retired      # retired component
│       ├── components__site__footer.tsx.retired          # retired component
│       ├── components__site__header.tsx.retired          # retired component
│       ├── components__site__profile-viewer.tsx.retired  # retired component
│       ├── components__site__projects.tsx.retired        # retired component
│       ├── components__site__scroll-effects.tsx.retired  # retired component
│       ├── components__site__scroll-presentation.tsx.retired # retired component
│       ├── components__site__scroll-sheet.tsx.retired    # retired component
│       ├── components__site__services.tsx.retired        # retired component
│       ├── components__site__text-motion.tsx.retired      # retired component
│       ├── components__site__theme-control.tsx.retired   # retired component
│       ├── lib__films.ts.retired                # retired lib module
│       └── lib__site-content.ts.retired         # retired lib module
│
└── scripts/
    ├── apply-light-rebuild.py           # script: apply light-theme rebuild changes
    ├── deploy-cpanel.sh                 # publish the static release for HEAD to public_html
    ├── download_photography.py         # script: download photography assets
    ├── enhance-projects.py              # script: enhance/process project images
    ├── build-logo-strips.mjs            # combine the logos into one transparent SVG per home page strip
    ├── optimize-images.mjs              # make resized WebP copies and the image manifest
    ├── subset-fonts.py                  # make the Latin-only WOFF2 fonts in app/fonts
    └── verify-frontend.mjs              # script: verify frontend build/output
```

> **Note on `public/assets/{logos,photography,projects,brochure}`:** these four directories hold
> 284 image/metadata files between them. Rather than one comment per image (which would add
> noise, not signal, over self-explanatory filenames), each directory above is documented with
> its file count and naming pattern. If a per-file manifest is ever needed, it belongs in that
> directory's own `sources.json`/`manifest.json`, not here.
