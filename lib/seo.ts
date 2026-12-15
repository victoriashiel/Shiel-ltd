import type { Metadata } from 'next';
import { INDEXABLE, absolute, proof, site } from './site';
import { team, type FAQ } from './content';
import { countryKeys, type CountryKey } from './packages';
import { updatedFor } from './updated';

export function ogKey(path: string) {
  return path === '/' ? 'home' : path.slice(1).replace(/\//g, '--');
}

/* ------------------------------------------------------------ Regions */

// Pages that exist once per country (/packages/ireland/x and /packages/united-kingdom/x)
// point at each other with hreflang. Adding a country to countryKeys adds it here too.
export const regionLocale: Record<CountryKey, { lang: string; og: string }> = {
  ireland: { lang: 'en-IE', og: 'en_IE' },
  'united-kingdom': { lang: 'en-GB', og: 'en_GB' },
};

const regional = new RegExp(`^/(packages|countries)/(${countryKeys.join('|')})(/.*)?$`);

export function regionOf(path: string): CountryKey | undefined {
  return path.match(regional)?.[2] as CountryKey | undefined;
}

export function regionAlternates(path: string): Record<string, string> | undefined {
  const m = path.match(regional);
  if (!m) return undefined;
  const [, section, , rest = ''] = m;
  return {
    ...Object.fromEntries(countryKeys.map((k) => [regionLocale[k].lang, `/${section}/${k}${rest}`])),
    'x-default': `/${section}`,
  };
}

/* ------------------------------------------------------------- Meta */

// Search results show about 155–160 characters. Drop whole trailing sentences
// rather than cutting a word in half; only clip mid-sentence as a last resort.
export function clip(text: string, max = 160) {
  if (text.length <= max) return text;
  const sentences = text.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [text];
  let out = '';
  for (const s of sentences) {
    if ((out + s).trim().length > max) break;
    out += s;
  }
  // Keep whole sentences only when that still leaves a useful snippet.
  if (out.trim().length >= 100) return out.trim();
  return `${text.slice(0, max - 1).replace(/\s+\S*$/, '')}…`;
}

export function pageMeta({ title, description: rawDescription, path, absoluteTitle }: { title: string; description: string; path: string; absoluteTitle?: boolean }): Metadata {
  const image = `/og/${ogKey(path)}.png`;
  const description = clip(rawDescription);
  const region = regionOf(path);
  const languages = regionAlternates(path);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path, ...(languages && { languages }) },
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: region ? regionLocale[region].og : 'en_IE',
      ...(region && { alternateLocale: countryKeys.filter((k) => k !== region).map((k) => regionLocale[k].og) }),
      url: path,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
    robots: INDEXABLE ? { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } : { index: false, follow: false },
  };
}

/* --------------------------------------------------------------- JSON-LD */

export const orgId = `${site.url}/#organization`;

export function organizationLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['AccountingService', 'ProfessionalService'],
    '@id': orgId,
    name: site.name,
    legalName: site.legalName,
    identifier: { '@type': 'PropertyValue', propertyID: 'Irish CRO number', value: site.companyNumber },
    alternateName: 'Shiel',
    url: site.url,
    logo: `${site.url}/icons/icon-512.png`,
    image: `${site.url}/og/home.png`,
    description: site.description,
    email: site.email,
    telephone: site.phone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.countryCode,
    },
    priceRange: '€79–€449 / £49–£429 per month',
    currenciesAccepted: 'EUR, GBP',
    areaServed: site.areaServed.map((name) => ({ '@type': 'Country', name })),
    knowsAbout: ['Corporation tax', 'Bookkeeping', 'Payroll', 'VAT', 'New company accounting', 'Year-end accounts', 'Cross-border accounting', 'Irish tax', 'UK tax'],
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer service', telephone: site.phone, email: site.email, availableLanguage: ['English'], url: `${site.url}/contact` }],
    numberOfEmployees: { '@type': 'QuantitativeValue', value: proof.people },
    knowsLanguage: 'en',
    employee: team.map((t) => ({ '@id': `${site.url}/about/team#${t.slug}` })),
    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Accounting packages', url: `${site.url}/packages` },
    slogan: 'Let us handle your accounts, from €79 a month.',
    sameAs: [site.instagram.url],
  };
}

export function websiteLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: site.url,
    name: site.name,
    publisher: { '@id': orgId },
    inLanguage: 'en',
  };
}

export function breadcrumbLd(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: absolute(t.path) })),
  };
}

export function faqLd(faqs: FAQ[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function webPageLd({ path, name, description, type = 'WebPage' }: { path: string; name: string; description: string; type?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${absolute(path)}#webpage`,
    url: absolute(path),
    name,
    description,
    isPartOf: { '@id': `${site.url}/#website` },
    about: { '@id': orgId },
    dateModified: updatedFor(path),
    author: { '@id': orgId },
    inLanguage: 'en',
  };
}

export function serviceLd({ path, name, description, offers }: { path: string; name: string; description: string; offers?: { name: string; price: number; currency: string; description?: string }[] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${absolute(path)}#service`,
    name,
    description,
    url: absolute(path),
    serviceType: name,
    provider: { '@id': orgId },
    areaServed: site.areaServed.map((n) => ({ '@type': 'Country', name: n })),
    ...(offers?.length
      ? {
          offers: offers.map((o) => ({
            '@type': 'Offer',
            name: o.name,
            description: o.description,
            price: o.price,
            priceCurrency: o.currency,
            url: absolute(path),
          })),
        }
      : {}),
  };
}
