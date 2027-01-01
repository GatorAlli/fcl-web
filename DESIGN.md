---
version: alpha
name: Felix Controls Limited
description: An image-led engineering website with a black canvas, white navigation and a company record grounded in the original profile.
colors:
  background: "#0C0C0C"
  panel: "#0C0C0C"
  surface: "#FFFFFF"
  foreground: "#F6F6F3"
  muted: "#DEDFDA"
  primary: "#155430"
  primary-hover: "#0F4025"
  selected: "#243A2B"
  link: "#239B54"
  accent: "#239B54"
  contact: "#155430"
  rule: "#444B46"
  control-rule: "#7C877E"
typography:
  display:
    fontFamily: "Archivo Black, Arial, sans-serif"
  heading:
    fontFamily: "Manrope, Arial, sans-serif"
  body:
    fontFamily: "Poppins, Arial, sans-serif"
  data:
    fontFamily: "IBM Plex Mono, monospace"
  contact-ui:
    fontFamily: "Public Sans, Arial, sans-serif"
rounded:
  DEFAULT: "0.125rem"
spacing:
  page-max: "100%"
  page-padding: "clamp(20px, 2vw, 40px)"
  section-gap: "4rem"
components:
  page:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
  primary-action:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
  contact-action:
    backgroundColor: "{colors.contact}"
    textColor: "{colors.surface}"
  company-record:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.foreground}"
  caption:
    textColor: "{colors.muted}"
  link:
    textColor: "{colors.link}"
  divider:
    backgroundColor: "{colors.rule}"
---

# Felix Controls design system

## Overview

English-language public engineering website for prospective customers in Bangladesh. It presents the company's technical systems, authentic reference projects, clients, services and contact details. This is a marketing site, with no backend delivery or account workflows.

Creative North Star: the owner's earlier black Felix design, informed by MILIVOJA's bold About statement and Control4's image-led presentation. Awwwards architecture references and RAW's architecture concept on Dribbble inform hierarchy and image framing, not copied content or assets. The signature combines the original switching-image hero with a clear engineering directory.

The owner explicitly cancelled the intervening light-theme brief on 3 November 2026 and requested the previous design language, retaining the current About structure. The black canvas, white navbar, original coloured logo and photography are restored. The navbar Contact action, red at that time, is now logo green. The old stacking-card effect is removed rather than applied to every section. The owner subsequently requested animated partner logos, centered Home navigation, a centered hero and clearly alternating homepage colour chapters. Text entrance animations were removed on 21 November 2026 and the hero arrows on 9 December 2026.

`app/globals.css` holds only the Tailwind import and `@theme` tokens. Element defaults are in `components/site/element-defaults.ts`, shared class strings in `components/site/styles.ts`, and everything else is Tailwind utilities in the markup. Old styles are archived in `references/retired-runtime/`.

## Colors

Black and white are the page surfaces, with off-white text on black and dark text on white. Logo green (#155430) fills primary actions, the navbar Contact action and the engineering-services chapter, always with white text. The lighter green (#239B54) marks links, focus and technical labels on black. Keep #155430 off black backgrounds as a text colour, and #239B54 off white backgrounds for small text: neither has enough contrast there.

Home alternates chapters: black hero and About, white Technology partners, black Solutions & services, white Sectors, black Reference projects, white Our clients, green Engineering services, then the black contact band and footer.

The navbar is white with dark text and the original full-colour Felix artwork. Its light-theme values (#0C0C0C text, #EDF4EE hover wash, #DEDFDA rule) are written literally in `StudioShell`, because the theme tokens describe the dark canvas.

There is one fixed visual design and no day/night selector, automatic theme change or saved preference. White surfaces remain appropriate for original product illustrations and client/partner logos. No gradient text, glows or glass cards.

## Typography

| Face          | Tailwind token    | Use                                                                                             |
| ------------- | ----------------- | ----------------------------------------------------------------------------------------------- |
| Archivo Black | `font-impact`     | Homepage hero, Home's large section titles and Contact headings                                 |
| Manrope       | `font-display`    | All other headings (the `h1`–`h4` default) and the project filter labels                        |
| Poppins       | `font-reading`    | Body copy, controls, navigation and footer                                                      |
| IBM Plex Mono | `font-data`       | Technical and factual data: labels, manufacturer names, phone and office details, form progress |
| Public Sans   | `font-contact-ui` | Contact page copy and form controls                                                             |

The token names are historic: `font-display` is Manrope, not Archivo. Public Sans and IBM Plex Mono are not preloaded. Manrope and Poppins are loaded at 400 and 700 only; Archivo Black is intrinsically heavy at 400. Font licences are in `public/assets/`. No Inter, Space Grotesk, Plus Jakarta Sans or Instrument Serif.

Website text is justified, set once on `<html>`, with automatic hyphenation outside headings. Headings are left-aligned unless they are centered. Deliberately centered compositions (hero, buttons, centered headers and cards) stay centered. Solution card titles are left-aligned and unhyphenated.

Heading words remain intact. Use `word-break: keep-all`, normal whitespace and no automatic hyphenation. Supporting paragraphs remain within 65ch. Labels have contextual meaning rather than decorative chips.

Body text is 17.6px up to 600px, 18.7px from 601px to 650px and 15.4px from 651px; typed text in form fields stays at 16px so iOS does not zoom on focus. Line heights are tight at every width (body 1.32, long reading copy 1.4, headings 1) and never go below 1, so wrapped lines do not collide.

## Layout

Shared symmetric gutters are clamp(20px, 2vw, 40px), with full available desktop width. Core layouts stack at 1024px. The desktop navigation is optically centered independently of the left logo and right search control, and includes Home. Hero headline, description and primary action are centered on both axes. Page introductions are natural height rather than empty viewport-sized bands. All utility links sit beside their section heading or within the relevant content group.

Home holds the switching hero, About, partners, solutions, sectors, reference projects, clients and engineering services. Home About pairs the founding statement with the "We advise, we design, we assess and we deliver." quotation and three counters: 400+ projects, 100+ customers, 15+ years. The image-led modules use balanced two-column compositions. Black-chapter titles use Archivo Black and green emphasis; the white partner and client chapters are compact.

Project photographs fill the three-column desktop gallery; one-, two- and four-result groups use wider layouts, with captions directly beneath. All fifteen project photos use authentic online source photographs. Preserve native detail, avoid enlargement and never substitute unrelated sites. The category strip reserves 40–48px of space before the image grid. No horizontal project scrollbar. All galleries stack on narrow screens.

About opens with the Managing Director and Director profiles (circular portraits on alternating sides, each with an optional Read More), followed by a centered "About Felix Controls" heading and the profile copy, stacked Mission/Vision/Objective rows, six resource facts, Reasons to Choose Felix, the profile quotation and the PDF download. Do not invent team members, headcount, certifications, milestones or facility details.

A solution page starts with a back link and manufacturer links, then two columns: heading, standfirst and body copy on the left, and a 3:2 manufacturer-linked photograph above a captioned context photograph on the right. Below 1025px the order is introduction, main photograph, body, context photograph. Product Range (profile artwork), a linked manufacturer photograph and related sectors, projects and solutions follow. Do not reuse the main photograph elsewhere on the same page. Select online imagery specific to the discipline, preferably from its manufacturer or an original installation publisher. Supporting imagery is illustrative; publishers are recorded in the photography manifests. Preserve product packshots with contain framing rather than cutting off the device. Short content stays compact.

The footer appears on every page, and Home adds a "Talk to Our Engineers" band above it. It uses 1.5/1/1/1.5 columns (two equal columns at 1024px and below; below 651px the Sectors column is hidden and Contact spans the width) with labelled email, phone numbers, address, office hours and Facebook link, then Privacy Policy, Terms of Service and Cookie Settings. It carries no logo and no copyright strip.

Contact is one continuous 48/52 black composition beginning at the navbar boundary. The first column contains the headline, supporting sentence, conversation label, email, mobile numbers and aligned office data. The enquiry column shares the black canvas and off-white text, with black fields and high-contrast borders; it is not an inset card. Both columns share 64px top padding and cap-top heading alignment, with a normal-flow fallback. The layout stacks at 1024px and uses 32px top padding on phones. Inputs use 48px minimum height, 16px/19px Public Sans, 8px label gaps, 24px row gaps and a 144px minimum resizable message area.

## Elevation & Depth

Normal document flow is the default. Sections do not overlap, pin or stack while scrolling. No parallax, scroll-jacking, cursor followers or large card shadows. Navigation is fixed at 72px; its dropdown lies over the page and never moves the content below. Native scrollbar access remains available.

## Shapes

Rectangular images, tables and controls; restrained 2px corners. The exceptions are the circular leadership portraits, the round radio dots in the contact form and the 14px corners on Home's sector project tiles. No identical rounded/shadowed feature cards or decorative icon sets.

## Components

### Foundational visual states

Links and buttons use semantic elements, deliberate hover, keyboard focus and pressed/selected states. Keyboard focus is visible on both white navigation and black content. Errors retain their text explanations and field association. Logo and media dimensions are reserved.

### Buttons and actions

Green primary actions use white text. Secondary actions have a quiet border, green text and contextual labels. The navbar Contact action is logo green with bold white text. Contact links lead to the actual Contact page.

### Navigation and data display

`StudioShell` owns navigation, menus, search and footer. From 1025px the bar holds Home, Solutions & Services, Reference Projects, About, Contact and search. With a mouse, the two menus open on hover and a click goes to the index page; on touch, a tap opens the menu. Below 1025px the menu (`StaggeredMenu`, adapted from React Bits) fills the screen under the header. Two green layers and then the black menu slide in from the right (500–650ms, 70–80ms apart) while the large Manrope row labels rise into place; everything slides back out to the right together in 320ms. The rows are Home, Solutions & Services, Reference Projects, Company, About and Contact Us. Solutions & Services and Reference Projects slide in as second screens (300ms) with a back arrow, and Company expands in place.

The dropdown (`CardNavPanel` in `card-nav.tsx`, adapted from React Bits Card Nav) extends the white navbar downwards with three columns of text-only green cards. Solutions are grouped by discipline, with Buildings & Industry stacked on Fire & Security; projects are all listed by category, with Healthcare above Transport and Institutions. Every link row and its white hover fill is 44px tall in every card, and cards never stretch. Instead the columns are balanced: a Services card and outlined `sectionAction` buttons (36px; 44px on phones) fill the shorter ones: All Solutions and All Sectors, All Projects, and Our Clients. Rebalance the columns in `card-nav.tsx` when a solution or project is added. Both menus share one panel, so they are the same size, and there are no photographs in the menus. The panel slides down over 450ms while the cards rise in with a 50ms stagger, and closes in 300ms; moving between the menus swaps only the cards. Below 1025px the same cards stack in one column, or two from 651px with the last group full width.

Home's Solutions & services section is a full-width, endless row of portrait photographs (`FlexCarousel`, adapted from React Bits) with 45px gaps and 2px corners. It moves by drag, swipe, horizontal wheel or the left/right keys, and never captures vertical scrolling. Clicking any photograph opens its solution page; Enter opens the centred one. Each title sits on its photograph over a dark fade, as on `SolutionCard`, and turns green when pointed at. Below the row, one segment per solution and a number (`03 / 10` style) show which solution is centred; the current segment is thicker and green, and the indicator is not a control. The photographs rise into place once (a plain fade for reduced motion). A hidden list holds the real links for search engines and screen readers, and is shown when WebGL 2 is unavailable.

The project filter carousel sits on the project index and in Home's Reference projects section: All Projects plus the five categories, with the selected label centered and green. Selecting one updates the results, and the project index retains it in the URL. Project-specific search stays removed. The carousel uses 420ms position transitions, a roving tab stop and arrow/Home/End keys. Desktop shows the selected item and two neighbours on each side, while narrow screens show one neighbour on each side. Outgoing and incoming project galleries crossfade over 200ms, with no transform.

`lib/company-data.ts` holds the supplied company facts. `CompanyDataSheet` displays them but is not currently placed on a page.

### Forms and overlays

The contact form is a guided, one-question-per-step flow. The first answer ("How can we help?") chooses the path, so each visitor sees only the questions that apply; the progress label and bar follow that path. Choices are native radios styled as 56px tappable cards, selected by border, fill and a dot (never colour alone), with the standard green focus outline. Moving between steps focuses the new heading, and the step-in fade (240ms) is disabled by `prefers-reduced-motion`. Contact details come last. Sending locks the form, a failure keeps every answer, and the confirmation says "received" only when the configured endpoint answered with success. With no endpoint it opens an email draft and states that nothing was delivered. The Base UI selector (`BrandSelect`), used by the Home sector chooser, owns accessible keyboard, popup placement and dismissal. Search supports clear and no-results states.

### Iconography

Use existing restrained inline SVG chevrons and arrows. `lucide-react` is installed but unused; add only essential symbols. Meaningful icon-only actions have accessible names. Avoid repeated decorative arrows.

### Motion

Headings and body copy do not animate in. `AnimatedCopy` renders its children unchanged and `DisplayText` only applies title case; both remain at their call sites. Do not reintroduce text entrances without the owner's request. Navigation remains stable; category names only move in response to an explicit category selection.

Menu items and links change to green on hover (180ms in the full-screen menu) without background boxes; links on the green menu cards fill white with green text, like a button, and their arrow moves 4px. The outlined buttons beside the cards fill green with white text. Photo cards scale to 1.05 over 500ms, and their titles change colour over 300ms. The hero crossfades its three photographs over 900ms every 5000ms, with a click-to-pause surface and no arrows. Three 2px lines on the left half of its bottom edge (two thirds on phones) each jump to a photograph, followed by a decorative line that runs to the right edge of the screen; the current one fills over the 5000ms, earlier ones stay white until the sequence restarts, and the slide changes when it is full, so pausing holds both. Reduced motion shows the current line full and does not advance. Home counters count up once when they scroll into view. The leadership Read More panel expands over 600ms as its text appears.

Client and partner logos link to each company's official site in a new tab. Partner logos move on a 42-second loop. The home client strip mixes 15 clients across sectors in a 60-second loop. Both strips pause on hover or keyboard focus, and keyboard focus on a logo resets the strip to its start. The pause button appears on keyboard focus. Reduced motion shows a still strip that scrolls horizontally.

While a solution, sector, partner or project page is still arriving, its `loading.tsx` shows blocks in the rule colour with a soft band of light crossing every 1.6s. Reduced motion shows still blocks. There are no stacking-card animations, sticky content layers or parallax.

### Content and data visualization

Use actual PDF/company data, preserve the user's founding statement, and trim repetition. Named-project images remain photographs of the actual sites. Two hospital photographs come from the hospitals’ own websites. The Dhaka Metro photograph is an actual high-resolution Diabari-depot train image by the Bangladesh Press Information Department, marked public domain on Wikimedia Commons. The remaining twelve photographs were replaced with authentic sources from the companies, developers, an architect and Wikimedia Commons. No active project photo uses generated detail. The museum photograph is by Wasiul Bahar under CC BY-SA 4.0, with attribution and the resize/conversion disclosed on its project detail page; gallery cards contain only the project name and description. All originals remain preserved and the active source/processing inventory is public/assets/projects/sources.json. General high-resolution context photography is illustrative; provenance is retained in the photography source manifest. Rejected Contact footage remains removed. Archived videos are not silently reactivated. Preserve original PDF and Illustrator sources.

## Do's and Don'ts

- Do preserve the current About facts and structure.
- Do use image-first presentation, clear heading levels, coherent spacing and compact layouts.
- Do keep source photographs, original company documents and font licences.
- Do respect keyboard access, reduced motion and native scrolling.
- Don't bring back stacking-card scroll effects or heavy category animation.
- Don't invent company credentials, people, outcomes or project specifications.
- Don't treat reference-site text or media as Felix company evidence.

## Logo-green refinement, 5 November 2026

The latest homepage sizing, animated company statistics, Tailwind migration, manufacturer links and original-profile copy are retained. Runtime palette ownership is `app/globals.css`. Solid brand actions use the exact logo green #155430 with #0F4025 for hover/pressed states. Contact uses white text on green in both navigation layouts. The #239B54 foreground accent remains readable on black. The Solutions index is a heading above the grid of photo cards, without an introduction photograph.

## Full-image solution layouts, 6 November 2026

The owner approved overview copy on the left and a relevant photograph on the right across all eleven solution pages, stacking below 1025px. Preserve the latest original-profile prose, manufacturer destinations, homepage sizing and statistics. Photographs render their complete native composition, without white surrounds, forced product wells or cropped equipment; only the Product Range artwork sits on padded white panels. Original brochure assets remain preserved in the source files and downloadable profile. Security shows the office-entry photograph beside its prose and has no separate manufacturer photograph below; the other ten pages include a second, distinct full photograph with its manufacturer link. New-image dimensions and provenance are recorded in `public/assets/photography/solution-media.json` and the main source inventory. No delivered file is enlarged beyond its source resolution.

Solution articles share a 1480px envelope. Reading text outside the home hero is 15.4px from 651px up, with more room for reading in the desktop split; phones keep their larger sizes. From 651px up, page and section titles other than the home hero are reduced by 15%. The owner later enlarged paragraph, list and caption text by 10% (buttons, links styled as controls, navigation and form fields keep their size) and reduced every heading except the home hero by a further 10%, at all widths. Overview and technology photos have smaller width limits and preserve their native aspect ratios.
