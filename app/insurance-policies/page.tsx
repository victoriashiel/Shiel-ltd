import Link from 'next/link';
import { Download } from 'lucide-react';
import { PageHero } from '@/components/ui/hero';
import { Container, JsonLd } from '@/components/ui/primitives';
import { pageMeta, webPageLd } from '@/lib/seo';
import { site } from '@/lib/site';

const path = '/insurance-policies';
const title = 'Insurance Policies';
const description = 'View the Hiscox professional indemnity and public and products liability insurance certificates for Shiel Accountants.';

export const metadata = pageMeta({ title, description, path });

const policies = [
  {
    title: 'Professional indemnity',
    amount: '£1,000,000',
    detail: 'Level of cover',
    certificate: 'professional-indemnity-certificate.pdf',
  },
  {
    title: 'Public and products liability',
    amount: '£500,000',
    detail: 'Per claim or loss, excluding defence costs and criminal proceedings costs',
    certificate: 'public-and-products-liability-certificate.pdf',
  },
];

export default function Page() {
  return (
    <>
      <JsonLd data={webPageLd({ path, name: title, description })} />
      <PageHero
        trail={[{ name: 'Home', path: '/' }, { name: title, path }]}
        headline={title}
        answer={`${site.legalName}, trading as ${site.name}, is insured by Hiscox Insurance Company Limited.`}
        primary={null}
      />
      <Container className="py-14 sm:py-20">
        <p className="mb-2 text-muted">Both policies cover the UK and Europe, subject to their terms, conditions and exclusions.</p>
        <p className="mb-6 text-muted">
          The policy period runs from <time dateTime="2026-12-10">10 December 2026</time> to{' '}
          <time dateTime="2027-12-09">9 December 2027</time>, inclusive.
        </p>
        <ul className="grid gap-4 md:grid-cols-2">
          {policies.map((policy) => (
            <li key={policy.certificate} className="card flex flex-col items-start p-6 sm:p-8">
              <h2 className="text-xl">{policy.title}</h2>
              <p className="mt-4 font-display text-3xl font-semibold tabular-nums">{policy.amount}</p>
              <p className="mt-1 mb-6 text-muted">{policy.detail}</p>
              <a href={`/documents/insurance/${policy.certificate}`} download className="btn btn-dark btn-sm mt-auto"
                aria-label={`Download ${policy.title.toLowerCase()} certificate (PDF)`}>
                <Download className="size-4" aria-hidden="true" />
                Download certificate (PDF)
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-muted">The public copies have identifying details redacted. <Link href="/contact" className="link-arrow">Contact us</Link> if you need a full certificate.</p>
      </Container>
    </>
  );
}
