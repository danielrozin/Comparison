// Fee corrections for the payment / selling compare pages (Dec 2026).
// Reported by Hassan Saleem (Technorious) on 2026-12-05 and re-checked by us
// against each company's own fee page before shipping. Where the official pages
// disagree (Cash App's Send page says 0.5%–1.75%, its Terms allow up to 2.5%),
// the copy says so instead of picking one.
// Merged into COMPARE_CONTENT_OVERRIDES in compare-content-overrides.ts.

import type { CompareContentOverride, FactCheckCredit } from "@/lib/data/compare-content-overrides";

export const DEC_5_2026_CHECK_DATE = "2026-12-05";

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
};
