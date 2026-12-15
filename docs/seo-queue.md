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

## Next

- [ ] Vic to read the dormant company guide and add a reviewer if one checks it
- [ ] More guides that match plans: e.g. UK dormant company accounts, first-year CT1 for a new Irish company
- [ ] Sitemap dates: `site.updated` doubles as the "sources checked" date on tools and country pages, so only bump it after re-checking those facts. Consider separate per-page dates

## Waiting on Vic

- [ ] Google Business Profile, then ask clients for reviews (add review markup once real reviews exist)
- [ ] Professional body membership or accreditation to show on the site
- [ ] Gibraltar: add a country page and pricing?
- [ ] LinkedIn company page and directory listings (then add them to `sameAs` in `lib/seo.ts`)
- [ ] Cloudflare dashboard: turn on Crawler Hints (sends IndexNow pings to Bing, which feeds ChatGPT search)
- [ ] Google Search Console and Bing Webmaster Tools: confirm both are verified and the sitemap is submitted
- [ ] Confirm the business name, address and phone are the same everywhere (site, Google, Instagram, directories)
