import { sources } from './content';
import { addOns, type CountryKey } from './packages';

const definitions = [
  {
    "slug": "catch-up-bookkeeping",
    "name": "Catch-up bookkeeping",
    "fee": "Catch-up bookkeeping",
    "title": "Catch-Up Bookkeeping Services | Ireland & UK",
    "description": "Behind on your books? Get help sorting overdue transactions, bank reconciliations and missing records in Ireland or the UK. See published hourly fees.",
    "headline": "Get your bookkeeping *back on track*",
    "answer": "If your records are several months behind, we can review the backlog, reconcile accounts and agree a catch-up scope before work begins. You can request catch-up work without committing to a monthly package.",
    "sections": [
      [
        "What we can help with",
        "We review bank and card activity, sales, supplier bills, payment processor statements and missing documents. We check whether transactions are duplicated, unmatched or wrongly allocated before agreeing the correction work."
      ],
      [
        "How we estimate the work",
        "The number of months alone does not determine the effort. We look at the volume of transactions, number of accounts, records already entered and the completeness of receipts. We confirm an estimate, any exclusions and what needs to happen first."
      ],
      [
        "What to prepare",
        "Provide statements from the last reconciled date, access to the accounting software if available, invoices, receipts and a list of upcoming filing dates. Never send passwords or personal financial documents through an unsecured message."
      ]
    ],
    "faq": [
      [
        "Can I request just a one-off catch-up?",
        "Yes. Tell us the period and work required; we will agree the scope and fee."
      ],
      [
        "Can you work with my existing software?",
        "Tell us what you use so we can agree access and the best way to review your records."
      ],
      [
        "What if I have missing receipts?",
        "We identify gaps and discuss what evidence is available before making adjustments."
      ],
      [
        "Does the hourly rate establish a total quote?",
        "No. The final scope and estimated hours depend on your records."
      ]
    ],
    "links": [
      [
        "/guides/behind-on-bookkeeping",
        "Behind on bookkeeping: what to do"
      ],
      [
        "/tools/catch-up-bookkeeping-estimator",
        "Estimate catch-up bookkeeping fees"
      ],
      [
        "/bookkeeping",
        "Ongoing bookkeeping"
      ]
    ],
    "sources": [
      "ieRecords",
      "ukRecords"
    ]
  },
  {
    "slug": "historical-accounts",
    "name": "Historical company accounts",
    "fee": "Historical accounts",
    "title": "Historical Company Accounts | Ireland & UK",
    "description": "Get help with outstanding annual accounts in Ireland or the UK. Understand what records are needed, how we scope older periods and published starting fees.",
    "headline": "Outstanding company accounts? *Start here*",
    "answer": "If one or more previous financial years remain incomplete, we can review the records and agree the work needed for historical company accounts. Our starting fee is per financial year, with separate scope agreed for any bookkeeping, tax returns or other filings required.",
    "sections": [
      [
        "Start with the oldest unresolved period",
        "A prior-year closing balance becomes the next year's opening balance, so we work out which periods are incomplete before preparing accounts. We need previous filed accounts, trial balances and the company’s current filing position."
      ],
      [
        "Ireland and the UK",
        "In Ireland the financial statements, CRO annual return and Revenue tax return are separate obligations. In the UK, Companies House accounts and the HMRC company tax return are also separate. We identify the outstanding work and agree who will handle each filing."
      ],
      [
        "What affects the quote",
        "Missing bookkeeping, incomplete opening balances, complex assets or several financial years can affect the scope. Tell us about any notices or deadlines as early as possible; penalties and registry charges are different from accounting fees."
      ]
    ],
    "faq": [
      [
        "Can you prepare multiple years of accounts?",
        "Tell us which periods are outstanding and we can review them in order."
      ],
      [
        "Is filing the accounts the same as submitting the company tax return?",
        "No. We agree the work for each outstanding obligation."
      ],
      [
        "Do you guarantee that penalties will be removed?",
        "No. We can review the relevant notices and next steps, but authorities make those decisions."
      ],
      [
        "Can I keep my existing accountant?",
        "We can discuss a defined one-off assignment and agree how records are shared."
      ]
    ],
    "links": [
      [
        "/accounts",
        "Year-end accounts"
      ],
      [
        "/guides/irish-company-filing-deadlines",
        "Irish company filing deadlines"
      ],
      [
        "/tools/filing-deadlines",
        "Company deadline finder"
      ]
    ],
    "sources": [
      "ieB1",
      "ieCT1",
      "ukAccounts",
      "ukCT600"
    ]
  },
  {
    "slug": "vat-registration",
    "name": "VAT registration support",
    "fee": "VAT or payroll tax registration",
    "title": "VAT Registration Service | Ireland & UK",
    "description": "Get practical VAT registration support for your small business in Ireland or the UK. Understand eligibility, records and our published registration fee.",
    "headline": "Need to *register for VAT*?",
    "answer": "We help businesses review whether VAT registration is required or appropriate, gather the information needed and prepare the registration in the agreed scope. Eligibility, effective dates and the treatment of cross-border sales depend on the business.",
    "sections": [
      [
        "Review the registration position",
        "We ask where the business is established, what it sells, its turnover and customers, and whether it already has a registration elsewhere. A voluntary application is not automatically suitable, especially where customers are consumers."
      ],
      [
        "Prepare the application",
        "Irish business registrations are handled through Revenue; UK registrations are handled through HMRC. We agree which information and supporting records are required and what authority you need to provide."
      ],
      [
        "After registration",
        "Agree invoicing procedures, the effective date, bookkeeping categories and reporting responsibilities. Registration is a separate task from ongoing returns. We can discuss ongoing support if needed."
      ]
    ],
    "faq": [
      [
        "Is the registration fee per registration?",
        "Yes. The published service fee is for each VAT or payroll tax registration."
      ],
      [
        "Can you tell me if I need to register?",
        "We can review your circumstances and the relevant rules. Use the threshold checker for a preliminary indication."
      ],
      [
        "Do you guarantee approval or a date?",
        "No. Revenue or HMRC decides the application and may ask for further evidence."
      ],
      [
        "Can I request registration only?",
        "Yes. We will agree the scope and advise what ongoing work may be needed."
      ]
    ],
    "links": [
      [
        "/tools/vat-threshold-checker",
        "VAT threshold checker"
      ],
      [
        "/guides/vat-registration-thresholds",
        "Ireland and UK VAT thresholds"
      ],
      [
        "/tax",
        "Tax and compliance support"
      ]
    ],
    "sources": [
      "ieVATRegistration",
      "ieVAT",
      "ukVAT"
    ]
  },
  {
    "slug": "historical-vat-returns",
    "name": "Historical VAT returns",
    "fee": "Historical VAT returns",
    "title": "Late VAT Return Help | Ireland & UK",
    "description": "Need help with overdue VAT returns? We review records, identify outstanding periods and agree the work needed for Irish or UK returns. See starting fees.",
    "headline": "Get overdue VAT returns *under review*",
    "answer": "If a VAT return is late or missing, we can review the periods involved, check the records available and agree the work required. Previous returns, amendments and unpaid liabilities can need different treatment, so we confirm the scope before starting.",
    "sections": [
      [
        "Identify the affected periods",
        "Check Revenue Online Service or your HMRC VAT account for required returns and any notices. Share the periods, registration details and last submitted return. Filing obligations can remain even when there is no payment due."
      ],
      [
        "Review the underlying records",
        "Gather sales and purchase invoices, credits, bank activity and payment processor reports. We check the completeness of the records and identify any transactions or cross-border sales needing further review."
      ],
      [
        "Separate preparation from payment",
        "Our service fee relates to the agreed accounting work. Any liability, interest, penalties or payment arrangement with the authority is a separate matter. We discuss missing documentation and whether further assistance is required."
      ]
    ],
    "faq": [
      [
        "Can you help if there are several missing periods?",
        "Yes, subject to review. We establish the periods, records and scope first."
      ],
      [
        "What if I already submitted a return with an error?",
        "Tell us what was reported and what you have found; corrections differ from missing returns."
      ],
      [
        "Will paying for this service clear my VAT liability?",
        "No. Tax liabilities and payments to the authority are separate."
      ],
      [
        "Can I get ongoing VAT return support afterwards?",
        "Yes. We can discuss a suitable package after reviewing your business."
      ]
    ],
    "links": [
      [
        "/services/catch-up-bookkeeping",
        "Catch-up bookkeeping"
      ],
      [
        "/guides/vat-registration-thresholds",
        "VAT registration guide"
      ],
      [
        "/tax",
        "Tax support"
      ]
    ],
    "sources": [
      "ieVATReturns",
      "ukVATReturns"
    ]
  },
  {
    "slug": "urgent-accounting",
    "name": "Urgent filing support",
    "fee": "Urgent filing (under 5 days)",
    "title": "Urgent Accounting & Filing Support | Ireland & UK",
    "description": "Facing a company accounts or tax filing deadline in under five days? Tell Shiel about the deadline and records so we can check scope and availability.",
    "headline": "A filing deadline *less than five days away*?",
    "answer": "If a deadline is approaching within five days, tell us the filing, date and current state of your records. Urgent work is subject to review and availability; we cannot guarantee completion or that a penalty will be avoided.",
    "sections": [
      [
        "Send the deadline and jurisdiction",
        "Tell us the legal entity, whether the filing is with the CRO, Revenue, Companies House or HMRC, and the actual date shown in your notice or account. Different obligations can fall on different dates."
      ],
      [
        "Check what is ready",
        "Provide the latest accounts, reconciled transaction records, prior returns and any authority or access needed. If essential information is missing, we may be unable to complete work within the requested timeframe."
      ],
      [
        "Confirm a realistic plan",
        "We assess feasibility and agree the work and fee in writing, including any underlying accounting work required. An urgent filing fee is not a guarantee of acceptance or a replacement for statutory filing fees."
      ]
    ],
    "faq": [
      [
        "Is the urgent filing fee a complete quote?",
        "No. We confirm the underlying work, scope and urgent fee before proceeding."
      ],
      [
        "Can you promise to meet my deadline?",
        "No. This depends on availability, complete records and the filing requirements."
      ],
      [
        "What if my deadline has already passed?",
        "Share any notices and the outstanding work so we can discuss the next steps."
      ],
      [
        "Can you file without my approval?",
        "We agree the relevant authorisation and approval process before filing."
      ]
    ],
    "links": [
      [
        "/tools/filing-deadlines",
        "Check company filing dates"
      ],
      [
        "/services/historical-accounts",
        "Historical company accounts"
      ],
      [
        "/services/historical-vat-returns",
        "Late VAT return help"
      ]
    ],
    "sources": [
      "ieB1",
      "ukAccounts",
      "ukCT600",
      "ieVATReturns",
      "ukVATReturns"
    ]
  },
  {
    "slug": "company-strike-off",
    "name": "Voluntary strike-off support",
    "fee": "Voluntary strike-off support",
    "title": "Company Strike-Off Support | Ireland & UK",
    "description": "Closing an Irish or UK limited company? Get help preparing accounts, tax and paperwork for voluntary strike-off. Directors make the application.",
    "headline": "Closing your company? *Prepare for strike-off*",
    "answer": "Voluntary strike-off may be an option for a company that has ceased trading and meets the relevant conditions. We support the accounts, tax and paperwork within the agreed scope; the directors make the strike-off application.",
    "sections": [
      [
        "Check whether strike-off is suitable",
        "In Ireland, the CRO sets eligibility conditions for voluntary strike-off. In the UK, Companies House imposes conditions including restrictions on recent trading. Strike-off is not a substitute for insolvency procedures; get appropriate specialist advice if the company has unresolved debts."
      ],
      [
        "Resolve the accounts and tax position",
        "Review remaining assets, liabilities, tax returns, accounts and registry obligations. The applicable closure or deregistration steps depend on the company’s circumstances. We identify the accounting tasks and any matters that need a separate adviser."
      ],
      [
        "Directors remain responsible",
        "The directors assess eligibility and make the formal application (H15 in Ireland or DS01 in the UK). Registry fees, third-party costs and any outstanding accounting work are separate from our support fee unless specifically agreed."
      ]
    ],
    "faq": [
      [
        "Do you make the strike-off application?",
        "No. We assist with accounts, tax and paperwork; the directors make the application."
      ],
      [
        "Can a company with debts simply be struck off?",
        "Strike-off is subject to eligibility conditions. Unresolved debts or insolvency require appropriate specialist advice."
      ],
      [
        "What happens to remaining assets?",
        "Resolve them appropriately before applying. Seek advice if you are unsure."
      ],
      [
        "Does the service guarantee dissolution?",
        "No. The registrar determines the outcome and objections can affect the process."
      ]
    ],
    "links": [
      [
        "/accounts",
        "Company accounts"
      ],
      [
        "/guides/dormant-company-ireland",
        "Dormant companies in Ireland"
      ],
      [
        "/guides/dormant-company-uk",
        "Dormant companies in the UK"
      ]
    ],
    "sources": [
      "ieStrikeOff",
      "ukStrikeOff"
    ]
  }
];
export const oneOffServices = definitions.map(s => ({ ...s, sources: s.sources.map(k => sources[k as keyof typeof sources]), faqs: s.faq.map(([q,a]) => ({q,a})) }));
export function feeFor(country: CountryKey, fee: string) {
  return addOns(country).flatMap(g => g.items).find(([name]) => name === fee)?.[1] ?? 'Quoted';
}
