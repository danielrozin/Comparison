// Fee corrections for the payment / selling compare pages (Dec 2026).
// Reported by Hassan Saleem (Technorious) on 2026-12-05 and re-checked by us
// against each company's own fee page before shipping. Where the official pages
// disagree (Cash App's Send page says 0.5%–1.75%, its Terms allow up to 2.5%),
// the copy says so instead of picking one.
// Merged into COMPARE_CONTENT_OVERRIDES in compare-content-overrides.ts.

import type { CompareContentOverride, FactCheckCredit } from "@/lib/data/compare-content-overrides";

export const DEC_5_2026_CHECK_DATE = "2026-12-05";
export const DEC_18_2026_CHECK_DATE = "2026-12-18";

export const TECHNORIOUS_CALCULATOR_URL = "https://technorious.com/cash-app-fee-calculator/";

const TECHNORIOUS_CREDIT: FactCheckCredit = {
  name: "Hassan Saleem of Technorious",
  url: TECHNORIOUS_CALCULATOR_URL,
  label: "Cash App fee calculator",
};

const CASH_APP_SEND = "https://cash.app/send";
const CASH_APP_TOS = "https://cash.app/legal/us/en-us/tos";
const PAYPAL_CONSUMER = "https://www.paypal.com/us/digital-wallet/paypal-consumer-fees";
const PAYPAL_BUSINESS = "https://www.paypal.com/us/business/paypal-business-fees";
const EBAY_FEES = "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4364";

export const FACT_FIXES_2026_12: Record<string, CompareContentOverride> = {
  "cash-app-vs-paypal": {
    checkedOn: DEC_5_2026_CHECK_DATE,
    credit: TECHNORIOUS_CREDIT,
    keyDifferences: {
      "Instant Withdrawal Fee": {
        entityAValue: "0.5%–1.75% ($0.25 min), shown before you confirm",
        entityBValue: "1.75% ($0.25 min, $25 max)",
        winner: "tie",
      },
      "Transaction Fee (P2P Transfers)": {
        entityAValue: "Free from balance, bank or debit card; 3% from a credit card",
        entityBValue: "Free from balance or bank; 2.9% + $0.30 from a card",
        winner: "tie",
      },
    },
    attributes: {
      "instant-withdrawal-fee": {
        "Cash App": { valueText: "0.5%–1.75% ($0.25 min)", winner: false },
        PayPal: { valueText: "1.75% ($0.25 min, $25 max)", winner: false },
      },
    },
    prosCons: {
      "Cash App": {
        "1.5% instant withdrawal fee (0.25% lower than PayPal)":
          "Instant withdrawal fee of 0.5%–1.75% ($0.25 min), often at or below PayPal's 1.75%",
      },
      PayPal: {
        "1.75% instant withdrawal fee (0.25% higher than Cash App)":
          "1.75% instant withdrawal fee ($0.25 min), though the $25 cap makes it cheaper on transfers over about $1,430",
      },
    },
    faqAnswers: {
      "How much does it cost to withdraw money instantly?":
        "Cash App charges 0.5% to 1.75% (minimum $0.25) for an instant transfer and shows the exact fee before you confirm. PayPal charges 1.75% (minimum $0.25, maximum $25) on personal accounts. On a $100 withdrawal that is $0.50 to $1.75 on Cash App versus $1.75 on PayPal. Standard transfers are free on both.",
    },
    quickAnswerTldr:
      "PayPal wins for online shopping and international transfers with 200+ country coverage and 99%+ merchant acceptance; Cash App wins for domestic peer-to-peer transfers, with instant withdrawals from 0.5% and 1.5% cashback.",
    verdict:
      "Choose PayPal if you need robust buyer protection, international transfers, broad merchant acceptance, and flexibility across payment methods—essential for online shopping and global business. Choose Cash App if you primarily send money to friends domestically, want instant withdrawals that usually cost the same or less, earn better cashback on purchases, and prefer a streamlined mobile experience.",
    fanoutFaqs: [
      {
        question: "What is Cash App's instant transfer fee compared with PayPal's?",
        answer:
          "Cash App's instant transfer fee is 0.5% to 1.75% (minimum $0.25); PayPal's is 1.75% (minimum $0.25, maximum $25). Cash App shows your exact rate before you confirm, so check it there. Standard transfers that take 1–3 business days are free on both.",
      },
      {
        question: "Is it cheaper to send money with a credit card on Cash App or PayPal?",
        answer:
          "Cash App is slightly cheaper for card-funded sends on most amounts: it charges a flat 3%, while PayPal charges 2.9% plus $0.30. On a $100 payment that is $3.00 on Cash App versus $3.20 on PayPal. Paying from your balance or bank account is free on both.",
      },
      {
        question: "What does PayPal charge business accounts for instant transfers?",
        answer:
          "PayPal business accounts pay 1.5% (minimum $0.50) for an instant transfer to a bank or card. Personal accounts pay 1.75% (minimum $0.25, maximum $25).",
      },
    ],
    sources: [
      { claim: "Cash App instant transfer fee: 0.5%–1.75%, $0.25 minimum; credit card sends 3%", url: CASH_APP_SEND },
      { claim: "Cash App Terms of Service allow instant transfer fees of up to 2.5% (max $75)", url: CASH_APP_TOS },
      { claim: "PayPal personal instant transfer: 1.75%, $0.25 min, $25 max; card-funded sends 2.9% + $0.30", url: PAYPAL_CONSUMER },
      { claim: "PayPal business instant transfer: 1.5%, $0.50 minimum", url: PAYPAL_BUSINESS },
    ],
  },

  "paypal-vs-zelle": {
    checkedOn: DEC_5_2026_CHECK_DATE,
    credit: TECHNORIOUS_CREDIT,
    shortAnswer:
      "PayPal is a standalone digital wallet and payment platform with global reach, while Zelle is a bank-integrated peer-to-peer transfer service available through participating U.S. banks. Personal PayPal payments are free from a PayPal balance or bank account, but card-funded payments, goods-and-services sales and international transfers carry fees; Zelle transfers between enrolled U.S. bank accounts are free.",
    keyDifferences: {
      "Transaction Fees (Domestic P2P)": {
        entityAValue: "Free from PayPal balance or bank; 2.9% + $0.30 if paid by card (sender pays)",
        entityBValue: "Free",
      },
      "Merchant Payments": {
        entityAValue:
          "Supported (goods & services 2.99% + $0.49; invoices 3.49% + $0.49 via PayPal/Venmo, 2.99% + $0.49 by card, 1% by bank capped at $10)",
      },
    },
    prosCons: {
      PayPal: {
        "Fees charged on most transactions (2.9% + $0.30 standard, or 3-5% for international transfers)":
          "Fees on card-funded payments (2.9% + $0.30), goods-and-services sales (2.99% + $0.49) and international transfers",
      },
    },
    faqAnswers: {
      "Is there a fee to send money on PayPal vs Zelle?":
        "Zelle transfers between U.S. bank accounts are free. Sending to friends and family on PayPal is also free from your PayPal balance or bank account; paying by credit or debit card costs the sender 2.9% + $0.30. Sellers receiving goods-and-services payments on PayPal pay 2.99% + $0.49, and international transfers carry extra fees and currency conversion costs.",
    },
    fanoutFaqs: [
      {
        question: "How much does PayPal charge for invoices compared with Zelle?",
        answer:
          "Zelle has no invoicing. PayPal invoices cost the seller 3.49% + $0.49 when paid with PayPal or Venmo, 2.99% + $0.49 when paid by card, and 1% (capped at $10) when paid by bank transfer.",
      },
    ],
    sources: [
      { claim: "PayPal friends & family: free from balance or bank; 2.9% + $0.30 when card-funded", url: PAYPAL_CONSUMER },
      { claim: "PayPal goods & services 2.99% + $0.49; invoicing 3.49% + $0.49 / 2.99% + $0.49 / 1% ACH capped at $10", url: PAYPAL_BUSINESS },
    ],
  },

  "amazon-vs-ebay": {
    checkedOn: DEC_5_2026_CHECK_DATE,
    credit: TECHNORIOUS_CREDIT,
    keyDifferences: {
      "Seller Fees": {
        entityBValue: "13.6% final value fee for most categories + $0.40 per order",
      },
    },
    attributes: {
      "seller-commission-rate": {
        eBay: { valueText: "13.6% for most categories (+$0.40/order)" },
      },
    },
    prosCons: {
      eBay: {
        "Lower seller fees (12.9% commission, significantly cheaper than Amazon)":
          "13.6% final value fee in most categories with no monthly selling plan required",
      },
    },
    faqAnswers: {
      "Which platform has lower fees for sellers in 2026, Amazon or eBay?":
        "eBay charges a 13.6% final value fee in most categories (13.25% for trading cards and coins, 15.3% for books, movies and music) on the full order total, including shipping and sales tax, plus $0.40 per order ($0.30 on orders of $10 or less). Amazon charges referral fees typically between 8-15%, but also requires a Professional selling plan at $39.99 per month for serious sellers, plus fulfillment fees if using FBA. eBay remains more cost-effective for occasional sellers without subscription commitments.",
    },
    fanoutFaqs: [
      {
        question: "What does eBay charge sellers per sale?",
        answer:
          "eBay charges a 13.6% final value fee in most categories, plus $0.40 per order ($0.30 if the order is $10 or less). The rate drops to 2.35% above $7,500 per item, and the fee is calculated on the full order total, including shipping and sales tax.",
      },
    ],
    sources: [
      { claim: "eBay final value fees: 13.6% most categories, 13.25% trading cards & coins, 15.3% books/movies/music; $0.40 per order ($0.30 at $10 or less); charged on the total incl. shipping and tax", url: EBAY_FEES },
    ],
  },
  // Dec 14 2026 refresh (weekly page fixes): every price on this page was
  // pre-2026. Netflix raised US prices in March 2026 and YouTube Premium in
  // April 2026. The short answer now leads with the direct answer.
  "netflix-vs-youtube-premium": {
    checkedOn: "2026-12-14",
    shortAnswer:
      "Keep Netflix ($8.99/month with ads, $19.99 without) if you watch series and films; keep YouTube Premium ($15.99/month) if you watch YouTube daily, since it removes all YouTube ads and includes YouTube Music. They do different jobs, so many people pay for both.",
    keyDifferences: {
      "Monthly Subscription Price (Basic Ad-Supported)": {
        entityAValue: "$8.99 (Standard with ads)",
        entityBValue: "$8.99 (Premium Lite: most videos ad-free, no YouTube Music)",
        winner: "tie",
      },
      "Monthly Subscription Price (Premium Ad-Free)": {
        entityAValue: "$19.99 (Standard); $26.99 for 4K Premium",
        entityBValue: "$15.99 (Individual)",
        winner: "b",
      },
      "Global Subscriber Count": {
        entityAValue: "325M+ paid memberships (last reported)",
      },
    },
    attributes: {
      "scorecard-count-global-subscriber": {
        Netflix: { valueText: "325M+ paid memberships (last reported)", valueNumber: 325000000 },
      },
      subscribers: {
        Netflix: { valueText: "325M+ (last reported)", valueNumber: 325 },
      },
      "subscriber-base-2026-est-": {
        Netflix: { valueText: "325M+ paid memberships (last reported)", valueNumber: 325 },
      },
      "monthly-price-ad-free-": {
        Netflix: { valueText: "$19.99", valueNumber: 19.99 },
      },
      "entry-level-monthly-price": {
        Netflix: { valueText: "$8.99", valueNumber: 8.99 },
      },
      "premium-ad-free-tier-price": {
        Netflix: { valueText: "$26.99", valueNumber: 26.99 },
      },
      "monthly-subscription-cost-standard-plan-": {
        Netflix: { valueText: "$19.99", valueNumber: 19.99 },
      },
    },
    prosCons: {
      Netflix: {
        "282 million global subscribers with vast library of 5,000+ titles":
          "325M+ paid memberships and a library of 5,000+ titles",
        "Ad-supported plan ($9/month) reduces visual quality to 720p":
          "The cheapest plan ($8.99/month) shows ads, and 4K needs the $26.99 Premium plan",
        "Premium plan at $15.49/month is more expensive than YouTube Premium for similar ad-free experience":
          "Ad-free Netflix starts at $19.99/month, $4 more than YouTube Premium",
      },
      "YouTube Premium": {
        "$14.99/month is $0.50 cheaper than Netflix Premium while offering unlimited streams":
          "$15.99/month is $4 less than ad-free Netflix ($19.99) and has no screen limit",
        "100M+ Premium subscribers is significantly smaller than Netflix's 282M user base":
          "100M+ Premium subscribers, a much smaller paid base than Netflix's 325M+",
      },
    },
    faqAnswers: {
      "Is YouTube Premium worth it?":
        "Yes, for most people who watch YouTube every day. At $15.99/month in the US it gives you three things: (1) no ads on any YouTube video, (2) YouTube Music Premium, which costs $11.99/month on its own, and (3) background play and downloads on mobile. If you watch YouTube for 30+ minutes a day and would otherwise pay for a music app, it pays for itself. Light viewers can try Premium Lite ($8.99/month), which removes ads from most videos but leaves out YouTube Music.",
      "How many people can share YouTube Premium?":
        "Individual YouTube Premium ($15.99/month) is for one person. The Family plan ($26.99/month) covers you and up to 5 other people in the same household, about $4.50 each when all six seats are used, and each person keeps their own Google account and YouTube Music Premium. Family members must share one home address, which YouTube checks from time to time.",
    },
    expertAnalysisReplacements: {
      "Netflix pricing in 2026: Standard with ads ($7.99/month, 1080p, 2 streams, ads), Standard ($15.49/month, 1080p, 2 streams), Premium ($22.99/month, 4K HDR, 4 streams, spatial audio). Netflix has approximately 270 million global subscribers.":
        "Netflix US pricing since March 2026: Standard with ads ($8.99/month, 1080p, 2 streams), Standard ($19.99/month, 1080p, 2 streams), Premium ($26.99/month, 4K HDR, 4 streams, spatial audio). Netflix last reported more than 325 million paid memberships.",
      "YouTube Premium pricing in 2026: Individual ($13.99/month), Family ($22.99/month, up to 6 members), Student ($7.99/month).":
        "YouTube Premium US pricing since April 2026: Individual ($15.99/month), Family ($26.99/month, up to 6 members) and Premium Lite ($8.99/month, most videos ad-free, no YouTube Music), plus a discounted student plan.",
    },
    sources: [
      { claim: "Netflix US prices from March 2026: $8.99 with ads, $19.99 Standard, $26.99 Premium", url: "https://www.cbsnews.com/news/netflix-price-increase-2026-subscription-fees" },
      { claim: "Netflix passed 325M paid memberships (Q4 2025 letter, Jan 20 2026)", url: "https://www.axios.com/2026/01/20/netflix-stock-nflx-subscribers-warner-bros" },
      { claim: "YouTube Premium US prices from April 2026: $15.99 Individual, $26.99 Family, $8.99 Lite, $11.99 Music Premium", url: "https://9to5google.com/2026/04/10/youtube-premium-us-price-hike/" },
    ],
    retiredClaims: ["$15.49", "$14.99", "$13.99/month", "$22.99/month", "282 million", "282M", "$3.83", "$9.00"],
  },

  // Dec 18 2026 (UX bug log #21): NordVPN's "Annual Subscription Price" stored
  // the yearly 47.88 next to "$3.99/month", which printed "-95%" in Key Facts.
  // Every stored price was from older promos, about 40 duplicate price and
  // device rows disagreed with each other, and NordVPN's device limit read 6
  // in places (its pricing page says 10). Prices read today on both brands'
  // own pricing pages (US, entry plans: NordVPN Basic, Surfshark Starter; both
  // include 3 extra months). Duplicate rows are dropped; four rows are kept.
  "nordvpn-vs-surfshark": {
    checkedOn: DEC_18_2026_CHECK_DATE,
    shortAnswer:
      "NordVPN offers stronger encryption (AES-256) and faster speeds (avg 650 Mbps) with a larger server network (6,800+ servers), while Surfshark provides better value with unlimited simultaneous connections at a lower price ($2.99/month vs $4.99/month on 1-year plans, $2.09 vs $2.99 on 2-year plans) and more advanced privacy features like Nexus protocol.",
    metaDescription:
      "Compare Surfshark (from $2.09/mo, unlimited devices) vs NordVPN (from $2.99/mo, 10 devices). Prices, speed and features side by side.",
    keyDifferences: {
      "Monthly Cost (Annual Plan)": {
        entityAValue: "$2.99/month",
        entityBValue: "$4.99/month",
        winner: "a",
      },
      "Simultaneous Connections": {
        entityBValue: "10",
      },
      // Dec 21 2026: server counts read on each brand's own servers page.
      "Global Server Count": {
        entityAValue: "4,500+",
        entityBValue: "6,800+",
        winner: "b",
      },
    },
    dropAttributeSlugs: [
      "annual-plan-price",
      "monthly-price-best-annual-deal-",
      "monthly-subscription-cost",
      "monthly-price-standard-plan-",
      "annual-price-lowest-tier-",
      "monthly-subscription-price-long-term-plan-",
      "annual-cost-12-month-commitment-",
      "monthly-price-annual-subscription-",
      "starting-monthly-price",
      "annual-subscription-cost",
      "basic-plan-monthly-cost",
      "annual-cost-best-plan",
      "base-monthly-price-usd",
      "annual-price-first-year",
      "annual-subscription-cost-best-plan-",
      "devices-supported-on-premium",
      "maximum-simultaneous-connections",
      "devices-supported-simultaneously",
      "monthly-cost-best-plan-",
      "monthly-subscription-cost-1-year-plan-",
      "monthly-price-best-plan-",
      "annual-cost",
      "monthly-price-annual-commitment-",
      "monthly-subscription-cost-annual-plan-",
      "annual-plan-cost-per-month-",
      "monthly-plan-price",
      "monthly-price-2-year-plan-",
      "annual-price-1-year-plan-",
      "monthly-subscription-cost-best-rate-",
      "annual-cost-3-year-vs-2-year-plans-",
      "annual-price-best-plan-",
      "monthly-subscription-best-annual-rate-",
      "annual-cost-lowest-available-plan-",
      "annual-plan-cost",
      "month-to-month-cost",
      "monthly-subscription-standard-plan-",
      "monthly-subscription-price",
      "monthly-subscription-cost-standard-plan-",
    ],
    attributes: {
      "starting-monthly-price-2-year-plan-": {
        Surfshark: { valueText: "$2.09", valueNumber: 2.09, winner: true },
        NordVPN: { valueText: "$2.99", valueNumber: 2.99, winner: false },
      },
      "monthly-price-annual-plan-": {
        Surfshark: { valueText: "$2.99", valueNumber: 2.99, winner: true },
        NordVPN: { valueText: "$4.99", valueNumber: 4.99, winner: false },
      },
      "annual-subscription-price": {
        Surfshark: { valueText: "$44.85 for the first 15 months", valueNumber: 44.85, winner: true },
        NordVPN: { valueText: "$74.85 for the first 15 months", valueNumber: 74.85, winner: false },
      },
      "simultaneous-connections": {
        NordVPN: { valueText: "10", valueNumber: 10, winner: false },
      },
      "global-server-count": {
        Surfshark: { valueText: "4,500+ servers", valueNumber: 4500, winner: false },
        NordVPN: { valueText: "6,823", valueNumber: 6823, winner: true },
      },
    },
    prosCons: {
      Surfshark: {
        "Lowest-priced annual plan at $2.19/month after discount":
          "Lower price: $2.99/month on the 1-year plan and $2.09/month on the 2-year plan",
        "Smaller server network (3,200+ vs competitors with 6,500+) may cause occasional congestion":
          "Smaller server network: 4,500+ servers, against NordVPN's 6,800+",
      },
      NordVPN: {
        "Limited to 6 simultaneous connections (restrictive for multi-device users)":
          "Limited to 10 devices at once, while Surfshark allows unlimited",
        "Higher cost at $3.99/month on annual plan ($1.80 more per month than Surfshark)":
          "Higher cost: $4.99/month on the 1-year plan, $2.00 more per month than Surfshark",
        "Largest global server network with 6,500+ servers across 111 countries":
          "Larger server network: 6,823 servers covering 150 countries, per NordVPN",
      },
    },
    expertAnalysisReplacements: {
      "Pricing is approximately $3.09-5.99/month on 2-year plans.":
        "Its Basic plan costs $2.99/month on the 2-year plan and $4.99/month on the 1-year plan (US prices checked December 18, 2026, each with 3 extra months).",
      "Its network spans over 6,300 servers across 111 countries (as of 2025),":
        "NordVPN lists 6,823 servers covering 150 countries on its servers page (checked December 21, 2026),",
      "Surfshark's network spans approximately 3,200+ servers across 100+ countries.":
        "Surfshark lists 4,500+ servers in 100 countries on its servers page (checked December 21, 2026).",
    },
    sources: [
      {
        claim: "NordVPN Basic: $2.99/mo ($80.73 for the first 27 months) or $4.99/mo ($74.85 for the first 15 months); 10 devices at once",
        url: "https://nordvpn.com/pricing/",
      },
      {
        claim: "Surfshark Starter: $2.09/mo ($56.43 for the first 27 months) or $2.99/mo ($44.85 for the first 15 months); unlimited devices",
        url: "https://surfshark.com/pricing",
      },
      {
        claim: "NordVPN: 6,823 servers covering 150 countries (servers page, checked Dec 21 2026)",
        url: "https://nordvpn.com/servers/",
      },
      {
        claim: "Surfshark: 4,500+ servers, 130+ locations in 100 countries (servers page, data as of Dec 21 2026)",
        url: "https://surfshark.com/servers",
      },
    ],
    retiredClaims: ["$2.19/month", "$3.99/month", "$1.80 more", "$47.88", "$26.28", "$3.09-5.99", "6 simultaneous connections", "6 devices", "3,200+", "6,500+", "6,300 servers", "111 countries"],
  },

  // Dec 18 2026 (UX and conversion plan): the page names no winner but its
  // stored rows contradicted each other: 25+ vs 15+ exclusives in the key
  // differences, 40+ vs 25+ in Key Facts, a "Game Pass" price for the PS5,
  // and 300+ games at $14.99 for Game Pass Ultimate in the analysis. No
  // official exclusive count exists, so those rows are dropped, not patched.
  "ps5-vs-xbox-series-x": {
    checkedOn: DEC_18_2026_CHECK_DATE,
    dropKeyDifferences: ["Exclusive Games Available", "Game Pass Monthly Cost", "Game Pass Library Size"],
    dropAttributes: [
      "Exclusive Games Available (2026)",
      "AAA Exclusive Releases (2024-2026)",
      "2025-2026 AAA Exclusive Titles",
      "Game Pass Monthly Cost",
      "Game Pass Library Size",
    ],
    prosCons: {
      "Xbox Series X": {
        "Fewer exclusive games compared to PlayStation (15+ vs 25+)": "Fewer console exclusives than PlayStation",
      },
      "PlayStation 5": {
        "Smaller Game Pass equivalent (PlayStation Plus Extra/Premium at higher cost)":
          "No Game Pass; Sony's game library plans are PlayStation Plus Extra and Premium",
      },
    },
    expertAnalysisReplacements: {
      "a rotating library of 300+ games for $14.99/month (Game Pass Ultimate)":
        "a rotating library of 500+ games with Game Pass Ultimate",
      "(PS Plus Extra/Premium at $14.99/month)": "(PlayStation Plus Extra and Premium)",
    },
    sources: [
      { claim: "Game Pass plans: Ultimate 500+ games, Premium 200+, Essential 50+, PC 300+", url: "https://www.xbox.com/en-US/xbox-game-pass" },
    ],
    retiredClaims: ["40+ exclusives", "25+ major exclusives", "15+ major exclusives", "300+ games for $14.99"],
  },
};
