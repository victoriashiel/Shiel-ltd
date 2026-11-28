'use client';

import { useState } from 'react';

const input = 'mt-2 h-12 w-full rounded-xl border border-line bg-surface px-3 text-base tabular-nums';

export function HourlyComparison({ currency, monthly, startingAt }: { currency: string; monthly: number; startingAt: boolean }) {
  const [rate, setRate] = useState('75');
  const [hours, setHours] = useState('3');
  const hourly = Number(rate) * Number(hours);
  const valid = Number(rate) > 0 && Number(hours) > 0 && Number.isFinite(hourly);
  const money = (value: number) => currency + value.toLocaleString('en-IE', { maximumFractionDigits: 2 });

  return (
    <details className="acc mt-6 rounded-[var(--radius)] border border-line bg-surface">
      <summary className="cursor-pointer px-4 py-4 font-display font-semibold sm:px-5">Compare with an hourly accountant</summary>
      <div className="grid gap-4 border-t border-line p-4 sm:p-5">
        <p className="text-sm text-muted">Enter a rate you’ve been quoted and the hours you expect to use. The starting figures are examples.</p>
        <div className="grid grid-cols-2 gap-3">
          <label className="text-sm font-semibold">Hourly rate ({currency})
            <input className={input} type="number" min="0" step="0.01" inputMode="decimal" value={rate} onChange={(e) => setRate(e.target.value)} />
          </label>
          <label className="text-sm font-semibold">Hours per month
            <input className={input} type="number" min="0" step="0.25" inputMode="decimal" value={hours} onChange={(e) => setHours(e.target.value)} />
          </label>
        </div>
        <dl className="grid grid-cols-2 gap-3 rounded-xl bg-surface-2 p-4 text-sm" aria-live="polite">
          <div><dt>Hourly estimate</dt><dd className="mt-1 font-display text-lg font-bold">{valid ? money(hourly) : '—'} / month</dd></div>
          <div><dt>Your Shiel selection</dt><dd className="mt-1 font-display text-lg font-bold">{startingAt && 'From '}{money(monthly)} / month</dd></div>
        </dl>
        <p className="text-sm text-muted">Use the same tax basis and compare what’s included, especially filings, software, questions between deadlines and one-off fees.</p>
      </div>
    </details>
  );
}
