import type { Guide } from './guides';

const date = '2026-11-28';

export const operationalGuides: Guide[] = [
  {
    slug: 'shopify-payout-reconciliation',
    title: 'How to Reconcile Shopify Payouts | Bookkeeping Guide',
    description: 'Reconcile Shopify sales, refunds, fees and payouts with a clearing account and a worked example. Includes a month-end checklist for online sellers.',
    headline: 'How to reconcile *Shopify payouts*',
    answer: 'Record the gross sales, then account for refunds and fees before matching the net payout to your bank feed. A clearing account makes it easier to track money that Shopify still owes you at month-end.',
    published: date,
    updated: date,
    readMinutes: 5,
    topic: 'E-commerce',
    tool: { href: '/packages/ireland/ecommerce#price', label: 'Build an e-commerce quote' },
    body: [
      { type: 'h2', id: 'reports', text: 'Start with the payout report' },
      { type: 'p', text: 'Export the transactions behind each payout and keep the payout date, amount and reference. Pull bank activity for the same period and a few days either side so you can match payouts that land in the next month. If you also take PayPal or Stripe directly, work through each processor separately.' },
      { type: 'h2', id: 'worked-example', text: 'Match gross sales to the net deposit' },
      { type: 'p', text: 'Suppose one payout contains €1,250 in customer payments, €100 in refunds and €35 in processing fees. Assuming no other adjustments, €1,115 reaches the bank. The deposit clears the amount due from the processor. Booking €1,115 as a new sale would hide the fees and refunds, and could double count revenue already recorded from order data. The example shows payout movements before any separate accounting for VAT.' },
      { type: 'table', head: ['Payout movement', 'Amount'], rows: [['Customer payments', '€1,250'], ['Refunds', '−€100'], ['Processing fees', '−€35'], ['Bank deposit', '€1,115']] },
      { type: 'h2', id: 'month-end', text: 'Check outstanding payouts at month-end' },
      { type: 'ul', items: ['Match deposits to individual payout IDs and check the payout currency before matching.', 'List any expected deposits still in transit, including payouts that land the following month.', 'Check disputes, reserves and currency conversions separately if the clearing balance does not tie.', 'Keep the exports used for reconciliation so the next person can trace the differences.'] },
      { type: 'p', text: 'When opening a new sales channel, check which system will post the underlying sales and which will post settlements. Map both before switching on an integration so two apps do not import the same sale.' },
    ],
    faqs: [
      { q: 'Why is my Shopify payout smaller than my recorded sales?', a: 'A payout can include refunds, processing fees, disputes, reserves and transactions from different sale dates. Check the transactions attached to the payout.' },
      { q: 'What should I do if a payout lands next month?', a: 'Reconcile the matched deposit when it appears in the bank. At month-end, check that any amount still in the clearing account ties to unsettled transactions.' },
    ],
    sources: [{ label: 'Shopify Help Center — Viewing and exporting payout details', url: 'https://help.shopify.com/en/manual/payments/shopify-payments/payouts/view-details' }],
  },
  {
    slug: 'bookkeeping-handover-checklist',
    title: 'Bookkeeping Handover Checklist for Small Businesses',
    description: 'A practical checklist of accounting records, software access and open work to gather before handing your small-business bookkeeping to a new accountant.',
    headline: 'A bookkeeping *handover checklist*',
    answer: 'Agree a cut-off date, list which records are reconciled to that date, and identify who will handle any filings or payroll runs already in progress. Then gather exports and use named software invitations for access.',
    published: date,
    updated: date,
    readMinutes: 5,
    topic: 'Bookkeeping',
    tool: { href: '/guides/how-to-switch-accountant', label: 'Read the accountant switching guide' },
    body: [
      { type: 'h2', id: 'cut-off', text: 'Agree who owns each deadline' },
      { type: 'p', text: 'Make a list of jobs due around the agreed handover date, such as payroll, the next sales-tax return and year-end accounts. For each job, write down who prepares it, who approves it and who files it. Ask for copies of filings already submitted and flag anything prepared but awaiting approval.' },
      { type: 'h2', id: 'records', text: 'Gather the reports the next bookkeeper needs' },
      { type: 'ul', items: ['Trial balance and detailed ledger as of the agreed cut-off.', 'Bank and card statements, with the latest completed reconciliations.', 'Unpaid sales invoices and supplier bills, including disputes or credits.', 'Payroll summaries and a list of pending pay changes.', 'Fixed asset, loan and payment-processor schedules where they apply.'] },
      { type: 'h2', id: 'software', text: 'Transfer software access securely' },
      { type: 'p', text: 'Check who owns the accounting subscription, who can invite users and who controls bank feed connections. Invite the new accountant using their own login. If you are changing software, export reports and source files before an old licence expires. Keep a record of any historical transactions excluded from the migration.' },
      { type: 'h2', id: 'sign-off', text: 'Close the handover with an opening balance check' },
      { type: 'p', text: 'Compare opening balances in the new setup with the agreed closing reports. Start with bank balances, unpaid invoices, payroll amounts due and any suspense accounts. If the source reports disagree, record the gap and agree who will resolve it before posting adjustments.' },
    ],
    faqs: [
      { q: 'Do I have to wait until the financial year ends?', a: 'A handover can happen mid-year. Agree a cut-off and allocate any deadlines that straddle it in writing.' },
      { q: 'What if the previous books are behind?', a: 'Give the new accountant the latest date that reconciles and list what still needs doing. Ask for the scope of catch-up work before agreeing a fee.' },
    ],
    sources: [],
  },
];
