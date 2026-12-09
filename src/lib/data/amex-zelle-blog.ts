/**
 * Repo override for /blog/does-amex-have-zelle-in-2026-alternatives-explained.
 *
 * Checked 2026-12-09 against:
 * - americanexpress.com Zelle FAQ (Rewards Checking) and Zelle with Rewards Checking page
 * - americanexpress.com Rewards Checking product page (APY 1.00% "accurate as of 12/8/2026",
 *   no monthly fees, no minimum balance, Zelle "Enrollment required")
 * - americanexpress.com Zelle with Business Checking page (admin users, Zelle tag, no Amex fee)
 * - americanexpress.com Send & Split page and terms (eligible cards, Add Money limits
 *   Centurion $5,000 / Platinum $4,000 / other consumer cards $2,000 per rolling 30 days,
 *   $10,000 per Send transaction, Add Money posts as a purchase, earns no rewards, no fee)
 * - americanexpress.com High Yield Savings page (no Zelle; transfers to/from Rewards Checking)
 * - zelle.com bank search: "American Express National Bank" is listed (autocomplete endpoint)
 *
 * Folded in the Nov 2026 hand-checked fixes (blog-fact-fixes-2026-11.ts) and re-checked them.
 *
 * Corrected vs the old post: Zelle also works on Amex Business Checking (old post said
 * Rewards Checking only); transfers "typically in minutes", some up to three business days
 * (was "instant"); Venmo/PayPal sends from an Amex card go through Send & Split and the
 * Add Money step posts as a purchase at the purchase APR with no rewards (old post implied a
 * free direct card link); Amex sets no receiving limit; cancellation rules restated per Amex.
 *
 * Removed as unverifiable or unsupported by an official source: the Amex/Chase/Venmo/PayPal
 * feature table (app "quality" ratings, Venmo/PayPal standard transfer days, Chase
 * "PayPal integration"), the claim that Amex covers unauthorized Zelle transactions in a
 * specific way, "Cash App or Square Cash accepts credit cards", and the "why Amex limited
 * Zelle" speculation. Exact Zelle sending limits are not published on a public Amex page
 * (they sit behind login), so no dollar figure is stated for Zelle.
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const AMEX_ZELLE_BLOG_SLUG = "does-amex-have-zelle-in-2026-alternatives-explained";

const PUBLISHED_AT = "2026-06-26T06:43:02.539Z";
const UPDATED_AT = "2026-12-09T00:00:00Z";

const ZELLE_FAQ_URL = "https://www.americanexpress.com/en-us/banking/online-checking/frequently-asked-questions/zelle/";
const ZELLE_PAGE_URL = "https://www.americanexpress.com/en-us/banking/online-checking/zelle/";
const CHECKING_URL = "https://www.americanexpress.com/en-us/banking/checking-account/";
const BIZ_ZELLE_URL = "https://www.americanexpress.com/en-us/banking/online-checking/zelle-small-business/";
const SEND_SPLIT_URL = "https://www.americanexpress.com/en-us/services/send-and-split/";
const SAVINGS_URL = "https://www.americanexpress.com/en-us/banking/online-savings/account/";
const ZELLE_GET_STARTED_URL = "https://www.zelle.com/get-started";

export const AMEX_ZELLE_FAQS: { question: string; answer: string }[] = [
  {
    question: "Does Amex have Zelle?",
    answer:
      "Yes, but only on checking. Zelle works with the American Express Rewards Checking account and American Express Business Checking, not with Amex credit or charge cards.",
  },
  {
    question: "Does Amex checking have Zelle?",
    answer:
      "Yes. Amex Rewards Checking customers can enroll in Zelle with the email or U.S. mobile number tied to the account and send, request or receive money in the Amex App or online.",
  },
  {
    question: "Does Amex savings have Zelle?",
    answer:
      "No. American Express requires enrollment in Zelle with a Rewards Checking account, so the High Yield Savings account can't send Zelle payments directly. You can move money to Rewards Checking first.",
  },
  {
    question: "Is Zelle free with American Express?",
    answer:
      "Yes. American Express doesn't charge any fees for using Zelle in the Amex App or online, though mobile carrier fees may apply.",
  },
  {
    question: "What is the American Express Zelle limit?",
    answer:
      "American Express sets no limit on receiving money with Zelle. Sending limits do apply; Amex shows them on its banking transaction-limits page after you log in.",
  },
  {
    question: "Can I use Zelle with my American Express credit card?",
    answer:
      "No. Amex credit and charge cards can't send Zelle payments. U.S. consumer cardholders can pay Venmo and PayPal users with Send & Split in the Amex App instead.",
  },
];

const faqMarkdown = AMEX_ZELLE_FAQS.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n");

const CONTENT = `**Updated Dec 2026.** Yes, American Express has Zelle, but only through its checking accounts: Amex Rewards Checking for consumers and American Express Business Checking for small businesses. You enroll in the "Pay" section of the Amex App or online, and Amex charges no fee. Amex credit cards, charge cards and the High Yield Savings account can't send Zelle payments.

| Amex account | Zelle? | Amex fee | How to pay people instead |
| --- | --- | --- | --- |
| Rewards Checking (consumer) | Yes, enrollment required | None (carrier fees may apply) | Not needed |
| Business Checking | Yes, for admin users | None | Not needed |
| High Yield Savings | No | Not applicable | Move money to Rewards Checking, then use Zelle |
| Consumer credit or charge card | No | Not applicable | Send & Split to Venmo or PayPal users |
| Small business, corporate or prepaid card | No | Not applicable | Not eligible for Send & Split |

*Table: which American Express accounts work with Zelle, per americanexpress.com, as of December 2026.*

This page is general information, not financial advice. Check terms, limits and fees with American Express before you send money.

## Does Amex checking have Zelle?

Yes. Zelle is built into Amex Rewards Checking. American Express states that "enrollment in Zelle with a Rewards Checking account is required to use the service." You enroll with the email address or U.S. mobile number tied to your Rewards Checking account.

Zelle's own bank search on zelle.com also lists "American Express National Bank."

As of December 8, 2026, American Express lists Rewards Checking with a 1.00% APY, no fee to open, no monthly fees and no minimum balance. Rates can change at any time, so confirm on the [Amex Rewards Checking page](${CHECKING_URL}).

## How do you send money with Zelle on Amex?

American Express describes these steps:

1. Log in to the Amex App or your account online.
2. Go to the "Pay" section of your Rewards Checking account.
3. Select "Send Money with Zelle," then "Get Started," and enroll your email or U.S. mobile number.
4. Choose a contact or enter a trusted recipient's email or U.S. mobile number, add the amount and an optional note.
5. Review, then tap "Send."

You can also send money today, schedule a payment for a later date, set up recurring payments, request money, or pay by scanning a Zelle QR code in the Amex App. Scheduled and recurring payments only work if the recipient is already enrolled with Zelle.

## How fast is Amex Zelle?

Payments between enrolled users typically arrive in minutes. American Express notes that select transactions could take up to three business days. Both the sender and the recipient need U.S.-based bank or credit union accounts.

## Is Zelle free with American Express?

Yes. American Express says it doesn't charge any fees for using Zelle in the Amex App or online. Your mobile carrier's message and data fees may still apply. The same no-fee rule applies on Business Checking.

## What are the Amex Zelle limits?

American Express sets no limit on receiving money with Zelle. Sending limits do apply, and Amex lists them on its banking transaction-limits page, which you see after logging in. If a scheduled payment would push you over your sending limit on the payment date, Amex says that payment will not be completed.

## Can you use Zelle with an Amex credit card?

No. Zelle moves money between bank accounts, and Amex only connects it to Rewards Checking and Business Checking. If you hold an Amex credit or charge card, you have two options:

- **Zelle through another bank.** Many U.S. banks offer Zelle in their own apps. See how it works at [Wells Fargo](/blog/does-wells-fargo-have-zelle-in-2026-guide) and [Capital One](/blog/does-capital-one-have-zelle).
- **Amex Send & Split.** This feature in the Amex App lets you pay Venmo or PayPal users from a U.S. consumer Amex card.

## How does Amex Send & Split work?

Send & Split is available in the Amex App for U.S. Basic Consumer Cards issued by American Express National Bank. Prepaid, corporate and small business cards are not eligible. You link your Venmo or PayPal account, then:

- **Send:** add money from your card to an Amex Send Account (a stored balance account) and send it to any U.S. Venmo or PayPal user. They don't need an Amex card.
- **Split:** pick a card purchase, split it with Venmo or PayPal users and get paid back as a statement credit or to your linked account.

Things to know before you use Send:

| Send & Split detail | What American Express says |
| --- | --- |
| Fee to add money or send | None from American Express (Venmo also charges no fee to send from the Send Account) |
| How the add-money charge posts | As a purchase on your card, subject to your purchase APR; not a cash advance |
| Rewards on add-money charges | None |
| Add-money limit (rolling 30 days) | Centurion $5,000; Platinum Card $4,000; other eligible consumer cards $2,000 |
| Send limit | Up to $10,000 per transaction, plus a rolling 30-day send limit |

*Table: Amex Send & Split terms, per americanexpress.com, as of December 2026.*

Weighing the apps themselves? Compare [Venmo vs Zelle](/compare/venmo-vs-zelle) and [PayPal vs Zelle](/compare/paypal-vs-zelle).

## Is Zelle safe to use with Amex?

Zelle is meant for people you know and trust. American Express states that neither Amex nor Zelle offers purchase protection for Zelle payments, for example if an item you paid for never arrives. Once a recipient is enrolled, the money goes straight to their bank account and generally can't be canceled. Amex says you can cancel only if the recipient hasn't enrolled yet or the payment is under security review, and future-dated payments can be canceled until 11:59 p.m. ET the day before.

If you think you were scammed or sent money in error, American Express lists 1-877-221-2639 for Rewards Checking customers.

For more on bank accounts, cards and payment apps, see our [personal finance guide](/guides/personal-finance).

## Frequently asked questions

${faqMarkdown}

## Sources

- [American Express: Frequently Asked Questions: Zelle](${ZELLE_FAQ_URL})
- [American Express: Zelle with Rewards Checking](${ZELLE_PAGE_URL})
- [American Express: Rewards Checking account](${CHECKING_URL})
- [American Express: Use Zelle with Amex Business Checking](${BIZ_ZELLE_URL})
- [American Express: Send & Split](${SEND_SPLIT_URL})
- [American Express: High Yield Savings account](${SAVINGS_URL})
- [Zelle: Get started (bank search)](${ZELLE_GET_STARTED_URL})
`;

export const AMEX_ZELLE_ARTICLE: BlogArticle = {
  id: "blog-amex-zelle",
  slug: AMEX_ZELLE_BLOG_SLUG,
  title: "Does Amex Have Zelle? Yes, on Checking (2026)",
  excerpt:
    "Yes. Zelle works with Amex Rewards Checking and Business Checking at no Amex fee, but not with Amex credit cards or savings. Cardholders can use Send & Split instead.",
  content: CONTENT,
  category: "business",
  tags: ["American Express", "Zelle", "Amex Rewards Checking", "Send & Split", "P2P payments", "money transfer"],
  metaTitle: "Does Amex Have Zelle? Yes, on Checking",
  metaDescription:
    "See which American Express accounts work with Zelle, what it costs and its limits, plus how Amex cardholders can pay Venmo or PayPal users instead.",
  relatedComparisonSlugs: ["venmo-vs-zelle", "paypal-vs-zelle"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: UPDATED_AT,
  viewCount: 0,
};
