import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ClientPanel, PageHero } from '@/components/ui/hero';
import { FaqList, JsonLd, Section, SectionHead, Sources } from '@/components/ui/primitives';
import { feeFor, oneOffServices } from '@/lib/one-off-services';
import { pageMeta, serviceLd, webPageLd } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => oneOffServices.map(s => ({ service: s.slug }));

export async function generateMetadata({ params }: { params: Promise<{ service: string }> }) {
  const { service } = await params;
  const s = oneOffServices.find(x => x.slug === service);
  if (!s) return notFound();
  return pageMeta({ title: s.title, description: s.description, path: '/services/' + s.slug, absoluteTitle: true });
}

export default async function Page({ params }: { params: Promise<{ service: string }> }) {
  const { service } = await params;
  const s = oneOffServices.find(x => x.slug === service);
  if (!s) return notFound();
  const path = '/services/' + s.slug;
  return <>
    <JsonLd data={webPageLd({ path, name: s.title, description: s.description })} />
    <JsonLd data={serviceLd({ path, name: s.name, description: s.description })} />
    <PageHero trail={[{name: 'Home', path: '/'}, {name: 'Services', path: '/services'}, {name: s.name, path}]} headline={s.headline} answer={s.answer} primary={{href: '/contact', label: 'Request a quote'}} secondary={{href: '#service-fees', label: 'See fees'}} />
    <Section id="service-fees">
      <SectionHead title="Published service fees" lead="Tell us what you need and we will confirm the work and fee in writing." />
      <div className="grid gap-4 sm:grid-cols-2">
        {(['ireland','united-kingdom'] as const).map(c => <div key={c} className="card p-6">
          <h3 className="font-display text-lg font-semibold">{c === 'ireland' ? 'Ireland' : 'United Kingdom'}</h3>
          <p className="mt-2 font-display text-3xl font-semibold text-brand-ink">{feeFor(c, s.fee)}</p>
          <Link href={'/packages/' + c} className="link-arrow mt-4 inline-flex">Full pricing details →</Link>
        </div>)}
      </div>
    </Section>
    <Section tone="muted">
      <div className="grid gap-4 md:grid-cols-3">
        {s.sections.map(([title,text]) => <article key={title} className="card p-6"><h2 className="font-display text-xl font-semibold">{title}</h2><p className="mt-3 text-muted">{text}</p></article>)}
      </div>
    </Section>
    <Section>
      <SectionHead title="Frequently asked questions" />
      <FaqList faqs={s.faqs} />
      <Sources items={s.sources} />
    </Section>
    <Section tone="muted">
      <SectionHead title="Related services & guides" />
      <ul className="grid gap-3 md:grid-cols-3">
        {s.links.map(([href,label]) => <li key={href}><Link href={href} className="card card-hover flex h-full p-5 font-semibold">{label} →</Link></li>)}
      </ul>
      <Link href="/services" className="link-arrow mt-5 inline-flex">All accounting services →</Link>
    </Section>
    <ClientPanel title="Tell us what you *need help with*" text="Share your country, the work required and any deadlines. We will review the scope and confirm your fee before you commit." />
  </>;
}
