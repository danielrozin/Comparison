// Square vs Clover (/compare/clover-vs-square), checked Dec 31, 2026. United States fees.
//
// The page gave both a wrong in-person fee (Square is 2.6% + 15¢ on its free plan; Clover's
// own pages list 2.6% + 10¢ or 2.3% + 10¢), said Clover has no subscription fees (its plans
// start at $0 and go past $89.95 a month) and only office-hours support (it lists 24/7), and that
// Square's stock has to be synced by hand. Seller counts, yearly volumes, market share and
// app counts had no source on the makers' pages we read: they are gone.
//
// Clover's prices are the ones on clover.com, read in a real browser. Its pages for customers
// of two partner banks list the same plans, with 2.6% + 10¢ on the restaurant plan.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const SQUARE_PRICING = "https://squareup.com/us/en/pricing";
const SQUARE_RETAIL = "https://squareup.com/us/en/point-of-sale/retail/pricing";
const SQUARE_OFFLINE = "https://squareup.com/help/us/en/article/7777-process-card-payments-with-offline-mode";
const SQUARE_MODES = "https://squareup.com/help/gb/en/article/8458-use-modes-with-square-point-of-sale";
const CLOVER_PRICING = "https://www.clover.com/pricing";
const CLOVER_NCB = "https://merchantservices.clover.com/partner/ncb/";
const CLOVER_ASSOCIATED = "https://merchantservices.clover.com/partner/associated/";
const CLOVER_DUO = "https://merchantservices.clover.com/restaurant-depot/station-duo/";
const CLOVER_OFFLINE = "https://docs.clover.com/dev/docs/handling-offline-payments";

const SQUARE_FEE = "2.6% + 15¢ on Free, 2.5% + 15¢ on Plus, 2.4% + 15¢ on Premium";
const CLOVER_FEE = "On clover.com, 2.6% + 10¢ on the Starter plan and 2.3% + 10¢ on Restaurant and Retail Growth; banks and partners can charge other fees";
const SQUARE_STOCK = "Item library with stock tracking on Free; stock intake, suppliers and purchase orders on Plus; transfers between locations on Premium";
const CLOVER_STOCK = "Item and stock tracking from Essentials, listed at $29.95 a month; none on the $0 Starter plan";

export const CLOVER_VS_SQUARE: Record<string, CompareContentOverride> = {
  "clover-vs-square": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Square or Clover? Monthly plans, in-person card fees in the US, stock and staff tools, devices, offline payments and support compared.",
    shortAnswer:
      "Square suits a small shop that wants to start free, on a phone or tablet it already owns: its $0 plan includes stock tracking and an online store. Clover suits a business that wants a till built as a device, with support around the clock on every plan. Square Free charges 2.6% + 15¢ for a card in person. Clover lists 2.6% + 10¢ on its $0 Starter plan, which doesn't track stock. Clover is owned by Fiserv and is also sold through banks and other partners, and its terms differ between them.",
    verdict:
      "Choose Square if you want to begin without a monthly fee and see every price on one public page. Plus, at $49 a month per location, adds staff scheduling and a loyalty program. Choose Clover if you want its own counter devices, and make many small sales: its fixed fee per card payment is 10¢, against 15¢ at Square. Clover's restaurant plan is listed from $89.95 a month, plus the device. Before you sign, get the card fees, the price of the device and the length of the contract in writing: Clover says its subscriptions can't be canceled or refunded.",
    quickAnswerTldr:
      "Square is the easier one to start with for free, stock tracking included. Clover is built around its own devices and lists support around the clock on every plan.",
    quickAnswerKeyFact:
      "For a card in person, Square charges 2.6% + 15¢ on its free plan, and Clover lists 2.6% + 10¢ on its $0 Starter plan.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "Square's free plan includes more, and Clover's fixed fee per payment is lower. Which costs less depends on your average sale and the plan you need.",

    keyDifferences: {
      "Monthly Processing Volume": {
        label: "Card Payments Without Internet",
        entityAValue: "Yes; you must be back online within 24 to 72 hours, depending on the device",
        entityBValue: "Yes, on the Mini and Flex, for up to 7 days unless you change it",
        winner: "b",
      },
      "Global Merchant Base": {
        label: "Monthly Price",
        entityAValue: "$0 on Free, $49 on Plus and $149 on Premium, per location",
        entityBValue: "$0 (Starter), $29.95 (Essentials), from $84.95 (Retail or Services Growth) and from $89.95 (Restaurant Growth), plus the device, or 36 monthly payments that include it",
        winner: "tie",
      },
      "Payment Processing Fee (Card Present)": {
        label: "Card Fee in Person",
        entityAValue: SQUARE_FEE,
        entityBValue: CLOVER_FEE,
        winner: "b",
      },
      "Inventory Management Integration": {
        label: "Stock Tracking",
        entityAValue: SQUARE_STOCK,
        entityBValue: CLOVER_STOCK,
        winner: "a",
      },
      "Enterprise Support & Scalability": {
        label: "Support Hours",
        entityAValue: "Chat and email on every plan; phone on weekdays from 6am to 6pm Pacific time (first 90 days only on Free), or around the clock on Premium",
        entityBValue: "Around the clock, every day, on every plan listed",
        winner: "b",
      },
      "Hardware Ecosystem": {
        label: "Devices",
        entityAValue: "Your own phone or tablet, or Square's readers, Stand, Terminal, Handheld and Register, from $59",
        entityBValue: "Your own iPhone, or Clover's own Go, Pocket, Flex, Mini, Compact, Solo, Duo, Kiosk and kitchen screen",
        winner: "tie",
      },
      "Industry Specialization": {
        label: "Tools for Each Trade",
        entityAValue: "One app with modes for full service, quick service, bars, retail, bookings and services; the restaurant and bar modes don't run on iPhones or Android devices",
        entityBValue: "Separate plans for restaurants, retail and services",
        winner: "tie",
      },
    },

    keepAttributeSlugs: ["card-present-transaction-fee", "inventory-management-depth", "employee-management-features"],
    attributeNames: {
      "card-present-transaction-fee": "Card Fee in Person",
      "inventory-management-depth": "Stock Tracking",
      "employee-management-features": "Staff Tools",
    },
    attributeUnits: {
      "card-present-transaction-fee": null,
      "inventory-management-depth": null,
      "employee-management-features": null,
    },
    attributes: {
      "card-present-transaction-fee": {
        Square: { valueText: SQUARE_FEE, valueNumber: null, winner: false },
        Clover: { valueText: CLOVER_FEE, valueNumber: null, winner: true },
      },
      "inventory-management-depth": {
        Square: { valueText: SQUARE_STOCK, valueNumber: null, winner: true },
        Clover: { valueText: CLOVER_STOCK, valueNumber: null, winner: false },
      },
      "employee-management-features": {
        Square: { valueText: "Shift scheduling and attendance from Plus", valueNumber: null, winner: false },
        Clover: {
          valueText: "Schedules, hours, permissions and sales per employee; Clover names employee management only in its Services Growth plan",
          valueNumber: null,
          winner: false,
        },
      },
    },

    entityText: {
      Square: {
        shortDesc: "Card payments and a ready-made till, with an online store, invoices and staff tools around them.",
        bestFor: "Small shops, cafés and service businesses that want to start free on a phone or tablet they already have.",
      },
      Clover: {
        shortDesc: "A till sold as a device, with monthly plans for shops, restaurants and services. Owned by Fiserv.",
        bestFor: "Shops, restaurants and service businesses that want a dedicated counter device and support at any hour.",
      },
    },
    prosCons: {
      Square: {
        "Largest merchant network with 3+ million users enabling cross-seller networking":
          "The till app runs on a phone or tablet you already own",
        "Omnichannel integration linking online (Squarespace), in-person (Square Reader), and invoicing seamlessly":
          "An online store, invoices and booking come with every plan",
        "Extensive third-party app marketplace with 1,000+ integrations (accounting, shipping, CRM, loyalty)":
          "All plans and card fees are on one public page",
        "Advanced analytics dashboard with real-time sales insights and employee performance tracking":
          "A phone app that shows sales, staff on shift and money",
        "24/7 dedicated enterprise support with custom implementation for large retailers and restaurants":
          "Custom prices if you take more than $250,000 a year",
        "Inventory management is basic and requires manual syncing across multiple terminals":
          "Purchase orders and stock intake need Plus, and transfers between locations need Premium",
        "Monthly subscription fees add up with advanced features (marketing, loyalty, advanced analytics)":
          "Paid plans are charged for each location, and phone support around the clock needs Premium",
      },
      Clover: {
        "Industry-leading inventory management with real-time sync across all terminals and automatic low-stock alerts":
          "Item and stock tracking from the Essentials plan",
        "Built-in employee scheduling, time tracking, and performance management integrated into single dashboard":
          "Shows schedules, hours and sales for each employee",
        "Vertical-specific features for restaurants (kitchen display systems, menu management), retail (SKU-level tracking), and beauty (appointment booking, stylist commission)":
          "Plans for restaurants (open tabs, tables, kitchen screens), retail (online store) and services (appointments)",
        "Clover Station hardware designed specifically for retail/restaurant environments with intuitive touchscreen interface":
          "Counter devices such as the Station Duo, with one screen for you and one for the customer",
        "Transparent pricing with no hidden setup or subscription fees compared to Square's à la carte model":
          "A fixed fee of 10¢ per card payment, and support at any hour on every plan",
        "Smaller app ecosystem with fewer third-party integrations limiting extensibility compared to Square":
          "Subscriptions can't be canceled or refunded, and card fees differ between the banks and partners that sell it",
        "Limited omnichannel capabilities—primarily focused on in-store operations with weak e-commerce integration":
          "The $0 Starter plan doesn't track items or stock",
      },
    },

    faqAnswers: {
      "Which is cheaper: Square or Clover?":
        "It depends on your average sale and the plan. On the $0 plans, a card in person costs 2.6% + 15¢ at Square and 2.6% + 10¢ at Clover, so Clover takes 5¢ less per sale. But Clover's Starter plan has no stock tracking. For that you need Essentials, listed at $29.95 a month, while Square includes it for free. A card typed in by hand costs 3.5% + 15¢ at Square and 3.5% + 10¢ at Clover. Clover's banks and partners can charge other fees, so ask what applies to you, and add the price of the device, from $349 on clover.com.",
      "Is Square or Clover better for restaurants?":
        "Both have restaurant tools. Clover's Restaurant Growth plan, listed from $89.95 a month, has open tabs, tables, bill splitting, ordering by QR code, and orders sent to a kitchen screen or printer. Square has modes for full service, quick service and bars in its till app. Those modes don't run on iPhones or on Android phones and tablets. Its kitchen screens cost $30 a month per device on Plus, and $20 on Premium, and aren't available on Free.",
      "Can I use Square and Clover together (omnichannel)?":
        "You could hold an account with each, but it rarely makes sense: both want to be your one till, item list and sales report. Both can sell online as well as at the counter. Square includes an online store in every plan, and Clover has one in its Retail Growth plan and online ordering in its Restaurant Growth plan.",
      "Which has better customer support?":
        "Clover lists customer support around the clock, every day, on every plan. Square has chat and email on all plans. Its phone line is open on weekdays from 6am to 6pm Pacific time, for the first 90 days on Free and without that limit on Plus. Square Premium has phone support around the clock.",
      "What's the difference in reporting and analytics?":
        "Both have sales reports in a web dashboard. Square keeps its advanced reports for Premium, at $149 a month per location, and shows key figures in a phone app. Clover's $0 Starter plan has no basic or live reports. Detailed sales reports come with Essentials.",
    },

    sources: [
      { claim: "Square: plans at $0, $49 and $149 per location, card fees by plan, support hours, staff tools, kitchen screens, devices from $59", url: SQUARE_PRICING },
      { claim: "Square: stock intake, suppliers and purchase orders on Plus, transfer orders on Premium", url: SQUARE_RETAIL },
      { claim: "Square: runs on phones, tablets and its own devices", url: SQUARE_OFFLINE },
      { claim: "Square: modes for restaurants, retail, bookings and services", url: SQUARE_MODES },
      { claim: "Clover: plans, card fees, device prices, 36-month prices and its words on canceling", url: CLOVER_PRICING },
      { claim: "Clover: plans from $0 to $89.95, card fees, what each plan includes, 24/7/365 support (its page for National Cooperative Bank customers)", url: CLOVER_NCB },
      { claim: "Clover: the same plans and fees on its page for Associated Bank customers", url: CLOVER_ASSOCIATED },
      { claim: "Clover: Station Duo screens, staff and stock tools, and a different card fee for another partner", url: CLOVER_DUO },
      { claim: "Clover: offline payments on Mini and Flex for up to 7 days", url: CLOVER_OFFLINE },
    ],
    retiredClaims: ["$60 billion", "3 million", "3+ million", "1.25M", "40%+", "2.65%", "$0.10", "1,000+", "business-hours", "manual sync", "industry-leading", "Squarespace"],
  },
};
