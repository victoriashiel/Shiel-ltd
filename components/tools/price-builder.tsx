'use client';

import Link from 'next/link';
import { AnimatePresence, m } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Info, Minus, Plus, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { HourlyComparison } from '@/components/tools/hourly-comparison';
import { AnimatedNumber } from '@/components/ui/animated-number';
import { WhatsAppIcon } from '@/components/ui/primitives';
import { Segmented } from '@/components/ui/segmented';
import { trackEvent } from '@/lib/analytics';
import { site, whatsappLink } from '@/lib/site';

export type BuilderPlan = { name: string; short: string; strap: string; price: number; oneOff: boolean; popular: boolean; features: string[]; details: string[]; limits: string; limitsLabel: string };
export type BuilderData = {
  countries: { key: string; label: string; symbol: string; note: string; bespoke: number }[];
  segments: { key: string; label: string }[];
  plans: Record<string, Record<string, { intro: string; plans: BuilderPlan[] }>>;
  core: Record<string, string[]>;
  definition: string;
  otherWork: Record<string, string[]>;
};
type Extra = { id: string; label: string; unit: string; price: number; from?: boolean; max: number; segments?: string[] };
type Question = { text: string; options: { label: string; tier: number }[] };

const enquiryHref = (country: string, plan: string) => `/contact?country=${country}&plan=${encodeURIComponent(plan)}`;

// Short questions that point to a plan. Each answer carries a tier: the plan index it needs,
// or 9 when the volumes are above the published plans.
const stage: Question = { text: 'Where are you in the journey?', options: [{ label: 'Not trading yet', tier: -1 }, { label: 'Just starting', tier: 0 }, { label: 'Already trading', tier: 0 }] };
const questions: Record<string, Question[]> = {
  'limited-company': [
    stage,
    { text: 'Bank transactions a month', options: [{ label: 'Up to 30', tier: 1 }, { label: '31–60', tier: 2 }, { label: '61–120', tier: 3 }, { label: '120+', tier: 9 }] },
    { text: 'People on payroll, directors included', options: [{ label: '0–2', tier: 1 }, { label: '3–6', tier: 2 }, { label: '7–15', tier: 3 }, { label: '15+', tier: 9 }] },
  ],
  'sole-trader': [
    stage,
    { text: 'Transactions a month', options: [{ label: 'Up to 20', tier: 0 }, { label: '21–60', tier: 1 }, { label: '61–150', tier: 2 }, { label: '150+', tier: 9 }] },
    { text: 'Yearly turnover', options: [{ label: 'Up to 80k', tier: 0 }, { label: '80k–200k', tier: 1 }, { label: '200k–500k', tier: 2 }, { label: '500k+', tier: 9 }] },
  ],
  contractor: [
    stage,
    { text: 'Clients or contracts at once', options: [{ label: 'One', tier: 0 }, { label: '2 or 3', tier: 1 }, { label: 'More than 3', tier: 2 }] },
    { text: 'Transactions a month', options: [{ label: 'Up to 15', tier: 0 }, { label: 'More than 15', tier: 1 }] },
  ],
  ecommerce: [
    stage,
    { text: 'Accounting transactions a month', options: [{ label: 'Up to 50', tier: 0 }, { label: '51–100', tier: 1 }, { label: '101–200', tier: 2 }, { label: '200+', tier: 9 }] },
    { text: 'Sales channels', options: [{ label: 'One', tier: 0 }, { label: 'Two or more', tier: 1 }] },
  ],
};

const noop = () => () => {};
const stages = ['Plan', 'Add-ons', 'Review'] as const;
const draftKey = 'shiel-quote-v1';
type Draft = { country: string; segment: string; plan: string; counts: Record<string, number>; setup: boolean; requests: string[]; step: number };

function readDraft(key: string): Partial<Draft> | null {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? 'null') as unknown;
    return value && typeof value === 'object' ? value as Partial<Draft> : null;
  } catch { return null; }
}

const popularIndex = (plans: BuilderPlan[]) => Math.max(0, plans.findIndex((p) => p.popular));

// Country, how you trade, a plan and any extras, with a running monthly total.
export function PriceBuilder({ data, extras, initialCountry, initialSegment, syncUrl }: { data: BuilderData; extras: Extra[]; initialCountry: string; initialSegment: string; syncUrl: boolean }) {
  const [country, setCountry] = useState(initialCountry);
  const [seg, setSeg] = useState(initialSegment);
  const [pick, setPick] = useState(() => popularIndex(data.plans[initialCountry][initialSegment].plans.filter((p) => !p.oneOff)));
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [setupOn, setSetupOn] = useState(false);
  const [requests, setRequests] = useState<string[]>([]);
  const [step, setStep] = useState(0);
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState(false);
  const stepTitle = useRef<HTMLHeadingElement>(null);
  const planRail = useRef<HTMLDivElement>(null);
  const restoredKey = useRef<string | null>(null);
  const interacted = useRef(false);
  // Links to /packages#finder arrive with the questions already open.
  const fromFinderLink = useSyncExternalStore(noop, () => window.location.hash === '#finder', () => false);
  const [helpToggle, setHelp] = useState<boolean | null>(null);
  const help = helpToggle ?? fromFinderLink;
  const [answers, setAnswers] = useState<(number | undefined)[]>([]);
  const [more, setMore] = useState(false);
  const [tip, setTip] = useState(false);

  const c = data.countries.find((x) => x.key === country)!;
  const block = data.plans[country][seg];
  const monthly = block.plans.filter((p) => !p.oneOff);
  const setup = block.plans.find((p) => p.oneOff);
  const plan = monthly[Math.min(pick, monthly.length - 1)];
  const available = extras.filter((x) => !x.segments || x.segments.includes(seg));
  const qs = questions[seg];

  // Volumes above the published plans point to a bespoke quote instead of a plan.
  const answered = qs.every((_, i) => answers[i] !== undefined);
  const tiers = answered ? qs.slice(1).map((q, i) => q.options[answers[i + 1]!].tier) : [];
  const bespoke = answered && Math.max(...tiers) >= 9;
  const recommended = answered && !bespoke ? (seg === 'limited-company' && answers[0] === 0 ? 0 : Math.min(Math.max(...tiers), monthly.length - 1)) : null;

  const lines = available.filter((x) => (counts[x.id] ?? 0) > 0).map((x) => ({ ...x, qty: counts[x.id], total: counts[x.id] * x.price }));
  const total = plan.price + lines.reduce((sum, l) => sum + l.total, 0);
  const fromTotal = lines.some((l) => l.from);
  const money = (n: number) => `${c.symbol}${n.toLocaleString('en-IE')}`;
  const quote = [
    `Accounting estimate for ${c.label} · ${data.segments.find((s) => s.key === seg)?.label}`,
    `${plan.name}: ${money(plan.price)}/month`,
    ...lines.map((l) => `${l.qty} × ${l.label}: ${l.from ? 'from ' : ''}${money(l.total)}/month`),
    `Monthly total: ${fromTotal ? 'from ' : ''}${money(total)}`,
    ...(setupOn && setup ? [`${setup.name}: ${money(setup.price)} one-off`] : []),
    ...(requests.length ? [`Also quote separately: ${requests.join(', ')}`] : []),
    c.note,
    'Please confirm the scope and price.',
  ].join('\n');
  const quoteHref = `/contact?${new URLSearchParams({ country, plan: plan.name, segment: seg, quote })}`;
  const storageKey = syncUrl ? `${draftKey}:${initialCountry}:${initialSegment}` : draftKey;
  const mailHref = `mailto:${site.email}?${new URLSearchParams({ subject: 'Accounting quote enquiry', body: `Hi Shiel, I’d like to discuss this estimate.\n\n${quote}` }).toString().replace(/\+/g, '%20')}`;

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active || restoredKey.current === storageKey) return;
      restoredKey.current = storageKey;
      if (interacted.current) { setReady(true); return; }
      const draft = readDraft(storageKey);
      const dc = data.countries.find((item) => item.key === draft?.country)?.key;
      const ds = data.segments.find((item) => item.key === draft?.segment)?.key;
      if (dc && ds) {
        const plans = data.plans[dc][ds].plans.filter((item) => !item.oneOff);
        const restored = plans.findIndex((item) => item.name === draft?.plan);
        setCountry(dc);
        setSeg(ds);
        setPick(restored >= 0 ? restored : popularIndex(plans));
        setSetupOn(draft?.setup === true);
        setRequests(Array.isArray(draft?.requests) ? data.otherWork[dc].filter((item) => draft.requests!.includes(item)) : []);
        setCounts(Object.fromEntries(extras.map((extra) => {
          const qty = draft?.counts?.[extra.id];
          return [extra.id, typeof qty === 'number' && Number.isInteger(qty) ? Math.max(0, Math.min(extra.max, qty)) : 0];
        })));
        if (window.location.hash !== '#finder' && (draft?.step === 1 || draft?.step === 2)) setStep(draft.step);
      }
      setReady(true);
    });
    return () => { active = false; };
  }, [data, extras, initialCountry, initialSegment, storageKey]);

  useEffect(() => {
    if (!ready) return;
    const draft: Draft = { country, segment: seg, plan: plan.name, counts, setup: setupOn, requests, step };
    queueMicrotask(() => {
      try {
        localStorage.setItem(storageKey, JSON.stringify(draft));
        setSaved(true);
      } catch { setSaved(false); }
    });
  }, [ready, country, seg, plan.name, counts, setupOn, requests, step, storageKey]);

  const navigate = (next: number) => {
    interacted.current = true;
    if (next === 2 && step !== 2) trackEvent('quote_review', {});
    setStep(next);
    requestAnimationFrame(() => {
      stepTitle.current?.focus({ preventScroll: true });
      stepTitle.current?.scrollIntoView({ block: 'start' });
    });
  };

  const reset = () => {
    choose(initialCountry, initialSegment);
    setPick(popularIndex(data.plans[initialCountry][initialSegment].plans.filter((item) => !item.oneOff)));
    setCounts({});
    setSetupOn(false);
    setRequests([]);
    setAnswers([]);
    navigate(0);
  };


  const choose = (nc: string, ns: string) => {
    interacted.current = true;
    if (nc !== country || ns !== seg) {
      setRequests([]);
      setCounts({});
      setSetupOn(false);
    }
    setCountry(nc);
    setSeg(ns);
    if (nc !== country || ns !== seg) {
      setPick(popularIndex(data.plans[nc][ns].plans.filter((p) => !p.oneOff)));
      setAnswers([]);
      setSetupOn(false);
    }

  };

  const selectPlan = (index: number, reveal = false) => {
    interacted.current = true;
    setPick(index);
    const rail = planRail.current;
    const card = rail?.children[index] as HTMLElement | undefined;
    if (reveal && rail && card && rail.scrollWidth > rail.clientWidth) {
      const left = card.getBoundingClientRect().left - rail.getBoundingClientRect().left + rail.scrollLeft;
      rail.scrollTo({ left, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
  };

  const answer = (qi: number, oi: number) => {
    interacted.current = true;
    const next = [...answers];
    next[qi] = oi;
    setAnswers(next);
    if (!qs.every((_, i) => next[i] !== undefined)) return;
    const t = qs.slice(1).map((q, i) => q.options[next[i + 1]!].tier);
    if (Math.max(...t) >= 9) return;
    const rec = seg === 'limited-company' && next[0] === 0 ? 0 : Math.min(Math.max(...t), monthly.length - 1);
    selectPlan(rec, true);
    setSetupOn(!!setup && next[0]! < 2);
  };

  const bump = (id: string, by: number, max: number) => setCounts((s) => ({ ...s, [id]: Math.min(max, Math.max(0, (s[id] ?? 0) + by)) }));

  return (
    <div id="finder" className="mx-auto w-full min-w-0 max-w-4xl scroll-mt-24">
      <div className="mb-6 rounded-[var(--radius)] border border-line bg-surface p-3 sm:p-4">
        <nav aria-label="Quote steps" className="grid grid-cols-3 gap-2">
          {stages.map((label, index) => (
            <button key={label} type="button" aria-current={step === index ? 'step' : undefined} onClick={() => navigate(index)} className={`min-h-11 rounded-xl px-2 text-sm font-semibold transition ${step === index ? 'bg-brand-pale text-brand-ink' : 'text-muted hover:bg-surface-2'}`}>
              <span className="mr-1 tabular-nums" aria-hidden="true">{index + 1}.</span> {label}
            </button>
          ))}
        </nav>
      </div>
      <h3 ref={stepTitle} tabIndex={-1} className="mb-5 scroll-mt-24 text-2xl outline-none sm:text-3xl">{['Choose your plan', 'Make it fit your business', 'Review your estimate'][step]}</h3>
      <div hidden={step !== 0} className="min-w-0">
        {/* 1. Where and how */}
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-2 [&>*]:min-w-0 [&>*]:w-fit [&>*]:max-w-full [&>*]:overscroll-x-contain [&>*:last-child]:max-sm:grid [&>*:last-child]:max-sm:w-full [&>*:last-child]:max-sm:grid-cols-2 [&>*:last-child]:max-sm:rounded-2xl [&>*:last-child>button]:max-sm:min-w-0 [&>*:last-child>button]:max-sm:whitespace-normal [&>*:last-child>button]:max-sm:px-2">
          <Segmented label="Country" value={country} onChange={(v) => choose(v, seg)} options={data.countries.map((x) => ({ value: x.key, label: x.label }))} />
          <Segmented label="How you trade" size="sm" value={seg} onChange={(v) => choose(country, v)} options={data.segments.map((x) => ({ value: x.key, label: x.label }))} />
        </div>

        {/* 2. Plan */}
        <div className="mt-6 flex items-center justify-between gap-4">
          <p className="font-display font-semibold">Choose a plan</p>
          <button type="button" onClick={() => setHelp(!help)} aria-expanded={help} className="inline-flex items-center gap-1.5 rounded-full bg-brand-pale px-3 py-1.5 text-sm font-semibold text-brand-ink transition active:scale-95">
            <Sparkles className="size-4" aria-hidden="true" />
            {help ? 'Hide questions' : 'Help me choose'}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {help && (
            <m.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
              <div className="mt-3 grid gap-4 rounded-[var(--radius)] border border-line bg-surface p-4 sm:p-5">
                {qs.map((q, qi) => (
                  <div key={`${seg}-${q.text}`}>
                    <p className="text-sm font-semibold">{q.text}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {q.options.map((o, oi) => {
                        const on = answers[qi] === oi;
                        return (
                          <button key={o.label} type="button" aria-pressed={on} onClick={() => answer(qi, oi)} className={`rounded-full border px-3 py-1.5 text-sm transition active:scale-95 ${on ? 'border-brand-bright bg-brand-bright text-white' : 'border-line bg-bg hover:border-line-strong'}`}>
                            {o.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
                <p className="text-sm text-muted" aria-live="polite">
                  {bespoke
                    ? `Your volumes sit above our published plans. Bespoke plans start from ${money(c.bespoke)} a month, quoted after a short conversation.`
                    : recommended !== null
                      ? `We have picked ${monthly[recommended].short} for you below.`
                      : 'Answer all three and we will pick the plan for you.'}
                </p>
              </div>
            </m.div>
          )}
        </AnimatePresence>

        <div className="mt-3 flex items-center justify-between gap-2 text-xs text-muted lg:hidden">
          <span>Swipe to compare plans</span>
          <div className="flex items-center gap-2">
            <button type="button" aria-label="Previous plan" disabled={pick <= 0} onClick={() => selectPlan(Math.max(0, pick - 1), true)} className="grid size-11 place-items-center rounded-full border border-line bg-surface disabled:opacity-30"><ArrowLeft className="size-4" aria-hidden="true" /></button>
            <span className="tabular-nums" aria-live="polite">{Math.min(pick, monthly.length - 1) + 1} / {monthly.length}</span>
            <button type="button" aria-label="Next plan" disabled={pick >= monthly.length - 1} onClick={() => selectPlan(Math.min(monthly.length - 1, pick + 1), true)} className="grid size-11 place-items-center rounded-full border border-line bg-surface disabled:opacity-30"><ArrowRight className="size-4" aria-hidden="true" /></button>
          </div>
        </div>
        <div role="radiogroup" aria-label="Plan" ref={planRail} className="mt-1 flex w-full min-w-0 max-w-full gap-3 overflow-x-auto overscroll-x-contain touch-auto snap-x snap-proximity motion-reduce:snap-none pb-3 pt-3 [-webkit-overflow-scrolling:touch] lg:mt-3 lg:grid lg:grid-cols-3 lg:overflow-visible">
          {monthly.map((p, i) => {
            const on = p === plan;
            return (
              <button
                key={`${country}-${seg}-${p.name}`}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => selectPlan(i, true)}
                className={`relative flex w-[min(82%,18rem)] shrink-0 snap-start min-w-0 flex-col rounded-[1.4rem] border p-4 text-left transition-colors duration-300 motion-safe:active:scale-[0.98] lg:w-auto ${
                  on ? 'band border-transparent shadow-lift' : 'border-line bg-surface hover:border-line-strong'
                }`}
              >
                {(recommended === i || p.popular) && (
                  <span className={`absolute -top-2.5 left-4 rounded-full px-2.5 py-0.5 text-xs font-bold ${recommended === i ? 'bg-brand-bright text-white' : 'bg-clay text-[#0b1718]'}`}>{recommended === i ? 'Recommended' : 'Most popular'}</span>
                )}
                <span className="flex items-center justify-between gap-2">
                  <span className="font-display text-lg font-semibold">{p.short}</span>
                  <span className={`grid size-5 place-items-center rounded-full border-2 ${on ? 'border-mint bg-mint text-[#0b1718]' : 'border-line-strong'}`} aria-hidden="true">
                    {on && <Check className="size-3" strokeWidth={3.5} />}
                  </span>
                </span>
                <span className="mt-2 font-display text-3xl font-bold tracking-tight">
                  {money(p.price)}
                  <span className={`text-sm font-medium ${on ? 'text-on-band-muted' : 'text-muted'}`}> / month</span>
                </span>
                <span className={`mt-1.5 text-sm ${on ? 'text-on-band/80' : 'text-muted'}`}>{p.strap}</span>
              </button>
            );
          })}
        </div>

        {/* What the chosen plan includes */}
        <div aria-live="polite" className="mt-4 rounded-[var(--radius)] border border-line bg-surface p-5">
            <ul className="grid gap-2 sm:grid-cols-2">
              {plan.features.map((f) => (
                <li key={f} className="flex gap-2.5 text-[0.95rem]">
                  <Check className="mt-1 size-4 shrink-0 text-brand-ink" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-sm">
              <span className="flex items-center gap-1.5">
                <span className="font-semibold">{plan.limitsLabel}:</span>
                <span className="text-muted">{plan.limits}</span>
                <button type="button" onClick={() => setTip((t) => !t)} aria-expanded={tip} aria-label="What counts as a transaction?" className="rounded-full p-0.5 text-muted hover:text-ink">
                  <Info className="size-4" aria-hidden="true" />
                </button>
              </span>
              <button type="button" onClick={() => setMore((o) => !o)} aria-expanded={more} className="ml-auto inline-flex items-center gap-1 font-semibold text-brand-ink">
                {more ? 'Show less' : 'Everything included'}
                <ChevronDown className={`size-4 transition-transform duration-300 ${more ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
            </div>
            <AnimatePresence initial={false}>
              {tip && (
                <m.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} role="note" className="mt-3 overflow-hidden rounded-xl bg-surface-2 p-3 text-xs text-ink-2">
                  {data.definition}
                </m.p>
              )}
              {more && (
                <m.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                  <ul className="mt-3 grid gap-1.5 text-sm text-muted sm:grid-cols-2">
                    {[...plan.details, ...(seg === 'limited-company' ? data.core[country] ?? [] : [])].map((d) => (
                      <li key={d} className="flex gap-2.5">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-current" aria-hidden="true" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </m.div>
              )}
            </AnimatePresence>
        </div>

      </div>
      <div hidden={step !== 1}>
        <p className="text-muted">Add only what you need. You can continue with the package on its own.</p>
        <ul className="mt-3 divide-y divide-line rounded-[var(--radius)] border border-line bg-surface">
          {setup && (
            <li className="flex flex-wrap items-center gap-3 px-4 py-3.5 sm:flex-nowrap sm:gap-4 sm:px-5">
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{setup.name}</span>
                <span className="block text-sm text-muted">One-off, {money(setup.price)}. For new businesses.</span>
              </span>
              <button type="button" role="switch" aria-checked={setupOn} aria-label={`Add ${setup.name}`} onClick={() => setSetupOn((v) => !v)} className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${setupOn ? 'bg-brand-bright' : 'bg-line-strong'}`}>
                <m.span layout transition={{ type: 'spring', stiffness: 500, damping: 32 }} className={`absolute top-1 size-5 rounded-full bg-white shadow ${setupOn ? 'right-1' : 'left-1'}`} />
              </button>
            </li>
          )}
          {available.map((x) => {
            const n = counts[x.id] ?? 0;
            return (
              <li key={x.id} className="flex items-center gap-4 px-4 py-3.5 sm:px-5">
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{x.label}</span>
                  <span className="block text-sm text-muted">
                    {x.from ? 'From ' : ''}
                    {money(x.price)} a month {x.unit}
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-1 rounded-full border border-line bg-bg p-1">
                  <button type="button" onClick={() => bump(x.id, -1, x.max)} disabled={n === 0} aria-label={`Remove one: ${x.label}`} className="grid size-11 place-items-center rounded-full transition hover:bg-surface-2 active:scale-90 disabled:opacity-30">
                    <Minus className="size-4" aria-hidden="true" />
                  </button>
                  <span className="w-6 text-center font-display font-semibold tabular-nums" aria-live="polite">
                    {n}
                  </span>
                  <button type="button" onClick={() => bump(x.id, 1, x.max)} disabled={n === x.max} aria-label={`Add one: ${x.label}`} className="grid size-11 place-items-center rounded-full transition hover:bg-surface-2 active:scale-90 disabled:opacity-30">
                    <Plus className="size-4" aria-hidden="true" />
                  </button>
                </span>
              </li>
            );
          })}
        </ul>
        <details className="acc mt-3 rounded-[var(--radius)] border border-line bg-surface">
          <summary className="cursor-pointer px-4 py-4 font-display font-semibold sm:px-5">Request other work{requests.length > 0 && ` (${requests.length} selected)`}</summary>
          <div className="border-t border-line px-4 py-3 sm:px-5">
            <p className="mb-2 text-sm text-muted">These requests go with your estimate for separate pricing.</p>
            <ul className="grid sm:grid-cols-2">
              {data.otherWork[country].map((item) => (
                <li key={item}>
                  <label className="flex min-h-11 cursor-pointer items-center gap-3 py-2 text-sm">
                    <input type="checkbox" className="size-4 shrink-0 accent-current" checked={requests.includes(item)} onChange={(event) => {
                      const checked = event.currentTarget.checked;
                      setRequests((current) => checked ? [...current, item] : current.filter((name) => name !== item));
                    }} />
                    {item}
                  </label>
                </li>
              ))}
            </ul>
          </div>
        </details>

      </div>

      {/* 4. Summary */}
      <div hidden={step !== 2}>
        <div className="band grain relative overflow-hidden rounded-[1.75rem] p-5 shadow-lift sm:p-7">
        <p className="text-sm text-on-band-muted">Your quote estimate</p>
        <p className="mt-1 font-display text-5xl font-bold tracking-tight text-white">
          {fromTotal && <span className="mr-1 text-lg font-medium text-on-band-muted">from</span>}
          {c.symbol}
          <AnimatedNumber value={total} />
          <span className="text-lg font-medium text-on-band-muted"> / month</span>
        </p>
        <ul className="mt-5 grid gap-2 border-t border-white/10 pt-5 text-sm">
          <li className="flex justify-between gap-4">
            <span className="text-on-band/85">{plan.name}</span>
            <span className="font-semibold">{money(plan.price)}</span>
          </li>
          <AnimatePresence initial={false}>
            {lines.map((l) => (
              <m.li key={l.id} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="flex justify-between gap-4 overflow-hidden">
                <span className="text-on-band/85">
                  {l.qty} × {l.label.toLowerCase()}
                </span>
                <span className="font-semibold">
                  {l.from ? 'from ' : ''}
                  {money(l.total)}
                </span>
              </m.li>
            ))}
            {setupOn && setup && (
              <m.li key="setup" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="flex justify-between gap-4 overflow-hidden border-t border-white/10 pt-2 text-on-band-muted">
                <span>{setup.name}, one-off</span>
                <span className="font-semibold text-white">{money(setup.price)}</span>
              </m.li>
            )}
          </AnimatePresence>
        </ul>
        {requests.length > 0 && <p className="mt-4 border-t border-white/10 pt-3 text-sm text-on-band-muted">To price separately: {requests.join(', ')}.</p>}
        <a data-contact-journey="quote" href={mailHref} className="btn btn-primary btn-block mt-6">
          Send quote by email
          <span className="btn-icon" aria-hidden="true">
            <ArrowRight className="size-4" />
          </span>
        </a>
        <a data-contact-journey="quote" href={whatsappLink(`Hi Shiel, I’d like to discuss this estimate.\n\n${quote}`)} target="_blank" rel="noopener" className="mt-3 inline-flex w-full items-center justify-center gap-2 text-sm font-semibold text-mint">
          <WhatsAppIcon className="size-4" />
          Send quote via WhatsApp
        </a>
        <Link href={quoteHref} className="mt-3 block text-center text-sm font-semibold text-mint underline-offset-2 hover:underline">Add contact details before sending</Link>
        <p className="mt-5 text-xs text-on-band-muted">{c.note} Fixed in writing before we start. 30 days’ notice, no lock-in.</p>
        <p className="mt-2 text-xs text-on-band-muted">
          Bigger or more complex? Bespoke plans from {money(c.bespoke)} a month.{' '}
          <Link href={enquiryHref(country, 'Bespoke plan')} className="font-semibold text-mint underline-offset-2 hover:underline">
            Get a quote
          </Link>
        </p>
      </div>

        <HourlyComparison key={country} currency={c.symbol} monthly={total} startingAt={fromTotal} setup={setupOn && setup ? setup.price : 0} />
      </div>

      <div className="relative z-10 mt-5 lg:sticky lg:z-30 rounded-[var(--radius)] border border-white/10 bg-[#0b1718] p-3 text-white shadow-lift lg:bottom-4">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {step > 0 && (
            <button type="button" aria-label={`Back to ${stages[step - 1]}`} onClick={() => navigate(step - 1)} className="grid size-11 shrink-0 place-items-center rounded-full border border-white/25 hover:bg-white/10">
              <ArrowLeft className="size-4" aria-hidden="true" />
            </button>
          )}
          <div className="min-w-0 flex-1 px-1" aria-live="polite" aria-atomic="true">
            <p className="font-display text-base font-bold sm:text-lg">{fromTotal ? 'From ' : ''}{money(total)} <span className="text-xs font-medium text-white/75">/ month</span></p>
            {setupOn && setup && <p className="text-xs text-white/75">+ {money(setup.price)} one-off</p>}
          </div>
          {step < 2 ? (
            <button type="button" onClick={() => navigate(step + 1)} className="btn btn-primary btn-sm min-h-11 max-sm:w-full sm:shrink-0">
              {step === 0 ? 'Choose add-ons' : 'Review quote'}<ArrowRight className="size-4" aria-hidden="true" />
            </button>
          ) : (
            <a data-contact-journey="quote" href={mailHref} className="btn btn-primary btn-sm min-h-11 shrink-0">Send quote<ArrowRight className="size-4" aria-hidden="true" /></a>
          )}
        </div>
      </div>
      <div className="mt-3 flex min-h-11 items-center justify-between gap-3 text-xs text-muted">
        <p>{saved ? 'Draft saved on this device' : 'Your quote estimate'}</p>
        <button type="button" onClick={reset} className="min-h-11 font-semibold underline underline-offset-4">Start over</button>
      </div>
    </div>
  );
}
