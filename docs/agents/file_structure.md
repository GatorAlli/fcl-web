# Project file structure

Update this tree in the same change whenever a project file or folder is added, removed, renamed,
or repurposed. It lists Git-tracked project files and additions in the working tree. Local
build output, caches, and ignored files are omitted.

```text
fcl-web/  # Felix Controls Limited website
├── .agents/  # project skill files for Codex and other agents
│   └── skills/  # actual skill content (source of truth for .claude/skills symlinks)
│       ├── conventional-commit/  # Conventional Commits message-writing skill
│       │   └── SKILL.md  # instructions for the conventional-commit skill
│       ├── create-readme/  # README-authoring skill
│       │   └── SKILL.md  # instructions for the create-readme skill
│       ├── frontend-design/  # frontend/UI visual-design-quality skill
│       │   ├── LICENSE.txt  # upstream skill license
│       │   └── SKILL.md  # instructions for the frontend-design skill
│       ├── postgres-drizzle/  # Postgres + Drizzle ORM skill (for future DB work)
│       │   ├── SKILL.md  # instructions for the postgres-drizzle skill
│       │   └── references/  # supporting skill guides
│       │       ├── CHEATSHEET.md  # CHEATSHEET skill reference
│       │       ├── MIGRATIONS.md  # MIGRATIONS skill reference
│       │       ├── PERFORMANCE.md  # PERFORMANCE skill reference
│       │       ├── POSTGRES.md  # POSTGRES skill reference
│       │       ├── QUERIES.md  # QUERIES skill reference
│       │       ├── RELATIONS.md  # RELATIONS skill reference
│       │       └── SCHEMA.md  # SCHEMA skill reference
│       ├── seo-audit/  # seo audit skill
│       │   ├── SKILL.md  # instructions for the seo-audit skill
│       │   ├── evals/  # skill evaluation fixtures
│       │   │   └── evals.json  # skill evaluation cases
│       │   └── references/  # supporting skill guides
│       │       ├── ai-writing-detection.md  # ai writing detection skill reference
│       │       ├── international-seo.md  # international seo skill reference
│       │       ├── local-seo-pages-and-measurement.md  # local seo pages and measurement skill reference
│       │       ├── local-seo-profile-and-citations.md  # local seo profile and citations skill reference
│       │       ├── local-seo.md  # local seo skill reference
│       │       ├── on-page-and-content.md  # on page and content skill reference
│       │       ├── rankings-push.md  # rankings push skill reference
│       │       ├── technical-seo.md  # technical seo skill reference
│       │       └── title-tags.md  # title tags skill reference
│       ├── tailwind-4-docs/  # Tailwind v4 docs reference skill
│       │   ├── SKILL.md  # instructions for the tailwind-4-docs skill
│       │   ├── references/  # supporting skill guides
│       │   │   ├── docs-source.txt  # upstream Tailwind documentation source
│       │   │   ├── engineering-playbook.md  # engineering playbook skill reference
│       │   │   └── gotchas.md  # gotchas skill reference
│       │   └── scripts/  # skill utility scripts
│       │       └── sync_tailwind_docs.py  # script to sync Tailwind documentation
│       └── tailwind-v4/  # Tailwind v4 best-practices skill
│           └── SKILL.md  # instructions for the tailwind-v4 skill
├── .claude/  # Claude Code-specific config (see CLAUDE.md)
│   ├── hooks/  # Claude Code hooks for this project
│   │   └── format.mjs  # PostToolUse hook: Prettier-formats the edited/written file
│   ├── launch.json  # dev-server preview config for the Claude desktop app
│   ├── settings.json  # project settings: PostToolUse format-on-save hook
│   └── skills/  # symlinks into ../.agents/skills (Claude Code skill discovery)
│       ├── conventional-commit -> ../../.agents/skills/conventional-commit  # Claude Code link to the conventional-commit skill
│       ├── create-readme -> ../../.agents/skills/create-readme  # Claude Code link to the create-readme skill
│       ├── frontend-design -> ../../.agents/skills/frontend-design  # Claude Code link to the frontend-design skill
│       ├── postgres-drizzle -> ../../.agents/skills/postgres-drizzle  # Claude Code link to the postgres-drizzle skill
│       ├── seo-audit -> ../../.agents/skills/seo-audit  # Claude Code link to the seo-audit skill
│       ├── tailwind-4-docs -> ../../.agents/skills/tailwind-4-docs  # Claude Code link to the tailwind-4-docs skill
│       └── tailwind-v4 -> ../../.agents/skills/tailwind-v4  # Claude Code link to the tailwind-v4 skill
├── .cpanel.yml  # cPanel Git deployment task for the public website
├── .github/  # GitHub project automation
│   └── workflows/  # CI and deployment workflows
│       └── cpanel-build.yml  # build and release each main revision for cPanel
├── .gitignore  # git ignore rules
├── .prettierignore  # paths excluded from Prettier
├── .prettierrc  # Prettier config (prettier-plugin-tailwindcss, cn/cva sorting)
├── AGENTS.md  # canonical agent instructions: rules, UI tokens, skills, commands
├── CLAUDE.md  # Claude Code pointer: imports AGENTS.md + Claude-only notes
├── DESIGN.md  # design system spec: colors, type, spacing, motion values
├── FOUNDATION_PROMPT.md  # original brief used to scaffold the site
├── PROJECT_SCOPE.md  # current scope/ownership notes from the project owner
├── README.md  # project readme (setup, scripts, route count)
├── app/  # Next.js App Router routes
│   ├── about/  # about route
│   │   └── page.tsx  # About page
│   ├── apple-icon.png  # 180px home-screen / touch icon: company logo on white
│   ├── careers/  # careers route
│   │   └── page.tsx  # Careers page
│   ├── clients/  # clients route
│   │   └── page.tsx  # Clients page
│   ├── contact/  # contact route
│   │   └── page.tsx  # Contact page
│   ├── favicon.ico  # browser-tab icon: company logo on white (16/32/48px)
│   ├── fonts/  # Latin-only WOFF2 fonts for layout.tsx (made by subset-fonts.py)
│   │   ├── archivo-black.woff2  # archivo black web font
│   │   ├── ibm-plex-mono-400.woff2  # ibm plex mono 400 web font
│   │   ├── manrope-variable.woff2  # manrope variable web font
│   │   ├── poppins-400.woff2  # poppins 400 web font
│   │   ├── poppins-700.woff2  # poppins 700 web font
│   │   └── public-sans-variable.woff2  # public sans variable web font
│   ├── globals.css  # Tailwind v4 import + @theme tokens only
│   ├── layout.tsx  # root layout: fonts, <StudioShell>, metadata
│   ├── not-found.tsx  # 404 page
│   ├── page.tsx  # home page
│   ├── partners/  # partner index and brand detail routes
│   │   ├── [brand]/  # dynamic route segment for brand
│   │   │   ├── loading.tsx  # Loading skeleton for brand page
│   │   │   └── page.tsx  # Partner brand page
│   │   └── page.tsx  # Partners page
│   ├── privacy/  # privacy route
│   │   └── page.tsx  # Privacy Policy page
│   ├── projects/  # project index and detail routes
│   │   ├── [slug]/  # dynamic route segment for slug
│   │   │   ├── loading.tsx  # Loading skeleton for project detail
│   │   │   └── page.tsx  # Single project detail page
│   │   └── page.tsx  # Projects index/listing
│   ├── resources/  # resources route
│   │   └── page.tsx  # Resources page
│   ├── robots.ts  # robots.txt route handler
│   ├── sectors/  # sector index and detail routes
│   │   ├── [slug]/  # dynamic route segment for slug
│   │   │   ├── loading.tsx  # Loading skeleton for sector detail
│   │   │   └── page.tsx  # Single sector detail page
│   │   └── page.tsx  # Sectors index/listing
│   ├── services/  # services route
│   │   └── page.tsx  # Services page
│   ├── sitemap.ts  # sitemap.xml route handler
│   ├── solutions/  # solution index and detail routes
│   │   ├── [slug]/  # dynamic route segment for slug
│   │   │   ├── loading.tsx  # Loading skeleton for solution detail
│   │   │   └── page.tsx  # Single solution detail page
│   │   └── page.tsx  # Solutions index/listing
│   └── terms/  # terms route
│       └── page.tsx  # Terms of Service page
├── components.json  # shadcn/ui CLI config
├── components/  # shared React components
│   ├── site/  # site sections, layouts, and interactive components
│   │   ├── analytics-consent.tsx  # analytics consent notice, saved choice, footer policy links
│   │   ├── animated-copy.tsx  # pass-through wrapper for body copy (no animation)
│   │   ├── brand-select.tsx  # brand/manufacturer selector UI
│   │   ├── brochure-products.tsx  # solution product range from the company profile
│   │   ├── card-nav.tsx  # navbar dropdown and mobile link cards (solutions, projects), adapted from React Bits
│   │   ├── company-data-sheet.tsx  # company facts list (not currently used by a page)
│   │   ├── company-logo.tsx  # Felix Controls logo component
│   │   ├── company.tsx  # company profile section component
│   │   ├── contact-form-confirmation.tsx  # post-submit confirmation (received, or email draft ready)
│   │   ├── contact-form-fields.tsx  # form primitives: radio choice cards, text inputs, textarea, field errors
│   │   ├── contact-form.tsx  # guided multi-step contact form: state, step navigation, focus, submission
│   │   ├── count-up-number.tsx  # animated number counter
│   │   ├── direction-icon.tsx  # directional icons (menu chevron, card wide chevron)
│   │   ├── display-text.tsx  # title-cases heading text (no animation)
│   │   ├── element-defaults.ts  # element default classes applied on <html>
│   │   ├── flex-carousel.tsx  # WebGL image carousel adapted from React Bits
│   │   ├── hero.tsx  # page hero section
│   │   ├── home-expertise.tsx  # home page "Solutions & services" section: slide photos and titles
│   │   ├── home-sectors.tsx  # home page sectors section
│   │   ├── home-solutions-carousel.tsx  # lazy-loads the solutions carousel, with a link list fallback
│   │   ├── json-ld.tsx  # renders a JSON-LD structured data script
│   │   ├── leadership-profile.tsx  # About page leadership row: circular photo (left/right), bio, optional inline "Read More"
│   │   ├── manufacturer-links.tsx  # manufacturer/partner link list
│   │   ├── page-canvas.tsx  # plain <main> wrapper used by pages
│   │   ├── page-parts.tsx  # shared page section building blocks
│   │   ├── partner-strip.tsx  # home page partner and client logo strips, with links over one SVG each
│   │   ├── policy-page.tsx  # Privacy/Terms layout: page tabs, contents, text, summary card
│   │   ├── product-gallery.tsx  # manufacturer photograph for a solution page
│   │   ├── profile-prose.tsx  # long-form company profile prose renderer
│   │   ├── project-gallery.tsx  # project image gallery
│   │   ├── project-showcase.tsx  # featured project showcase block
│   │   ├── related-links.tsx  # linked list section for related solutions, sectors and projects
│   │   ├── route-loading.tsx  # shimmer placeholder parts for the detail routes' loading.tsx
│   │   ├── site-analytics.tsx  # consented GA4 + Cloudflare loading and click events
│   │   ├── solution-card.tsx  # solution photo card and order (/solutions grid)
│   │   ├── staggered-menu.tsx  # full-screen mobile menu that slides in from the right, adapted from React Bits
│   │   ├── studio-shell.tsx  # app shell (header/footer/nav wrapper)
│   │   └── styles.ts  # shared Tailwind class strings (container, buttonVariants, links, profile type)
│   └── ui/  # shared UI primitives
│       └── button.tsx  # shadcn/ui Button primitive
├── docs/  # project plans and operating guides
│   ├── agents/  # situational agent instructions, linked from AGENTS.md
│   │   ├── architecture.md  # stack, content, styling, images, deployment, routing
│   │   ├── commits.md  # commit message rules
│   │   ├── file_structure.md  # annotated project file tree
│   │   ├── ui/  # situational UI requirements from the website brief
│   │   │   ├── detail-pages.md  # secondary page requirements
│   │   │   ├── forms.md  # form design and validation requirements
│   │   │   ├── glass-navigation.md  # rules for glass effects in navigation
│   │   │   ├── homepage.md  # homepage hierarchy and content requirements
│   │   │   ├── imagery.md  # image selection, sizing, and placement requirements
│   │   │   ├── interactions.md  # interactive control requirements
│   │   │   ├── navigation.md  # navigation design and behavior requirements
│   │   │   └── transactions-and-calculations.md  # transaction and calculation requirements
│   │   └── website-brief.md  # owner-provided product, design, and QA requirements
│   ├── cpanel-deployment.md  # initial cutover, routine deployment, and rollback
│   ├── seo-copy-review.md  # titles, descriptions and claims awaiting owner review
│   ├── seo-keyword-research.md  # competitor/keyword research and per-page keyword map
│   ├── seo-plan.md  # SEO audit of the live site and prioritized action plan
│   └── website-readiness-plan.md  # privacy, analytics, SEO, performance, and form plan
├── eslint.config.mjs  # ESLint flat config (eslint-config-next)
├── generated_images/  # retained design image assets
│   └── exec-cc6cd113-779d-4a50-a194-c49e5382902b.png  # retained generated design image
├── lib/  # content, metadata, and shared helpers
│   ├── brochure-products.ts  # solution → company-profile product images
│   ├── business-details.ts  # address, phones, hours and Facebook link (page + JSON-LD)
│   ├── company-data.ts  # structured company data (offices, contacts, etc.)
│   ├── company-logos.json  # client/partner logo metadata
│   ├── company-profile.ts  # company profile content model
│   ├── contact-flow.ts  # contact form questions, per-reason paths, validation, submission payload
│   ├── contact-submission.ts  # POST to NEXT_PUBLIC_CONTACT_ENDPOINT, or email-draft fallback
│   ├── image-loader.ts  # next/image loader: picks a resized copy for each width
│   ├── image-widths.json  # widths shared by next.config.ts and optimize-images.mjs
│   ├── leadership.ts  # Managing Director + Director profile data and the Director's message
│   ├── logo-strips.json  # logo order and spacing of the home page strips
│   ├── media-policy.ts  # rules for selecting/using media assets
│   ├── official-sites.ts  # official manufacturer/partner site links
│   ├── partners.ts  # partner brand page content
│   ├── profile-content.ts  # long-form profile content
│   ├── project-photography.ts  # project image metadata/mapping
│   ├── related-links.ts  # cross-links between solution, sector and project pages
│   ├── seo-copy.ts  # search titles and descriptions per page
│   ├── site-metadata.ts  # site origin, canonical URLs, page + share metadata
│   ├── solution-photography.ts  # solution image metadata/mapping
│   ├── structured-data.ts  # JSON-LD builders (organization, breadcrumbs, service)
│   ├── technology-context.ts  # technology/solution descriptive content
│   ├── title-case.ts  # titleCase() helper: Title Case for headings (keeps acronyms/brand spellings)
│   └── utils.ts  # shared utilities (re-exports `cn` from the `cn` package)
├── next.config.ts  # Next.js config
├── package-lock.json  # npm lockfile used by the cPanel build workflow
├── package.json  # project dependencies and scripts
├── pnpm-lock.yaml  # pnpm dependency lockfile
├── postcss.config.mjs  # PostCSS config (@tailwindcss/postcss)
├── public/  # static files served by the site
│   ├── assets/  # source images, logos, and fonts
│   │   ├── LICENSE-Archivo-Black.txt  # font license for LICENSE Archivo Black
│   │   ├── LICENSE-Manrope.txt  # font license for LICENSE Manrope
│   │   ├── LICENSE-Poppins.txt  # font license for LICENSE Poppins
│   │   ├── anybody-OFL.txt  # font license for anybody OFL
│   │   ├── anybody-variable.ttf  # anybody variable source font
│   │   ├── archivo-black.ttf  # archivo black source font
│   │   ├── brochure/  # image crops and metadata from the company brochure
│   │   │   ├── bms-controllers.webp  # bms controllers brochure image
│   │   │   ├── bms-dashboard.webp  # bms dashboard brochure image
│   │   │   ├── bms-thermostats.webp  # bms thermostats brochure image
│   │   │   ├── building-management.webp  # building management brochure image
│   │   │   ├── client-01.webp  # client 01 brochure image
│   │   │   ├── client-02.webp  # client 02 brochure image
│   │   │   ├── client-03.webp  # client 03 brochure image
│   │   │   ├── client-04.webp  # client 04 brochure image
│   │   │   ├── client-05.webp  # client 05 brochure image
│   │   │   ├── client-06.webp  # client 06 brochure image
│   │   │   ├── client-07.webp  # client 07 brochure image
│   │   │   ├── client-08.webp  # client 08 brochure image
│   │   │   ├── client-09.webp  # client 09 brochure image
│   │   │   ├── client-10.webp  # client 10 brochure image
│   │   │   ├── client-11.webp  # client 11 brochure image
│   │   │   ├── client-12.webp  # client 12 brochure image
│   │   │   ├── client-13.webp  # client 13 brochure image
│   │   │   ├── client-14.webp  # client 14 brochure image
│   │   │   ├── client-15.webp  # client 15 brochure image
│   │   │   ├── client-16.webp  # client 16 brochure image
│   │   │   ├── client-17.webp  # client 17 brochure image
│   │   │   ├── client-18.webp  # client 18 brochure image
│   │   │   ├── client-19.webp  # client 19 brochure image
│   │   │   ├── client-20.webp  # client 20 brochure image
│   │   │   ├── client-21.webp  # client 21 brochure image
│   │   │   ├── client-22.webp  # client 22 brochure image
│   │   │   ├── client-23.webp  # client 23 brochure image
│   │   │   ├── client-24.webp  # client 24 brochure image
│   │   │   ├── client-25.webp  # client 25 brochure image
│   │   │   ├── client-26.webp  # client 26 brochure image
│   │   │   ├── client-27.webp  # client 27 brochure image
│   │   │   ├── client-28.webp  # client 28 brochure image
│   │   │   ├── client-29.webp  # client 29 brochure image
│   │   │   ├── client-30.webp  # client 30 brochure image
│   │   │   ├── client-31.webp  # client 31 brochure image
│   │   │   ├── client-32.webp  # client 32 brochure image
│   │   │   ├── client-33.webp  # client 33 brochure image
│   │   │   ├── client-34.webp  # client 34 brochure image
│   │   │   ├── client-35.webp  # client 35 brochure image
│   │   │   ├── client-36.webp  # client 36 brochure image
│   │   │   ├── client-37.webp  # client 37 brochure image
│   │   │   ├── client-38.webp  # client 38 brochure image
│   │   │   ├── client-39.webp  # client 39 brochure image
│   │   │   ├── client-40.webp  # client 40 brochure image
│   │   │   ├── client-41.webp  # client 41 brochure image
│   │   │   ├── client-42.webp  # client 42 brochure image
│   │   │   ├── client-43.webp  # client 43 brochure image
│   │   │   ├── client-44.webp  # client 44 brochure image
│   │   │   ├── client-45.webp  # client 45 brochure image
│   │   │   ├── client-46.webp  # client 46 brochure image
│   │   │   ├── client-47.webp  # client 47 brochure image
│   │   │   ├── client-48.webp  # client 48 brochure image
│   │   │   ├── client-49.webp  # client 49 brochure image
│   │   │   ├── client-50.webp  # client 50 brochure image
│   │   │   ├── client-51.webp  # client 51 brochure image
│   │   │   ├── client-52.webp  # client 52 brochure image
│   │   │   ├── client-53.webp  # client 53 brochure image
│   │   │   ├── client-54.webp  # client 54 brochure image
│   │   │   ├── client-55.webp  # client 55 brochure image
│   │   │   ├── client-56.webp  # client 56 brochure image
│   │   │   ├── client-57.webp  # client 57 brochure image
│   │   │   ├── client-58.webp  # client 58 brochure image
│   │   │   ├── client-59.webp  # client 59 brochure image
│   │   │   ├── client-60.webp  # client 60 brochure image
│   │   │   ├── client-61.webp  # client 61 brochure image
│   │   │   ├── client-62.webp  # client 62 brochure image
│   │   │   ├── client-63.webp  # client 63 brochure image
│   │   │   ├── client-64.webp  # client 64 brochure image
│   │   │   ├── control-room.webp  # control room brochure image
│   │   │   ├── drive-range.webp  # drive range brochure image
│   │   │   ├── engineering-design.webp  # engineering design brochure image
│   │   │   ├── engineering-team.webp  # engineering team brochure image
│   │   │   ├── fire-detection-fike-wide.webp  # fire detection fike wide brochure image
│   │   │   ├── fire-detection-fike.webp  # fire detection fike brochure image
│   │   │   ├── fire-detection-inspection.webp  # fire detection inspection brochure image
│   │   │   ├── fire-detection.webp  # fire detection brochure image
│   │   │   ├── fire-equipment.webp  # fire equipment brochure image
│   │   │   ├── fire-sprinkler.webp  # fire sprinkler brochure image
│   │   │   ├── fire-suppression.webp  # fire suppression brochure image
│   │   │   ├── hero-architecture.webp  # hero architecture brochure image
│   │   │   ├── home-automation.webp  # home automation brochure image
│   │   │   ├── home-keypads.webp  # home keypads brochure image
│   │   │   ├── home-products.webp  # home products brochure image
│   │   │   ├── hvac-actuators.webp  # hvac actuators brochure image
│   │   │   ├── hvac-control-interfaces.webp  # hvac control interfaces brochure image
│   │   │   ├── hvac-controls.webp  # hvac controls brochure image
│   │   │   ├── lighting-control.webp  # lighting control brochure image
│   │   │   ├── lighting-mobile.webp  # lighting mobile brochure image
│   │   │   ├── lighting-panel.webp  # lighting panel brochure image
│   │   │   ├── lighting-products.webp  # lighting products brochure image
│   │   │   ├── manifest.json  # manifest metadata for brochure assets
│   │   │   ├── manual-valves.webp  # manual valves brochure image
│   │   │   ├── parking-dashboard.webp  # parking dashboard brochure image
│   │   │   ├── parking.webp  # parking brochure image
│   │   │   ├── partner-belimo.webp  # partner belimo logo artwork
│   │   │   ├── partner-control4.webp  # partner control4 logo artwork
│   │   │   ├── partner-danfoss.webp  # partner danfoss logo artwork
│   │   │   ├── partner-fike.webp  # partner fike logo artwork
│   │   │   ├── partner-honeywell.webp  # partner honeywell logo artwork
│   │   │   ├── partner-lutron.webp  # partner lutron logo artwork
│   │   │   ├── partner-parkhelp.webp  # partner parkhelp logo artwork
│   │   │   ├── partner-rbh.webp  # partner rbh logo artwork
│   │   │   ├── partner-siemens.webp  # partner siemens logo artwork
│   │   │   ├── partner-ss.webp  # partner ss logo artwork
│   │   │   ├── partner-tecofi.webp  # partner tecofi logo artwork
│   │   │   ├── partner-trane.webp  # partner trane logo artwork
│   │   │   ├── profile-page-01.webp  # profile page 01 brochure image
│   │   │   ├── profile-page-02.webp  # profile page 02 brochure image
│   │   │   ├── profile-page-03.webp  # profile page 03 brochure image
│   │   │   ├── profile-page-04.webp  # profile page 04 brochure image
│   │   │   ├── profile-page-05.webp  # profile page 05 brochure image
│   │   │   ├── profile-page-06.webp  # profile page 06 brochure image
│   │   │   ├── profile-page-07.webp  # profile page 07 brochure image
│   │   │   ├── profile-page-08.webp  # profile page 08 brochure image
│   │   │   ├── profile-page-09.webp  # profile page 09 brochure image
│   │   │   ├── profile-page-10.webp  # profile page 10 brochure image
│   │   │   ├── profile-page-11.webp  # profile page 11 brochure image
│   │   │   ├── profile-page-12.webp  # profile page 12 brochure image
│   │   │   ├── profile-page-13.webp  # profile page 13 brochure image
│   │   │   ├── profile-page-14.webp  # profile page 14 brochure image
│   │   │   ├── profile-page-15.webp  # profile page 15 brochure image
│   │   │   ├── profile-page-16.webp  # profile page 16 brochure image
│   │   │   ├── profile-page-17.webp  # profile page 17 brochure image
│   │   │   ├── profile-page-18.webp  # profile page 18 brochure image
│   │   │   ├── profile-page-19.webp  # profile page 19 brochure image
│   │   │   ├── profile-page-20.webp  # profile page 20 brochure image
│   │   │   ├── project-bays-edgewater.webp  # project bays edgewater brochure image
│   │   │   ├── project-beacon.webp  # project beacon brochure image
│   │   │   ├── project-beximco.webp  # project beximco brochure image
│   │   │   ├── project-dbl.webp  # project dbl brochure image
│   │   │   ├── project-eastern-bank.webp  # project eastern bank brochure image
│   │   │   ├── project-eskayef.webp  # project eskayef brochure image
│   │   │   ├── project-essential-drugs.webp  # project essential drugs brochure image
│   │   │   ├── project-evercare.webp  # project evercare brochure image
│   │   │   ├── project-liberation-war-museum.webp  # project liberation war museum brochure image
│   │   │   ├── project-mrt-line-6.webp  # project mrt line 6 brochure image
│   │   │   ├── project-shahjalal-bank.webp  # project shahjalal bank brochure image
│   │   │   ├── project-shanta-forum.webp  # project shanta forum brochure image
│   │   │   ├── project-shanta-pinnacle.webp  # project shanta pinnacle brochure image
│   │   │   ├── project-ship-hospital.webp  # project ship hospital brochure image
│   │   │   ├── project-square.webp  # project square brochure image
│   │   │   ├── scada-controllers.webp  # scada controllers brochure image
│   │   │   ├── scada-restored.webp  # scada restored brochure image
│   │   │   ├── scada.webp  # scada brochure image
│   │   │   ├── sector-commercial.webp  # sector commercial brochure image
│   │   │   ├── sector-data-centers.webp  # sector data centers brochure image
│   │   │   ├── sector-district-cooling.webp  # sector district cooling brochure image
│   │   │   ├── sector-healthcare.webp  # sector healthcare brochure image
│   │   │   ├── sector-industry.webp  # sector industry brochure image
│   │   │   ├── sector-life-sciences.webp  # sector life sciences brochure image
│   │   │   ├── sector-lodging.webp  # sector lodging brochure image
│   │   │   ├── sector-residential.webp  # sector residential brochure image
│   │   │   ├── sector-retail.webp  # sector retail brochure image
│   │   │   ├── security-interfaces.webp  # security interfaces brochure image
│   │   │   ├── security.webp  # security brochure image
│   │   │   ├── sensor-interfaces.webp  # sensor interfaces brochure image
│   │   │   ├── sensors.webp  # sensors brochure image
│   │   │   └── variable-frequency-drives.webp  # variable frequency drives brochure image
│   │   ├── ceo_logo.jpg  # ceo logo logo artwork
│   │   ├── director-mostafa-kamal-ahmed.webp  # director portrait (About page)
│   │   ├── felix-logo-transparent.png  # felix logo transparent logo artwork
│   │   ├── felix-logo-web.png  # felix logo web logo artwork
│   │   ├── felix-logo.png  # felix logo logo artwork
│   │   ├── felix-social-preview.jpg  # 1200×630 Open Graph / Twitter share image
│   │   ├── hero-building.jpg  # hero building hero background photo
│   │   ├── hero-industrial.jpg  # hero industrial hero background photo
│   │   ├── hero-transport.jpg  # hero transport hero background photo
│   │   ├── hero/  # hero background photos
│   │   │   ├── architecture.webp  # architecture hero background photo
│   │   │   ├── industry.webp  # industry hero background photo
│   │   │   └── living.webp  # living hero background photo
│   │   ├── ibm-plex-mono-400.ttf  # ibm plex mono 400 source font
│   │   ├── ibm-plex-mono-OFL.txt  # font license for ibm plex mono OFL
│   │   ├── logo-strips/  # combined logo strips used on the home page
│   │   │   ├── clients.svg  # clients logo strip artwork
│   │   │   └── partners.svg  # partners logo strip artwork
│   │   ├── logos/  # client and partner logo artwork
│   │   │   ├── client-01.svg  # client 01 logo artwork
│   │   │   ├── client-02.svg  # client 02 logo artwork
│   │   │   ├── client-03.svg  # client 03 logo artwork
│   │   │   ├── client-04.svg  # client 04 logo artwork
│   │   │   ├── client-05.svg  # client 05 logo artwork
│   │   │   ├── client-06.webp  # client 06 logo artwork
│   │   │   ├── client-07.webp  # client 07 logo artwork
│   │   │   ├── client-08.svg  # client 08 logo artwork
│   │   │   ├── client-09.webp  # client 09 logo artwork
│   │   │   ├── client-10.svg  # client 10 logo artwork
│   │   │   ├── client-11.webp  # client 11 logo artwork
│   │   │   ├── client-12.svg  # client 12 logo artwork
│   │   │   ├── client-13.png  # client 13 logo artwork
│   │   │   ├── client-14.svg  # client 14 logo artwork
│   │   │   ├── client-15.png  # client 15 logo artwork
│   │   │   ├── client-16.jpg  # client 16 logo artwork
│   │   │   ├── client-17.svg  # client 17 logo artwork
│   │   │   ├── client-18.png  # client 18 logo artwork
│   │   │   ├── client-19.png  # client 19 logo artwork
│   │   │   ├── client-20.webp  # client 20 logo artwork
│   │   │   ├── client-21.png  # client 21 logo artwork
│   │   │   ├── client-22.svg  # client 22 logo artwork
│   │   │   ├── client-23.webp  # client 23 logo artwork
│   │   │   ├── client-24.png  # client 24 logo artwork
│   │   │   ├── client-25.webp  # client 25 logo artwork
│   │   │   ├── client-26.webp  # client 26 logo artwork
│   │   │   ├── client-27.webp  # client 27 logo artwork
│   │   │   ├── client-28.svg  # client 28 logo artwork
│   │   │   ├── client-29.png  # client 29 logo artwork
│   │   │   ├── client-30.jpg  # client 30 logo artwork
│   │   │   ├── client-31.webp  # client 31 logo artwork
│   │   │   ├── client-32.webp  # client 32 logo artwork
│   │   │   ├── client-33.webp  # client 33 logo artwork
│   │   │   ├── client-34.svg  # client 34 logo artwork
│   │   │   ├── client-35.webp  # client 35 logo artwork
│   │   │   ├── client-36.webp  # client 36 logo artwork
│   │   │   ├── client-37.webp  # client 37 logo artwork
│   │   │   ├── client-38.webp  # client 38 logo artwork
│   │   │   ├── client-39.webp  # client 39 logo artwork
│   │   │   ├── client-40.webp  # client 40 logo artwork
│   │   │   ├── client-41.webp  # client 41 logo artwork
│   │   │   ├── client-42.webp  # client 42 logo artwork
│   │   │   ├── client-43.png  # client 43 logo artwork
│   │   │   ├── client-44.webp  # client 44 logo artwork
│   │   │   ├── client-45.webp  # client 45 logo artwork
│   │   │   ├── client-46.webp  # client 46 logo artwork
│   │   │   ├── client-47.webp  # client 47 logo artwork
│   │   │   ├── client-48.webp  # client 48 logo artwork
│   │   │   ├── client-49.webp  # client 49 logo artwork
│   │   │   ├── client-50.webp  # client 50 logo artwork
│   │   │   ├── client-51.svg  # client 51 logo artwork
│   │   │   ├── client-52.svg  # client 52 logo artwork
│   │   │   ├── client-53.webp  # client 53 logo artwork
│   │   │   ├── client-54.svg  # client 54 logo artwork
│   │   │   ├── client-55.webp  # client 55 logo artwork
│   │   │   ├── client-56.png  # client 56 logo artwork
│   │   │   ├── client-57.webp  # client 57 logo artwork
│   │   │   ├── client-58.svg  # client 58 logo artwork
│   │   │   ├── client-59.webp  # client 59 logo artwork
│   │   │   ├── client-60.webp  # client 60 logo artwork
│   │   │   ├── client-61.svg  # client 61 logo artwork
│   │   │   ├── client-62.webp  # client 62 logo artwork
│   │   │   ├── client-63.webp  # client 63 logo artwork
│   │   │   ├── client-64.webp  # client 64 logo artwork
│   │   │   ├── partner-belimo.svg  # partner belimo logo artwork
│   │   │   ├── partner-control4.webp  # partner control4 logo artwork
│   │   │   ├── partner-danfoss.svg  # partner danfoss logo artwork
│   │   │   ├── partner-fike.svg  # partner fike logo artwork
│   │   │   ├── partner-honeywell.svg  # partner honeywell logo artwork
│   │   │   ├── partner-lutron.png  # partner lutron logo artwork
│   │   │   ├── partner-parkhelp.webp  # partner parkhelp logo artwork
│   │   │   ├── partner-rbh.png  # partner rbh logo artwork
│   │   │   ├── partner-siemens.svg  # partner siemens logo artwork
│   │   │   ├── partner-ss.svg  # partner ss logo artwork
│   │   │   ├── partner-tecofi.webp  # partner tecofi logo artwork
│   │   │   └── partner-trane.png  # partner trane logo artwork
│   │   ├── managing-director-jubaer-hossain-restored.webp  # 768×768 Managing Director portrait framed for the About page
│   │   ├── managing-director-jubaer-hossain.webp  # original 269×346 Managing Director portrait from his CV
│   │   ├── manrope-600.ttf  # manrope 600 source font
│   │   ├── manrope-800.ttf  # manrope 800 source font
│   │   ├── manrope-OFL.txt  # font license for manrope OFL
│   │   ├── manrope-variable.ttf  # manrope variable source font
│   │   ├── partner-belimo.png  # partner belimo logo artwork
│   │   ├── partner-control4.png  # partner control4 logo artwork
│   │   ├── partner-danfoss.png  # partner danfoss logo artwork
│   │   ├── partner-fike.png  # partner fike logo artwork
│   │   ├── partner-honeywell.png  # partner honeywell logo artwork
│   │   ├── partner-lutron.png  # partner lutron logo artwork
│   │   ├── partner-parkhelp.png  # partner parkhelp logo artwork
│   │   ├── partner-rbh.png  # partner rbh logo artwork
│   │   ├── partner-siemens.png  # partner siemens logo artwork
│   │   ├── partner-ss.png  # partner ss logo artwork
│   │   ├── partner-tecofi.png  # partner tecofi logo artwork
│   │   ├── partner-trane.png  # partner trane logo artwork
│   │   ├── photography/  # sector, solution, and technology photos and metadata
│   │   │   ├── architecture.webp  # architecture site image
│   │   │   ├── control4-touchscreen.webp  # control4 touchscreen site image
│   │   │   ├── controls.webp  # controls site image
│   │   │   ├── data-center.webp  # data center site image
│   │   │   ├── design.webp  # design site image
│   │   │   ├── healthcare.webp  # healthcare site image
│   │   │   ├── industry.webp  # industry site image
│   │   │   ├── laboratory.webp  # laboratory site image
│   │   │   ├── living.webp  # living site image
│   │   │   ├── lodging.webp  # lodging site image
│   │   │   ├── parking.webp  # parking site image
│   │   │   ├── pipework.webp  # pipework site image
│   │   │   ├── retail.webp  # retail site image
│   │   │   ├── security-camera.webp  # security camera site image
│   │   │   ├── solution-bms.webp  # solution bms site image
│   │   │   ├── solution-drives.webp  # solution drives site image
│   │   │   ├── solution-entry.webp  # solution entry site image
│   │   │   ├── solution-fire.webp  # solution fire site image
│   │   │   ├── solution-home.webp  # solution home site image
│   │   │   ├── solution-hvac.webp  # solution hvac site image
│   │   │   ├── solution-lighting.webp  # solution lighting site image
│   │   │   ├── solution-media.json  # solution media metadata for photography assets
│   │   │   ├── solution-parking.webp  # solution parking site image
│   │   │   ├── solution-scada.webp  # solution scada site image
│   │   │   ├── solution-sensors.webp  # solution sensors site image
│   │   │   ├── solution-valves.webp  # solution valves site image
│   │   │   ├── sources.json  # sources metadata for photography assets
│   │   │   ├── surveillance.webp  # surveillance site image
│   │   │   ├── technology-bms.webp  # technology bms site image
│   │   │   ├── technology-drives.webp  # technology drives site image
│   │   │   ├── technology-fire.webp  # technology fire site image
│   │   │   ├── technology-hvac.webp  # technology hvac site image
│   │   │   ├── technology-lighting.webp  # technology lighting site image
│   │   │   ├── technology-parking.webp  # technology parking site image
│   │   │   ├── technology-security.webp  # technology security site image
│   │   │   ├── technology-sensors.webp  # technology sensors site image
│   │   │   └── technology-valves.webp  # technology valves site image
│   │   ├── poppins-400.ttf  # poppins 400 source font
│   │   ├── poppins-500.ttf  # poppins 500 source font
│   │   ├── poppins-700.ttf  # poppins 700 source font
│   │   ├── poppins-OFL.txt  # font license for poppins OFL
│   │   ├── project-beximco.jpg  # project beximco project photo
│   │   ├── project-edgewater.jpg  # project edgewater project photo
│   │   ├── project-evercare.jpg  # project evercare project photo
│   │   ├── project-mrt.jpg  # project mrt project photo
│   │   ├── project-square.jpg  # project square project photo
│   │   ├── projects/  # project photography and source metadata
│   │   │   ├── bays-edgewater.webp  # bays edgewater project photo
│   │   │   ├── beacon.webp  # beacon project photo
│   │   │   ├── beximco.webp  # beximco project photo
│   │   │   ├── dbl.webp  # dbl project photo
│   │   │   ├── eastern-bank.webp  # eastern bank project photo
│   │   │   ├── eskayef.webp  # eskayef project photo
│   │   │   ├── essential-drugs.webp  # essential drugs project photo
│   │   │   ├── evercare.webp  # evercare project photo
│   │   │   ├── liberation-war-museum.webp  # liberation war museum project photo
│   │   │   ├── mrt-line-6.webp  # mrt line 6 project photo
│   │   │   ├── shahjalal-bank.webp  # shahjalal bank project photo
│   │   │   ├── shanta-forum.webp  # shanta forum project photo
│   │   │   ├── shanta-pinnacle.webp  # shanta pinnacle project photo
│   │   │   ├── ship-hospital.webp  # ship hospital project photo
│   │   │   ├── sources.json  # sources metadata for projects assets
│   │   │   └── square.webp  # square project photo
│   │   ├── public-sans-OFL.txt  # font license for public sans OFL
│   │   ├── public-sans-variable.ttf  # public sans variable source font
│   │   ├── source-sans-3-OFL.txt  # font license for source sans 3 OFL
│   │   └── source-sans-3-variable.ttf  # source sans 3 variable source font
│   └── downloads/  # documents available for download
│       └── felix-company-profile.pdf  # downloadable company profile PDF
├── references/  # research/handoff material — not imported by app code, dev reference only
│   ├── Company Profile_Felix.pdf  # source company profile PDF
│   ├── DELIVERY_NOTES.md  # delivery/handoff notes
│   ├── FRONTEND_HANDOFF.md  # frontend handoff notes
│   ├── FRONTEND_VERIFICATION.md  # frontend verification notes
│   ├── IMAGE_RESTORATION.md  # notes on recovering/restoring images
│   ├── PHOTOGRAPHY.md  # photography sourcing notes
│   ├── PROFILE_ANALYSIS.md  # analysis of the company profile document
│   ├── extract_additional_assets.py  # script: extract extra assets from source material
│   ├── extract_web_assets.py  # script: extract assets scraped from the web
│   ├── inspect_brochure.py  # script: inspect brochure PDF contents
│   ├── recover_images.py  # script: recover/restore images
│   └── retired-runtime/  # retired app code kept for reference only, not imported
│       ├── app__brand-system.css.retired  # retired global stylesheet variant
│       ├── app__carbon.css.retired  # retired global stylesheet variant
│       ├── app__editorial-grid.css.retired  # retired global stylesheet variant
│       ├── app__editorial.css.retired  # retired global stylesheet variant
│       ├── app__globals.css.retired  # retired global stylesheet variant
│       ├── app__project-showcase.css.retired  # retired global stylesheet variant
│       ├── app__refinement.css.retired  # retired global stylesheet variant
│       ├── app__site-system.css.retired  # retired global stylesheet variant
│       ├── components__site__contact.tsx.retired  # retired component
│       ├── components__site__dialogs.tsx.retired  # retired component
│       ├── components__site__film-layer.tsx.retired  # retired component
│       ├── components__site__footer.tsx.retired  # retired component
│       ├── components__site__header.tsx.retired  # retired component
│       ├── components__site__profile-viewer.tsx.retired  # retired component
│       ├── components__site__projects.tsx.retired  # retired component
│       ├── components__site__scroll-effects.tsx.retired  # retired component
│       ├── components__site__scroll-presentation.tsx.retired  # retired component
│       ├── components__site__scroll-sheet.tsx.retired  # retired component
│       ├── components__site__services.tsx.retired  # retired component
│       ├── components__site__text-motion.tsx.retired  # retired component
│       ├── components__site__theme-control.tsx.retired  # retired component
│       ├── files.json  # manifest of retired files
│       ├── lib__films.ts.retired  # retired lib module
│       └── lib__site-content.ts.retired  # retired lib module
├── scripts/  # image processing, deployment, and verification utilities
│   ├── apply-light-rebuild.py  # script: apply light-theme rebuild changes
│   ├── build-logo-strips.mjs  # combine the logos into one transparent SVG per home page strip
│   ├── deploy-cpanel.sh  # publish the static release for HEAD to public_html
│   ├── download_photography.py  # script: download photography assets
│   ├── enhance-projects.py  # script: enhance/process project images
│   ├── optimize-images.mjs  # make resized WebP copies and the image manifest
│   ├── subset-fonts.py  # make the Latin-only WOFF2 fonts in app/fonts
│   └── verify-frontend.mjs  # script: verify frontend build/output
├── skills-lock.json  # installed project skill sources and revisions
└── tsconfig.json  # TypeScript config (`@/*` path alias to repo root)
```
