# SEO and AI-search queue

Running list of search (SEO) and AI-search (GEO) work for www.shiel.ltd. Anything new found while a pass is in progress is added here rather than squeezed into that pass. Tick items off with the commit that did them.

## Already in place (audit, 15 December 2026)

- AccountingService, Person, Article, Service, OfferCatalog, FAQPage and BreadcrumbList schema
- `llms.txt`, and `robots.txt` open to search and AI crawlers
- Guides open with a short dated answer, which AI tools tend to quote
- `scripts/check.mjs` fails the build on broken links, missing or duplicate titles and descriptions, bad JSON-LD, missing alt text and (since pass 1) one-way hreflang

## Pass 1: technical (done 15 Dec 2026)

- [x] hreflang en-IE / en-GB / x-default between matching Ireland and UK pages (`regionAlternates` in `lib/seo.ts`; new countries in `countryKeys` are picked up automatically)
- [x] `og:locale` en_GB on UK pages
- [x] Organisation schema links to team members (`employee`) and the packages catalogue
- [x] Meta descriptions no longer cut mid-word (`clip` in `lib/seo.ts`)
- [x] "in United Kingdom" fixed to "in the UK" in package descriptions

## Pass 2: click-through (done 15 Dec 2026)

- [x] Homepage title targets "online accountants" and shows the starting price
- [x] Package page titles show the starting price
- [x] Brand added to the year-end accounts title

## Pass 3: titles (done 15 Dec 2026)

- [x] Five guide titles over 60 characters shortened so Google doesn't cut them

## Pass 4: new pages (done 15 Dec 2026)

- [x] Guide: dormant and pre-trade Irish companies (`/guides/dormant-company-ireland`), linked from the accounts and new-company service pages. Author set to Victoria Locke; no reviewer named yet

## Pass 5: guides and dates (done 15 Dec 2026)

- [x] Guide: dormant UK company (`/guides/dormant-company-uk`), linked from year-end accounts
- [x] Guide: first CT1 for a new Irish company (`/guides/first-ct1-new-irish-company`), linked from tax and new-company pages. Mentions the Budget 2027 start-up relief extension to 2030 as announced; update once the Finance (No. 2) Act 2026 is signed
- [x] Per-page dates in `lib/updated.ts` drive sitemap lastmod and schema dateModified. Add a line there when a page changes

## Next

- [ ] Vic to read the three new guides (dormant Ireland, dormant UK, first CT1) and add a reviewer if one checks them
- [ ] Re-check facts on tools and country pages, then bump `site.updated` (it is shown as the sources-checked date)
- [ ] Once the Finance (No. 2) Act 2026 is enacted, update start-up relief and preliminary tax thresholds in the first CT1 guide

## Done by Vic

- [x] Google Search Console set up (15 Dec 2026)
- [x] Cloudflare Crawler Hints turned on (15 Dec 2026)

## Waiting on Vic

- [ ] Google Business Profile, then ask clients for reviews (add review markup once real reviews exist)
- [ ] Professional body membership or accreditation to show on the site
- [ ] LinkedIn company page and directory listings (then add them to `sameAs` in `lib/seo.ts`)
- [ ] Bing Webmaster Tools: confirm verified and sitemap submitted (can import from Search Console)
- [ ] Confirm the business name, address and phone are the same everywhere (site, Google, Instagram, directories)

## December 24: search-intent expansion

- Six one-off service pages, using the published add-on fee schedule, visible scope and official sources. Linked from pricing and services.
- Five original guides for software, AI, overdue bookkeeping, profit versus cash flow and bookkeeping mistakes; expanded the fee guide and topic interlinks.
- Added fee comparison, catch-up estimator, cash flow illustration, health checklist and downloadable quote checklist. Existing pricing estimator remains at /packages#price.
- Sitemap, internal search, OG images and route metadata use the route catalogue. Production is indexable.

### Measure impact after deployment

Search Console is documented as already set up. Confirm the new pages in the live sitemap, submit the sitemap or request indexing for the six service pages in Search Console, and monitor page/query impressions, clicks, CTR and average position monthly, segmented by Ireland and United Kingdom. Allow time for crawling; no ranking guarantee.

The existing consent-aware GA4 implementation records quote_review, enquiry_review and contact_click. Added seo_tool_action with only tool_name (no financial inputs or personal data). In GA4, use landing page/source and these events to review organic engagement; configure quote_review and contact_click as key events if appropriate, noting that an outbound contact click is not a confirmed enquiry or sale. Verify DebugView or Realtime after consenting and interacting with a tool. Never add duplicate measurement tags. Use UTM source=linkedin, medium=organic_social and campaign=seo_guides on future shared guide URLs. Search Console property, sitemap submission and GA4 key-event dashboard settings require authorised account access; do not imply they were changed by this code.
