import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { CorporationTaxCalculator, DeadlineFinder, VatChecker } from '@/components/tools/calculators';
import { FeeComparison, CatchUpEstimator, CashFlowCalculator, BusinessChecklist } from '@/components/tools/business-tools';
import { feeFor } from '@/lib/one-off-services';
import { ExplainSwitch } from '@/components/tools/explain-switch';
import { ClientPanel, PageHero } from '@/components/ui/hero';
import { Updated } from '@/components/ui/parts';
import { FaqList, JsonLd, Section, SectionHead, Sources } from '@/components/ui/primitives';
import { sources, type FAQ, type Source } from '@/lib/content';
import { guideBySlug } from '@/lib/guides';
import { tools } from '@/lib/routes';
import { pageMeta, webPageLd } from '@/lib/seo';
import { absolute, site } from '@/lib/site';

export const dynamicParams = false;
export const generateStaticParams = () => tools.map((t) => ({ tool: t.slug }));

type ToolPage = { answer: string; tool: ReactNode; explain: { title: string; text: string }[]; faqs: FAQ[]; sources: Source[] };

const pages: Record<string, ToolPage> = {
  'accountant-fee-comparison': { answer: "Enter the actual monthly and additional annual charges from two written quotes. Check they cover the same services before comparing totals.", tool: <FeeComparison />, explain: [{title:"Annual comparison",text:"Multiply each monthly fee by 12, add other annual costs and compare the totals. Check scope, transaction limits, software and one-off work before drawing any conclusion."}], faqs: [{q:"Are the default amounts market averages?",a:"No. They illustrate the workings; enter your actual quotes."}], sources: [] },
  'catch-up-bookkeeping-estimator': { answer: "Enter your own assumptions for months, volume and time. The tool applies Shiel's published hourly rate; the actual work and fee must be confirmed.", tool: <CatchUpEstimator rates={{EUR: Number(feeFor('ireland','Catch-up bookkeeping').match(/[0-9]+/)?.[0] ?? 0), GBP: Number(feeFor('united-kingdom','Catch-up bookkeeping').match(/[0-9]+/)?.[0] ?? 0)}} />, explain: [{title:"How fees work",text:"Months × transactions per month × estimated minutes per transaction ÷ 60 plus extra review hours, multiplied by the applicable hourly rate. Other work is separately scoped."}], faqs: [{q:"Is the result a binding quote?",a:"No. Missing records, complexity and review requirements affect the time and scope."}], sources: [sources.ieRecords, sources.ukRecords] },
  'profit-vs-cash-flow-calculator': { answer: "Enter earned income, incurred expenses and actual cash movements to see why profit differs from the money in your bank account.", tool: <CashFlowCalculator />, explain: [{title:"Timing differences",text:"Profit can include income not yet collected and expenses not yet paid. The calculator separates cash movements from that profit figure; it is not statutory accounts."}], faqs: [{q:"Does it calculate tax or forecast cash automatically?",a:"No. This is a simple illustration using your inputs and not a statutory tax calculation."}], sources: [sources.ukBusinessFinance] },
  'accounting-health-check': { answer: "Check practical routines and identify areas to discuss with your accountant. A completed checklist does not establish compliance.", tool: <BusinessChecklist kind="health" />, explain: [{title:"What to review",text:"Tick items that you have confirmed. Review the remaining items and obtain advice where needed, instead of treating the number as an audit score."}], faqs: [{q:"Is this an audit?",a:"No. It is an informational checklist, not assurance or a regulatory assessment."}], sources: [sources.ieRecords, sources.ukRecords] },
  'accountant-quote-checklist': { answer: "Check the actual scope of both quotes and download your comparison checklist before deciding which services you need.", tool: <BusinessChecklist kind="quote" />, explain: [{title:"Scope first",text:"Compare identical filing periods, services, limits and other costs. A lower fee alone does not establish better value."}], faqs: [{q:"Can I download the checklist?",a:"Yes. Download the text file with your confirmed and unconfirmed items."}], sources: [] },
  'corporation-tax-calculator': {
    answer: 'Corporation tax is 12.5% on Irish trading profits and in the UK 19% up to £50,000 of profit and 25% above £250,000, with Marginal Relief between the two. Enter your profit below to see an estimate with the working shown.',
    tool: <CorporationTaxCalculator />,
    explain: [
      { title: 'Ireland', text: 'Trading income is taxed at 12.5%. Non-trading income such as rent and most interest is taxed at 25%. Close company surcharges on undistributed investment income are not included in this estimate.' },
      { title: 'United Kingdom', text: 'Profits up to £50,000 pay 19%, profits over £250,000 pay 25%, and in between the main rate is reduced by Marginal Relief at 3/200. The limits are divided between associated companies and reduced for short periods.' },
    ],
    faqs: [
      { q: 'Is this calculator accurate enough to file with?', a: 'No. It is an estimate based on the headline rules. Losses, reliefs, capital allowances and group positions can all change the figure, so the final computation should always be prepared from your accounts.' },
      { q: 'What profit figure should I enter?', a: 'Taxable profit, which is your accounting profit adjusted for items that are not deductible, such as entertainment and depreciation, and after capital allowances.' },
      { q: 'Why is the UK marginal rate higher than 25%?', a: 'Inside the Marginal Relief band each extra pound is effectively taxed at 26.5%, because the relief shrinks as profit rises. The average rate still stays between 19% and 25%.' },
    ],
    sources: [sources.ieCT, sources.ukCT, sources.ukMR],
  },
  'filing-deadlines': {
    answer: 'An Irish company files its CT1 by the 23rd of the ninth month after its year-end. A UK company pays corporation tax 9 months and 1 day after year-end and files its CT600 within 12 months. Enter your year-end to see your own dates.',
    tool: <DeadlineFinder />,
    explain: [
      { title: 'Ireland', text: 'The CT1 and any balance of tax are due through ROS on the 23rd of the ninth month after the period ends. Small companies pay preliminary tax by the 23rd of the eleventh month of the period. The CRO B1 is due within 56 days of the Annual Return Date, which is set separately from the year-end.' },
      { title: 'United Kingdom', text: 'Corporation tax is payable 9 months and 1 day after the period ends for most companies, and the CT600 is due 12 months after. A private company files its accounts with Companies House within 9 months of its year-end.' },
    ],
    faqs: [
      { q: 'Can I add these dates to my calendar?', a: 'Yes. Use the Add to calendar button to download the dates as a calendar file with a reminder two weeks before each one.' },
      { q: 'What if this is my company’s first year?', a: 'First accounting periods can be longer or shorter than 12 months and the first accounts deadline is often different, so ask us to confirm your dates.' },
      { q: 'What happens if I miss a deadline?', a: 'Each country charges late filing penalties or surcharges, and in Ireland a late B1 can cost the company its audit exemption. If you are already late, tell us and we will prioritise the filing.' },
    ],
    sources: [sources.ieCT1, sources.ieB1, sources.ukPay, sources.ukAccounts, sources.ukCT600],
  },
  'vat-threshold-checker': {
    answer: 'You must register for VAT in Ireland once turnover passes €42,500 for services or €85,000 for goods, and in the UK once taxable turnover passes £90,000 in a rolling 12 months. Enter your turnover below to see where you stand.',
    tool: <VatChecker />,
    explain: [
      { title: 'Ireland', text: 'The €42,500 threshold applies to services and the €85,000 threshold applies where at least 90% of turnover comes from goods. Both are measured over any continuous 12-month period.' },
      { title: 'United Kingdom', text: 'Register when taxable turnover in the last 12 months goes over £90,000, or when sales in the next 30 days alone are expected to exceed it.' },
    ],
    faqs: [
      { q: 'Should I register voluntarily?', a: 'Sometimes. If most customers are VAT-registered businesses, registering lets you reclaim VAT on costs without making you more expensive to them. For consumer-facing businesses it usually raises prices.' },
      { q: 'What about selling online to other EU countries?', a: 'Distance sales of goods to EU consumers have a combined €10,000 threshold. Above it you charge the customer’s local VAT, usually through the One Stop Shop.' },
      { q: 'Do e-commerce plans include OSS?', a: 'Yes. Our e-commerce plans include VAT returns with OSS, and multi-channel plans add IOSS.' },
    ],
    sources: [sources.ieVAT, sources.ukVAT],
  },
};

export async function generateMetadata({ params }: { params: Promise<{ tool: string }> }) {
  const { tool } = await params;
  const t = tools.find((x) => x.slug === tool)!;
  return pageMeta({ title: t.title, description: t.description, path: `/tools/${t.slug}` });
}

export default async function Page({ params }: { params: Promise<{ tool: string }> }) {
  const { tool } = await params;
  const t = tools.find((x) => x.slug === tool)!;
  const p = pages[t.slug];
  const path = `/tools/${t.slug}`;
  return (
    <>
      <JsonLd data={webPageLd({ path, name: t.title, description: t.description })} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: t.name,
          url: absolute(path),
          applicationCategory: 'FinanceApplication',
          operatingSystem: 'Any',
          browserRequirements: 'Requires JavaScript',
          offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' },
          publisher: { '@id': `${site.url}/#organization` },
        }}
      />
      <PageHero
        trail={[
          { name: 'Home', path: '/' },
          { name: 'Tools', path: '/tools' },
          { name: t.name, path },
        ]}
        headline={t.headline}
        answer={p.answer}
        primary={null}
      />
      <Section label={t.name} className="!pt-10 sm:!pt-14">
        {p.tool}
      </Section>
      <Section tone="muted" label="How it works">
        <SectionHead title="How it’s *worked out*" lead="How the tool works and what to check before using the result." />
        {p.explain.length === 1 ? <p className="card max-w-3xl p-5 text-ink-2 sm:p-6 sm:text-lg">{p.explain[0].text}</p> : <ExplainSwitch items={p.explain} />}
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {t.guides.map((slug) => (
            <li key={slug}>
              <Link href={`/guides/${slug}`} className="card card-hover group flex h-full items-center gap-4 p-4 sm:p-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-pale text-brand-ink">
                  <BookOpen className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold text-brand-ink">Guide</span>
                  <span className="block font-display font-semibold">{guideBySlug[slug].title}</span>
                </span>
                <ArrowRight className="size-4 shrink-0 text-muted transition group-hover:translate-x-1 group-hover:text-ink" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-[clamp(1.85rem,5.5vw,3rem)]">Frequently Asked Questions</h2>
            <div className="mt-6">
              <Updated />
            </div>
          </div>
          <div>
            <FaqList faqs={p.faqs} />
            <Sources items={p.sources} updated={site.updatedLabel} />
          </div>
        </div>
      </Section>
      <Section tone="muted" label="Other tools">
        <h2 className="text-2xl">Other free tools</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {tools
            .filter((x) => x.slug !== t.slug)
            .map((x) => (
              <li key={x.slug}>
                <Link href={`/tools/${x.slug}`} className="chip transition hover:border-line-strong hover:text-ink">
                  {x.name}
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
        </ul>
      </Section>
      <ClientPanel />
    </>
  );
}
