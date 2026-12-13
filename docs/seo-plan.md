# SEO plan: felixbd.com

Rewritten 2026-12-13 from an audit of the live site, using the `seo-audit` skill 2.3.1
(coreyhaines31/marketingskills). It replaces the 2026-11-29 draft. Keyword and competitor notes are
in [seo-keyword-research.md](seo-keyword-research.md), and page titles and descriptions in
[seo-copy-review.md](seo-copy-review.md).

**Goal:** the solution pages (Building Management, SCADA, Home Automation and the rest) show up on
Google, and bring enquiries from facility owners, developers and consultants.

## 1. Summary

The site can be crawled and its on-page basics are sound. Search traffic is still people who already
know the name. Five things hold it back:

1. **Google has not caught up with the new site.** Six of the 11 solution pages did not appear in a
   `site:` search, while casino spam from an old hack still did.
2. **The Google Business Profile has no website link**, although it has 16 reviews and appears for
   "felix bd".
3. **Solution pages jump while loading on a phone** (layout shift 0.677, where under 0.1 is good).
4. **Mobile loading is slow.** A quarter of real visits wait about 5 seconds or more for the main
   content, and the site fails Core Web Vitals.
5. **`www.felixbd.com` is still broken.**

**Quick wins:** add the website to the Business Profile, submit the sitemap and request indexing in
Search Console, change one DNS record for `www`, and remove the loading placeholder that causes the
layout shift.

## 2. Where the site stands on Google

### Search Console queries

From the owner's screenshot of 2026-12-13 (date range not shown):

| Query                  | Clicks | Impressions |
| ---------------------- | -----: | ----------: |
| felix bd               |     21 |         312 |
| felixbd                |     11 |          86 |
| felix controls limited |     11 |          43 |
| felixbd.com            |      2 |          10 |
| dhaka felix            |      1 |          35 |
| filix bd telegram      |      1 |          24 |
| felix                  |      1 |          10 |

None of these names a service.

### Searches on 2026-12-13

Run from Bangladesh, not signed in. One search each, first page only, so positions will vary.

| Query                                            | felixbd.com                           | Also on the page                            |
| ------------------------------------------------ | ------------------------------------- | ------------------------------------------- |
| felix bd                                         | First, with sitelinks; map card below | Facebook, LinkedIn                          |
| felix controls limited                           | Second                                | Facebook (first), LinkedIn, EMIS, ZoomInfo  |
| felix controls dhaka                             | Not seen                              | Facebook, unrelated companies               |
| building management system company in Bangladesh | Not seen                              | AI Overview, iBMS Technology, Techno Apogee |
| fire suppression system Bangladesh               | Not seen                              | Compliance BD, Techno Apogee, Red Fire      |
| home automation company Dhaka                    | Not seen                              | SmartLife, Light & Logic, Bolt Smart        |
| Honeywell Trend BMS Bangladesh                   | Not seen                              | Honeywell, The Aircons, BD Trade Info       |

Sitelinks (the sub-links under the first result) are chosen by Google. They can't be requested.

### Solution pages

| Page under `/solutions/`    | In `site:felixbd.com/solutions` | Words of main text |
| --------------------------- | ------------------------------- | -----------------: |
| `building-management`       | No                              |                443 |
| `scada`                     | No                              |                330 |
| `home-automation`           | Yes, with its old title         |                260 |
| `lighting-control`          | No                              |                284 |
| `fire-detection`            | Yes                             |                384 |
| `security`                  | Yes                             |                271 |
| `variable-frequency-drives` | No                              |                273 |
| `hvac-controls`             | No                              |                283 |
| `sensors`                   | No                              |                262 |
| `manual-valves`             | Yes                             |                217 |
| `parking`                   | Yes                             |                234 |

A `site:` search is only a sample. Search Console's URL Inspection is the authoritative answer.

## 3. Findings

### 3.1 Crawlability and indexation

| #   | Issue                                | Impact | Evidence                                                                                                                                  | Fix                                                            | Priority |
| --- | ------------------------------------ | ------ | ----------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | -------- |
| T1  | Solution pages missing from Google   | High   | Table above                                                                                                                               | Section 5                                                      | Critical |
| T2  | Old spam and stale text in Google    | High   | `site:felixbd.com` page 1 lists five casino pages (404 now) and an old contact snippet with a Tejgaon address and the second phone number | Section 5; keep the spam URLs as 404                           | Critical |
| T3  | Old hack not ruled out               | High   | Spam pages existed; Search Console owners, security issues and server files have not been checked                                         | Section 5; ask the host to scan for unknown files and accounts | Critical |
| T4  | `www` host broken                    | Medium | `www` is a CNAME to `ghs.googlehosted.com`; HTTPS fails, HTTP gives 404. The certificate already covers `www`                             | Section 6                                                      | High     |
| T5  | `/sectors/lodging` returns 404       | Low    | The redirect in `next.config.ts` does not apply to the static export                                                                      | Add it to `scripts/deploy-cpanel.sh`                           | Low      |
| T6  | Every sitemap date is the build date | Low    | All 53 `lastmod` values change on each build                                                                                              | Leave `lastmod` out, or set it per page when content changes   | Low      |

Passing: all 53 sitemap URLs return 200, none is `noindex`, each canonicals to itself, `robots.txt`
allows crawling, HTTP redirects to HTTPS, and all 34 old-site URLs redirect with a 301.

### 3.2 Speed and mobile

**Lab**, PageSpeed Insights, mobile, one run per page on 2026-12-13:

| Page                              | Score        | LCP   | Layout shift |
| --------------------------------- | ------------ | ----- | ------------ |
| `/`                               | 87           | 3.6 s | 0            |
| `/solutions/building-management/` | 73           | 2.3 s | **0.677**    |
| `/solutions/fire-detection/`      | not recorded | 3.8 s | **0.677**    |
| `/sectors/healthcare/`            | 95           | 2.9 s | 0            |

**Field** (real Chrome users, previous 28 days): LCP about 5 s, first paint 3.9 s, server response
1.8 s, layout shift 0.01, no interaction data. Assessment: failed. These figures mostly describe the
build before the one deployed on 2026-12-13.

LCP is the time until the main content appears. Good is under 2.5 s.

| #   | Issue                                   | Impact | Evidence                                                                                                                                                                         | Fix                                                                                       | Priority |
| --- | --------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | -------- |
| S1  | Content jumps as solution pages load    | High   | The footer is the shifting element. The HTML of 40 solution, sector, project and partner pages shows "Opening page…" first and holds the real content hidden until a script runs | Delete the four `loading.tsx` files under `app/`. Likely fix, not yet tested              | Critical |
| S2  | Fonts are large and load first          | High   | Five `.ttf` files preloaded, 699 KB, sent uncompressed                                                                                                                           | Convert to WOFF2, subset to Latin, preload only the fonts used above the fold             | High     |
| S3  | Main image starts late and is oversized | Medium | Building Management: 1.2 s wait before the image request; no high fetch priority; 61 KiB larger than needed                                                                      | Mark the first image high priority; correct its `sizes`                                   | High     |
| S4  | Scripts are not cached                  | Medium | JavaScript files have no `Cache-Control`; fonts are cached for 7 days. Images are already cached for a year                                                                      | Long, immutable caching for `/_next/static/` in `.htaccess`                               | High     |
| S5  | Server is far from visitors             | Medium | Connecting took 0.25 to 0.30 s per round trip from Bangladesh (3 runs); field server response 1.8 s                                                                              | A CDN with an edge near Bangladesh (for example Cloudflare). Owner decision: it moves DNS | Medium   |
| S6  | Unused script                           | Low    | 74 to 81 KiB flagged                                                                                                                                                             | Review after S1 to S4                                                                     | Low      |

### 3.3 On-page

Every page has one H1, a unique title of 60 characters or fewer and a unique description of 120 to
160 characters. No image lacks an `alt` attribute. Organization, LocalBusiness, WebSite,
BreadcrumbList and Service markup is present.

| #   | Issue                          | Impact | Evidence                                                                                             | Fix                                             | Priority |
| --- | ------------------------------ | ------ | ---------------------------------------------------------------------------------------------------- | ----------------------------------------------- | -------- |
| O1  | Contact description's phone    | Medium | It gives +880 1713080002; the site's main number and the Business Profile use +880 1711688680        | Use the main number in `lib/seo-copy.ts`        | High     |
| O2  | "Learn More" link text         | Low    | Product galleries, partner list and manufacturer links                                               | Name the destination, such as "Trend WEBs-N4"   | Low      |
| O3  | Three project photos look soft | Low    | Source files are 680 px (Beximco), 700 px (Square) and 900 px (Eastern Bank), drawn wider on desktop | Owner supplies larger originals; do not upscale | Low      |

### 3.4 Content

| #   | Issue                            | Impact | Evidence                                                              | Fix                                                                                                                             | Priority |
| --- | -------------------------------- | ------ | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | -------- |
| C1  | Solution pages show little proof | High   | 217 to 443 words; only Dhaka Metro Rail is tied to a system           | For each system, add what Felix does (design, supply, commissioning, service), projects that used it, and questions clients ask | High     |
| C2  | Project pages are very thin      | Medium | 33 to 51 words each; most share much of their wording with each other | Add real project data (section 7)                                                                                               | Medium   |
| C3  | Partner pages are thin           | Medium | 100 to 140 words                                                      | Add projects and product lines, only as the owner confirms them                                                                 | Medium   |

An engineer should supply or check every new claim. No city pages for places without an office.

### 3.5 Business Profile and mentions

These affect the map card as much as the ordinary results.

The profile exists: "Felix Controls Limited", "Automation company", 4.7 from 16 reviews, 31 photos,
113/B Love Rd, 01711-688680.

| #   | Issue                      | Impact | Evidence                                                                                 | Fix                                                                                                        | Priority |
| --- | -------------------------- | ------ | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | -------- |
| L1  | No website on the profile  | High   | Google Maps shows "Add website"; the search card has no Website button                   | Add `https://felixbd.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp`                           | Critical |
| L2  | Postcode differs           | Medium | Profile 1212, website 1208                                                               | Owner confirms the right one; use it in both places                                                        | High     |
| L3  | Reviews are old            | Medium | Those seen are 4 to 6 years old                                                          | Ask recent clients for an honest review, with no reward and no screening; reply to each                    | Medium   |
| L4  | Old details elsewhere      | Low    | EMIS lists a Monipuripara address; LinkedIn links to the `http://` address               | Correct both listings                                                                                      | Low      |
| L5  | Few outside mentions found | Medium | A search for "felixbd.com" outside the site returned nothing (not a full backlink check) | Ask manufacturers whose partner claim is already public to list Felix, and clients or associations to link | Medium   |

Also check that the profile's category, additional services and hours (Saturday to Thursday, 9 AM to
6 PM) are correct.

## 4. Action plan

| Order | Action                                                        | Who         | Findings       | Done when                                                  |
| ----- | ------------------------------------------------------------- | ----------- | -------------- | ---------------------------------------------------------- |
| 1     | Add the website to the Business Profile; settle the postcode  | Owner       | L1, L2         | The search card has a Website button                       |
| 2     | Search Console checks and indexing requests (section 5)       | Owner       | T1, T2, T3     | No unknown owner or security issue; pages show as indexed  |
| 3     | Remove the loading placeholders                               | Code        | S1             | Lab layout shift under 0.1; one `<main>` in the HTML       |
| 4     | Point `www` at the web server (section 6)                     | Owner       | T4             | The check command ends on `https://felixbd.com` with 200   |
| 5     | Fonts, image priority, script caching                         | Code        | S2, S3, S4     | Lab LCP under 2.5 s on the four pages above                |
| 6     | Contact description phone, link text, `/sectors/lodging`      | Code        | O1, O2, T5     | Live pages show the change                                 |
| 7     | Collect project data and engineer notes; extend the pages     | Owner, Code | C1, C2, C3, O3 | Each solution page names its work and at least one project |
| 8     | Reviews, listings and partner mentions                        | Owner       | L3, L4, L5     | New reviews and links appear                               |
| 9     | Decide on a CDN; security headers, sitemap dates, smaller PDF | Owner, Code | S5, S6, T6     | Field server response under 0.8 s                          |

The security headers (HSTS and others) and the 7.5 MB company profile PDF are housekeeping, not
ranking fixes.

## 5. Search Console steps

1. **Settings, Users and permissions**: remove any owner or user you don't recognise. Check the
   ownership verification methods too; the deploy keeps `google*.html` files in `public_html`, so
   delete any you did not add.
2. **Security issues** and **Manual actions**: both should be clear. If not, follow the report before
   anything else.
3. **Sitemaps**: submit `https://felixbd.com/sitemap.xml`.
4. **URL inspection**, then **Request indexing**, for the six solution pages not seen
   (`building-management`, `scada`, `lighting-control`, `variable-frequency-drives`,
   `hvac-controls`, `sensors`), then for `/`, `/contact/` and `/solutions/home-automation/` to
   refresh their old text. There is a daily limit.
5. **Removals**: temporarily hide the casino URLs. The hiding lasts about six months; the 404 is what
   removes them for good.
6. Note the **Page indexing** counts, and repeat in two weeks.

Indexing usually takes days to weeks and is not guaranteed. Being indexed does not by itself rank a
page for a service search.

## 6. Fix `www`

DNS for the domain is at Namecheap.

1. Sign in, open **Domain List**, choose **Manage** for `felixbd.com`, then **Advanced DNS**.
2. Find the record with Type `CNAME Record` and Host `www`, value `ghs.googlehosted.com`.
3. Change the value to `felixbd.com` and save. Leave the `@`, `MX` and `TXT` records as they are.
4. Wait, usually under an hour, then run:

```bash
curl -sSL -o /dev/null -w '%{url_effective} %{http_code} %{num_redirects}\n' 'http://www.felixbd.com/contact/'
```

It should end on `https://felixbd.com/contact/` with status 200. The redirect rule and certificate
are already in place.

## 7. Project data needed

One row per project; a spreadsheet is fine.

| Field                    | Example                                                    |
| ------------------------ | ---------------------------------------------------------- |
| Client and location      | [Client], [city]                                           |
| Year and status          | [Year], [completed or ongoing]                             |
| Scope                    | [Design, supply, installation, commissioning, maintenance] |
| Systems delivered        | [For example BMS, fire alarm interface]                    |
| Brands used              | [Brands]                                                   |
| Size                     | [Floors, buildings or I/O points]                          |
| What was hard, or result | [One or two sentences from the engineer]                   |
| Photos                   | [Real site photos at least 1600 px wide, with permission]  |

## 8. Measurement

- **Baseline:** the queries in section 2, the indexed page count from Search Console, and the lab and
  field figures in 3.2.
- **Every two weeks for two months:** indexed pages against the 53 in the sitemap; impressions for
  queries that name a service; map card calls and website clicks.
- **After 8 weeks:** work first on queries with an average position of 8 to 20.
- **Enquiries:** GA4 and Cloudflare Web Analytics are configured. No `CONTACT_ENDPOINT` variable is
  set in GitHub, so the form opens an email draft and the site cannot tell whether it was sent. Set an
  endpoint to receive and count enquiries.
- **Success:** qualified enquiries, not rankings alone.

## 9. Owner decisions already made

- The home title stays "Felix Controls Limited", and titles stay short.
- The wording about partner relationships stays as it is.
- All project pages are kept.
- LinkedIn is not linked from the site.

## 10. Not checked

- Search Console itself (indexing report, manual actions, security issues, sitemap status).
- GA4 and Cloudflare reports, backlinks, and keyword search volumes.
- Desktop PageSpeed (the run did not finish).
- Server files left by the old hack. `/wp-login.php` answers with the host's browser check, which the
  audit did not pass.
