# SEO plan: felixbd.com

Drafted 2026-11-29 using the `seo-audit` and `programmatic-seo` skills
(coreyhaines31/marketingskills). Keyword research and competitor notes are in
[seo-keyword-research.md](seo-keyword-research.md).

**Status (2026-11-29):** phases 1 and 2 and the brand pages (6.1) are built on `feat/seo-plan`, not
yet deployed. Final wording is in [seo-copy-review.md](seo-copy-review.md).

**Check on 2026-12-13:** the titles, descriptions and sitemap are live and the certificate is
renewed (expires 2027-06-28). `site:felixbd.com` on Google still lists casino spam pages from a
compromise of an earlier site (they now return 404) and `site:felixbd.com/solutions` returns
nothing. `www` still points at `ghs.googlehosted.com`. Next, in Search Console: check for unknown
owners and security issues, submit the sitemap and request indexing of the solution pages.

Changes from this draft, decided by the owner:

- The home title is "Felix Controls Limited", and the other titles are shorter than section 5's.
- The six suggested brands have pages, using only claims already on the site.
- Project detail pages are all kept.

Still open: phase 0 (certificate, `www` DNS, Search Console), phase 3 (Business Profile), the
project data in 6.2 (only the "related projects" links are built) and phase 5.

## 1. Context

| Item             | Answer                                                                                             |
| ---------------- | -------------------------------------------------------------------------------------------------- |
| Site type        | B2B engineering company, one head office, project work across Bangladesh                           |
| SEO goal         | Enquiries (calls, `info@felixbd.com`, enquiry form) from facility owners, developers, consultants  |
| Priority topics  | BMS / building automation, fire detection and suppression, security, HVAC controls, partner brands |
| Language         | English only for now                                                                               |
| Search Console   | Set up                                                                                             |
| Business Profile | Not set up                                                                                         |
| Social profile   | Facebook: https://www.facebook.com/felixcontrols/ (LinkedIn is not to be linked)                   |
| Opening hours    | Saturday to Thursday, 9 AM to 6 PM. Friday closed                                                  |
| Head office      | Felix Controls Limited, 113/B Love Rd, Dhaka 1208                                                  |
| Main phone       | +880 1713080002 (also +880 2 222240072, +880 2 222240073, +880 9678777874)                         |

## 2. Executive summary

The site is technically clean (server-rendered, canonical URLs, sitemap, robots, HTTPS on the
apex domain, one H1 per page). What holds it back:

1. **The `www` host is broken.** `www.felixbd.com` still points at `ghs.googlehosted.com`
   (an old Google Sites/Blogger record), so it fails TLS. Anyone typing `www.` or following an old
   link gets an error.
2. **The TLS certificate expires on 10 December 2026**, 11 days from now. If it lapses, Google
   stops crawling and browsers block visitors.
3. **Titles and H1s don't say what the company does or where.** "Sectors", "Contact",
   "Life Safety & Critical Asset Protection" and three misspelled headings ("Managment",
   "Integreted") target no search query.
4. **No structured data at all.** Google has nothing machine-readable that ties the brand to the
   address, phone, hours and Facebook page.
5. **The 16 project pages are thin.** Each has a title, a one-line description and a sector,
   around 320 words in total, most of it navigation. They read as near-duplicates.
6. **No Google Business Profile**, so the company can't appear in the map pack for
   "BMS company Dhaka"-type searches.

**Quick wins:** fix `www` DNS, renew the certificate, fix the three typos, add Organization /
LocalBusiness JSON-LD, rewrite the titles in section 5.

## 3. Audit findings

Evidence comes from a crawl of all 48 sitemap URLs on the live site (2026-11-29), `curl`/`openssl`
checks, and the source code.

### 3.1 Crawlability and indexation

| Issue                               | Impact | Evidence                                                                        | Fix                                                                                                                                                                                                                               | Priority |
| ----------------------------------- | ------ | ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `www.felixbd.com` fails TLS         | High   | `dig www.felixbd.com` → `ghs.googlehosted.com`; `curl` → `SSL_ERROR_SYSCALL`    | Owner/host: change the `www` DNS record to point at the cPanel server (CNAME `felixbd.com` or A `66.29.146.253`). The redirect rules in `scripts/deploy-cpanel.sh` already send `www` to the apex once traffic reaches the server | Critical |
| Certificate expires 2026-12-10      | High   | `openssl x509 -dates` → `notAfter=Dec 10 23:59:59 2026 GMT`                     | Owner/host: renew now, or switch to cPanel AutoSSL so it renews itself                                                                                                                                                            | Critical |
| Brand query doesn't return the site | High   | A search for `"Felix Controls" Bangladesh` returns LinkedIn posts only          | Submit the sitemap in Search Console, then request indexing for the home, solutions and contact pages. Re-check after 2 to 4 weeks                                                                                                | High     |
| Sitemap has no `lastmod`            | Low    | `/sitemap.xml` shows `<loc>` only                                               | Add `lastModified` in `app/sitemap.ts` (build date, or per-page dates later)                                                                                                                                                      | Low      |
| robots.txt                          | OK     | Allows all, references the sitemap                                              | No change                                                                                                                                                                                                                         | n/a      |
| Canonicals and trailing slashes     | OK     | Every page self-canonicalises; `/about` 301s to `/about/`, matching the sitemap | No change                                                                                                                                                                                                                         | n/a      |

### 3.2 On-page

| Issue                                        | Impact | Evidence                                                                                                                                                    | Fix                                                                                                                                                       | Priority |
| -------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| Misspelled titles and H1s                    | High   | "Integrated Building Managment System", "Integreted Security Management System", "Parking Guidance & Managment System" (`lib/profile-content.ts:15,84,158`) | Correct the spelling                                                                                                                                      | High     |
| Titles don't contain the target query        | High   | 47 of 48 titles lack a service + location pairing (crawl table)                                                                                             | Section 5 proposals                                                                                                                                       | High     |
| Fire detection page title has no keyword     | High   | "Life Safety & Critical Asset Protection"                                                                                                                   | "Fire Detection & Suppression Systems…"                                                                                                                   | High     |
| Home automation and lighting control overlap | Medium | Both titles end in "Lighting Control System"                                                                                                                | Home automation page owns "home automation"; lighting page owns "lighting control"                                                                        | Medium   |
| Brand suffix eats the title                  | Medium | " \| Felix Controls Limited" is 24 characters, so most titles truncate                                                                                      | Shorten the template suffix to " \| Felix Controls"                                                                                                       | Medium   |
| Weak H1s on core pages                       | Medium | About: "Who we are ?", Services: "What we do?", Sectors: "Understanding Your Business Needs"                                                                | Section 5 proposals                                                                                                                                       | Medium   |
| Some meta descriptions are short             | Low    | Parking 87, Security 98, Manual valves 104 characters; project pages 87 to 107                                                                              | Rewrite to 140 to 155 characters                                                                                                                          | Low      |
| Sector photos have empty alt text            | Low    | Sector pages: 3 to 5 photos each with `alt=""`                                                                                                              | Descriptive alt where the photo carries meaning; keep `alt=""` for purely decorative images (the 80 homepage logo-marquee duplicates are correctly empty) | Low      |

### 3.3 Content quality

| Issue                                     | Impact             | Evidence                                                                              | Fix                                                                                                                                            | Priority |
| ----------------------------------------- | ------------------ | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| Project pages are thin and near-identical | High               | 16 pages, about 320 words each; unique content is title, one-line description, sector | Enrich with real project data (section 6.2). Until then, keep them indexed but don't build more                                                | High     |
| Opening hours aren't visible on the site  | Medium             | No hours on `/contact` or in the footer                                               | Show "Saturday to Thursday, 9 AM to 6 PM. Friday closed" on the contact page and in the footer, so the structured data matches visible content | Medium   |
| No partner-brand pages                    | High (opportunity) | No Bangladeshi integrator ranks for Honeywell Trend / WEBs; Felix represents both     | Programmatic partner pages (section 6.1)                                                                                                       | Medium   |
| Trust signals                             | OK                 | Address, phones, incorporation number, 400+ projects, privacy policy, terms, HTTPS    | Add the Facebook link to the footer                                                                                                            | Low      |

### 3.4 Speed and mobile

Not measured in this pass. Images were recompressed in commit `ac0c45a`. Action: run PageSpeed
Insights on `/`, one solution page and one sector page after the certificate is renewed, and
record LCP / INP / CLS as a baseline.

## 4. Structured data (JSON-LD)

Implement with Next.js's documented approach
(`node_modules/next/dist/docs/01-app/02-guides/json-ld.md`): a `<script type="application/ld+json">`
rendered from a typed object, escaping `<` characters.

| Where                    | Types                                                                               | Content                                                                                                                                                                                                                                                   |
| ------------------------ | ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Root layout (every page) | `Organization` + `LocalBusiness` (single `@id` `https://felixbd.com/#organization`) | Name, logo, URL, `foundingDate` 2010-12, address (113/B Love Rd, Dhaka 1208, BD), main phone, other phones as `contactPoint`, email, `openingHoursSpecification` (Sa, Su, Mo, Tu, We, Th 09:00 to 18:00), `sameAs` Facebook only, `areaServed` Bangladesh |
| Root layout              | `WebSite`                                                                           | Name, URL, publisher → organization `@id`                                                                                                                                                                                                                 |
| Solution pages           | `Service` + `BreadcrumbList`                                                        | `serviceType`, provider → organization, `areaServed` Bangladesh, brand where the page names one                                                                                                                                                           |
| Sector and project pages | `BreadcrumbList`                                                                    | Matches the visible breadcrumbs                                                                                                                                                                                                                           |

Rules: every value must match what's visible on the page. No review/rating markup. Coordinates
(`geo`) are added only after the Business Profile pin is placed, using the same point.
Validate with the Rich Results Test and the Schema Markup Validator after deploy.

## 5. Titles, H1s and descriptions (owner review needed)

Template suffix changes to " | Felix Controls" (17 characters). Proposed titles stay near 60
characters including the suffix; where a title runs a little long, only the brand truncates.
H1s change only where the current one is misspelled or says nothing; elsewhere the H1 stays and
the title carries the keyword.
User Prompt: The Proposed title for / won't work; make it Felix Controls Limited. Do the titles need to be that long?

| Page                                    | Current title                                          | Proposed title                                                                                                                                                                                                                               | Proposed H1 (if changing)             |
| --------------------------------------- | ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| `/`                                     | Felix Controls Limited \| Engineering Better Buildings | Building Management Systems in Bangladesh \| Felix Controls                                                                                                                                                                                  | (keep)                                |
| `/about/`                               | About Felix                                            | About Us: Building Automation Engineers Since 2010                                                                                                                                                                                           | About Felix Controls                  |
| `/services/`                            | Engineering Services & Support                         | BMS Design, Installation & Maintenance Services                                                                                                                                                                                              | Engineering services and support      |
| `/solutions/`                           | Solutions & Systems                                    | Building Automation & Safety Solutions in Bangladesh                                                                                                                                                                                         | (keep)                                |
| `/sectors/`                             | Sectors                                                | Building Automation by Sector                                                                                                                                                                                                                | Sectors we serve                      |
| `/partners/`                            | Technology Partners                                    | Technology Partners: Honeywell, Siemens, Danfoss                                                                                                                                                                                             | (keep)                                |
| `/clients/`                             | Client References                                      | Our Clients: 100+ Organisations in Bangladesh                                                                                                                                                                                                | (keep)                                |
| `/projects/`                            | Reference Projects                                     | BMS & Fire Safety Projects in Bangladesh                                                                                                                                                                                                     | (keep)                                |
| `/contact/`                             | Contact                                                | Contact Us: Tejgaon, Dhaka                                                                                                                                                                                                                   | (keep)                                |
| `/careers/`                             | Careers                                                | Engineering Careers in Dhaka                                                                                                                                                                                                                 | (keep)                                |
| `/resources/`                           | Company Profile & Resources                            | Company Profile (PDF Download)                                                                                                                                                                                                               | (keep)                                |
| `/solutions/building-management/`       | Integrated Building Managment System                   | Building Management System (BMS) in Bangladesh                                                                                                                                                                                               | Integrated Building Management System |
| `/solutions/scada/`                     | Supervisory Control & Data Acquisition System          | SCADA Systems in Bangladesh (Siemens SIMATIC)                                                                                                                                                                                                | (keep)                                |
| `/solutions/home-automation/`           | Home Automation & Lighting Control System              | Home Automation in Dhaka (Control4)                                                                                                                                                                                                          | Home Automation System                |
| `/solutions/lighting-control/`          | Residential & Commercial Lighting Control System       | Lighting Control Systems in Bangladesh (Lutron)                                                                                                                                                                                              | (keep)                                |
| `/solutions/fire-detection/`            | Life Safety & Critical Asset Protection                | Fire Detection & Suppression Systems (Fike)                                                                                                                                                                                                  | Fire Detection & Protection           |
| `/solutions/security/`                  | Integreted Security Management System                  | Access Control & Security Systems (RBH Access)                                                                                                                                                                                               | Integrated Security Management System |
| `/solutions/variable-frequency-drives/` | Variable Frequency Drives                              | Danfoss Variable Frequency Drives (VFD)                                                                                                                                                                                                      | (keep)                                |
| `/solutions/hvac-controls/`             | HVAC Control Products                                  | HVAC Controls, Valves & Actuators (Belimo)                                                                                                                                                                                                   | (keep)                                |
| `/solutions/sensors/`                   | Sensor Technology & Field Devices                      | Building Sensors & Field Devices (S+S)                                                                                                                                                                                                       | (keep)                                |
| `/solutions/manual-valves/`             | Manual Valves & Accessories                            | Butterfly & Balancing Valves (Tecofi)                                                                                                                                                                                                        | (keep)                                |
| `/solutions/parking/`                   | Parking Guidance & Managment System                    | Parking Guidance Systems in Bangladesh                                                                                                                                                                                                       | Parking Guidance & Management System  |
| `/sectors/[slug]/`                      | `[Sector]`                                             | `[Sector] Building Automation in Bangladesh`, with specific wording for three: Healthcare → "Hospital BMS & Fire Safety in Bangladesh"; Life sciences → "Pharmaceutical BMS & GMP Monitoring"; Data centers → "Data Centre BMS & Monitoring" | (keep)                                |
| `/projects/[slug]/`                     | `[Project]`                                            | `[Project]: [System delivered]`, e.g. "Dhaka Metro Rail Line 6: Station BMS"                                                                                                                                                                 | (keep)                                |

Brand names in titles assume each brand is the main one used for that solution (taken from the
"Platforms represented" list in `lib/company-data.ts`). **Owner to confirm each pairing.**

Meta descriptions: rewritten per page to 140 to 155 characters, opening with the service and
location and ending with a reason to get in touch (e.g. design, installation and 24/7 support).
They'll be delivered as a second review table with the implementation pull request. Copy follows
the skill's writing guidance: plain words, no "seamless", "cutting-edge" or similar filler.

Also add to the first paragraph of each solution page one sentence naming the service and
"Bangladesh" if it doesn't already, so the keyword appears in the first 100 words.

## 6. Programmatic SEO

The site already uses two playbooks: **personas** (`/sectors/[slug]`, about 1,000 words each,
in good shape) and **examples/case studies** (`/projects/[slug]`, thin). **Locations** pages
("BMS in Chittagong", "BMS in Sylhet") are ruled out: there's one office, and city pages with
swapped names would be doorway pages.

### 6.1 New: partner-brand pages (integrations playbook)

**Pattern:** `[brand] in Bangladesh`, e.g. "Honeywell Trend BMS Bangladesh", "Danfoss VFD
Bangladesh", "Belimo actuators Bangladesh".
**URL:** `/partners/[brand]/` (subfolder; `/partners/` becomes the hub).
**Why:** the research found no Bangladeshi integrator page ranking for these brands. Felix has
real first-hand data (projects delivered with each brand) that retailer listings lack.

Each page includes, from data in a new `lib/partners.ts`:

- What Felix does with the brand (supply, design, programming, commissioning, service) and the
  exact relationship (authorised partner, distributor, or integrator). **Only claims the owner
  confirms.**
- Product lines handled, linked to the matching solution page.
- Projects that used the brand, linked to the project pages.
- Sectors where it's typically used, linked to sector pages.
- Support and spares in Bangladesh; enquiry call to action.
- Link out to the manufacturer (already in `lib/official-sites.ts`).

**Launch batch:** the 4 to 6 brands where Felix has the most to say (suggested: Honeywell
Trend, Honeywell WEBs-N4, Siemens SIMATIC, Danfoss, Belimo, Fike). The rest follow only if the
first batch indexes and the owner can supply distinct content. A brand with nothing beyond a
name and a logo stays on the `/partners/` hub, without its own page.

### 6.2 Fix: project pages (examples playbook)

Make each page worth indexing by collecting, per project (owner to supply; a spreadsheet is fine):

| Field                   | Example                                                        |
| ----------------------- | -------------------------------------------------------------- |
| Client and location     | [Client], [city]                                               |
| Year / status           | [Year], [completed / ongoing]                                  |
| Scope                   | [Design / supply / installation / commissioning / maintenance] |
| Systems delivered       | [e.g. BMS, fire alarm interface]                               |
| Brands used             | [Brand(s)]                                                     |
| Size                    | [Floors / buildings / I/O points]                              |
| What was hard / outcome | [One or two sentences in the engineer's own words]             |
| Photos                  | [Real site photos, with permission]                            |

The template then shows the systems and brands as links to solution and partner pages, and
"related projects" in the same sector. Projects with no data beyond what exists now stay on the
`/projects/` listing; whether their detail pages are removed (redirected to `/projects/`) or kept
is an owner decision once we see how many can be filled.

### 6.3 Later: glossary (optional, phase 4)

"What is a BMS", "BMS vs SCADA", "What is a VFD". Useful for early-stage searchers and for AI
answer engines, but only worth writing if an engineer can review each article. Not scheduled.

### 6.4 Internal linking (hub and spoke)

- Solutions ↔ partners ↔ projects ↔ sectors linked by shared data, not hand-written lists.
  Solution, sector and project links come from `lib/related-links.ts`. Projects link to a solution
  only where the record names the system (today, Dhaka Metro Rail), and no project links to a brand.
- Every new page gets links from at least three existing pages, a breadcrumb with
  `BreadcrumbList` markup, and a sitemap entry.

## 7. Local SEO (Google Business Profile)

The owner creates and verifies the profile; Claude can't do this. Recommended fields:

| Field                 | Value                                                                                                                                                        |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Name                  | Felix Controls Limited (no keywords added)                                                                                                                   |
| Primary category      | The closest match available in Bangladesh, chosen from Google's picker (candidates: "Building automation company" if offered, else "Engineering consultant") |
| Additional categories | Only those that fit, e.g. "Fire protection system supplier", "Security system supplier"                                                                      |
| Address               | Felix Controls Limited, 113/B Love Rd, Dhaka 1208, shown (customers can visit the office)                                                                    |
| Hours                 | Saturday to Thursday, 9 AM to 6 PM; Friday closed                                                                                                            |
| Phone                 | +880 1713080002                                                                                                                                              |
| Website               | `https://felixbd.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp`                                                                                 |
| Description           | Factual, no links or promotions (draft to be supplied with section 5 review)                                                                                 |
| Photos                | Office exterior and entrance, team, real project photos                                                                                                      |

The name, address and phone must read the same on the website footer, the contact page, the
JSON-LD, the Business Profile and the Facebook page. Ask satisfied clients for honest reviews via
the profile's review link (no incentives, no screening).

## 8. Implementation phases

| Phase                          | Work                                                                                                                                       | Owner                              | Depends on                 |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------- | -------------------------- |
| 0. Unblock (now)               | Renew certificate; fix `www` DNS; submit sitemap in Search Console                                                                         | Owner / host                       | n/a                        |
| 1. Technical (no copy changes) | JSON-LD (section 4); sitemap `lastModified`; shorter title suffix; fix the three typos                                                     | Claude                             | n/a                        |
| 2. Copy (after review)         | Titles, H1s and descriptions (section 5); hours on contact page and footer; Facebook link in footer; descriptive alt text on sector photos | Claude                             | Owner approves section 5   |
| 3. Local                       | Create and verify Business Profile; add `geo` to JSON-LD from the pin                                                                      | Owner, then Claude                 | Phase 0                    |
| 4. Programmatic                | Partner pages launch batch (6.1); project data and template (6.2)                                                                          | Owner supplies data, Claude builds | Owner data                 |
| 5. Measure and iterate         | Search Console baselines, striking-distance work                                                                                           | Both                               | 4 to 8 weeks after phase 2 |

Each phase ships as its own commit (Conventional Commits) with `npm run build` and `npm run lint`
passing and a check of the rendered JSON-LD in the browser.

## 9. Measurement

- **Baseline now:** Search Console clicks, impressions and indexed page count; GA4 enquiry events
  (`contact_phone_click` and the email/form events already tracked).
- **Note:** Search Console misreported impressions, CTR and position between 13 May 2025 and
  27 April 2026. Compare clicks, or keep both periods after 27 April 2026.
- **At 4 to 8 weeks:** indexed pages vs the 48 expected; brand query position; queries with
  average position 8 to 20 (fix those first, one change at a time, 3 to 4 weeks apart).
- **Success measure:** qualified enquiries, not rankings alone.

## 10. Decisions needed from the owner

1. Approve or edit the titles and H1s in section 5, including the brand pairing for each solution.  
   -> Check the prompt added
2. For each partner brand: the exact relationship (authorised partner / distributor / integrator)
   that can be stated publicly, and which brands get their own page first.  
   -> Keep it as is
3. Whether project detail pages without enrichable data are kept or redirected.  
   -> kept
4. Who renews the certificate and fixes the `www` record (hosting provider or in-house).  
   -> It will be done. I'll fix the www redirect; guide me when you're done, will you?
