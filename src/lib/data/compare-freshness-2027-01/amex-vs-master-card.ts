// American Express vs Mastercard, January 2027 freshness round (checked Dec 19, 2026).
// The stored row used the old $695 Platinum fee, a 120-day purchase protection
// window, 4x hotels, "~190 countries" for Amex (likely a mix-up with Amex's
// 190M+ merchant locations) and "active cardholder" counts that neither company
// reports. New figures come from Amex's and Mastercard's own card pages,
// earnings releases and SEC filings. Merchant fee ranges, a "typical" World
// Elite fee and issuer protection ranges have no primary source, so they are
// stated without numbers.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";
import { FRESHNESS_2027_01_CHECK_DATE } from "./check-date";

const AMEX = "American Express";
const MC = "Mastercard";

export const AMEX_VS_MASTERCARD: Record<string, CompareContentOverride> = {
  "amex-vs-master-card": {
    shortAnswer:
      "American Express is a card issuer and payment network that directly serves consumers, while Mastercard is primarily a payment network that licenses banks to issue cards. Amex typically charges merchants higher fees than Mastercard-network cards (rates vary by merchant and acquirer) but offers premium rewards and travel benefits; Mastercard has broader global acceptance and lower costs for merchants.",
    verdict:
      "Choose American Express if you prioritize premium rewards, travel perks, and purchase protection, best for frequent travelers and high spenders willing to pay annual fees such as the $895 Platinum Card fee. Choose Mastercard if you want global acceptance, lower costs, and flexibility through multiple issuers, best for everyday spending and international travel where acceptance is critical.",
    quickAnswerTldr:
      "Mastercard wins for global acceptance (210+ vs 200+ countries and territories) and lower merchant costs; American Express wins for premium travel benefits and rewards. Choose based on whether you prioritize access or rewards.",
    quickAnswerKeyFact:
      "Mastercard's issuers had 3.7 billion Mastercard and Maestro cards vs 152.8 million American Express cards-in-force (Dec 31, 2025), reflecting Mastercard's broader issuer ecosystem.",
    entityText: {
      [AMEX]: {
        bestFor:
          "Affluent travelers, business professionals, and frequent flyers who value premium perks and travel protections over universal acceptance.",
      },
    },
    keyDifferences: {
      "Merchant Acceptance Rate (Global)": {
        entityAValue: "200+ countries and territories (Amex, Jul 2026)",
        entityBValue: "210+ countries and territories (Mastercard, Dec 2026)",
        winner: "b",
      },
      "Average Merchant Discount Rate": {
        entityAValue: "Typically higher (set by Amex per merchant)",
        entityBValue: "Typically lower (interchange set by Mastercard, total set by acquirer)",
        winner: "b",
      },
      "Premium Card Annual Fee (Platinum/Equivalent)": {
        entityAValue: "$895 USD (Platinum Card, Dec 2026)",
        entityBValue: "Set by each issuing bank (no verified typical fee)",
        winner: "tie",
      },
      "Base Rewards Rate (no annual fee card)": {
        entityAValue: "1% cash back (Blue Cash Everyday)",
        entityBValue: "Varies by issuer",
        winner: "tie",
      },
      "Purchase Protection Coverage": {
        entityAValue: "Up to 90 days, up to $10,000 per item (Platinum, Dec 2026)",
        entityBValue: "Varies by issuer and card tier",
        winner: "tie",
      },
      "Cardholder Base (2025)": {
        entityAValue: "152.8 million cards-in-force (Dec 31, 2025)",
        entityBValue: "3.7 billion Mastercard and Maestro cards (Dec 31, 2025)",
        winner: "b",
      },
    },
    attributes: {
      "global-merchant-acceptance": {
        [AMEX]: { valueText: "200+ countries and territories (Jul 2026)", valueNumber: 200, winner: false },
        [MC]: { valueText: "210+ countries and territories (Dec 2026)", valueNumber: 210, winner: true },
      },
      "average-merchant-discount-rate": {
        [AMEX]: { valueText: "No verified average", valueNumber: null, winner: false },
        [MC]: { valueText: "No verified average", valueNumber: null, winner: false },
      },
      "premium-card-annual-fee": {
        [AMEX]: { valueText: "$895 (US Platinum Card, Dec 2026)", valueNumber: 895, winner: false },
        [MC]: { valueText: "Varies by issuer (no verified average)", valueNumber: null, winner: false },
      },
      "active-cardholders-worldwide": {
        [AMEX]: { valueText: "152.8 million cards-in-force (Dec 31, 2025)", valueNumber: 152.8, winner: false },
        [MC]: { valueText: "3.7 billion cards (Dec 31, 2025)", valueNumber: 3700, winner: true },
      },
      "base-rewards-rate-entry-card-": {
        [MC]: { valueText: "Varies by issuer", valueNumber: null },
      },
      "travel-insurance-coverage-trip-cancellation-": {
        [AMEX]: { valueText: "Up to $10,000 per trip, $20,000 per 12 months (Platinum)", valueNumber: 10000, winner: true },
        [MC]: { valueText: "Varies by issuer", valueNumber: null, winner: false },
      },
    },
    prosCons: {
      [AMEX]: {
        "120-day purchase protection (longest in industry)":
          "Purchase Protection up to 90 days from purchase (Platinum and Blue Cash Everyday)",
        "Premium rewards on Platinum Card: 5x points on flights, 4x on hotels":
          "Platinum Card: 5x points on flights booked directly with airlines or Amex Travel (up to $500,000/yr) and 5x on prepaid hotels via Amex Travel (Dec 2026)",
        "Higher merchant fees (2.5-3.5%) reduce merchant adoption, especially small businesses":
          "Typically higher merchant fees reduce merchant adoption, especially among small businesses",
        "Premium card annual fee of $695 (Platinum) is highest in market":
          "Premium card annual fee of $895 (US Platinum Card, Dec 2026)",
        "Smaller global acceptance (~190 countries vs competitors' 210+)":
          "Accepted at fewer merchants abroad than Mastercard, though Amex lists 200+ countries and territories and 190M+ merchant locations (Jul 2026)",
      },
      [MC]: {
        "Accepted in 210+ countries and territories (most widely accepted)":
          "Accepted in 210+ countries and territories (very widely accepted)",
        "Lower merchant discount rates (1.5-2.9%) encourage adoption":
          "Typically lower merchant costs encourage adoption",
        "Shorter purchase protection (90-180 days) vs Amex's 120 days":
          "Purchase protection depends on the issuing bank and card tier",
        "Premium card tier annual fees comparable to competitors ($495+)":
          "Premium World Elite cards from some issuers carry high annual fees",
      },
    },
    faqAnswers: {
      "Which card is accepted more widely around the world?":
        "Mastercard lists more than 210 countries and territories vs American Express's 200+ (2026). Mastercard's open-loop model and lower merchant costs encourage broader adoption, making it the safer choice for international travel. However, Amex is widely accepted in major cities and tourist destinations, and says it is accepted at 99% of US places that take credit cards (Nilson Report, Feb 2026).",
      "Why are Amex merchant fees higher?":
        "American Express usually charges merchants more than Mastercard-network cards because it operates as a closed-loop system: Amex sets its own merchant rate, directly assumes fraud risk, provides premium card member services, and funds rewards programs. On Mastercard, the merchant's total rate is set by the acquirer and varies by merchant, and issuing banks share the costs.",
      "Is American Express worth the high annual fee?":
        "American Express Platinum ($895/year as of Dec 2026) is worth it if you travel 4+ times yearly, value lounge access and concierge services, or spend enough to offset the fee through rewards. For casual spenders or those prioritizing acceptance, fee-free Mastercard options are typically better value.",
      "Which offers better fraud protection?":
        "Both offer strong fraud protection. Amex cards such as Platinum and Blue Cash Everyday include Purchase Protection for up to 90 days from purchase, and Amex resolves disputes directly; Mastercard's purchase protection varies by issuing bank and card tier. Amex's closed model may resolve disputes faster, while Mastercard's liability policies are comparable across most major issuers.",
    },
    sources: [
      {
        claim: "Platinum Card annual fee $895; 5x on flights and prepaid hotels; Purchase Protection up to 90 days and $10,000 per purchase; trip cancellation up to $10,000 per trip",
        url: "https://americanexpress.com/us/credit-cards/card/platinum/",
      },
      { claim: "Platinum Card annual fee $895 (updated Oct 22, 2026)", url: "https://www.americanexpress.com/en-us/credit-cards/credit-intel/platinum-fee/" },
      {
        claim: "Trip cancellation up to $10,000 per trip and $20,000 per 12 months",
        url: "https://www.americanexpress.com/en-us/credit-cards/credit-intel/platinum-travel-benefits/",
      },
      {
        claim: "Blue Cash Everyday: 1% cash back on other purchases, no annual fee, Purchase Protection up to 90 days",
        url: "https://www.americanexpress.com/us/credit-cards/card/blue-cash-everyday",
      },
      {
        claim: "American Express accepted in over 200 countries and territories (Jul 2026)",
        url: "https://www.americanexpress.com/en-us/credit-cards/credit-intel/where-is-american-express-accepted/",
      },
      {
        claim: "American Express: 190M+ merchant locations; accepted at 99% of US places that take credit cards (Nilson Report)",
        url: "https://www.businesswire.com/news/home/20260925237468/en/American-Express-is-Now-Accepted-at-More-Than-190-Million-Merchant-Locations-Worldwide-Acceptance-Outside-the-U.S.-Has-More-Than-Doubled-in-Last-Four-Years",
      },
      {
        claim: "American Express cards-in-force 152.8 million (Dec 31, 2025)",
        url: "https://www.sec.gov/Archives/edgar/data/4962/000000496226000037/q425exhibit992.htm",
      },
      {
        claim: "Mastercard and Maestro cards issued: 3.7 billion (Dec 31, 2025)",
        url: "https://s25.q4cdn.com/479285134/files/doc_financials/2025/q4/4Q25-Mastercard-Earnings-Release.pdf",
      },
      { claim: "Mastercard accepted in more than 210 countries and territories", url: "https://mastercard.com/us/en/for-the-world/about-us.html" },
      {
        claim: "American Express discloses no numeric average merchant discount rate",
        url: "https://fortune.com/company-assets/1678/quartr/annual-report-10-k-eb08f-2026-02-06-05-27-33.pdf",
      },
    ],
    checkedOn: FRESHNESS_2027_01_CHECK_DATE,
    retiredClaims: [
      "$695",
      "~190 countries",
      "vs 190 countries",
      "~210+ countries",
      "countries (2025)",
      "2.5-3.5%",
      "1.5-2.9%",
      "World Elite typical",
      "World Elite average",
      "($495+)",
      "120-day purchase protection",
      "120 days (Purchase Protection)",
      "Amex's 120 days",
      "90-180 days",
      "4x on hotels",
      "~135 million",
      "Amex's 135 million",
      "~2.8 billion",
      "2,800 million",
      "$0-$5,000 typical",
      "1-1.5%",
      "longest in industry",
      "longest available",
      "highest in market",
      "most widely accepted",
    ],
  },
};
