/**
 * YMYL rewrite of /blog/home-depot-credit-card (top queries: "home depot
 * credit card", "home depot 6 months no interest").
 * The URL stays; the repo copy replaces the DB row.
 *
 * Checked on 8 December 2026 against:
 * - Citi product page for The Home Depot Consumer Credit Card (rendered page:
 *   $0 annual fee, APR 29.99%, $2 minimum interest charge, 6 months everyday
 *   financing on $299+, up to 24 months during special promotions, deferred
 *   interest wording, 1-year returns, prequalify with no score impact).
 * - Citi Pro Xtra Credit Card page (pricing "as of 4/1/24": no annual fee,
 *   $1 minimum finance charge, late fee up to $40; 4x Perks).
 * - homedepot.com Credit Center fine print (APR 17.99-29.99%; 12 months on
 *   storewide $299+ valid 11/4/26-12/16/26; new-account $25/$50/$100 tiers
 *   valid through 1/27/27; Project Loan four tiers; Commercial Account 2% early
 *   pay or 60 days to pay).
 * - CFPB "Ask CFPB" deferred-interest explainer (last reviewed 22 Jan 2024).
 * - Home Depot corporate release on Pro credit (11 Jan 2022) for card features.
 * Folded in the Nov 2026 fixes from blog-fact-fixes-2026-11.ts and re-checked
 * them: APR now sourced to Citi/Home Depot (was CNBC); the "past 12-month
 * offer" is replaced by the offer live today.
 *
 * Corrected: APR shown as Citi's 29.99% product-page figure plus Home Depot's
 * published 17.99%-29.99% range (old post: flat 29.99%); the purchase-amount
 * promo ladder ($999 = 12 months, $2,000 = 24 months) is not an official
 * schedule and is replaced by the everyday offer + current promo; the old
 * deferred-interest example total was wrong ($1,770) and is replaced by a new
 * illustrative example; "Commercial Revolving Charge / net 30" replaced by the
 * Pro Xtra Credit Card and Commercial Account terms Home Depot publishes.
 * Removed (no official source found today, or ranks products): the "640+"
 * credit score, the rewards-card alternatives table (Chase, Citi Custom Cash,
 * Amex, Capital One), Synchrony/homedepot.syf.com account URL and phone number,
 * balance-transfer claims, Lowe's card claims, "one of the highest in retail",
 * the Project Loan $55,000 limit (not shown on homedepot.com today), and the
 * byline.
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const HOME_DEPOT_CARD_BLOG_SLUG = "home-depot-credit-card";

/** Original DB publish date is preserved; only updatedAt moves. */
const PUBLISHED_AT = "2026-07-17T07:58:48.286Z";
const UPDATED_AT = "2026-12-08T00:00:00Z";

const CITI_CONSUMER = "https://www.citi.com/credit-cards/citi-home-depot-consumer-credit-card";
const CITI_PRO_XTRA = "https://www.citi.com/credit-cards/home-depot-pro-xtra-credit-card";
const HD_CREDIT_CENTER = "https://www.homedepot.com/c/credit-center";
const CFPB_DEFERRED = "https://www.consumerfinance.gov/ask-cfpb/what-is-a-deferred-interest-promotion-en-40/";
const HD_PRO_CREDIT_NEWS = "https://corporate.homedepot.com/news/products/home-depot-introduces-new-and-enhanced-credit-options-pro-customers";

export const HOME_DEPOT_CARD_FAQS = [
  {
    question: "Does Home Depot offer 6 months no interest?",
    answer:
      "Yes. The Home Depot Consumer Credit Card offers 6 months of special financing on purchases of $299 or more every day. It is deferred interest: if the purchase balance is not paid in full within the 6 months, interest is charged from the purchase date. Citi says the everyday offer can change without notice.",
  },
  {
    question: "Is Home Depot financing really 0% interest?",
    answer:
      "Not in the way a 0% intro APR card is. Interest is deferred, not waived. You pay no interest only if the promotional balance is paid in full by the end of the period; otherwise interest is charged back to the purchase date.",
  },
  {
    question: "What is the APR on the Home Depot credit card?",
    answer:
      "As of December 2026, Citi's card page lists an APR of 29.99%, and Home Depot's Credit Center lists 17.99% to 29.99%, with a $2 minimum interest charge. Your card agreement shows the rate that applies to you.",
  },
  {
    question: "Does the Home Depot credit card have an annual fee?",
    answer: "No. Citi lists a $0 annual fee for The Home Depot Consumer Credit Card and for the Pro Xtra Credit Card.",
  },
  {
    question: "Does Home Depot have 12 or 24 months no interest?",
    answer:
      "Only during promotions. Home Depot is running 12 months of financing on storewide purchases of $299 or more from November 4 to December 16, 2026, and Citi says up to 24 months is offered during special promotions throughout the year.",
  },
  {
    question: "Who issues the Home Depot credit card, and can I prequalify?",
    answer:
      "Citi issues The Home Depot Consumer Credit Card and the Pro Xtra Credit Card. Citi lets you check whether you prequalify for the consumer card with no impact to your credit score.",
  },
];

const FAQ_SECTION = HOME_DEPOT_CARD_FAQS.map((faq) => `### ${faq.question}\n\n${faq.answer}`).join("\n\n");

const CONTENT = `**Updated Dec 2026.** Yes, the Home Depot credit card offers 6 months with no interest on purchases of $299 or more, every day, but only if you pay the full purchase balance before the 6 months end. It is deferred interest: if any of that balance is left, interest is charged from the original purchase date. The Home Depot Consumer Credit Card is issued by Citi, has no annual fee and, as of December 2026, carries an APR of up to 29.99%.

*General information, not financial advice. Terms change; check Citi's card page, the Home Depot Credit Center and your card agreement before you apply.*

## Home Depot credit card at a glance

| Feature | The Home Depot Consumer Credit Card |
| --- | --- |
| Issuer | Citi |
| Annual fee | $0 |
| APR | 29.99% on Citi's card page; 17.99% to 29.99% in Home Depot's Credit Center fine print |
| Minimum interest charge | $2 |
| Everyday financing | 6 months on purchases of $299 or more (deferred interest) |
| Promotional financing | Up to 24 months during special promotions; 12 months on storewide $299+ purchases through Dec 16, 2026 |
| New-account offer | Save $25, $50 or $100 on one purchase within 30 days of opening (through Jan 27, 2027) |
| Returns | Up to one year, subject to Home Depot's return policy |
| Where it works | Home Depot stores and homedepot.com only |
| Prequalify | Yes, with no impact to your credit score |

*Table: Home Depot Consumer Credit Card terms published by Citi and The Home Depot, checked December 8, 2026.*

## Does Home Depot offer 6 months no interest?

Yes. Citi says the card offers special financing for purchases of $299 or more, with 6 months as the everyday offer. Citi's pricing note adds that the 6-month everyday offer is subject to change without notice and is for consumer accounts in good standing.

To use it well, divide the purchase by six and pay at least that much each month. A $600 purchase needs $100 a month to be cleared in time. The minimum payment on your bill is usually less than that.

## How does deferred interest work?

Citi's wording is direct: interest will be charged to your account from the purchase date if the purchase balance is not paid in full within the promotional period. The Consumer Financial Protection Bureau (CFPB) explains the same idea and adds a few rules worth knowing:

- **You must pay the full balance by the end date.** Otherwise you could owe all the interest that was deferred, going back to the purchase date.
- **Late payments can cost you.** The CFPB says being more than 60 days late on a minimum payment can end the deferred-interest period, and any late payment can bring a late fee.
- **Minimum payments usually are not enough** to pay the balance off in time.
- **Where extra payments go changes near the end.** Payments above the minimum normally go to higher-APR balances first. In the last two billing cycles of the promotion, the CFPB says the extra must go to the deferred-interest purchase.
- **Other purchases can lose their grace period** if you do not pay the full card balance, including the promotional amount.

**An illustrative example.** You buy a $1,200 appliance on a 12-month promotion and pay $90 a month. After 12 months you have paid $1,080, and $120 is still owed. Because the balance was not cleared, interest is charged back to the purchase date on the declining balance. At a 29.99% APR that is roughly $210 (our estimate; the issuer's actual figure depends on daily balances and your card agreement). Paying $100 a month instead would have cost no interest.

A true 0% intro APR card works differently: interest starts only on the balance left when the intro period ends and is not charged back to the purchase date.

## What financing promotions does Home Depot run?

Besides the everyday 6 months, Citi says up to 24 months of financing is available during special promotions held throughout the year. As of December 8, 2026, Home Depot's Credit Center shows 12 months of financing on storewide purchases of $299 or more, valid November 4 to December 16, 2026. Each promotion has its own length and minimum, so read the offer at checkout or in the Credit Center before you buy.

## What is the new-account discount?

Home Depot's fine print, valid through January 27, 2027, gives new accounts one discount on a single-receipt purchase made within 30 days of opening:

- $25 off a purchase of $25 up to $299
- $50 off a purchase of $300 up to $999
- $100 off a purchase of $1,000 or more

It excludes tax and delivery fees, is subject to credit approval and does not apply to prior purchases or gift cards. There are no ongoing points or cash back on the consumer card.

## What is the Home Depot Project Loan?

The Project Loan is an installment loan rather than a card. Home Depot's Credit Center lists these terms as of December 2026:

| Term | Fixed APR |
| --- | --- |
| 66 monthly payments | 7.42% |
| 78 monthly payments | 12.86% |
| 90 monthly payments | 16.24% |
| 114 monthly payments | 19.96% |

*Table: Home Depot Project Loan tiers; term and APR depend on credit approval (homedepot.com Credit Center, December 8, 2026).*

You get 6 months from approval to buy everything for the project, the APR is fixed for the life of the loan, there is no down payment, and monthly payments will not exceed $20 per $1,000 spent (for example, $160 a month for $8,000). It is not available in Puerto Rico, the U.S. Virgin Islands or Guam. Unlike the card's promotions, the loan charges interest from the start, but it is not deferred interest.

## What credit does Home Depot offer to Pros?

Two business products, both run with Citi:

- **Pro Xtra Credit Card.** A commercial revolving card with flexible monthly payments or pay in full. Citi lists no annual fee, a $1 minimum finance charge and a late fee of up to $40 (pricing as of April 1, 2024). Registered Pro Xtra members earn Perks four times faster on card purchases, and purchases can be tracked by PO number, job name or job number.
- **Commercial Account.** A pay-in-full account. Home Depot offers a 2% early pay discount on the purchase subtotal if you pay the invoice online within 20 days, or 60 days to pay.

Both let a business issue cards to employees, according to Home Depot's announcement of the Pro credit program.

## Is the Home Depot credit card worth it?

It depends on how you pay. The card has no annual fee and no rewards, so its value is the financing and the one-time new-account discount. It works for a planned purchase you can pay off before the promotion ends. If you are likely to carry a balance past the end date, deferred interest at up to 29.99% makes it an expensive way to borrow. If you are still deciding where to shop, our [Home Depot vs Lowe's](/compare/home-depot-vs-lowes) and [Home Depot vs Menards](/compare/home-depot-vs-menards) comparisons cover the stores themselves.

If you would rather not take on new credit, our [credit card vs debit card](/compare/credit-card-vs-debit-card) comparison explains the trade-offs, and [does Home Depot take Apple Pay](/blog/does-home-depot-take-apple-pay) covers other ways to pay at checkout. For a decision about your own finances, talk to Citi or a financial professional.

## How do I manage or pay my Home Depot card?

Sign in through the Credit Center on homedepot.com or through Citi's card page, where you can pay, check your balance and see when each promotion ends. Set a payment large enough to clear each promotional purchase before its end date, which the CFPB notes may differ from your regular due date.

## Frequently asked questions

${FAQ_SECTION}

## Sources

- [Citi: The Home Depot Consumer Credit Card](${CITI_CONSUMER})
- [Citi: Pro Xtra Credit Card](${CITI_PRO_XTRA})
- [The Home Depot: Credit Card Services (Credit Center)](${HD_CREDIT_CENTER})
- [Consumer Financial Protection Bureau: How does a deferred interest promotion work?](${CFPB_DEFERRED})
- [The Home Depot: New and Enhanced Credit Options for Pro Customers (Jan 2022)](${HD_PRO_CREDIT_NEWS})
`;

export const HOME_DEPOT_CARD_ARTICLE: BlogArticle = {
  id: "blog-home-depot-credit-card",
  slug: HOME_DEPOT_CARD_BLOG_SLUG,
  title: "Home Depot Credit Card: 6 Months No Interest, APR and Fees",
  excerpt:
    "The Citi-issued Home Depot card has no annual fee and 6 months of deferred-interest financing on $299+. See the APR, current promos, Project Loan and how deferred interest works.",
  content: CONTENT,
  category: "finance",
  tags: [
    "home depot credit card",
    "home depot 6 months no interest",
    "home depot financing",
    "deferred interest",
    "home depot project loan",
    "pro xtra credit card",
  ],
  metaTitle: "Home Depot Credit Card: 6 Months No Interest",
  metaDescription:
    "See how Home Depot's 6 months no interest works on $299+, the card's APR and fees, current promos and the Project Loan before you apply.",
  relatedComparisonSlugs: ["home-depot-vs-lowes", "home-depot-vs-menards", "credit-card-vs-debit-card"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: UPDATED_AT,
  viewCount: 0,
};
