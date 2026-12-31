// FreshBooks vs Wave (/compare/freshbooks-vs-wave), checked Dec 31, 2026.
//
// The page priced FreshBooks from $15 (Lite is $23), said it includes three users (extra people cost
// $11 a month each), and called Wave free with unlimited users and no paywalls. Wave now has a Pro
// plan, $19 a month, which is needed for bank imports and for sharing the books. Card fees at Wave are
// 2.9% plus $0.60, not 2.2% plus $0.50, and FreshBooks does take payments. Support hours, currency
// counts, offline use and savings in hours or dollars had no source: they are gone.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const FB_PRICING = "https://www.freshbooks.com/pricing";
const FB_TIME = "https://www.freshbooks.com/timesheets-and-time-tracking";
const FB_MOBILE = "https://www.freshbooks.com/mobile-apps";
const FB_SUPPORT = "https://support.freshbooks.com/hc/en-us/articles/13459529977613-How-do-I-contact-FreshBooks-support";
const FB_CURRENCY = "https://support.freshbooks.com/hc/en-us/articles/217212017-How-do-I-change-my-client-s-currency-and-language";
const WAVE_PRICING = "https://www.waveapps.com/pricing";
const WAVE_PRO = "https://www.waveapps.com/pro";
const WAVE_STARTER = "https://support.waveapps.com/hc/en-us/articles/26449863006612-FAQ-Plans-for-legacy-businesses";
const WAVE_SEND = "https://support.waveapps.com/hc/en-us/articles/208621716-Send-an-invoice-through-Wave";
const WAVE_FEES = "https://support.waveapps.com/hc/en-us/articles/218323823-Online-payments-processing-fees-and-timelines";
const WAVE_USERS = "https://support.waveapps.com/hc/en-us/articles/208621236-Invite-or-remove-collaborators-from-your-business";
const WAVE_COUNTRIES = "https://support.waveapps.com/hc/en-us/articles/32449161224852-Create-a-Wave-account";
const WAVE_CURRENCY = "https://support.waveapps.com/hc/en-us/articles/360035158192-Create-a-foreign-currency-invoice-or-bill";
const WAVE_LAYOUT = "https://support.waveapps.com/hc/en-us/articles/32453204338324-Overview-of-your-Wave-account";

const FB_BANK = "Bank transactions come in by themselves on every plan";
const WAVE_BANK = "Typed in or uploaded on Starter; brought in and sorted on Pro";
const FB_PEOPLE = "$11 a month for each extra team member";
const WAVE_PEOPLE = "Sharing the books needs Pro, $19 a month per business";

export const FRESHBOOKS_VS_WAVE: Record<string, CompareContentOverride> = {
  "freshbooks-vs-wave": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaTitle: "FreshBooks vs Wave: Is the Free Plan Enough?",
    metaDescription:
      "Wave has a free plan for bookkeeping and invoices. FreshBooks tracks hours and pulls in bank data on every plan. Compare US prices and limits.",
    shortAnswer:
      "Wave is the one to try first if you want to pay nothing: its Starter plan has unlimited invoices and bookkeeping records. You type in transactions or upload bank statements yourself, unless you pay $19 a month for Pro. FreshBooks starts at $23 a month at its regular US price, and tracks your hours, puts them on invoices and brings in bank transactions on every plan.",
    verdict:
      "Choose FreshBooks if you bill by the hour, because time tracking is on every plan and flows onto your invoices. Check the client limit first: Lite covers five billable clients and Plus, at $43 a month, covers 50. Choose Wave if your books are simple, you are in the United States or Canada, and free matters more than automation. Wave Pro, at $19 a month, adds bank imports and other users.",
    quickAnswerTldr:
      "Wave has a free plan that covers the basics. FreshBooks costs more, and adds time tracking and automatic bank imports on every plan.",
    quickAnswerKeyFact:
      "Regular US prices a month: Wave Starter is $0 and Pro is $19. FreshBooks Lite is $23, Plus $43 and Premium $70.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "Wave costs less. FreshBooks does more for people who bill by the hour.",

    keyDifferences: {
      "Starting Price (2026)": {
        label: "Starting Price",
        entityAValue: "$23 a month (Lite, up to 5 billable clients)",
        entityBValue: "Free (Starter); Pro is $19 a month or $190 a year",
        winner: "b",
      },
      "Maximum Users Included": {
        label: "Adding Other People",
        entityAValue: FB_PEOPLE,
        entityBValue: WAVE_PEOPLE,
        winner: "tie",
      },
      "Time Tracking Feature": {
        label: "Time Tracking",
        entityAValue: "On every plan, and hours flow onto invoices",
        entityBValue: "Not listed on either plan",
        winner: "a",
      },
      "Mobile App Functionality": {
        label: "Phone App",
        entityAValue: "Invoices, time and mileage; reading receipts needs Plus, and reports need a computer",
        entityBValue: "Invoices, payments and transactions; receipt scanning costs extra",
        winner: "a",
      },
      "Automated Expense Categorization": {
        label: "Bank Transactions",
        entityAValue: FB_BANK,
        entityBValue: WAVE_BANK,
        winner: "a",
      },
      "Customer Support": {
        entityAValue: "Phone or email in office hours, plus a chatbot at any hour",
        entityBValue: "Chat and email on weekdays, with Pro or another paid add-on",
        winner: "a",
      },
      "Multi-Currency Support": {
        label: "Invoices in Other Currencies",
        entityAValue: "Yes, set for each client",
        entityBValue: "Yes, set on each invoice or bill",
        winner: "tie",
      },
    },

    keepAttributeSlugs: [
      "starter-plan-price",
      "maximum-team-users-starter-",
      "time-tracking",
      "expense-categorization",
    ],
    attributeNames: {
      "starter-plan-price": "Cheapest Plan",
      "maximum-team-users-starter-": "Adding Other People",
      "expense-categorization": "Bank Transactions",
    },
    attributeUnits: {
      "starter-plan-price": null,
      "maximum-team-users-starter-": null,
    },
    attributes: {
      "starter-plan-price": {
        FreshBooks: { valueText: "$23 a month (Lite), regular price", valueNumber: 23, winner: false },
        Wave: { valueText: "Free (Starter)", valueNumber: 0, winner: true },
      },
      "maximum-team-users-starter-": {
        FreshBooks: { valueText: FB_PEOPLE, valueNumber: null, winner: false },
        Wave: { valueText: WAVE_PEOPLE, valueNumber: null, winner: false },
      },
      "time-tracking": {
        FreshBooks: { valueText: "On every plan", winner: true },
        Wave: { valueText: "Not listed on either plan", winner: false },
      },
      "expense-categorization": {
        FreshBooks: { valueText: FB_BANK, winner: true },
        Wave: { valueText: WAVE_BANK, winner: false },
      },
    },

    entityText: {
      FreshBooks: {
        shortDesc: "Online accounting software for freelancers and small service businesses, built around invoices.",
        bestFor: "Freelancers and service businesses that bill by the hour and want bank data brought in for them.",
      },
      Wave: {
        shortDesc: "Online bookkeeping and invoicing for US and Canadian businesses, with a free plan.",
        bestFor: "Very small businesses in the United States or Canada with simple books and no budget for software.",
      },
    },
    prosCons: {
      FreshBooks: {
        "AI-powered automated expense categorization saves 5+ hours/month on data entry":
          "Bank transactions come in by themselves on every plan",
        "Integrated time tracking allows billable hours to flow directly into invoices":
          "Hours you track flow straight onto an invoice, on every plan",
        "Full-featured mobile apps for iOS and Android with offline functionality":
          "Phone apps that photograph receipts, track time and log trips as you drive",
        "24/7 customer support via phone, chat, and email on paid plans":
          "Free support by phone or email in office hours",
        "Advanced reporting with customizable dashboards and financial insights":
          "Double-entry accounting reports, bank reconciliation and accountant access from Plus",
        "Starter plan ($15/month) limits users to 3 team members, requiring upgrades for larger teams":
          "Lite, at $23 a month, stops at five billable clients, and each extra team member costs $11 a month",
        "Steeper learning curve and more complex interface than Wave for basic users":
          "No free plan, only a 30-day trial",
      },
      Wave: {
        "Completely free forever with unlimited users, invoices, and clients":
          "A free plan with unlimited invoices, bills and bookkeeping records",
        "Simple, intuitive interface requires minimal onboarding or training":
          "One menu on the left leads to everything",
        "Receipt scanning via mobile app automatically captures business expenses":
          "You can reconcile accounts and make accounting reports on the free plan",
        "Integrated payment processing (Wave Payments) with competitive 2.2% + $0.50 transaction fees":
          "Takes card and bank payments on both plans, with a lower card fee on the first 10 a month on Pro",
        "No forced upgrades or feature paywalls for core accounting functions":
          "Pro, at $19 a month, still costs less than FreshBooks Lite at its regular price",
        "No time tracking, making it unsuitable for service-based businesses that bill by the hour":
          "Its plans list no time tracking, so you add billed hours to an invoice yourself",
        "Limited mobile app functionality compared to desktop; expense tracking and reporting less robust on mobile":
          "Bank imports, late payment reminders and sharing the books with others need Pro",
      },
    },

    faqAnswers: {
      "Is Wave really completely free? Are there hidden costs?":
        "The Starter plan is free, with unlimited invoices, bills and bookkeeping records. Some things cost extra: Pro is $19 a month or $190 a year and adds bank imports, receipt scanning and other users, and payroll is separate. To email invoices through Wave itself, you need Pro, payroll or online payments turned on. Online payments have no monthly fee on Starter: Wave takes 2.9% plus $0.60 of a Visa, Mastercard or Discover payment, 3.4% plus $0.60 for American Express, and 1% for a bank payment, with a $1 minimum. FreshBooks charges 2.9% plus $0.30 for a card.",
      "Which is better for tracking billable hours?":
        "FreshBooks. Time tracking is on every plan, with a timer in the browser and in the phone app, and the hours go straight onto an invoice. Wave's plans list no time tracking, so you would track hours in another tool and type them in.",
      "Can I add team members in the free plan?":
        "Not for general access. Wave says only Pro subscribers, at $19 a month, can invite people to view or edit the books. Any account can add a payroll manager or a tax professional. FreshBooks charges $11 a month for each extra team member on Lite, Plus and Premium.",
      "Which has better international support?":
        "Both let you invoice in another currency. FreshBooks sets the currency for each client, and Wave sets it on each invoice or bill. The bigger difference is where you are based: Wave serves businesses in the United States and Canada only, and doesn't support US territories.",
      "How does the mobile experience differ?":
        "FreshBooks' app covers invoices, receipt photos, time tracking and mileage, and leaves reports to the computer. Reading the details from a receipt photo needs Plus. Wave's app covers invoices, payments, transactions and a dashboard. Scanning receipts in it needs Pro or the separate receipts plan.",
    },

    sources: [
      { claim: "FreshBooks: Lite $23, Plus $43, Premium $70 a month; client limits; $11 per team member; bank imports and time tracking on every plan; card fee 2.9% + $0.30", url: FB_PRICING },
      { claim: "FreshBooks: tracked hours go onto invoices", url: FB_TIME },
      { claim: "FreshBooks app: receipts and mileage; reports only on a computer", url: FB_MOBILE },
      { claim: "FreshBooks support: phone or email in office hours, chatbot at any hour", url: FB_SUPPORT },
      { claim: "FreshBooks: a currency for each client", url: FB_CURRENCY },
      { claim: "Wave: Starter $0 and what Pro adds; support by chat and email", url: WAVE_PRICING },
      { claim: "Wave Pro: $19 a month or $190 a year", url: WAVE_PRO },
      { claim: "Wave Starter: upload bank statements, reconcile, make reports; bank connections need Pro", url: WAVE_STARTER },
      { claim: "Wave: who can send invoices through Wave", url: WAVE_SEND },
      { claim: "Wave fees: cards 2.9% + $0.60, American Express 3.4% + $0.60, bank payments 1%, at least $1", url: WAVE_FEES },
      { claim: "Wave: only Pro subscribers can invite people to view or edit", url: WAVE_USERS },
      { claim: "Wave: for businesses in the United States and Canada, not US territories", url: WAVE_COUNTRIES },
      { claim: "Wave: invoices and bills in another currency", url: WAVE_CURRENCY },
      { claim: "Wave app: menus, and receipt scanning with a subscription", url: WAVE_LAYOUT },
    ],
    retiredClaims: [
      "$15",
      "$155",
      "$30/month",
      "$55",
      "$180",
      "5+ hours",
      "190+",
      "2.2%",
      "$0.50",
      "unlimited users",
      "24/7",
      "offline",
      "completely free forever",
    ],
  },
};
