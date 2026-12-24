// When each page last changed in a way a reader would notice (copy, title, prices,
// linked guides). Used for sitemap <lastmod> and schema dateModified, so search
// engines recrawl what actually changed. Add or update a line when you change a page.
// Guides use their own `updated` date; anything not listed falls back to site.updated.
//
// site.updated is separate: it is also shown as the date sources were checked on
// tools and country pages, so only bump it after re-checking those facts.

import { guideBySlug } from './guides';
import { countryKeys, segmentKeys } from './packages';
import { site } from './site';

const packagePaths = countryKeys.flatMap((c) => [`/packages/${c}`, ...segmentKeys.map((s) => `/packages/${c}/${s}`)]);

export const pageChanges: Record<string, string> = {
  '/': '2026-12-15',
  '/about': '2026-12-24',
  '/contact': '2026-12-24',
  '/professional-disclosure': '2026-12-24',
  '/terms-of-engagement': '2026-12-24',
  '/accounts': '2026-12-22',
  '/tax': '2026-12-18',
  '/company-formation': '2026-12-15',
  '/countries/ireland': '2026-12-22',
  '/countries/united-kingdom': '2026-12-18',
  '/countries/international': '2026-12-15',
  '/guides': '2026-12-24',
  '/services': '2026-12-24',
  '/bookkeeping': '2026-12-24',
  '/advisory': '2026-12-24',
  '/packages': '2026-12-24',
  '/tools': '2026-12-24',
  '/services/catch-up-bookkeeping': '2026-12-24',
  '/services/historical-accounts': '2026-12-24',
  '/services/vat-registration': '2026-12-24',
  '/services/historical-vat-returns': '2026-12-24',
  '/services/urgent-accounting': '2026-12-24',
  '/services/company-strike-off': '2026-12-24',
  '/tools/accountant-fee-comparison': '2026-12-24',
  '/tools/catch-up-bookkeeping-estimator': '2026-12-24',
  '/tools/profit-vs-cash-flow-calculator': '2026-12-24',
  '/tools/accounting-health-check': '2026-12-24',
  '/tools/accountant-quote-checklist': '2026-12-24',
  ...Object.fromEntries(packagePaths.map((p) => [p, '2026-12-24'])),
};

export function updatedFor(path: string): string {
  const guide = path.startsWith('/guides/') ? guideBySlug[path.slice('/guides/'.length)] : undefined;
  return guide?.updated ?? pageChanges[path] ?? site.updated;
}
