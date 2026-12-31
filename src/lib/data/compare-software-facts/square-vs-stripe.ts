// Stripe vs Square (/compare/square-vs-stripe), checked Dec 31, 2026. United States fees.
//
// The page said Stripe charges 2.2% + 30¢ online: it is 2.9% + 30¢, the same as Square on a
// paid plan, so "18% cheaper" was wrong. It said Stripe has no card readers and no offline
// payments (both exist), and that Square charges nothing for typed-in cards (3.5% + 15¢).
// Square's in-person fee is 2.6% + 15¢, not + 10¢. Star ratings, seller counts, market share
// and Stripe's yearly volume had no source on the makers' pages we read: they are gone.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const STRIPE_PRICING = "https://stripe.com/pricing";
const STRIPE_PAYMENTS = "https://stripe.com/payments/pricing";
const STRIPE_GLOBAL = "https://stripe.com/global";
const STRIPE_OFFLINE = "https://docs.stripe.com/terminal/features/operate-offline/overview";
const STRIPE_NO_CODE = "https://docs.stripe.com/no-code/in-person";
const STRIPE_DASHBOARD = "https://docs.stripe.com/dashboard/basics";
const SQUARE_PRICING = "https://squareup.com/us/en/pricing";
const SQUARE_OFFLINE = "https://squareup.com/help/us/en/article/7777-process-card-payments-with-offline-mode";
const SQUARE_COUNTRIES = "https://squareup.com/help/ca/en/article/4956-international-availability";
const SQUARE_MODES = "https://squareup.com/help/gb/en/article/8458-use-modes-with-square-point-of-sale";

const STRIPE_ONLINE = "2.9% + 30¢ for US cards";
const SQUARE_ONLINE = "3.3% + 30¢ on Free, 2.9% + 30¢ on Plus and Premium";
const STRIPE_IN_PERSON = "2.7% + 5¢ for US cards, plus 10¢ when your own phone is the card reader";
const SQUARE_IN_PERSON = "2.6% + 15¢ on Free, 2.5% + 15¢ on Plus, 2.4% + 15¢ on Premium";
const SQUARE_PLACES = "8: the US, Canada, Australia, Japan, the UK, Ireland, France and Spain";

export const SQUARE_VS_STRIPE: Record<string, CompareContentOverride> = {
  "square-vs-stripe": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Stripe or Square? Online and in-person card fees in the US, card readers, offline payments and countries compared, from the makers' own pages.",
    shortAnswer:
      "Square suits a shop, café or salon that wants a ready-made till: the app, items, staff tools and card readers come from one company. Stripe suits a business that sells online, builds payments into its own site or app, or sells in many countries. Online, Stripe charges 2.9% + 30¢ for US cards. Square charges 3.3% + 30¢ on its Free plan and 2.9% + 30¢ on its paid plans. In person, Stripe charges 2.7% + 5¢ and Square Free 2.6% + 15¢.",
    verdict:
      "Choose Square if you sell face to face and want to start with a till that works as it is. Square Free has no monthly fee, and Plus, at $49 a month per location, adds staff scheduling, a loyalty program and lower card fees. Choose Stripe if most of your sales are online, if a developer will build your checkout, or if you need subscriptions, many currencies or a country where Square doesn't operate. For US cards in person, the two cost the same on a $100 sale: Stripe is cheaper below that, and Square Free above it.",
    quickAnswerTldr:
      "Square is a ready-made till with card readers and an online store. Stripe is for selling online, for payments built into your own site or app, and for more countries.",
    quickAnswerKeyFact:
      "Online, Stripe charges 2.9% + 30¢ for US cards. Square charges 3.3% + 30¢ on its Free plan and 2.9% + 30¢ on Plus and Premium.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "They suit different sellers. Square fits a counter, Stripe fits a website, and the fees are close enough that your average sale decides which costs less.",

    keyDifferences: {
      "Online Transaction Fee": { entityAValue: STRIPE_ONLINE, entityBValue: SQUARE_ONLINE, winner: "a" },
      "In-Person Transaction Fee": { entityAValue: STRIPE_IN_PERSON, entityBValue: SQUARE_IN_PERSON, winner: "tie" },
      "API Documentation Quality": {
        label: "Ways to Sell Online",
        entityAValue: "Payment links without a website, a ready-made checkout, or your own, built with its developer tools",
        entityBValue: "An online store on every plan, invoices, or your own checkout through its API at 2.9% + 30¢",
        winner: "tie",
      },
      "Hardware Integration": {
        label: "Card Readers and Tills",
        entityAValue: "Readers at $59 (M2) and $299 (S700 and S710); the S700 and S710 can take a typed amount without code (public preview), but a full till comes from your developer or another company",
        entityBValue: "Readers, Stand, Terminal, Handheld and Register, from $59, all run by Square's own till app",
        winner: "b",
      },
      "Offline Capability": {
        label: "Card Payments Without Internet",
        entityAValue: "Yes, on its readers, through an app built with Stripe's developer kit",
        entityBValue: "Yes, in Square's own apps; you must be back online within 24 to 72 hours, depending on the device",
        winner: "b",
      },
      "Monthly Subscription Cost (Base)": {
        label: "Monthly Fee",
        entityAValue: "None for payments; extras such as subscriptions have their own fees",
        entityBValue: "$0 on Free, $49 on Plus and $149 on Premium, per location",
        winner: "tie",
      },
      "Merchant Count (2024)": {
        label: "Countries Where You Can Sign Up",
        entityAValue: "More than 40",
        entityBValue: SQUARE_PLACES,
        winner: "a",
      },
    },

    keepAttributeSlugs: [
      "online-transaction-fee",
      "in-person-card-payment-fee",
      "global-currency-support",
      "ach-transfer-fee",
      "supported-countries",
    ],
    attributeNames: {
      "global-currency-support": "Currencies You Can Charge In",
      "ach-transfer-fee": "US Bank Transfer (ACH) Fee",
      "supported-countries": "Countries Where You Can Sign Up",
    },
    attributeUnits: {
      "online-transaction-fee": null,
      "in-person-card-payment-fee": null,
      "global-currency-support": null,
      "ach-transfer-fee": null,
      "supported-countries": null,
    },
    attributes: {
      "online-transaction-fee": {
        Stripe: { valueText: STRIPE_ONLINE, valueNumber: null, winner: true },
        Square: { valueText: SQUARE_ONLINE, valueNumber: null, winner: false },
      },
      "in-person-card-payment-fee": {
        Stripe: { valueText: STRIPE_IN_PERSON, valueNumber: null, winner: false },
        Square: { valueText: SQUARE_IN_PERSON, valueNumber: null, winner: false },
      },
      "global-currency-support": {
        Stripe: { valueText: "More than 135", valueNumber: null, winner: true },
        Square: { valueText: "Only the currency of the country your account is in", valueNumber: null, winner: false },
      },
      "ach-transfer-fee": {
        Stripe: { valueText: "0.8%, at most $5", valueNumber: null, winner: true },
        Square: { valueText: "1% on invoices, at least $1; at most $10 on Plus and Premium", valueNumber: null, winner: false },
      },
      "supported-countries": {
        Stripe: { valueText: "More than 40", valueNumber: null, winner: true },
        Square: { valueText: SQUARE_PLACES, valueNumber: null, winner: false },
      },
    },

    entityText: {
      Stripe: {
        shortDesc: "Payment service for websites and apps, with subscriptions, invoices and card readers as extras.",
        bestFor: "Online shops, software companies, subscriptions, marketplaces, and anyone with a developer who will build the checkout.",
      },
      Square: {
        shortDesc: "Card payments and a ready-made till, with an online store, invoices and staff tools around them.",
        bestFor: "Shops, restaurants, salons and service businesses that want a till that works without a developer.",
      },
    },
    prosCons: {
      Stripe: {
        "18% lower online transaction fees (2.2% + $0.30 vs competitors' 2.6%+)":
          "Online fee of 2.9% + 30¢ for US cards, with no plan to buy",
        "Extensive, well-documented API with 600+ libraries and integrations":
          "Test area where developers can try everything before real money moves",
        "No monthly subscription fees—pay only per transaction": "No setup fee and no monthly fee for payments",
        "Advanced features: recurring billing, invoicing, financial reporting dashboards":
          "Subscriptions, invoices and reports in the same dashboard, some for an extra fee",
        "Supports 135+ currencies and 195 countries with native SEPA/ACH":
          "More than 135 currencies and more than 125 ways to pay",
        "Requires custom hardware integration; no native card readers without third-party partners":
          "Sells card readers, but no full till: that comes from your developer or another company",
        "No offline payment capability—requires internet connection":
          "Offline payments need an app built with Stripe's developer kit",
        "Steeper learning curve for non-technical users; primarily designed for developers":
          "Building payments into your own site or app is work for a developer",
      },
      Square: {
        "0.1% lower in-person fees (2.6% + $0.10 vs Stripe's 2.7% + $0.05)":
          "In-person fee falls from 2.6% to 2.4%, plus 15¢, as you move up its plans",
        "Integrated hardware ecosystem: Square Reader, Square Terminal, Contactless readers":
          "Its own readers, Stand, Terminal, Handheld and Register",
        "Full offline mode—accepts payments without internet connection":
          "Takes card payments offline in its own apps, on most of its devices",
        "All-in-one solution with inventory management, staff scheduling, and customer database":
          "Items, stock, booking and invoices on the Free plan; staff scheduling from Plus",
        "No transaction fees on keyed-in or manual card entries (saves 0.5-1.0% vs Stripe)":
          "Restaurant, retail, bookings and service modes in one till app",
        "Higher online payment fees (2.6% + $0.30 vs Stripe's 2.2% + $0.30)":
          "Online fee of 3.3% + 30¢ on the Free plan; typed-in cards cost 3.5% + 15¢ on every plan",
        "Monthly subscription plans ($0-$299/month) add fixed costs for larger merchants":
          "Paid plans are charged per location: $49 or $149 a month each",
        "Less flexible API; limited customization compared to Stripe's developer ecosystem":
          "Works in eight countries, and only in the currency of your own",
      },
    },

    faqAnswers: {
      "Can I use Square and Stripe together?":
        "Yes, as two separate accounts. A shop can take card payments at the counter with Square and use Stripe for the checkout on its website. You then have two dashboards and two sets of payouts to follow.",
      "Which has lower fees: Square or Stripe?":
        "It depends on the sale. For US cards in person, Stripe charges 2.7% + 5¢ and Square Free 2.6% + 15¢: the two are equal at $100, with Stripe cheaper below that and Square above it. Online, both charge 2.9% + 30¢ if you pay for Square Plus or Premium, and Square Free charges 3.3% + 30¢. A card typed in by hand costs 3.5% + 15¢ at Square and 3.4% + 30¢ at Stripe (2.9% plus 0.5%). Both offer custom prices: Square from $250,000 a year, Stripe for large volumes.",
      "Does Square work for online businesses?":
        "Yes. Every Square plan includes an online store, and developers can build their own checkout through Square's API at 2.9% + 30¢. Stripe offers more for businesses that are mainly online: subscriptions, marketplaces, more than 135 currencies and more than 125 ways to pay. Square makes most sense online for a shop that already uses it at the counter.",
      "Which is better for a restaurant?":
        "Square. Its till app has modes for full service, quick service and bars. Kitchen screens cost $30 a month per device on Plus and $20 on Premium, and aren't available on Free. Stripe sells card readers, but a restaurant would need a till from another company or its own developer to go with them.",
    },

    expertAnalysisReplacements: {
      "Square (now part of Block, Inc.) and Stripe are the two most recognizable names in modern payments infrastructure, but they have evolved to serve different primary audiences: Square is built for physical and omnichannel merchants who need POS hardware plus software; Stripe is built for developers and online businesses who need API-first payment infrastructure.":
        "Square, part of Block, Inc., and Stripe both take card payments, but for different sellers. Square is made for shops and service businesses that want a till. Stripe is made for online businesses and developers.",
      "By 2026, both have expanded significantly beyond their original core, creating meaningful overlap — but their DNA remains distinct.":
        "The two now overlap: Square also sells online, and Stripe also sells card readers.",
      "Square: Founded 2009 by Jack Dorsey and Jim McKelvey, Square's original insight was the hardware dongle that turned an iPhone into a card reader. The 2026 Square ecosystem is far broader: Square Terminal ($299, countertop POS), Square Register ($799, full touchscreen POS), Square for Restaurants, Square for Retail, Square Appointments, Square Online (website builder with integrated payments), and Square Payroll. Square's flat 2.6% + $0.10 per swipe pricing (for card-present transactions) is predictable for small businesses but not the cheapest option at scale. Square's key advantages: no monthly fee, rapid merchant onboarding (accepting payments in 30 minutes), free basic POS software, and a tightly integrated ecosystem where hardware, software, payments, and business management tools share the same data layer. Square's weakness: international availability is limited (US, Canada, Japan, Australia, UK, Ireland, France, Spain), and API customization depth is significantly shallower than Stripe for complex use cases.":
        "Square: The till app is free and runs on your phone, your tablet or Square's own devices, which start at $59. It has modes for shops, restaurants, bookings and services, and an online store comes with every plan. In the United States, a card in person costs 2.6% + 15¢ on Free, 2.5% + 15¢ on Plus ($49 a month per location) and 2.4% + 15¢ on Premium ($149). Online payments cost 3.3% + 30¢ on Free and 2.9% + 30¢ on the paid plans. Square works in eight countries: the US, Canada, Australia, Japan, the UK, Ireland, France and Spain. You can only charge in the currency of the country your account is in.",
      "Stripe: Founded 2010 by Patrick and John Collison, Stripe's core thesis was that payment infrastructure was unnecessarily complex and that a well-designed API could collapse the integration time from months to days. Stripe processes approximately $1 trillion in annual payment volume. Pricing: 2.9% + $0.30 per successful card charge for online payments (with custom pricing for enterprise volume). Stripe's product suite in 2026: Stripe Payments (core API), Stripe Connect (marketplace and platform payments), Stripe Billing (subscription management), Stripe Terminal (hardware POS that extends Stripe online to in-person), Stripe Radar (ML-based fraud detection), Stripe Identity (ID verification), Stripe Tax, Stripe Issuing (virtual and physical card creation), and Stripe Treasury (banking-as-a-service). Stripe operates in 47+ countries — dramatically broader than Square's footprint. For software companies building platforms, marketplaces, SaaS products, or anything with complex payment flows, Stripe's Connect product and API flexibility are effectively unmatched.":
        "Stripe: In the United States, an online payment costs 2.9% + 30¢ for US cards. International cards add 1.5%, a currency conversion 1%, and a card typed in by hand 0.5%. There is no setup fee and no monthly fee for payments. Around that, Stripe sells separate products: Billing for subscriptions, at 0.7% of what you bill, Connect for marketplaces, Radar against fraud, Tax, and Terminal for payments in person, at 2.7% + 5¢. Businesses in more than 40 countries can sign up. Without any code, you can send a payment link or an invoice, or take a contactless card on your phone.",
      "The 2026 choice: Square wins for brick-and-mortar and omnichannel SMBs that want integrated POS hardware, no monthly fees, and easy onboarding without developer resources. Stripe wins for online businesses, developer-led companies, platforms, marketplaces, and any organization that needs payment customization, multi-currency support, or operates across multiple countries. Companies that start on Square sometimes migrate to Stripe as they scale; the reverse migration is rare because Stripe's capabilities exceed Square's as complexity grows.":
        "How to choose: Square fits a business with a counter that wants its till, card readers and online store from one place, without a developer. Stripe fits a business that is mainly online, runs a platform or a marketplace, or charges in several currencies. If you do both, compare the fees on your own average sale first.",
    },

    sources: [
      { claim: "Stripe: 2.9% + $0.30 online and 2.7% + $0.05 in person for US cards, no setup fee, ACH at 0.8% up to $5, Billing at 0.7%", url: STRIPE_PRICING },
      { claim: "Stripe: extra for typed-in and international cards and for Tap to Pay, reader prices, more than 125 ways to pay", url: STRIPE_PAYMENTS },
      { claim: "Stripe: countries where you can sign up", url: STRIPE_GLOBAL },
      { claim: "Stripe: offline payments, and the developer kits they need", url: STRIPE_OFFLINE },
      { claim: "Stripe: payments in person without code", url: STRIPE_NO_CODE },
      { claim: "Stripe: payment links, invoices, subscriptions and test area", url: STRIPE_DASHBOARD },
      { claim: "Square: plans at $0, $49 and $149 per location, all card and ACH fees, kitchen screens, devices from $59, custom prices from $250,000 a year", url: SQUARE_PRICING },
      { claim: "Square: offline payments, devices and time limits", url: SQUARE_OFFLINE },
      { claim: "Square: eight countries, one currency per account", url: SQUARE_COUNTRIES },
      { claim: "Square: modes for restaurants, shops, bookings and services", url: SQUARE_MODES },
    ],
    retiredClaims: ["2.2%", "18%", "+ $0.10", "2.6% + $0.30", "4.8/5", "4.2/5", "3 million", "$299/month", "195 countries", "47+ countries", "$1 trillion", "$799", "600+"],
  },
};
