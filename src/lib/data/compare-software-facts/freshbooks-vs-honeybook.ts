// FreshBooks vs HoneyBook (/compare/freshbooks-vs-honeybook), checked Dec 31, 2026.
//
// The page priced FreshBooks from $15 (Lite is $23) and HoneyBook's middle plan at $65 (it is $59
// billed monthly), gave HoneyBook a 7-day trial (it is 30 days), and said FreshBooks plugs into
// QuickBooks, Xero and Wave and has no e-signatures (it is accounting software itself, and has
// e-signatures from Plus). "100+ reports", "50+ templates", "72% of creatives" had no source.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const FB_PRICING = "https://www.freshbooks.com/pricing";
const FB_MOBILE = "https://www.freshbooks.com/mobile-apps";
const FB_CURRENCY = "https://support.freshbooks.com/hc/en-us/articles/217212017-How-do-I-change-my-client-s-currency-and-language";
const HB_PRICING = "https://www.honeybook.com/pricing";
const HB_FEES = "https://www.honeybook.com/blog/honeybook-payment-fees";
const HB_MOBILE = "https://help.honeybook.com/en/articles/2673568-honeybook-on-mobile-key-features-for-small-business-owners";
const HB_CASH =
  "https://help.honeybook.com/en/articles/12293332-honeybook-cash-flow-and-project-profit-smarter-business-insights";

export const FRESHBOOKS_VS_HONEYBOOK: Record<string, CompareContentOverride> = {
  "freshbooks-vs-honeybook": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaTitle: "FreshBooks vs HoneyBook: Bookkeeping or Client Work?",
    metaDescription:
      "FreshBooks keeps your books. HoneyBook runs client work, from inquiry to signed contract. Compare prices, plans, payment fees and phone apps.",
    shortAnswer:
      "They do different jobs. FreshBooks is accounting software: invoices, expenses, time tracking and reports. HoneyBook is for running client work: inquiries, proposals, contracts, projects and payments. Paid month to month at regular US prices, FreshBooks starts at $23 and HoneyBook at $36. HoneyBook costs less if you pay for a year.",
    verdict:
      "Choose FreshBooks if the job is bookkeeping: tracking hours and expenses, sending invoices and giving your accountant proper reports. Choose HoneyBook if the job is winning and running client projects, with proposals, contracts and a client page on every plan. If you pick HoneyBook and also need full books, its Essentials and Premium plans connect to QuickBooks Online.",
    quickAnswerTldr:
      "FreshBooks is for keeping the books. HoneyBook is for taking a client from first inquiry to signed contract and payment.",
    quickAnswerKeyFact:
      "Regular US prices paid month to month: FreshBooks Lite is $23 for up to five billable clients, and HoneyBook Starter is $36 with no limit on clients.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "FreshBooks has the fuller accounting. HoneyBook has proposals, contracts and a client page on every plan.",

    keyDifferences: {
      "Primary Use Case": {
        entityAValue: "Bookkeeping: invoices, expenses, time tracking and reports",
        entityBValue: "Client work: inquiries, proposals, contracts, projects and payments",
        winner: "tie",
      },
      "Starting Price (2025)": {
        label: "Starting Price",
        entityAValue: "$23 a month (Lite, up to 5 billable clients)",
        entityBValue: "$36 a month (Starter, unlimited clients), less if billed yearly",
        winner: "a",
      },
      "Target Industry": {
        entityAValue: "Freelancers and service businesses that bill by the hour or project",
        entityBValue: "Independent businesses that book clients, such as photographers, planners and designers",
        winner: "tie",
      },
      "Built-in Proposal Templates": {
        label: "Proposals and Contracts",
        entityAValue: "Proposals and e-signatures, from the Plus plan",
        entityBValue: "Proposals, contracts and reusable templates, on every plan",
        winner: "b",
      },
      "Client Portal": {
        entityAValue: "Client account portal, from the Plus plan",
        entityBValue: "A page with each client's files and project details, on every plan",
        winner: "b",
      },
      "Financial Reporting Capabilities": {
        entityAValue: "Reports for tax time on Lite; double-entry accounting reports from Plus",
        entityBValue: "Basic, standard or advanced reports by plan, with cash flow and profit by project",
        winner: "a",
      },
      "Accounting Software Integration": {
        label: "Accounting",
        entityAValue: "Built in; bank reconciliation and accountant access from Plus",
        entityBValue: "Expense tracking, and a link to QuickBooks Online from Essentials",
        winner: "a",
      },
    },

    keepAttributeSlugs: [
      "starting-monthly-price",
      "mid-tier-plan-price",
      "client-portal-features",
      "direct-accounting-integrations",
      "free-trial-available",
      "mobile-app-for-client-interaction",
    ],
    attributeNames: {
      "client-portal-features": "Client Limit",
      "direct-accounting-integrations": "Extra Team Members",
      "mobile-app-for-client-interaction": "Needs a Computer",
    },
    attributeUnits: {
      "starting-monthly-price": null,
      "mid-tier-plan-price": null,
      "client-portal-features": null,
      "direct-accounting-integrations": null,
      "free-trial-available": null,
    },
    attributes: {
      "starting-monthly-price": {
        FreshBooks: { valueText: "$23 (Lite), regular price", valueNumber: 23, winner: true },
        HoneyBook: { valueText: "$36 (Starter), paid month to month", valueNumber: 36, winner: false },
      },
      "mid-tier-plan-price": {
        FreshBooks: { valueText: "$43 a month (Plus), regular price", valueNumber: 43, winner: true },
        HoneyBook: { valueText: "$59 a month (Essentials), paid month to month", valueNumber: 59, winner: false },
      },
      "client-portal-features": {
        FreshBooks: { valueText: "5 billable clients on Lite, 50 on Plus, no limit on Premium", winner: false },
        HoneyBook: { valueText: "No limit on clients or projects on any plan", winner: true },
      },
      "direct-accounting-integrations": {
        FreshBooks: { valueText: "$11 a month each, on any plan", valueNumber: null, winner: false },
        HoneyBook: { valueText: "Up to 2 on Essentials, unlimited on Premium", valueNumber: null, winner: false },
      },
      "free-trial-available": {
        FreshBooks: { valueText: "30 days, no card needed", valueNumber: 30, winner: false },
        HoneyBook: { valueText: "30 days, no card needed", valueNumber: 30, winner: false },
      },
      "mobile-app-for-client-interaction": {
        FreshBooks: { valueText: "Reports", winner: false },
        HoneyBook: { valueText: "Refunds, lead forms, bookkeeping and company settings", winner: false },
      },
    },

    entityText: {
      FreshBooks: {
        shortDesc: "Online accounting software for freelancers and small service businesses, built around invoices.",
        bestFor: "Freelancers and service businesses that need invoices, tracked hours and books an accountant can use.",
      },
      HoneyBook: {
        shortDesc: "A tool for running client work, from the first inquiry to the contract and the last payment.",
        bestFor: "Photographers, planners, designers and others who win work with proposals and contracts.",
      },
    },
    prosCons: {
      FreshBooks: {
        "100+ customizable financial reports (P&L, balance sheets, tax summaries)":
          "Real accounting: double-entry reports, bank reconciliation and access for an accountant from Plus",
        "Integrates with QuickBooks Online, Xero, Wave, and other major accounting platforms":
          "Time tracking on every plan, with unbilled hours shown on the dashboard",
        "Multi-currency invoicing and automatic currency conversion for international clients":
          "You can set a different currency for each client you invoice",
        "Automated expense tracking with receipt capture via mobile app":
          "The phone app reads the merchant, total and tax from a photo of a receipt",
        "Starting price of $15/month makes it accessible to solo freelancers":
          "Lower regular price: Lite is $23 a month and Plus $43",
        "Weak client portal and proposal features compared to dedicated CRM platforms":
          "Proposals, e-signatures and the client portal need Plus or higher",
        "Steeper learning curve for users unfamiliar with accounting terminology":
          "Lite stops at five billable clients, and archived clients count",
      },
      HoneyBook: {
        "50+ pre-built proposal and contract templates tailored for creative industries":
          "Proposals, contracts and unlimited templates of your own on every plan",
        "Full-featured client portal with e-signatures, questionnaires, galleries, and in-app messaging":
          "A client portal on every plan, with files and project details in one place",
        "Seamless proposal-to-payment workflow with built-in payments and approval processes":
          "Proposal, contract, invoice and payment are handled in the same project",
        "Workflow automation including automatic follow-ups and reminders":
          "Automations and a scheduler for booking meetings, from the Essentials plan",
        "Mobile app for on-the-go client communication and project management":
          "The phone app covers messages, projects, tasks and new inquiries",
        "Basic accounting and financial reporting features; requires external accounting software integration":
          "Made for client work rather than full bookkeeping; the QuickBooks Online link starts on Essentials",
        "Higher entry price at $29/month compared to FreshBooks' $15/month":
          "Higher regular price: $36 a month for Starter and $59 for Essentials, paid month to month",
      },
    },

    faqAnswers: {
      "Which platform is better for creative professionals like photographers?":
        "HoneyBook is the closer fit if you book clients with a proposal and a contract. Both come with every plan, along with a client portal and unlimited projects. FreshBooks suits a creative business whose main need is invoicing, expenses and hours. It has proposals and e-signatures too, from the Plus plan.",
      "Which has better accounting capabilities?":
        "FreshBooks, because it is accounting software. Every plan has invoices, expenses, time tracking and reports for tax time. Plus adds double-entry accounting reports, bank reconciliation and access for your accountant. HoneyBook tracks expenses and shows cash flow and profit by project, and links to QuickBooks Online from its Essentials plan.",
      "Can I use HoneyBook without separate accounting software?":
        "You can for the basics. HoneyBook sends invoices, takes payments, tracks expenses and shows your cash flow and the profit on each project. If you or your accountant want double-entry books, connect QuickBooks Online, which needs Essentials or Premium, or use accounting software such as FreshBooks.",
      "Which is more affordable?":
        "FreshBooks at regular prices paid month to month: $23 against $36 for the first plan, and $43 against $59 for the next. Watch the limits, though. FreshBooks Lite allows five billable clients and charges $11 a month for each extra team member. HoneyBook has no client limit and lowers the monthly price if you pay for a year. Payment fees are close: a Visa or Mastercard payment that the client enters online costs 2.9% plus $0.30 at FreshBooks and 2.9% plus $0.25 at HoneyBook, and a bank transfer costs 1% and 1.5%. Both were advertising discounts in late December 2026, so check today's price.",
      "Do both platforms offer e-signatures and contract management?":
        "HoneyBook has contracts that clients sign online on every plan. FreshBooks has proposals and e-signatures from the Plus plan, $43 a month at the regular price. If signed contracts are a regular part of your work, HoneyBook gives them more room.",
    },

    sources: [
      { claim: "FreshBooks: Lite $23, Plus $43, Premium $70 a month; client limits; $11 per team member; what each plan has", url: FB_PRICING },
      { claim: "FreshBooks Payments: cards 2.9% + $0.30, ACH 1%; 30-day trial without a card", url: FB_PRICING },
      { claim: "FreshBooks app: receipt photos; reports only on a computer", url: FB_MOBILE },
      { claim: "FreshBooks: a currency for each client", url: FB_CURRENCY },
      { claim: "HoneyBook: what each plan includes, team members, 30-day trial without a card", url: HB_PRICING },
      { claim: "HoneyBook: $36, $59 and $129 a month billed monthly; card fee 2.9% + $0.25, ACH 1.5%", url: HB_FEES },
      { claim: "HoneyBook app: what it does and what needs a computer", url: HB_MOBILE },
      { claim: "HoneyBook: cash flow and profit by project", url: HB_CASH },
    ],
    retiredClaims: [
      "$15",
      "$25",
      "$65",
      "7-day",
      "7 days",
      "100+",
      "50+",
      "72%",
      "68%",
      "DocuSign",
      "2025",
      "does not offer e-signatures",
    ],
  },
};
