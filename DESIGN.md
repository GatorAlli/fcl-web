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
  link: "#239B54"
  contact: "#155430"
  rule: "#444B46"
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
  page-padding: "1.25rem"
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

The owner explicitly cancelled the intervening light-theme brief on 3 November 2026 and requested the previous design language, retaining the current About structure. The black canvas, white navbar, original coloured logo, red Contact action and photography are restored. The old stacking-card effect is removed rather than applied to every section. The owner subsequently requested animated partner logos, centered Home navigation, a centered animated hero and clearly alternating homepage colour chapters.

The root layout imports `app/globals.css`, which contains the fixed palette, Tailwind utilities, shared components, and page-specific styles. Old styles are archived in `references/retired-runtime/`.

## Colors

Black and white are the page surfaces, with off-white headings and high-contrast body copy. Green is the primary action colour; lighter green identifies links and technical field labels on black. Home alternates black company/solutions/projects chapters, white partner/sector chapters and a brand-red engineering-services chapter. Large white text on red is reserved for headings; body copy and actions use dark ink for contrast. The white navbar uses dark text and original full-colour Felix artwork. Its red Contact action uses dark text. Footer telephone emphasis uses accessible red at large bold size.

There is one fixed visual design and no day/night selector, automatic theme change or saved preference. White surfaces remain appropriate for original product illustrations and client/partner logos. No gradient text, glows or glass cards.

## Typography

Archivo Black owns the homepage hero, Manrope owns headings, Poppins owns prose and controls, IBM Plex Mono owns the company-data fields. Contact uses the same Archivo Black face for its main and form headings, Public Sans for copy and form controls, and IBM Plex Mono for telephone/address data. Public Sans is locally hosted with preload disabled so unrelated pages retain their existing type. Only 400 and 700 are used; Archivo Black is intrinsically heavy at 400. The original licences remain alongside local fonts. No Inter, Space Grotesk, Plus Jakarta Sans or Instrument Serif.

Website text is justified, set once on `<html>`, with automatic hyphenation outside headings. Headings are left-aligned unless they are centered. Deliberately centered compositions (hero, buttons, centered headers and cards) stay centered. Solution card titles are left-aligned and unhyphenated.

Heading words remain intact. Use `word-break: keep-all`, normal whitespace and no automatic hyphenation. The large About opening is an editorial statement based on the exact founding sentence. Supporting paragraphs remain within 65ch. Labels have contextual meaning rather than decorative chips.

Below 651px, text is set 1px smaller than the base scale; typed text in form fields stays at 16px so iOS does not zoom on focus. Line heights are tight at every width (body 1.32, long reading copy 1.4, headings 1) and never go below 1, so wrapped lines do not collide.

## Layout

Shared symmetric gutters are clamp(20px, 2vw, 40px), with full available desktop width. Core layouts stack at 1024px. The desktop navigation is optically centered independently of the left logo and right search control, and includes Home. Hero headline, description and primary action are centered on both axes. Page introductions are natural height rather than empty viewport-sized bands. All utility links sit beside their section heading or within the relevant content group.

Home retains the switching hero, About company record, partners, solutions, sectors, reference projects and engineering services. The image-led modules use balanced two-column compositions. Black-chapter titles use Archivo Black and green emphasis; the white partner chapter is compact and heading masks reserve descender space. Project photographs fill the three-column desktop gallery; one- and two-result groups use wider layouts with captions directly beneath. All fifteen project photos use authentic online source photographs. Preserve native detail, avoid enlargement and never substitute unrelated sites. The category strip reserves 40–48px of space before the image grid. No horizontal project scrollbar. All galleries stack on narrow screens.

About retains a wide founding statement, a narrow-label/wide-content company record, stacked Mission/Vision/Objective rows, six resource facts, Why Felix, an explicitly unconfirmed profile quotation and the PDF download. Home About returns to an engineering photograph and concise founding/track-record copy. The track record reads 400+ projects, 100+ customers, 15+ years. The complete company record remains on About, without a containing panel, background or row separators. Do not invent team members, headcount, certifications, milestones or facility details.

Solution heroes contain a utility/technology row, wide H1, a readable standfirst and full-width 21:9 media. System overview, Capabilities and Applications are three compact text-only rows with large green headings on a shared label/content grid. The owner clarified that photographs belong only in Technology references. That section pairs a native-scale stack of the supplied company artwork and captions with one complementary context photograph, sharing top and bottom anchors and no empty cells. Image wells contain the full product illustrations without cropping or artificial enlargement. The composition stacks at 1024px, with each caption directly below its image. All eleven Technology references sections use different supporting image files and different source-image hashes. Select online imagery specific to the discipline, preferably from its manufacturer or an original installation publisher, and do not reuse the hero photo on the same page. Supporting imagery is illustrative; Honeywell, Control4, RBH, ParkHelp and S+S source images are recorded with the other publishers in the photography manifest. Preserve product packshots with contain framing rather than cutting off the device. Short content stays compact. The footer appears on Home and Contact only, uses 1.5/1/1/1.5 columns (two equal columns at 1024px and below, one at 480px and below) with labelled email, phone and address, and displays the original full-colour logo on a small white ground. The copyright strip is omitted. Contact is one continuous 48/52 black composition beginning at the navbar boundary. The dark column contains the headline, supporting sentence, conversation label, email, primary phone and aligned office data. The enquiry column shares the black canvas and off-white text, with black fields and high-contrast borders; it is not an inset card. Both columns share 64px top padding and cap-top heading alignment, with a normal-flow fallback. The layout stacks at 1024px and uses 32px top padding on phones. Inputs/dropdowns use 48px minimum height, 16px/19px Public Sans, 8px label gaps, 24px row gaps and a 144px resizable message area. Long dropdown values expand naturally instead of clipping. The enquiry popup uses the same dark surface and font through the existing shared selector.

## Elevation & Depth

Normal document flow is the default. Sections do not overlap, pin or stack while scrolling. No parallax, scroll-jacking, cursor followers or large card shadows. Navigation is fixed at 72px; open menus are measured to keep project content below them. Native scrollbar access remains available.

## Shapes

Rectangular images, tables and controls; restrained 2px corners. Circular arrow controls are reserved for the hero and existing navbar arrows. No identical rounded/shadowed feature cards or decorative icon sets.

## Components

### Foundational visual states

Links and buttons use semantic elements, deliberate hover, keyboard focus and pressed/selected states. Keyboard focus is visible on both white navigation and black content. Errors retain their text explanations and field association. Logo and media dimensions are reserved.

### Buttons and actions

Green primary actions use white text. Secondary actions have a quiet border and contextual labels. The restored navbar Contact action is red with dark bold text. Contact links lead to the actual Contact page. No repeated contact invitation on every interior page.

### Navigation and data display

`StudioShell` owns navigation, menus, search and footer. Below 1025px the menu fills the screen under the header: Solutions & Services and Reference Projects slide in as second screens (300ms) with a back arrow, while desktop uses dropdowns. Both Solutions menus show the /solutions photo cards (`SolutionCard`): six across with the second row centred on desktop, sized to fit the window height; two across on phones and four from 651px, with the last card spanning two columns. Reference Projects opens with All Projects centered and highlighted in green in the same carousel as the five sectors. Selecting a sector or All Projects centers that label, updates results and retains URL state on the project index. Project-specific search stays removed. The carousel uses 420ms position transitions, a roving tab stop and arrow/Home/End keys. Desktop shows the selected item and two neighbours on each side, while narrow screens show the selected item and one neighbour on each side. Outgoing and incoming project galleries crossfade over 200ms, with no transform.

`CompanyDataSheet` and `lib/company-data.ts` share the supplied company facts between Home and About. IBM Plex Mono field names align with values. Current About layout and content survive the design-language restoration.

### Forms and overlays

The contact form is a guided, one-question-per-step flow. The first answer ("How can we help?") chooses the path, so each visitor sees only the questions that apply; the progress label and bar follow that path. Choices are native radios styled as 56px tappable cards, selected by border, fill and a dot (never colour alone), with the standard green focus outline. Moving between steps focuses the new heading, and the step-in fade (240ms) is disabled by `prefers-reduced-motion`. Contact details come last. Sending locks the form, a failure keeps every answer, and the confirmation says "received" only when the configured endpoint answered with success. With no endpoint it opens an email draft and states that nothing was delivered. The shared Base UI selector, still used by the home sector chooser, owns accessible keyboard, popup placement and dismissal. Search supports clear and no-results states.

### Iconography

Use existing restrained SVG chevrons and essential Lucide symbols only. Meaningful icon-only actions have accessible names. Avoid repeated decorative arrows.

### Motion

All headings and body copy share the reference’s masked word entrance: 650ms cubic-bezier(.22,1,.36,1), 55ms word stagger capped at six words, clip-path from bottom-closed to an expanded descender-safe boundary and translateY(.25em) to zero. AnimatedCopy preserves semantic markup and links without rewriting the browser DOM; DisplayText owns the same reveal for each text segment. Text waits until it enters the visible viewport (6% bottom inset), reveals once, and never moves surrounding content. Text is server-rendered and visible without JavaScript. Links and utility text receive the same 650ms mask. Navigation remains stable; category names only move in response to an explicit category selection. Solution and reference-menu item hovers transition text to green in 180ms without background boxes; keyboard focus remains visible. All entrances stop for reduced motion and print.

The hero entrance runs once, while photographs crossfade at 900ms every 3000ms with two arrows and a click-to-pause surface. Client and partner logos link to each company's official site in a new tab. Partner logos move on a 42-second loop with hover/focus pause (keyboard focus on a logo rests the strip at its start) and a keyboard-accessible pause action that is visually hidden until focused, as requested. Reduced motion shows static wrapped logos. There are no stacking-card animations, sticky content layers or parallax. Nav arrow rotation uses 180ms; category names use the measured 420ms centered transition while project galleries crossfade in 200ms.

While a solution, sector, partner or project page is still arriving, its `loading.tsx` shows blocks in the rule colour with a soft band of light crossing every 1.6s. Reduced motion shows still blocks.

### Content and data visualization

Use actual PDF/company data, preserve the user's founding statement, and trim repetition. Named-project images remain photographs of the actual sites. Two hospital photographs come from the hospitals’ own websites. The Dhaka Metro photograph is an actual high-resolution Diabari-depot train image by the Bangladesh Press Information Department, marked public domain on Wikimedia Commons. The remaining twelve photographs were replaced with authentic sources from the companies, developers, an architect and Wikimedia Commons. No active project photo uses generated detail. The museum photograph is by Wasiul Bahar under CC BY-SA 4.0, with attribution and the resize/conversion disclosed on its project detail page; gallery cards contain only the project name and description. All originals remain preserved and the active source/processing inventory is public/assets/projects/sources.json. General high-resolution context photography is illustrative; provenance is retained in the photography source manifest. Rejected Contact footage remains removed. Archived videos are not silently reactivated. Preserve original PDF and Illustrator sources.

## Do's and Don'ts

- Do preserve the current About facts and structure while restoring the earlier studio language elsewhere.
- Do use image-first presentation, clear heading levels, coherent spacing and compact layouts.
- Do keep source photographs, original company documents and font licences.
- Do respect keyboard access, reduced motion and native scrolling.
- Don't bring back stacking-card scroll effects or heavy category animation.
- Don't invent company credentials, people, outcomes or project specifications.
- Don't treat reference-site text or media as Felix company evidence.

## Logo-green refinement, 5 November 2026

The latest homepage sizing, animated company statistics, Tailwind migration, manufacturer links and original-profile copy are retained. Runtime palette ownership is `app/globals.css`. Solid brand actions use the exact logo green #155430 with #0F4025 for hover/pressed states. Contact uses white text on green in both navigation layouts. The recent #239B54 foreground accent remains readable on black. The Solutions index introduction uses the high-resolution Honeywell control-room photograph to fill its complete right-hand image column; its latest text content and layout remain authoritative.

## Full-image solution layouts, 6 November 2026

The owner approved overview copy on the left and a relevant photograph on the right across all eleven solution pages, stacking below 1024px. Preserve the latest original-profile prose, manufacturer destinations, homepage sizing and statistics. Photographs render their complete native composition with natural aspect ratios, without white surrounds, padding, forced product wells or cropped equipment. Replace low-resolution brochure collages with higher-resolution published installation photographs. Original brochure assets remain preserved in the source files and downloadable profile. Security uses the complete office-entry photograph beside its prose, without a redundant product collage below. Other solution pages include a second, distinct full photograph with its manufacturer link. New-image dimensions and provenance are recorded in `public/assets/photography/solution-media.json` and the main source inventory. No delivered file is enlarged beyond its source resolution.

Solution articles share a 1480px envelope. Reading text outside the home hero is 15.4px from 651px up, with more room for reading in the desktop split; phones keep their larger sizes. From 651px up, page and section titles other than the home hero are reduced by 15%. The owner later enlarged paragraph, list and caption text by 10% (buttons, links styled as controls, navigation and form fields keep their size) and reduced every heading except the home hero by a further 10%, at all widths. Overview and technology photos have smaller width limits and preserve their native aspect ratios.
