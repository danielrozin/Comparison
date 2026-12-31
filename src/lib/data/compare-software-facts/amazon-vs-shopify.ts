// Amazon vs Shopify (/compare/amazon-vs-shopify), checked Dec 31, 2026.
//
// Amazon's 2024 sales were $638.0 billion (the page said $575.5 billion) and
// Shopify's revenue $8.9 billion (it said $8.6 billion). Visitor numbers had no
// source. Shopify's Basic plan is $29 a month billed yearly or $39 billed monthly,
// and the page called it "Starter". Amazon also has an Individual plan without a
// monthly fee, more than 3,000 seller apps (not 500+) and stores in more than 20
// countries (not 18). Shopify has more than 21,000 apps (not 5,000+). Shopify's
// own app syncs stock with Amazon.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const AMAZON_PRICING = "https://sell.amazon.com/pricing";
const AMAZON_KEY_FACTS = "https://sell.amazon.com/ai-information";
const AMAZON_GLOBAL = "https://sell.amazon.com/global-selling";
const AMAZON_FAQ = "https://sell.amazon.com/learn/faq";
const AMAZON_APPS = "https://sell.amazon.com/tools/selling-partner-appstore";
const AMAZON_POLICIES = "https://sell.amazon.com/blog/selling-policies";
const AMAZON_MESSAGES =
  "https://sellercentral.amazon.com/seller-forums/discussions/t/0280ebb5-103d-41c8-a3a8-42d13097c519";
const AMAZON_RESULTS =
  "https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Fourth-Quarter-Results/";
const SHOPIFY_PRICING = "https://www.shopify.com/pricing";
const SHOPIFY_COMPANY = "https://shopify.com/news/company-info";
const SHOPIFY_RESULTS = "https://www.sec.gov/Archives/edgar/data/1594805/000159480526000006/exhibit991pressreleaseq420.htm";
const SHOPIFY_CUSTOMERS = "https://help.shopify.com/en/manual/customers/import-export-customers";
const SHOPIFY_LOGISTICS =
  "https://help.shopify.com/en/manual/fulfillment/shopify-fulfillment-network/logistics-partners";
const SHOPIFY_MARKETPLACES = "https://apps.shopify.com/marketplace-connect";

export const AMAZON_VS_SHOPIFY: Record<string, CompareContentOverride> = {
  "amazon-vs-shopify": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Sell in Amazon's store or build your own with Shopify. Compare plan prices, selling fees, fulfillment, customer data and apps.",
    shortAnswer:
      "Amazon is a store you sell in: shoppers are already there, and you pay a fee on each sale. Shopify is software for running a store of your own. Amazon's Professional plan costs $39.99 a month, and its Individual plan $0.99 per item sold, both plus referral fees that are mostly between 8% and 15%. Shopify Basic costs $29 a month billed yearly, or $39 billed monthly, plus card fees.",
    verdict:
      "Choose Amazon if you want to reach shoppers who already buy there and have Amazon store and ship your products, and you accept a fee on each sale and limits on contacting buyers. Choose Shopify if you want your own branded store and customer list, and are ready to bring in visitors yourself. You can also use both, because Shopify has an app that keeps the two in step.",
    quickAnswerTldr:
      "Amazon gives you shoppers and shipping in exchange for a fee on each sale. Shopify gives you your own store and customer list, and you bring in the visitors.",
    quickAnswerKeyFact:
      "Amazon says most of its referral fees are between 8% and 15% of the sale. Shopify takes no referral fee; on Basic, card payments cost 2.9% + 30¢ each online in the US.",
    quickAnswerWinnerReason:
      "They do different jobs: Amazon brings the shoppers, and Shopify gives you control of the store and its customers.",
    dropKeyDifferences: ["Monthly Active Users"],
    keyDifferences: {
      "Annual Revenue (2024)": { entityAValue: "$638.0 billion for all of Amazon", entityBValue: "$8.9 billion", winner: "tie" },
      "Business Model": {
        entityAValue: "One store with many sellers, plus Amazon's own shops, shipping and cloud services",
        entityBValue: "Software for running your own store",
        winner: "tie",
      },
      "Base Pricing for Sellers (Monthly)": {
        entityAValue: "Professional: $39.99 a month. Individual: $0.99 per item sold. Both plus referral fees",
        entityBValue: "Basic: $29 a month billed yearly, or $39 billed monthly; Plus from $2,300 a month",
        winner: "tie",
      },
      "Control Over Brand & Customer Data": {
        entityAValue: "You may message buyers about their order, but not for marketing",
        entityBValue: "Your own store and domain, and a customer list you can export",
        winner: "b",
      },
      "Global Marketplace Access (Countries)": {
        entityAValue: "Amazon stores in more than 20 countries",
        entityBValue: "Used by businesses in more than 175 countries",
        winner: "tie",
      },
      "Fulfillment Services Available": {
        entityAValue: "Amazon can store, pack and ship for you (FBA), for extra fees",
        entityBValue: "Outside partners such as Flexport and ShipBob, connected to Shopify",
        winner: "a",
      },
    },

    quickAnswerWinnerName: null,
    metaTitle: "Amazon vs Shopify: Fees, Selling and Who Each One Suits",
    keepAttributeSlugs: [
      "base-monthly-subscription-cost",
      "average-transaction-fees-per-sale-",
      "countries-with-market-access",
      "merchant-ownership-of-customer-data",
      "built-in-fulfillment-service",
      "app-integrations-available",
    ],
    attributeUnits: {
      "built-in-fulfillment-service": null,
      "average-transaction-fees-per-sale-": null,
      "countries-with-market-access": null,
      "merchant-ownership-of-customer-data": null,
      "app-integrations-available": null,
    },
    attributes: {
      "base-monthly-subscription-cost": {
        Amazon: { valueText: "$39.99 (Professional), or $0.99 per item sold (Individual)", valueNumber: 39.99, winner: false },
        Shopify: { valueText: "$29 billed yearly, or $39 billed monthly (Basic)", valueNumber: 29, winner: false },
      },
      "average-transaction-fees-per-sale-": {
        Amazon: { valueText: "Referral fee, mostly between 8% and 15%", valueNumber: null, winner: false },
        Shopify: {
          valueText: "2.9% + 30¢ per online card payment on Basic in the US, and no referral fee",
          valueNumber: null,
          winner: true,
        },
      },
      "countries-with-market-access": {
        Amazon: { valueText: "Amazon stores in more than 20 countries", valueNumber: null, winner: false },
        Shopify: { valueText: "Used by businesses in more than 175 countries", valueNumber: null, winner: false },
      },
      "merchant-ownership-of-customer-data": {
        Amazon: { valueText: "You may message buyers about their order, but not for marketing", valueNumber: null, winner: false },
        Shopify: { valueText: "You can export your customer list as a CSV file", valueNumber: null, winner: true },
      },
      "built-in-fulfillment-service": {
        Amazon: { valueText: "Yes: Fulfillment by Amazon (FBA), for extra fees", winner: true },
        Shopify: { valueText: "No: outside partners such as Flexport and ShipBob", winner: false },
      },
      "app-integrations-available": {
        Amazon: { valueText: "More than 3,000 in the Selling Partner Appstore", valueNumber: null, winner: false },
        Shopify: { valueText: "More than 21,000 in the Shopify App Store", valueNumber: null, winner: true },
      },
    },

    entityText: {
      Amazon: { bestFor: "Sellers who want to reach Amazon's shoppers and have Amazon do the shipping." },
      Shopify: { bestFor: "Businesses that want their own branded store and a direct link to their customers." },
    },
    prosCons: {
      Amazon: {
        "2.5+ billion monthly visitors provide massive built-in audience": "Shoppers are already there, including more than 200 million paid Prime members",
        "Fulfillment by Amazon (FBA) handles storage, packing, and shipping automatically":
          "Fulfillment by Amazon (FBA) can store, pack and ship your products and handle returns",
        "Prime membership drives customer loyalty and repeat purchases": "Products shipped by FBA can qualify for free two-day Prime shipping",
        "Advanced fraud detection and A-to-Z Guarantee protect seller reputation":
          "You can add your offer to a product page that already exists, without building a website",
        "Real-time inventory sync and automated order management": "Seller Central brings listings, orders, stock and payments together",
        "Amazon takes 15%+ referral fees on most categories, eroding profit margins":
          "A referral fee on each sale, mostly between 8% and 15%, plus fees for storage and shipping if you use FBA",
        "Seller account suspension risk with little recourse; Amazon controls relationship with customers":
          "Amazon can deactivate an account that breaks its rules or misses its shipping targets",
        "Limited ability to build brand identity; products compete on price and ratings alone":
          "You may not contact buyers for marketing, and your products sit beside other sellers' offers",
      },
      Shopify: {
        "Full ownership of customer data, brand identity, and pricing strategy": "Your own branded store, prices and customer list, which you can export",
        "Operates in 170+ countries with multi-currency and multi-language support": "Used by businesses in more than 175 countries",
        "Flexible pricing tiers ($29–$2,300+/month) accommodate startups to enterprises":
          "Plans from Basic, $29 a month billed yearly, to Plus, from $2,300 a month",
        "Advanced app ecosystem (5,000+ integrations) for marketing, fulfillment, and analytics": "More than 21,000 apps in the Shopify App Store",
        "No referral fees; merchants keep 100% of gross revenue minus payment processing":
          "No referral fee on sales; you pay card fees, and 0.2% to 2% extra if you use another payment provider",
        "Monthly subscription and transaction fees create baseline costs regardless of sales volume":
          "The monthly plan has to be paid even when you sell nothing",
        "Merchants must arrange their own fulfillment or integrate third-party logistics partners":
          "You ship orders yourself or pay an outside partner to do it",
      },
    },

    faqAnswers: {
      "Which is cheaper to start selling on: Amazon or Shopify?":
        "Amazon is cheaper to start if you only sell a few things. Its Individual plan has no monthly fee and costs $0.99 per item sold, plus a referral fee. The Professional plan is $39.99 a month plus referral fees. Shopify Basic is $29 a month billed yearly, or $39 billed monthly, with 2.9% + 30¢ per online card payment in the US. As you sell more, the fee on each sale matters more than the plan: Amazon says most of its referral fees are between 8% and 15%.",
      "Can I sell on both Amazon and Shopify simultaneously?":
        "Yes. Shopify makes an app called Marketplace Connect that syncs listings, orders and stock between your Shopify store and marketplaces such as Amazon. The first 50 synced marketplace orders a month are free. After that it costs 1% of each order, up to $99 a month.",
      "Who owns the customer data and email list?":
        "On Shopify the customer list is yours, and you can export it as a CSV file. On Amazon you may message buyers to complete an order, solve a problem or ask for a review, but Amazon's rules don't allow contact for marketing.",
      "What happens if my Amazon account gets suspended?":
        "You can't sell on Amazon while your account is deactivated. Amazon shows an account health rating, a score from 0 to 1,000, so that you can see the risk and fix policy problems early. A Shopify store is separate from Amazon and stays open, although Shopify has terms of its own that you have to follow.",
      "Which platform is better for international selling?":
        "It depends on where you sell. One Amazon account covers the US, Canada, Mexico and Brazil, and another covers Europe; other countries have accounts of their own. You then sell in stores that shoppers there already use. Shopify is used by businesses in more than 175 countries and lets you sell abroad from your own store, but you have to attract the buyers.",
    },

    sources: [
      { claim: "Amazon: Individual is $0.99 per item sold and Professional $39.99 a month; referral fees by category", url: AMAZON_PRICING },
      {
        claim: "Amazon: most referral fees are between 8% and 15%; more than 200 million paid Prime members; two-day Prime shipping with FBA",
        url: AMAZON_KEY_FACTS,
      },
      { claim: "Amazon: its stores by country, and which accounts cover which countries", url: AMAZON_GLOBAL },
      { claim: "Amazon: matching offers to existing product pages, and what FBA does", url: AMAZON_FAQ },
      { claim: "Amazon: more than 3,000 apps in the Selling Partner Appstore", url: AMAZON_APPS },
      { claim: "Amazon: the account health rating and reasons for deactivation", url: AMAZON_POLICIES },
      { claim: "Amazon, on its seller forum: no contact with buyers for marketing", url: AMAZON_MESSAGES },
      { claim: "Amazon: net sales of $638.0 billion in 2024", url: AMAZON_RESULTS },
      {
        claim: "Shopify: Basic is $29 a month billed yearly or $39 billed monthly, Plus from $2,300; card rates and fees for other payment providers",
        url: SHOPIFY_PRICING,
      },
      { claim: "Shopify: more than 21,000 apps, and use in more than 175 countries", url: SHOPIFY_COMPANY },
      { claim: "Shopify: revenue of $8.9 billion ($8,880 million) in 2024", url: SHOPIFY_RESULTS },
      { claim: "Shopify: exporting your customers as a CSV file", url: SHOPIFY_CUSTOMERS },
      { claim: "Shopify: outside logistics partners such as Flexport and ShipBob", url: SHOPIFY_LOGISTICS },
      { claim: "Shopify: Marketplace Connect syncs with Amazon, and what it costs", url: SHOPIFY_MARKETPLACES },
    ],
    retiredClaims: [
      "$575.5",
      "$8.6 billion",
      "2.5+ billion",
      "2.5B",
      "6+ million merchants",
      "15%+ referral",
      "8-45%",
      "18+ countries",
      "18 localized",
      "170+",
      "5,000+",
      "500+ approved",
      "Starter plan",
      "Sellfy",
      "manually or use a third-party sync tool",
      "100% merchant-owned",
    ],
  },
};
