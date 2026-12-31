// FreshBooks vs QuickBooks Online (/compare/freshbooks-vs-quickbooks), checked Dec 31, 2026.
//
// The page priced FreshBooks from $17 (Lite is $23) and QuickBooks from $30 (Simple Start is $38), said
// FreshBooks has no payroll (it sells FreshBooks Payroll) and that QuickBooks has no time tracking
// without an add-on (Essentials puts employee hours on invoices). It described QuickBooks Self-Employed
// as on sale, though it is closed to new customers. App counts, app store ratings, user totals,
// migration costs and "days to learn" had no current source: they are gone.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const FB_PRICING = "https://www.freshbooks.com/pricing";
const FB_TIME = "https://www.freshbooks.com/timesheets-and-time-tracking";
const FB_MOBILE = "https://www.freshbooks.com/mobile-apps";
const FB_START = "https://support.freshbooks.com/hc/en-us/articles/115011801007-How-do-I-get-started-in-FreshBooks";
const FB_ITEMS = "https://support.freshbooks.com/hc/en-us/articles/360004173612-What-are-items";
const QB_PRICING = "https://quickbooks.intuit.com/pricing/";
const QB_SOLO = "https://quickbooks.intuit.com/solopreneur/";
const QB_SELF_EMPLOYED = "https://quickbooks.intuit.com/r/product-update/quickbooks-self-employed-vs-quickbooks-solopreneur/";
const QB_PAYROLL = "https://quickbooks.intuit.com/payroll/pricing/";
const QB_TIME = "https://quickbooks.intuit.com/time-tracking/pricing/";
const QB_BILLABLE =
  "https://quickbooks.intuit.com/learn-support/en-us/help-article/invoicing/enter-billable-time-job-quickbooks-online/L7Rliz6dh_US_en_US";
const QB_CURRENCY =
  "https://quickbooks.intuit.com/learn-support/en-us/help-article/multicurrency/learn-multicurrency-quickbooks-online/L5krkKQi8_US_en_US";
const QB_MOBILE =
  "https://quickbooks.intuit.com/learn-support/en-us/help-article/compare-products/get-done-quickbooks-mobile-app-web/L9YN5gwQw_US_en_US";
const QB_FEES = "https://quickbooks.intuit.com/r/payments/payment-processing-fees-guide/";
const QB_APPS = "https://quickbooks.intuit.com/online/integrations/";
const G2_PAGE = "https://www.g2.com/compare/freshbooks-vs-quickbooks-online";

const FB_PEOPLE = "$11 a month for each extra team member";
const QB_USERS = "1 on Simple Start, 3 on Essentials, 5 on Plus, 25 on Advanced";
const FB_HOURS = "On every plan, and hours flow onto invoices";
const QB_HOURS = "Hours on invoices from Essentials ($85 a month)";

export const FRESHBOOKS_VS_QUICKBOOKS: Record<string, CompareContentOverride> = {
  "freshbooks-vs-quickbooks": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaTitle: "FreshBooks vs QuickBooks Online: Prices and Features",
    metaDescription:
      "FreshBooks tracks hours on every plan. QuickBooks Online adds inventory, budgets and more users. Compare US prices, payroll, limits and phone apps.",
    shortAnswer:
      "FreshBooks is the simpler pick for people who bill for their time: every plan tracks hours and puts them on invoices, from $23 a month. QuickBooks Online does more as you move up, with inventory, budgets and project profits, and its Simple Start plan is $38 a month for one user. If you work alone, it also has a free plan with two invoices a month, and Lite at $20. Watch the limits: FreshBooks Lite stops at five billable clients, and each QuickBooks plan has a set number of users. These are regular US prices.",
    verdict:
      "Choose FreshBooks if you are a freelancer or a small service business, and invoices and hours are most of your bookkeeping. Get Plus, at $43 a month, if your accountant needs access. Choose QuickBooks Online if you keep stock, want budgets or project profits, or your accountant already works in it. Payroll is a paid add-on with both.",
    quickAnswerWinnerName: null,

    keyDifferences: {
      "Starting Price": {
        entityAValue: "$23 a month (Lite, up to 5 billable clients)",
        entityBValue: "$0 for 2 invoices a month or $20 (Lite), for one person; $38 with accountant access (Simple Start)",
        winner: "b",
      },
      "Third-Party Integrations": {
        label: "Accountant Access",
        entityAValue: "From Plus, $43 a month",
        entityBValue: "From Simple Start, $38 a month",
        winner: "b",
      },
      "Built-in Time Tracking": {
        label: "Time Tracking",
        entityAValue: FB_HOURS,
        entityBValue: QB_HOURS,
        winner: "a",
      },
      "Client Portal Features": {
        label: "Inventory",
        entityAValue: "A stock count for each item you sell",
        entityBValue: "Inventory management, from Plus ($140 a month)",
        winner: "tie",
      },
      "Mobile App Rating": {
        label: "Phone App",
        entityAValue: "Invoices, receipts, time and mileage; reports need a computer",
        entityBValue: "Invoices, payments, receipts and mileage; no bank reconciliation or bill payment",
        winner: "tie",
      },
      "Payroll Support": {
        label: "Payroll",
        entityAValue: "Add-on: $40 a month plus $6 per person",
        entityBValue: "Add-on: from $50 a month plus $7 per employee",
        winner: "a",
      },
      "Learning Curve": {
        label: "Ease of Use",
        entityAValue: "Rated easier to use and to set up by G2 reviewers",
        entityBValue: "Rated lower than FreshBooks on both by G2 reviewers",
        winner: "a",
      },
    },

    keepAttributeSlugs: [
      "additional-team-member-cost",
      "maximum-invoices-free-plan-",
      "invoice-payment-processing",
      "time-tracking-feature",
    ],
    attributeNames: {
      "additional-team-member-cost": "Adding People",
      "maximum-invoices-free-plan-": "Free Plan",
      "invoice-payment-processing": "Card Fee, Paid Online",
      "time-tracking-feature": "Hours on Invoices",
    },
    attributeUnits: {
      "additional-team-member-cost": null,
      "maximum-invoices-free-plan-": null,
      "invoice-payment-processing": null,
      "time-tracking-feature": null,
    },
    attributes: {
      "additional-team-member-cost": {
        FreshBooks: { valueText: FB_PEOPLE, valueNumber: null, winner: false },
        "QuickBooks Online": { valueText: QB_USERS, valueNumber: null, winner: false },
      },
      "maximum-invoices-free-plan-": {
        FreshBooks: { valueText: "None, but a 30-day trial", valueNumber: null, winner: false },
        "QuickBooks Online": { valueText: "One person, 2 invoices a month", valueNumber: null, winner: true },
      },
      "invoice-payment-processing": {
        FreshBooks: { valueText: "2.9% + $0.30", valueNumber: null, winner: false },
        "QuickBooks Online": { valueText: "2.99%", valueNumber: null, winner: false },
      },
      "time-tracking-feature": {
        FreshBooks: { valueText: FB_HOURS, winner: true },
        "QuickBooks Online": { valueText: QB_HOURS, winner: false },
      },
    },

    entityText: {
      FreshBooks: {
        shortDesc: "Online accounting software for freelancers and small service businesses, built around invoices.",
        bestFor: "Freelancers, consultants and agencies whose bookkeeping is mostly invoices, hours and expenses.",
      },
      "QuickBooks Online": {
        shortDesc: "Intuit's online accounting software for small businesses, with its own payroll as a paid add-on.",
        bestFor: "Businesses that keep stock, want budgets and project profits, or have an accountant who uses it.",
      },
    },
    prosCons: {
      FreshBooks: {
        "Built-in time tracking with mobile app and billable hours management":
          "Time tracking on every plan, with a timer in the browser and in the phone app",
        "Superior client portal allowing file uploads, project tracking, and payment visibility":
          "Proposals and e-signatures from the Plus plan, and a client portal on every plan",
        "Fastest invoicing workflow with templates and automated payment reminders":
          "Recurring invoices, late fees and payment reminders on every plan",
        "Lowest starting price at $17/month for basic plan":
          "Extra team members cost $11 a month each, on any plan",
        "Expense categorization with receipt scanning via mobile app":
          "The phone app reads the merchant, total and tax from a photo of a receipt, from the Plus plan",
        "Limited integrations (50+) compared to QuickBooks":
          "Lite stops at five billable clients, and archived clients count",
        "No native payroll or tax filing features": "Bank reconciliation and accountant access need Plus, $43 a month",
        "Inventory management is basic and not suitable for product-heavy businesses":
          "Inventory is a simple stock count on each item",
      },
      "QuickBooks Online": {
        "650+ third-party integrations including CRM, e-commerce, and banking platforms":
          "Connects to more than 800 business apps, by Intuit's count",
        "Native QuickBooks Payroll integration for employee payments and tax compliance":
          "Its own payroll, as a paid add-on from $50 a month plus $7 per employee",
        "Advanced financial reporting with customizable dashboards and profit/loss analysis":
          "More detailed reports as you move up, with budgets and project profits on Plus",
        "Inventory tracking and multi-location support for growing businesses":
          "Inventory, classes and locations on the Plus plan",
        "2-way bank sync with transaction categorization and reconciliation automation":
          "More than one currency from the Essentials plan",
        "Higher starting price at $30/month; premium plans reach $200+/month":
          "Regular prices climb quickly: $38, $85, $140 and $340 a month",
        "Time tracking requires paid add-on (QuickBooks Time at $10/user/month)":
          "Hours on invoices need Essentials; the separate QuickBooks Time add-on starts at $20 a month plus $10 per user",
        "Steeper learning curve with more features creating initial complexity for small businesses":
          "More to learn, and G2 reviewers rate it lower than FreshBooks for ease of use",
      },
    },

    faqAnswers: {
      "Should I use FreshBooks or QuickBooks for a small consulting business?":
        "For a consultant who bills by the hour, FreshBooks is the closer fit. Time tracking is on every plan, and the hours go straight onto an invoice. Check your client count: Lite covers five billable clients and Plus covers 50. QuickBooks Online makes more sense if your accountant asks for it, or if you want budgets and project profits, which come with its Plus plan. Payroll is a paid add-on with both.",
      "Is QuickBooks or FreshBooks better for taxes?":
        "Both make the reports people hand to an accountant, such as profit and loss. Access for that accountant starts on Simple Start at QuickBooks Online ($38 a month) and on Plus at FreshBooks ($43 a month), both regular US prices. Ask the person who prepares your taxes which one they already work in before you choose.",
      "Can I switch from FreshBooks to QuickBooks easily?":
        "Plan it as a small project. Ask your accountant which records you need to bring across, such as customers and unpaid invoices, which can stay in FreshBooks for reference, and when to make the change. QuickBooks Online has a 30-day trial, so you can check the result before you stop paying for FreshBooks. Going the other way, FreshBooks takes CSV files and has a transfer service called Easy Switch.",
      "What is the difference between FreshBooks and QuickBooks Self-Employed?":
        "QuickBooks Self-Employed is closed to new customers, though existing subscribers can keep it. Intuit now points people who work alone to QuickBooks Solopreneur. It has a free plan with two invoices a month and Lite, at a regular $20 a month, with unlimited invoices, receipts and mileage. FreshBooks Lite costs $23 a month, limits you to five billable clients, and adds time tracking.",
    },

    expertAnalysisReplacements: {
      "FreshBooks and QuickBooks are both small business accounting platforms, but they have historically targeted different user personas: FreshBooks was designed for service-based freelancers and agencies (invoicing-first), while QuickBooks was built for product-selling small businesses with complex accounting needs. By 2026, both platforms have expanded their feature sets and the gap has narrowed, but the core design philosophy still shapes which is the better fit.":
        "FreshBooks and QuickBooks Online are both accounting software for small businesses, built from different ends. FreshBooks starts from the invoice and the hours behind it. QuickBooks Online starts from the full set of books, and adds inventory, budgets and more users as you move up its plans.",
      "FreshBooks is built around the invoice workflow. Creating and sending a professional invoice, enabling automatic payment reminders, tracking whether a client has opened the invoice, and accepting online payment (via Stripe, PayPal, or bank transfer) are core, first-class features. FreshBooks's time tracking is particularly strong — it integrates directly with invoices so billable hours flow from the timer into the invoice automatically. FreshBooks pricing in 2026: Lite ($17/month, 5 active clients), Plus ($30/month, 50 clients), Premium ($55/month, unlimited clients), and Select (custom enterprise pricing). The Lite tier is restrictive; most freelancers doing any meaningful volume need Plus. FreshBooks does not have a payroll module and relies on Gusto or other third-party integrations.":
        "FreshBooks tracks time on every plan, and the hours you log go straight onto an invoice. It also sends payment reminders, takes card and bank payments and brings in your bank transactions. Regular US prices are $23 a month for Lite (five billable clients), $43 for Plus (50 clients) and $70 for Premium (no limit), with Select priced on request. Plus is the first plan with double-entry accounting reports, bank reconciliation and access for your accountant. FreshBooks Payroll is an add-on, at $40 a month plus $6 per person.",
      "QuickBooks Online (QBO) is the dominant small business accounting platform by market share, with approximately 7 million subscribers globally. QuickBooks Simple Start ($30/month) covers basic income/expense tracking and invoicing; Essentials ($60/month) adds bill management and multi-user access; Plus ($90/month) adds inventory tracking and project profitability; Advanced ($200/month) adds batch invoicing, custom roles, and workflow automation. QuickBooks Payroll is an integrated add-on ($45-$125/month + $6-$10/employee/month) and is more fully integrated than FreshBooks's third-party payroll option. QuickBooks has significantly stronger reporting: P&L, balance sheet, cash flow, A/R aging, and industry-specific reports are all available in the base tiers. The chart of accounts, double-entry bookkeeping, and bank reconciliation tools in QuickBooks are more robust and closer to what an accountant expects.":
        "QuickBooks Online has regular US prices of $38 a month for Simple Start (one user), $85 for Essentials (three), $140 for Plus (five) and $340 for Advanced (25). Essentials adds employee hours to invoices and can handle several currencies. Plus adds inventory, budgets and project profits. People who work alone can also use a free plan with two invoices a month, or Lite at $20 a month; neither gives an accountant access. Payroll is an add-on, from $50 a month plus $7 per employee.",
      "The decision in 2026: If you are a freelancer or service business (consultant, agency, therapist, contractor) with fewer than 20 clients and you don't carry inventory, FreshBooks is the faster, more intuitive tool for day-to-day invoicing and client management. If you run a product business, need real inventory tracking, want a single platform for payroll, or have an accountant who expects GAAP-ready financials, QuickBooks is the correct tool. QuickBooks's accountant-mode and ProAdvisor network (200,000+ certified accountants) means your bookkeeper is almost certainly more comfortable with QBO than FreshBooks.":
        "If you are a freelancer or a small service business and most of your bookkeeping is invoices and hours, FreshBooks has less to learn and tracks time on its cheapest plan. If you sell products from stock, need budgets or project profits, or your accountant already works in QuickBooks, QuickBooks Online has more to grow into. For three people who don't need inventory, FreshBooks Plus with two extra team members comes to $65 a month, against $85 for QuickBooks Online Essentials.",
      "Both platforms have mobile apps that are functional for basic tasks; neither is ideal for complex accounting on a phone.":
        "Both have phone apps for invoices, receipts and mileage. FreshBooks leaves reports to the computer. QuickBooks Online shows its main reports on the phone, but you reconcile bank accounts and pay bills on the web.",
    },

    sources: [
      { claim: "FreshBooks: Lite $23, Plus $43, Premium $70 a month; client limits; $11 per team member; payroll $40 plus $6; card fee 2.9% + $0.30", url: FB_PRICING },
      { claim: "FreshBooks: tracked hours go onto invoices", url: FB_TIME },
      { claim: "FreshBooks app: receipts and mileage; reports only on a computer", url: FB_MOBILE },
      { claim: "FreshBooks: importing CSV files and Easy Switch", url: FB_START },
      { claim: "FreshBooks: a stock count on items", url: FB_ITEMS },
      { claim: "QuickBooks Online: Simple Start $38, Essentials $85, Plus $140, Advanced $340; users and features per plan", url: QB_PRICING },
      { claim: "QuickBooks for one person: Free with 2 invoices a month, Lite $20 a month", url: QB_SOLO },
      { claim: "QuickBooks Self-Employed is closed to new customers", url: QB_SELF_EMPLOYED },
      { claim: "QuickBooks Workforce Payroll: $50 a month plus $7 per employee", url: QB_PAYROLL },
      { claim: "QuickBooks Time: from $20 a month plus $10 per user", url: QB_TIME },
      { claim: "QuickBooks Online: billable hours on Essentials and Plus", url: QB_BILLABLE },
      { claim: "QuickBooks Online: several currencies from Essentials", url: QB_CURRENCY },
      { claim: "QuickBooks app: no bank reconciliation and no bill payment", url: QB_MOBILE },
      { claim: "QuickBooks Payments: 2.99% for cards (as of September 18, 2026)", url: QB_FEES },
      { claim: "QuickBooks: more than 800 apps", url: QB_APPS },
      { claim: "G2 reviewers on ease of use and setup (November 2026)", url: G2_PAGE },
    ],
    retiredClaims: [
      "$17",
      "$19+",
      "$30",
      "$55",
      "$60/month",
      "$90",
      "$200",
      "$15/month",
      "$45-$125",
      "$300",
      "650+",
      "50+",
      "4.9M",
      "7 million",
      "200,000+",
      "4.7/5",
      "4.6/5",
      "2-3 days",
      "1 week",
      "market share",
      "Gusto",
      "TurboTax",
    ],
  },
};
