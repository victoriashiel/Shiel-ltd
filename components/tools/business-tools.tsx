'use client';
import { useState } from 'react';
import Link from 'next/link';
import { trackEvent } from '@/lib/analytics';

const num = (v: string) => Math.min(1_000_000_000, Math.max(0, Number(v) || 0));
const money = (value: number, currency: string) => new Intl.NumberFormat('en-IE', {style: 'currency', currency, maximumFractionDigits: 2}).format(value);
const health = [
  'Bank and payment processor balances are reconciled regularly.',
  'Sales invoices, supplier bills, receipts and credits are recorded.',
  'Transfers, personal transactions and loan balances are reviewed.',
  'Unpaid invoices and supplier balances are reviewed each month.',
  'Upcoming tax, payroll and company filing dates are recorded.',
  'Supporting documents and access are organised securely.',
  'Someone reviews unusual transactions and unresolved differences.',
];
const scope = [
  'Annual company accounts and tax return',
  'Personal tax return where relevant',
  'Company registry filings and third-party fees',
  'Bookkeeping, transaction limits and additional bank feeds',
  'VAT returns, payroll and employee limits where relevant',
  'Software costs and payment processor reconciliation',
  'Historical or catch-up work and setup fees',
  'Response times, advisory work and notice arrangements',
];

function NumberField({label, value, set, max = 1_000_000_000}: {label:string; value:string; set:(v:string)=>void; max?:number}) {
  return <label className="grid gap-1 text-sm font-medium">{label}<input className="w-full rounded-xl border border-line bg-surface px-3 py-3 text-ink" type="number" min={0} max={max} step="any" value={value} onChange={e=>set(e.target.value)} onBlur={()=>set(String(Math.min(max,num(value))))} /></label>;
}
function Currency({value,set}:{value:string;set:(v:string)=>void}) {
  return <label className="grid gap-1 text-sm font-medium">Country and currency<select value={value} onChange={e=>set(e.target.value)} className="rounded-xl border border-line bg-surface px-3 py-3 text-ink"><option value="EUR">Ireland (EUR)</option><option value="GBP">United Kingdom (GBP)</option></select></label>;
}
function Panel({title,children}:{title:string;children:React.ReactNode}) {
  return <div className="card mx-auto max-w-3xl p-4 sm:p-8"><h2 className="text-xl font-display font-semibold">{title}</h2><div className="mt-5 grid gap-4">{children}</div></div>;
}
function Result({label,value,children}:{label:string;value:string;children?:React.ReactNode}) {
  return <div className="rounded-2xl bg-brand-pale/50 p-5 text-ink" aria-live="polite"><p className="text-sm font-semibold">{label}</p><p className="mt-2 text-3xl font-display font-semibold">{value}</p>{children}</div>;
}
function Action({slug,href,label}:{slug:string;href:string;label:string}) {
  return <Link href={href} onClick={()=>trackEvent('seo_tool_action',{tool_name:slug})} className="link-arrow inline-flex font-semibold">{label} →</Link>;
}
export function FeeComparison() {
  const [currency,setCurrency]=useState('EUR');
  const [current,setCurrent]=useState('250');
  const [currentExtra,setCurrentExtra]=useState('0');
  const [quote,setQuote]=useState('179');
  const [quoteExtra,setQuoteExtra]=useState('0');
  const [same,setSame]=useState(false);
  const a=num(current)*12+num(currentExtra), b=num(quote)*12+num(quoteExtra);
  return <Panel title="Compare two actual quotes"><p className="text-sm text-muted">Enter the monthly and annual one-off costs from both written quotes on the same tax basis. The initial values are illustrations, not recommendations.</p><Currency value={currency} set={setCurrency}/><div className="grid gap-4 sm:grid-cols-2"><NumberField label="Current monthly cost" value={current} set={setCurrent}/><NumberField label="Current additional annual cost" value={currentExtra} set={setCurrentExtra}/><NumberField label="Alternative monthly quote" value={quote} set={setQuote}/><NumberField label="Alternative additional annual cost" value={quoteExtra} set={setQuoteExtra}/></div><label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={same} onChange={e=>setSame(e.target.checked)} className="mt-1"/>I have checked that the two quotes cover equivalent work and limits.</label><Result label="Current annual total" value={money(a,currency)}><p className="mt-2 text-sm">Alternative annual total: {money(b,currency)}.</p><p className="mt-2 text-sm">{same ? 'Annual difference: ' + money(Math.abs(a-b),currency) + (a>b?' less for the alternative.':a<b?' more for the alternative.':' (equal totals).') : 'Compare scope first before deciding whether either quote offers better value.'}</p></Result><Action slug="accountant-fee-comparison" href="/packages" label="Build a Shiel quote"/><Link className="link-arrow" href="/tools/accountant-quote-checklist">Compare the scope of each quote →</Link></Panel>;
}
export function CatchUpEstimator({rates}:{rates:{EUR:number;GBP:number}}) {
  const [currency,setCurrency]=useState('EUR');
  const [months,setMonths]=useState('3');
  const [transactions,setTransactions]=useState('30');
  const [minutes,setMinutes]=useState('3');
  const [review,setReview]=useState('2');
  const hours=Math.min(120,num(months))*Math.min(100000,num(transactions))*Math.min(120,num(minutes))/60+num(review);
  const rate=currency==='GBP'?rates.GBP:rates.EUR;
  return <Panel title="Illustrative catch-up estimate"><p className="text-sm text-muted">Estimate time from your own assumptions, not a promise of how quickly we can process records. Enter your backlog and estimated review time.</p><Currency value={currency} set={setCurrency}/><div className="grid gap-4 sm:grid-cols-2"><NumberField label="Months to catch up" value={months} set={setMonths} max={120}/><NumberField label="Average transactions per month" value={transactions} set={setTransactions} max={100000}/><NumberField label="Estimated minutes per transaction" value={minutes} set={setMinutes} max={120}/><NumberField label="Additional review hours" value={review} set={setReview}/></div><Result label="Illustrative service fee" value={money(hours*rate,currency)}><p className="mt-2 text-sm">{hours.toFixed(1)} estimated hours × {money(rate,currency)} per hour. Historical accounts, separate filings and other work are not calculated. Confirm scope and quote details.</p></Result><Action slug="catch-up-bookkeeping-estimator" href="/services/catch-up-bookkeeping" label="Discuss the backlog"/></Panel>;
}
export function CashFlowCalculator() {
  const [currency,setCurrency]=useState('EUR');
  const [opening,setOpening]=useState('5000');
  const [income,setIncome]=useState('10000');
  const [cost,setCost]=useState('7000');
  const [receipts,setReceipts]=useState('4000');
  const [payments,setPayments]=useState('7000');
  const [otherIn,setOtherIn]=useState('0');
  const [otherOut,setOtherOut]=useState('0');
  const profit=num(income)-num(cost), movement=num(receipts)+num(otherIn)-num(payments)-num(otherOut);
  const closing=num(opening)+movement;
  return <Panel title="Profit and cash: one-period illustration"><Currency value={currency} set={setCurrency}/><NumberField label="Opening cash" value={opening} set={setOpening}/><div className="grid gap-4 sm:grid-cols-2"><NumberField label="Income earned" value={income} set={setIncome}/><NumberField label="Expenses incurred" value={cost} set={setCost}/><NumberField label="Customer receipts" value={receipts} set={setReceipts}/><NumberField label="Operating payments" value={payments} set={setPayments}/><NumberField label="Other cash received" value={otherIn} set={setOtherIn}/><NumberField label="Other cash paid (tax, loan principal, equipment etc.)" value={otherOut} set={setOtherOut}/></div><Result label="Illustrative closing cash" value={money(closing,currency)}><p className="mt-2 text-sm">Illustrative profit: {money(profit,currency)} · Net cash movement: {money(movement,currency)}.</p><p className="mt-2 text-sm">Closing cash = opening cash + receipts + other cash received − operating payments − other cash paid. Profit = income earned − expenses incurred. This is a simplified illustration, not statutory accounts or a cash forecast.</p>{closing<0&&<p className="mt-2 text-sm font-semibold">This scenario shows a cash shortfall. Review the assumptions and seek appropriate advice promptly.</p>}</Result><Action slug="profit-vs-cash-flow-calculator" href="/advisory" label="Explore cash flow and advisory support"/></Panel>;
}
export function BusinessChecklist({kind}:{kind:'health'|'quote'}) {
  const items=kind==='health'?health:scope;
  const [checked,setChecked]=useState<number[]>([]);
  const count=checked.length;
  const slug=kind==='health'?'accounting-health-check':'accountant-quote-checklist';
  function download() {
    trackEvent('seo_tool_action',{tool_name:slug});
    const text=items.map((item,i)=>(checked.includes(i)?'[x] ':'[ ] ')+item).join('\n');
    const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download='shiel-'+slug+'.txt';a.click();URL.revokeObjectURL(url);
  }
  return <Panel title={kind==='health'?'Check your accounting routine':'Compare your accountant’s quote'}><p className="text-sm text-muted">Tick each item you have confirmed. This is a self-check, not an audit or assurance of compliance. Entries remain in your browser tab and are not submitted.</p><div className="grid gap-2">{items.map((item,i)=><label key={item} className="flex items-start gap-3 rounded-xl border border-line p-3 text-sm"><input className="mt-1" type="checkbox" checked={checked.includes(i)} onChange={()=>setChecked(prev=>prev.includes(i)?prev.filter(x=>x!==i):[...prev,i])}/>{item}</label>)}</div><Result label="Items confirmed" value={count+' / '+items.length}><p className="mt-2 text-sm">{count===items.length?'All listed items are confirmed; review regularly and check any specific requirements.':'Review the unchecked items before making decisions.'}</p></Result><button type="button" className="rounded-xl border border-line bg-surface px-4 py-3 font-semibold" onClick={download}>Download checklist</button><Action slug={slug} href={kind==='health'?'/contact':'/tools/accountant-fee-comparison'} label={kind==='health'?'Discuss the gaps with us':'Compare annual costs'}/></Panel>;
}
