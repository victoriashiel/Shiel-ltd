// Business identity, contact routes and build flags shared by every page.

export const INDEXABLE = process.env.NEXT_PUBLIC_INDEX === 'true';

export const site = {
  name: 'Shiel Accountants',
  shortName: 'Shiel',
  legalName: 'Cosovia Limited',
  companyNumber: '832739',
  url: 'https://www.shiel.ltd',
  previewUrl: 'https://quillow.uk',
  tagline: 'Accountants for companies in Ireland and the UK',
  description:
    'Fixed-fee accounting, tax, bookkeeping, payroll and advisory for companies, sole traders, contractors and online sellers in Ireland and the UK, with a named accountant you can message directly.',
  whatsapp: 'https://wa.me/353871384656',
  phone: '+353 87 138 4656',
  phoneHref: 'tel:+353871384656',
  email: 'contact@shiel.ltd',
  address: { locality: 'Delgany', region: 'Co. Wicklow', country: 'Ireland', countryCode: 'IE' },
  instagram: { handle: '@shielaccountants', url: 'https://www.instagram.com/shielaccountants/' },
  updated: '2026-10-29',
  updatedLabel: '29 October 2026',
  areaServed: ['Ireland', 'United Kingdom'],
  partner: { name: 'Sovereignty Global', url: 'https://www.sovereigntyglobal.org', logo: '/partners/sovereignty-global.webp' },
} as const;

export const proof = {
  years: '7+',
  recovered: '€49k+',
  people: 12,
  accountants: 5,
  fromIE: '€79',
  fromUK: '£49',
};

export function whatsappLink(text?: string) {
  return text ? `${site.whatsapp}?text=${encodeURIComponent(text)}` : site.whatsapp;
}

export function absolute(path: string) {
  return `${site.url}${path === '/' ? '' : path}`;
}
