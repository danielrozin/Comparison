// QuickBooks vs Xero (/compare/quickbooks-vs-xero), checked Dec 31, 2026.
//
// The page said QuickBooks starts at $15 (Simple Start is $38) and Xero at $13 (Early is $27), that
// QuickBooks has one currency per company (Essentials and higher have multicurrency), that its bank
// feeds cover US banks only, and that payroll is built in (it is a paid add-on). It still offered
// QuickBooks Desktop, which is closed to new US subscribers except for Enterprise. User counts from
// 2024, "60%" and "100%" app scores and "150+ countries" had no current source: they are gone.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const QB_PRICING = "https://quickbooks.intuit.com/pricing/";
const QB_SOLO = "https://quickbooks.intuit.com/solopreneur/";
const QB_CURRENCY =
  "https://quickbooks.intuit.com/learn-support/en-us/help-article/multicurrency/learn-multicurrency-quickbooks-online/L5krkKQi8_US_en_US";
const QB_MOBILE =
  "https://quickbooks.intuit.com/learn-support/en-us/help-article/compare-products/get-done-quickbooks-mobile-app-web/L9YN5gwQw_US_en_US";
const QB_PAYROLL = "https://quickbooks.intuit.com/payroll/pricing/";
const QB_DESKTOP = "https://quickbooks.intuit.com/r/whats-new/quickbooks-desktop-stop-sell/";
const XERO_PRICING = "https://www.xero.com/us/pricing-plans/";
const XERO_VERSUS = "https://www.xero.com/us/versus/quickbooks-alternative/";
const XERO_MOBILE = "https://www.xero.com/us/accounting-software/xero-accounting-mobile-app/";

const QB_USERS = "1 on Simple Start, 3 on Essentials, 5 on Plus, 25 on Advanced";
const XERO_USERS = "Unlimited on every plan";
const QB_CURRENCIES = "Several, from Essentials ($85 a month)";
const XERO_CURRENCIES = "Several, on Established only ($97 a month)";
const QB_APP = "Invoices, payments, receipts, mileage and matching bank transactions; no bank reconciliation or bill payment";
const XERO_APP = "Invoices, bills, and matching and reconciling bank transactions";

export const QUICKBOOKS_VS_XERO: Record<string, CompareContentOverride> = {
  "quickbooks-vs-xero": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaTitle: "QuickBooks vs Xero: Prices, Users and Currencies",
    metaDescription:
      "Xero lets any number of people in on every plan. QuickBooks Online has its own payroll. Compare US prices, limits, currencies and phone apps.",
    shortAnswer:
      "Both are online accounting software for small businesses. At regular US prices, Xero runs from $27 to $97 a month and lets any number of people in. QuickBooks Online runs from $38 for one user to $340 for 25, and has its own payroll as a paid add-on. Watch Xero's cheapest plan: it stops at 20 invoices and five bills. If you work alone, QuickBooks also has a free plan with two invoices a month and Lite at $20.",
    verdict:
      "Choose Xero if several people need to log in, or if you want to reconcile your bank account on your phone. Choose QuickBooks Online if you want payroll from the same company, or need more than one currency below the top plan: it comes with Essentials at $85 a month, against $97 for Xero Established. These are regular US prices. In late December 2026 both makers were cutting the first three months.",
    quickAnswerTldr:
      "Xero doesn't limit users, and costs less once several people need access. QuickBooks Online has its own payroll and offers several currencies from its Essentials plan.",
    quickAnswerKeyFact:
      "Regular US prices a month: QuickBooks Online is $38, $85, $140 and $340, for 1, 3, 5 and 25 users. Xero is $27, $59 and $97, with unlimited users.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "It depends on how many people log in, how many invoices you send and whether you want payroll from the same company.",

    dropKeyDifferences: ["Global User Base"],
    keyDifferences: {
      "Cloud Architecture": {
        label: "Where It Runs",
        entityAValue: "Online and in phone apps; the older Desktop software is closed to new US subscribers, except Enterprise",
        entityBValue: "Online and in phone apps",
        winner: "tie",
      },
      "Supported Currencies": {
        label: "More Than One Currency",
        entityAValue: QB_CURRENCIES,
        entityBValue: XERO_CURRENCIES,
        winner: "a",
      },
      "Starting Monthly Price (2026)": {
        label: "First Plan Your Accountant Can Join",
        entityAValue: "$38 a month (Simple Start); one-person plans without this are free or $20 (Lite)",
        entityBValue: "$27 a month (Early), with 20 invoices and 5 bills",
        winner: "b",
      },
      "Mobile App Functionality": {
        label: "Phone App",
        entityAValue: QB_APP,
        entityBValue: XERO_APP,
        winner: "b",
      },
      "API Integrations Available": {
        label: "Payroll",
        entityAValue: "QuickBooks' own, from $50 a month plus $7 per employee",
        entityBValue: "Through Gusto, $36 a month plus $6 per person",
        winner: "tie",
      },
      "Automated Reconciliation": {
        label: "People Who Can Log In",
        entityAValue: QB_USERS,
        entityBValue: XERO_USERS,
        winner: "b",
      },
    },

    keepAttributeSlugs: [
      "global-user-base",
      "supported-currencies",
      "entry-level-monthly-price",
      "mobile-app-feature-completeness",
      "bank-feed-coverage",
    ],
    attributeNames: {
      "global-user-base": "Users Included",
      "entry-level-monthly-price": "Monthly Price With Accountant Access",
      "supported-currencies": "More Than One Currency",
      "mobile-app-feature-completeness": "Phone App",
      "bank-feed-coverage": "Bank Matching on the Phone",
    },
    attributeUnits: {
      "global-user-base": null,
      "supported-currencies": null,
      "entry-level-monthly-price": null,
      "mobile-app-feature-completeness": null,
      "bank-feed-coverage": null,
    },
    attributes: {
      "global-user-base": {
        "QuickBooks Online": { valueText: QB_USERS, valueNumber: null, winner: false },
        Xero: { valueText: XERO_USERS, valueNumber: null, winner: true },
      },
      "supported-currencies": {
        "QuickBooks Online": { valueText: QB_CURRENCIES, valueNumber: null, winner: true },
        Xero: { valueText: XERO_CURRENCIES, valueNumber: null, winner: false },
      },
      "entry-level-monthly-price": {
        "QuickBooks Online": { valueText: "$38 (Simple Start), regular price", valueNumber: 38, winner: false },
        Xero: { valueText: "$27 (Early), regular price", valueNumber: 27, winner: true },
      },
      "mobile-app-feature-completeness": {
        "QuickBooks Online": { valueText: QB_APP, valueNumber: null, winner: false },
        Xero: { valueText: XERO_APP, valueNumber: null, winner: true },
      },
      "bank-feed-coverage": {
        "QuickBooks Online": { valueText: "Match transactions, but reconcile on the web", valueNumber: null, winner: false },
        Xero: { valueText: "Match and reconcile transactions in the app", valueNumber: null, winner: true },
      },
    },

    entityText: {
      "QuickBooks Online": {
        shortDesc: "Intuit's online accounting software for small businesses, with its own payroll as a paid add-on.",
        bestFor: "US businesses with a few users that want accounting and payroll from one company.",
      },
      Xero: {
        shortDesc: "Online accounting software for small businesses, with unlimited users on every plan.",
        bestFor: "Businesses where several people, or an outside accountant and staff, need to log in.",
      },
    },
    prosCons: {
      "QuickBooks Online": {
        "Largest user base in North America (4.9M+ users as of 2024) with strong community support":
          "Phone support is included from Simple Start",
        "Lowest entry price at $15/month for Simple Start plan with invoicing and expense tracking":
          "A free plan for one person, with two invoices a month and one connected bank",
        "QuickBooks Desktop option available for businesses preferring non-cloud workflows":
          "More than one currency from the Essentials plan",
        "Deep integration with US tax software (TurboTax, E-file) and payroll (QuickBooks Payroll)":
          "Inventory, budgets and project profits on the Plus plan",
        "Payroll processing built-in without separate subscription (Assisted Payroll tier)":
          "Its own payroll, as a paid add-on from $50 a month plus $7 per employee",
        "Single-currency per company file, limiting international business operations":
          "The number of users is limited: one on Simple Start, three on Essentials, five on Plus",
        "Mobile app lacks feature parity with web version; full features require desktop or web access":
          "Bank reconciliation and paying bills don't work in the phone app",
      },
      Xero: {
        "100% cloud-native architecture with zero desktop software required; accessible from any device worldwide":
          "Any number of people can log in, on every plan",
        "160+ supported currencies with real-time conversion, essential for international invoicing and multi-entity accounting":
          "Three plans, at regular prices of $27, $59 and $97 a month",
        "Mobile app feature parity with web platform, enabling complete accounting workflows on smartphone":
          "The phone app matches bank transactions, sends invoices and records bills",
        "AI-powered bank reconciliation with global bank feeds covering 150+ countries vs QuickBooks' US-only coverage":
          "Suggests matches between your bank's transactions and your records",
        "1,000+ third-party integrations (vs QuickBooks' 750+) including Shopify, Stripe, Payroll platforms across regions":
          "Connects to more than 1,000 apps",
        "Steeper learning curve due to Xero-specific workflow design and terminology differences from QuickBooks":
          "The cheapest plan, Early, stops at 20 invoices and five bills",
        "Payroll requires separate subscription and is region-specific (varies by country compliance needs)":
          "US payroll is a paid add-on run by Gusto, and several currencies need the top plan",
      },
    },

    faqAnswers: {
      "Which is better for US small businesses?":
        "Both have US plans. QuickBooks Online fits if you want payroll from the same company, or if your accountant already works in it. Xero fits if several people need access, because it never charges per user. At regular prices, Xero is $27, $59 or $97 a month, and QuickBooks Online is $38, $85, $140 or $340.",
      "Can I use QuickBooks or Xero for international invoicing?":
        "Yes, both. QuickBooks Online has multicurrency on Essentials, Plus and Advanced, from $85 a month at the regular price. Once you turn it on you can't turn it off, and QuickBooks Payments and Bill Pay don't work with it. Xero has it on Established only, at $97 a month.",
      "Which mobile app is more powerful?":
        "Xero's app does more of the bookkeeping: you can reconcile bank transactions, send invoices and record bills. QuickBooks' app covers invoices, payments, receipt photos, mileage, matching bank transactions and the main reports, but Intuit says you can't reconcile a bank account or pay bills in it. Xero has separate apps for projects and for employees.",
      "How do the costs compare for a small business with payroll needs?":
        "Payroll costs extra with both. For three employees at regular prices, QuickBooks Workforce Payroll is $50 a month plus $7 each, or $71, on top of Simple Start at $38: $109 in total. Xero's payroll, run by Gusto, is $36 a month plus $6 each, or $54, on top of Early at $27: $81 in total. Xero's Early plan allows only 20 invoices, and Growing brings the total to $113.",
      "Which software has better bank integration?":
        "Both bring in transactions from your bank and help you match them to your records. The difference is on the phone: Xero lets you reconcile in its app, while QuickBooks Online asks you to do that on the web. Check that your own bank is supported before you choose either one.",
    },

    sources: [
      { claim: "QuickBooks Online: Free $0, Simple Start $38, Essentials $85, Plus $140, Advanced $340; users and features per plan", url: QB_PRICING },
      { claim: "QuickBooks for one person: Free with 2 invoices a month, Lite $20 a month", url: QB_SOLO },
      { claim: "QuickBooks Online: multicurrency on Essentials, Plus and Advanced, and its limits", url: QB_CURRENCY },
      { claim: "QuickBooks app: no bank reconciliation and no bill payment", url: QB_MOBILE },
      { claim: "QuickBooks Workforce Payroll: $50 a month plus $7 per employee", url: QB_PAYROLL },
      { claim: "QuickBooks Desktop: no new US subscriptions after September 30, 2024, except Enterprise", url: QB_DESKTOP },
      { claim: "Xero: Early $27, Growing $59, Established $97; limits; currencies on Established; payroll $36 plus $6", url: XERO_PRICING },
      { claim: "Xero: unlimited users on every plan; 1,000+ apps", url: XERO_VERSUS },
      { claim: "Xero app: invoices, bills and matching bank transactions; separate apps for projects and employees", url: XERO_MOBILE },
    ],
    retiredClaims: [
      "$15",
      "$13",
      "$45/month",
      "4.9M",
      "3.2M",
      "160+",
      "200+ countries",
      "150+ countries",
      "750+",
      "100%",
      "60%",
      "SmartLook",
      "Assisted Payroll",
      "single-currency",
      "feature parity",
    ],
  },
};
