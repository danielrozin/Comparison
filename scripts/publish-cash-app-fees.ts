/**
 * Publish: Cash App fees explained (Dec 2026).
 *
 * Hand-written, sourced article. Every figure was checked against Cash App's,
 * PayPal's and Venmo's own fee pages on 2026-12-05 (fee check by Hassan Saleem
 * of Technorious, re-verified by us). Links to the Technorious calculator.
 *
 * Run in CI against prod:
 *   gh workflow run publish-editorial.yml -f script=scripts/publish-cash-app-fees.ts
 *
 * Idempotent: saveBlogArticle upserts by slug.
 */

import { saveBlogArticle, type BlogArticle } from "../src/lib/services/blog-generator";

const content = `# Cash App Fees: Instant Transfers, Credit Cards, ATMs and Business Payments

*Fees checked against Cash App's, PayPal's and Venmo's own fee pages on December 5, 2026. Sources are listed at the end.*

Most of what you do on Cash App is free: sending money from your balance, bank account or debit card, receiving money, and standard transfers to your bank. You pay when you want money **fast**, when you pay **with a credit card**, when you use an **out-of-network ATM**, or when you **get paid as a business**.

## Cash App fees at a glance

| What you do | Cash App fee |
|---|---|
| Send money from balance, bank or debit card | Free |
| Send money from a credit card | 3% |
| Receive money (personal account) | Free |
| Standard transfer to your bank (1–3 business days) | Free |
| Instant transfer to your debit card | 0.5%–1.75%, $0.25 minimum |
| ATM withdrawal with the Cash Card | $2.50 per withdrawal (the ATM owner may add its own fee) |
| Receive a payment to a Cash App Business account | 2.6% + $0.15 |
| Accept a payment with Tap to Pay (business) | 3% |

## The instant transfer fee

Cash App's Send page lists the instant transfer fee as **0.5% to 1.75% of the amount, with a $0.25 minimum**. The exact rate is shown on the confirmation screen before you cash out, so you always see it before you pay. Cash App's Terms of Service allow a wider range (up to 2.5%, with a $75 maximum), which is why the in-app number is the one to trust.

What that means in dollars:

| Instant transfer | At 0.5% | At 1.75% |
|---|---|---|
| $20 | $0.25 (minimum) | $0.35 |
| $100 | $0.50 | $1.75 |
| $500 | $2.50 | $8.75 |
| $1,000 | $5.00 | $17.50 |

If you can wait one to three business days, the **standard transfer is free**.

To work out the exact cost for your amount and rate, including business payments, ATM and card fees, the [Technorious Cash App fee calculator](https://technorious.com/cash-app-fee-calculator/) lets you pick the rate Cash App shows you and compares the result with Venmo and PayPal.

## Paying with a credit card

Sending money from a linked **credit card costs 3%**, paid by the sender. A $200 payment costs $6. Linking a debit card or bank account instead makes the same payment free.

## ATM fees

Cash Card ATM withdrawals cost **$2.50 each**, and the ATM operator can charge its own fee on top. Cash App waives its ATM fee for customers who receive at least **$300 in paycheck direct deposits** or spend **$500 on the Cash Card** each month.

## Business account fees

Personal accounts receive money free. A **Cash App Business** account pays **2.6% + $0.15** on each payment received from another Cash App account, and **3%** on payments accepted with **Tap to Pay**. The fee is taken out of the payment automatically.

## Cash App vs PayPal vs Venmo: fees side by side

| Fee | Cash App | PayPal (personal) | Venmo |
|---|---|---|---|
| Send from balance or bank | Free | Free | Free |
| Send from a credit card | 3% | 2.9% + $0.30 | 3% |
| Standard transfer to bank | Free | Free | Free |
| Instant transfer | 0.5%–1.75% ($0.25 min) | 1.75% ($0.25 min, $25 max) | 1.75% ($0.25 min, $25 max) |

Two things stand out:

- **Small and mid-sized cash-outs:** Cash App is usually the same price as PayPal and Venmo or cheaper, because its range starts at 0.5%.
- **Large cash-outs:** PayPal and Venmo cap the instant fee at $25. At 1.75%, Cash App passes $25 on transfers above about $1,430, so for big amounts PayPal or Venmo can be cheaper.

For a full feature comparison, see [Cash App vs PayPal](/compare/cash-app-vs-paypal), [PayPal vs Zelle](/compare/paypal-vs-zelle) and [Venmo vs Zelle](/compare/venmo-vs-zelle).

## How to avoid Cash App fees

1. **Use standard transfers.** They're free and take 1–3 business days.
2. **Fund payments from your balance, bank or debit card**, not a credit card.
3. **Set up direct deposit** of at least $300 a month to have ATM fees waived.
4. **Check the rate on the confirmation screen** before an instant transfer. It varies, so the same amount can cost different fees.
5. **For large instant cash-outs, compare with PayPal or Venmo**, where the fee stops at $25.

## Frequently asked questions

### How much does Cash App charge to cash out $100 instantly?

Between $0.50 and $1.75, depending on the rate Cash App shows you (0.5%–1.75%). A standard transfer of $100 is free.

### Does Cash App charge to receive money?

No, not on a personal account. Business accounts pay 2.6% + $0.15 per payment received.

### Why is my Cash App instant transfer fee different from my friend's?

Cash App charges a range (0.5% to 1.75%) rather than one flat rate, and its Terms allow up to 2.5%. The rate for a given transfer is shown before you confirm.

### Is Cash App cheaper than PayPal?

For most personal use, yes or about the same: both are free for standard sends and transfers, and Cash App's instant fee starts lower. PayPal is cheaper for very large instant transfers because of its $25 cap, and slightly cheaper for card-funded sends over $300 (2.9% + $0.30 beats a flat 3% above that).

## Sources

- [Cash App: Send money (instant transfer and credit card fees)](https://cash.app/send)
- [Cash App: Online banking with no monthly fees (ATM fee and waiver)](https://cash.app/bank/no-fees)
- [Cash App for Business fees](https://cash.app/help/6521-cash-for-business-fees)
- [Cash App Terms of Service](https://cash.app/legal/us/en-us/tos)
- [PayPal consumer fees](https://www.paypal.com/us/digital-wallet/paypal-consumer-fees)
- [Venmo fees](https://venmo.com/resources/our-fees/)

*Thanks to Hassan Saleem of [Technorious](https://technorious.com/cash-app-fee-calculator/) for checking our payment fee figures.*
`;

const article: BlogArticle = {
  slug: "cash-app-fees",
  title: "Cash App Fees: Instant Transfers, Credit Cards, ATMs and Business",
  excerpt:
    "Cash App is free for most sends and standard transfers. Instant transfers cost 0.5%–1.75% ($0.25 min), credit card sends 3%, ATM withdrawals $2.50, and business payments 2.6% + $0.15. Compared with PayPal and Venmo.",
  content,
  category: "finance",
  tags: ["cash app", "fees", "paypal", "venmo", "payment apps"],
  metaTitle: "Cash App Fees: Instant Transfer, Credit Card & ATM Costs",
  metaDescription:
    "Every Cash App fee in one table: instant transfers 0.5%–1.75%, credit card 3%, ATM $2.50, business 2.6% + $0.15. Compare PayPal and Venmo and see how to avoid them.",
  relatedComparisonSlugs: ["cash-app-vs-paypal", "paypal-vs-zelle", "venmo-vs-zelle"],
  sourceQuery: "cash app fees",
  status: "published",
  publishedAt: new Date("2026-12-05T12:00:00Z"),
};

async function main() {
  console.log(`Publishing BlogArticle slug="${article.slug}"...`);
  const result = await saveBlogArticle(article, { source: "editorial" });
  if (!result) {
    console.error("FAIL: saveBlogArticle returned null (missing DATABASE_URL or dedup refusal).");
    process.exit(1);
  }
  console.log(`OK: id=${result.id}`);
  console.log(`Live URL (after ISR revalidate): https://www.aversusb.net/blog/${article.slug}`);
}

main().catch((err) => {
  console.error("Publish error:", err);
  process.exit(1);
});
