# Writing a guide for shiel.ltd

Instructions for anyone (person or scheduled task) adding a guide. Read `README.md` first.

## Where things go

- Guides live in `lib/guides.ts` (the `guides` array) as `Guide` objects. Copy the shape of a recent one such as `dormant-company-uk` or `first-ct1-new-irish-company`.
- Sources go in the `sources` object in `lib/content.ts`. Reuse an existing entry where one fits; otherwise add one with a clear label and an official URL.
- Link the new guide from the matching service page: add its slug to that service's `guides: [...]` list in `lib/content.ts` (services are keyed by `slug: 'accounts'`, `'tax'`, `'bookkeeping'`, `'payroll'` and so on).
- Add the changed service page to `pageChanges` in `lib/updated.ts` with today's date. Also add `/guides` and the country page whose list now includes the guide (`/countries/ireland` or `/countries/united-kingdom`).
- The sitemap, `llms.txt`, search and country pages pick the guide up automatically.

## Content rules

- Facts come only from official or primary sources: Revenue, CRO, gov.ie, irishstatutebook.ie, GOV.UK, HMRC manuals, Companies House, legislation.gov.uk, EU sites. Commentary from accountancy firms can help find things but is not the source.
- Check every figure, rate, threshold and deadline against the current official page on the day you write. If something cannot be confirmed, leave it out. Say "announced" for measures not yet law.
- Write in your own words. Do not copy sentences from sources.
- `answer` is two to four plain sentences that fully answer the title question. AI tools quote this, so make it stand alone.
- `title` under 55 characters (the site adds " | Shiel"). `description` 120–155 characters. Both unique across the site.
- `headline` wraps the key phrase in `*asterisks*` for the accent font.
- Body: 3–6 short `h2` sections, using a `table` or `ul` where it helps. Plain British/Irish English, short sentences, no hype, no em dashes.
- End with a `note` that ties the guide to the relevant plan. Use the `price(country, segment)` helper for prices so they never drift from `lib/data/packages.json`.
- 4–6 `faqs`, each answerable on its own.
- `author: 'victoria-locke'`. Do not set `reviewer` unless someone has actually reviewed it.
- `published` and `updated` are today's date. `topic` is one of the existing topics (Ireland, United Kingdom, E-commerce, VAT, Bookkeeping, Pricing, Switching).
- Don't promise outcomes, give personal advice or name competitors.

## Before publishing

```sh
npm ci            # if node_modules is missing
npm run lint
npm run typecheck
npm run build     # must end with "All checks passed."
```

Then commit to `main` with a clear message and push. Cloudflare deploys `main` automatically within a few minutes. Check the guide URL returns 200 on https://www.shiel.ltd before reporting it as live.
