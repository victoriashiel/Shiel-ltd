import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CountUp } from '@/components/tools/count-up';
import { ClientPanel, PageHero } from '@/components/ui/hero';
import { JsonLd, Section, SectionHead } from '@/components/ui/primitives';
import { team } from '@/lib/content';
import { pageMeta, orgId, webPageLd } from '@/lib/seo';
import { proof, site } from '@/lib/site';

const title = 'About Shiel | A Family-Run Accounting Firm';
const description = 'Shiel is a family-run accounting firm with 12 people across Europe and five client-facing accountants, serving companies in Ireland and the UK.';
export const metadata = pageMeta({ title, description, path: '/about', absoluteTitle: true });

const stats = [
  { value: proof.people, label: 'people across Europe' },
  { value: proof.accountants, label: 'client-facing accountants' },
  { value: parseInt(proof.years), suffix: '+', label: 'years in practice' },
  { value: site.areaServed.length, label: 'countries we file in' },
];

const handover = [
  { title: 'We start with how your business runs', text: 'Tell us where the business is registered, what you sell and how you get paid. A contractor billing one client has a different workload from an online shop receiving payouts from several platforms. We use that conversation to agree the scope, the information we’ll need and the fee.' },
  { title: 'We agree where to pick up', text: 'If you already have an accountant, we agree a handover date and check which work is still open. We’ll ask about recent filings, bookkeeping software and upcoming deadlines. If you’re starting from scratch, we’ll work out what needs setting up first and which records you should keep from day one.' },
  { title: 'You know what we need and when', text: 'Your named accountant is your point of contact for records, questions and approvals. If a payroll change or a new sales channel affects the agreed work, we’ll talk through what changes and confirm any extra fee before work starts.' },
];

export default function Page() {
  const pictured = team.filter((t) => t.photo);
  return (
    <>
      <JsonLd data={{ ...webPageLd({ path: '/about', name: title, description, type: 'AboutPage' }), mainEntity: { '@id': orgId } }} />
      <PageHero
        trail={[{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]}
        headline="A family business that *understands yours*"
        answer={`${site.name} is a family-run firm with ${proof.accountants} client-facing accountants, looking after companies, sole traders and online sellers in Ireland and the UK on fixed, published fees.`}
        primary={{ href: '/about/team', label: 'Meet the team' }}
        secondary={{ href: '/contact', label: 'Talk to us' }}
        aside={
          <dl className="grid grid-cols-2 gap-3 rounded-[1.75rem] border border-white/12 bg-white/[0.06] p-4 shadow-2xl backdrop-blur-xl sm:p-5">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col rounded-2xl bg-black/20 p-4">
                <dt className="order-2 text-sm text-on-band-muted">{s.label}</dt>
                <dd className="font-display text-4xl font-bold text-white tabular-nums">
                  <CountUp value={s.value} suffix={s.suffix} />
                </dd>
              </div>
            ))}
            <div className="col-span-2 flex flex-col rounded-2xl bg-mint/10 p-4">
              <dt className="order-2 text-sm text-on-band-muted">recovered for clients in the last two years</dt>
              <dd className="font-display text-4xl font-bold text-mint">
                <CountUp value={parseInt(proof.recovered.replace(/\D/g, ''))} prefix="€" suffix="k+" />
              </dd>
            </div>
          </dl>
        }
      />

      <Section id="our-story" label="Our story">
        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <SectionHead title="Why we built *Shiel*" />
          <div className="grid gap-4 text-lg text-muted">
            <p>Shiel is our family name. We built the firm for owners who wanted to know who was doing their accounts, what the work covered and what they would pay for it. Those questions are easy to answer when the accountant knows how the business actually works.</p>
            <p>Our team works across Europe, with accounting services in Ireland and the UK. Some clients trade locally. Others live overseas, sell through several platforms or have a company in one country and customers in another. That first conversation helps us identify what we can take on and where you may need a local specialist.</p>
            <p>Day to day, that might mean explaining why a Shopify payout is smaller than the day’s sales, checking which records are missing before year-end, or helping a director understand what they need to approve. We explain what we need and why, so the next step is clear.</p>
          </div>
        </div>
      </Section>

      <Section tone="muted" label="Working together">
        <SectionHead title="What happens when you *work with us*" />
        <ol className="grid gap-4 md:grid-cols-3">
          {handover.map((step) => (
            <li key={step.title} className="card p-5 sm:p-6">
              <h3 className="text-lg">{step.title}</h3>
              <p className="mt-2 text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
        <Link href="/guides/how-to-switch-accountant" className="link-arrow mt-5 inline-flex">Read the accountant switching guide <span aria-hidden="true">→</span></Link>
      </Section>

      <Section label="What we handle">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <SectionHead title="Who does *what*" lead="You should know what sits with us, what needs your input and what falls outside the engagement." />
          <dl className="divide-y divide-line rounded-[var(--radius)] border border-line bg-surface px-5 sm:px-7">
            <div className="py-5">
              <dt className="font-display text-lg font-semibold">Your accountant</dt>
              <dd className="mt-1 text-muted">Keeps track of the work in your agreed scope, asks for information when it’s needed and explains what you’re being asked to approve.</dd>
            </div>
            <div className="py-5">
              <dt className="font-display text-lg font-semibold">You and your team</dt>
              <dd className="mt-1 text-muted">Give us access to the right records, tell us when something material changes and review the figures before authorising filings.</dd>
            </div>
            <div className="py-5">
              <dt className="font-display text-lg font-semibold">A local specialist, where needed</dt>
              <dd className="mt-1 text-muted">If the business has a separate overseas obligation, we can discuss which records a local adviser needs and who will handle the work.</dd>
            </div>
          </dl>
        </div>
      </Section>

      <Section id="insurance" label="Insurance" tone="muted">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <SectionHead title="Insurance cover" lead={`${site.legalName}, trading as ${site.name}, holds these policies with Hiscox Insurance Company Limited.`} />
          <div>
            <dl className="divide-y divide-line rounded-[var(--radius)] border border-line bg-surface px-5 sm:px-7">
              <div className="py-5">
                <dt className="font-display text-lg font-semibold">Professional indemnity insurance</dt>
                <dd className="mt-1 text-muted">£1,000,000 level of cover</dd>
              </div>
              <div className="py-5">
                <dt className="font-display text-lg font-semibold">Public and products liability insurance</dt>
                <dd className="mt-1 text-muted">£500,000 per claim or loss, excluding defence costs and criminal proceedings costs</dd>
              </div>
            </dl>
            <p className="mt-4 text-sm text-muted">The certificates show cover through <time dateTime="2027-03-31">31 March 2027</time>, subject to the terms, conditions and exclusions of each policy.</p>
          </div>
        </div>
      </Section>

      <Section label="Team">
        <Link href="/about/team" className="card card-hover group flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-7">
          <span className="flex -space-x-3" aria-hidden="true">
            {pictured.map((t) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={t.slug} src={t.photo} alt="" width={56} height={56} loading="lazy" className="size-14 rounded-full border-2 border-surface object-cover object-top transition duration-300 group-hover:translate-x-1" />
            ))}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-display text-xl font-semibold">Meet the people who do your accounts</span>
            <span className="mt-1 block text-muted">{team.map((t) => t.name.split(' ')[0]).join(', ')}, and what each of them looks after.</span>
          </span>
          <ArrowRight className="size-5 shrink-0 text-muted transition group-hover:translate-x-1 group-hover:text-ink" aria-hidden="true" />
        </Link>
      </Section>

      <ClientPanel text="We will talk through what you need and agree the fee before any work begins." />
    </>
  );
}
