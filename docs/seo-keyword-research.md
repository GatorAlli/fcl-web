# SEO keyword research — felixbd.com

Researched 2026-11-29. Volumes are **not** included: no Search Console, Ahrefs or Keyword
Planner access was available, so the priorities below come from competitor and SERP checks, not
measured search demand. Check them against Search Console data about 4–8 weeks after launch.

## Where the site stands

- A search for "Felix Controls" Bangladesh returns LinkedIn posts, not felixbd.com. The site is
  effectively not indexed yet, so the **brand query** comes first.
- Technical basics already exist: per-page titles/descriptions (`lib/site-metadata.ts`),
  canonical URLs, `sitemap.ts`, `robots.ts`, Open Graph/Twitter cards.
- Missing: structured data (JSON-LD), keyword-led titles (most say "Contact",
  "Sectors" and so on with no topic or location), location signals ("Bangladesh"/"Dhaka") on
  inner pages, and a Google Business Profile.

## Competitive picture (Bangladesh)

| Topic                                   | Who ranks                                                                    | Takeaway                                                                                  |
| --------------------------------------- | ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| BMS / building automation in Bangladesh | Techno Apogee, GCTL Security, Alaska Engineering, UTL (PDF), greendotbd blog | Weak field: few dedicated pages, lots of Indian IndiaMART noise. **Winnable.**            |
| Honeywell Trend / WEBs in Bangladesh    | No Bangladeshi integrator page ranks; only Honeywell's global pages          | **Open gap.** Felix represents Trend and WEBs-N4, so brand + country pages can rank fast. |
| Fike fire suppression in Bangladesh     | Techhomes BD product listings, Firetech, Unique Fire                         | Retailer listings with ৳0 prices. A real integrator page beats them.                      |
| Control4 / Lutron home automation Dhaka | Techhomes BD, Crystal Computers (product listings)                           | Product-catalogue competitors; an installer page with projects is different and stronger. |
| SCADA, VFD (Danfoss), parking guidance  | Not checked in depth; likely thin                                            | Long-tail. Cover them on solution pages.                                                  |

## Keyword map (one main term per page)

| Page                                   | Main keyword                                       | Supporting terms                                                     |
| -------------------------------------- | -------------------------------------------------- | -------------------------------------------------------------------- |
| `/`                                    | building management system Bangladesh              | BMS company in Dhaka, building automation Bangladesh, Felix Controls |
| `/solutions/building-management`       | BMS Bangladesh / Honeywell Trend BMS               | WEBs-N4 Niagara, building automation system, BMS integrator Dhaka    |
| `/solutions/scada`                     | SCADA system Bangladesh                            | Siemens SIMATIC SCADA, industrial automation Bangladesh              |
| `/solutions/fire-detection`            | fire detection and suppression system Bangladesh   | Fike clean agent, fire alarm system Dhaka, gas suppression           |
| `/solutions/security`                  | access control system Bangladesh                   | RBH Access, integrated security management                           |
| `/solutions/home-automation`           | home automation Dhaka                              | Control4 Bangladesh, smart home Dhaka                                |
| `/solutions/lighting-control`          | lighting control system Bangladesh                 | Lutron Bangladesh, DALI lighting control                             |
| `/solutions/hvac-controls`             | HVAC controls Bangladesh                           | Belimo actuators, control valves, BTU meters                         |
| `/solutions/variable-frequency-drives` | VFD Bangladesh                                     | Danfoss VFD supplier Bangladesh, variable speed drive                |
| `/solutions/sensors`                   | building sensors Bangladesh                        | S+S Regeltechnik, temperature/humidity/CO2 sensors                   |
| `/solutions/manual-valves`             | valves supplier Bangladesh                         | Tecofi butterfly valves, balancing valves                            |
| `/solutions/parking`                   | parking guidance system Bangladesh                 | ParkHelp, car park management Dhaka                                  |
| `/sectors/*`                           | "[sector] building automation Bangladesh"          | e.g. hospital BMS, data centre monitoring, pharmaceutical BMS (GMP)  |
| `/projects/*`                          | project name + system (brand/navigational)         | builds trust and links to solution pages                             |
| `/contact`                             | Felix Controls contact / BMS company Tejgaon Dhaka | address, phones                                                      |

## Recommended technical work

1. JSON-LD `Organization` + `LocalBusiness` (Tejgaon address, phones, `info@felixbd.com`,
   founding date, `sameAs` links) in the root layout; `BreadcrumbList` on detail pages;
   `Service` on solution pages.
2. Keyword-led `<title>` and descriptions per the map above (staying under ~60/155 characters).
3. Add `lastModified` to the sitemap; keep robots as is.
4. Check that every page has exactly one `<h1>` and that image `alt` text is descriptive.
5. Off-site (owner action): Google Business Profile, Search Console + sitemap submission,
   a LinkedIn company page linked from the site, listings with partners (Honeywell/Trend partner
   locator, Danfoss, Belimo) where available.
6. Fix the launch blockers first (expired certificate, broken `www`) — Google won't index
   a site that fails TLS.
