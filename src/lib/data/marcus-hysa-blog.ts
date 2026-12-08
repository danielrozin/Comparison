/**
 * YMYL rewrite of /blog/marcus-goldman-sachs-hysa-rate-2026.
 * The URL stays; the repo copy replaces the DB row.
 *
 * marcus.com returns HTTP 403 to scripted fetches (curl/WebFetch), so the Marcus pages were read in a real
 * browser session on 8 December 2026:
 * - /us/en/savings/high-yield-savings: Online Savings Account 3.50% APY "as of December 08, 2026"; no fees, no
 *   minimum deposit; maximum balance limits apply; 1.00% APY referral boost for 3 months, up to 5 friends.
 * - /us/en/faqs: no minimum deposit (account may be closed if unfunded for 60 days); no minimum balance; no fees for
 *   ACH or wire transfers; no limit on withdrawals; no debit or ATM card (ACH or wire only); interest compounded
 *   daily and credited monthly; interest starts the business day the deposit is received; $1,000,000 max per
 *   account and $3,000,000 per owner; transfers made by 12 pm ET on a business day processed that day; direct
 *   deposit allowed; Marcus is a brand of Goldman Sachs Bank USA; deposits provided by Goldman Sachs Bank USA,
 *   Salt Lake City Branch.
 *   (The savings product page says same-day transfers of "$100,000 or less" while the FAQ says "$1,000,000 or
 *   less"; the copy states the cutoff time only. Lead may want to re-check.)
 * - /us/en/savings/high-yield-cds and /no-penalty-cds: CD APYs as of December 08, 2026 (table in copy); $500 minimum.
 * - /us/en/savings/fdic-bank-insurance: $250,000 per depositor, per FDIC-insured bank, per ownership category; up to
 *   4 joint owners; up to 6 beneficiaries.
 * Competitor APYs read from official pages on 8 December 2026: Ally Savings 3.20% APY on all balance tiers
 * ("accurate as of 12/08/2026"); Capital One 360 Performance Savings 3.20% APY on all balances ("effective as of
 * 12/8/2026"); American Express High Yield Savings 3.20% APY ("accurate as of 12/08/2026").
 * Also: FDIC National Rates and Rate Caps (savings national rate 0.39%, as of 16 Nov 2026); FDIC BankFind
 * (Goldman Sachs Bank USA, cert 33124, New York, parent The Goldman Sachs Group); Federal Reserve Large Commercial
 * Banks list (Goldman Sachs Bank USA rank 5 by consolidated assets, 30 Jun 2026); goldmansachs.com history
 * (founded 1869).
 *
 * Corrected vs the old post: savings APY ~4.10% -> 3.50%; 1-year CD ~4.50% -> 4.60%; 7-month No-Penalty CD
 * ~3.90% -> 3.75%; Ally ~4.00% -> 3.20%; Amex ~4.00% -> 3.20%; "federal law limits savings transfers" -> Marcus
 * sets no withdrawal limit; FDIC wording now "per FDIC-insured bank, per ownership category".
 * Removed (no official source, or a ranking/advice): SoFi, CIT and UFB rates (not read from their pages today),
 * "best no-frills HYSA" / "top pick" / "hard to beat" verdicts, "who should open" advice list, "no major security
 * incidents since 2016", the 2016 launch date and the Marcus Goldman name origin (not on an official page I could
 * read), "passes Fed increases within weeks", "1-3 business days micro-deposit" timing, "10 minutes to open",
 * Ally ATM counts.
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const MARCUS_HYSA_BLOG_SLUG = "marcus-goldman-sachs-hysa-rate-2026";

/** Original DB publish date is preserved; only updatedAt moves. */
const PUBLISHED_AT = "2026-06-26T11:15:16.439Z";
const UPDATED_AT = "2026-12-08T00:00:00Z";

const MARCUS_HYSA = "https://www.marcus.com/us/en/savings/high-yield-savings";
const MARCUS_FAQS = "https://www.marcus.com/us/en/faqs";
const MARCUS_CDS = "https://www.marcus.com/us/en/savings/high-yield-cds";
const MARCUS_NPCD = "https://www.marcus.com/us/en/savings/no-penalty-cds";
const MARCUS_FDIC = "https://www.marcus.com/us/en/savings/fdic-bank-insurance";
const ALLY_SAVINGS = "https://www.ally.com/bank/online-savings-account/";
const COF_360 = "https://www.capitalone.com/bank/savings-accounts/online-performance-savings-account/";
const AMEX_HYSA = "https://www.americanexpress.com/en-us/banking/online-savings/account/";
const FDIC_RATES = "https://www.fdic.gov/national-rates-and-rate-caps";
const FDIC_BANKFIND = "https://banks.data.fdic.gov/bankfind-suite/bankfind";
const FED_LBR = "https://www.federalreserve.gov/releases/lbr/current/default.htm";
const GS_HISTORY = "https://www.goldmansachs.com/our-firm/history";

export const MARCUS_HYSA_FAQS = [
  {
    question: "What is the Marcus HYSA rate right now?",
    answer:
      "Marcus by Goldman Sachs pays 3.50% APY on its Online Savings Account (its high-yield savings account) as of December 8, 2026. The rate is variable and can change at any time before or after you open the account.",
  },
  {
    question: "Is the Goldman Sachs high-yield savings account the same as Marcus?",
    answer:
      "Yes. Marcus by Goldman Sachs is a brand of Goldman Sachs Bank USA, and its deposit accounts are provided by Goldman Sachs Bank USA, Salt Lake City Branch. The Goldman Sachs high-yield savings account is the Marcus Online Savings Account.",
  },
  {
    question: "Does the Marcus HYSA have a minimum deposit or fees?",
    answer:
      "No. Marcus says there is no minimum deposit to open, no minimum balance and no fees. It may close an account that is not funded within 60 days of opening.",
  },
  {
    question: "How many withdrawals can I make from Marcus savings?",
    answer:
      "Marcus says there is currently no limit on the number of withdrawals or transfers from its Online Savings Account. Money moves out by ACH or wire transfer to a bank account, because there is no debit or ATM card.",
  },
  {
    question: "Is Marcus FDIC insured?",
    answer:
      "Yes. Goldman Sachs Bank USA is a member of the FDIC. Deposits are insured up to $250,000 per depositor, per FDIC-insured bank, per ownership category.",
  },
  {
    question: "How often does Marcus pay interest?",
    answer:
      "Interest is compounded daily and credited to the account monthly. You start earning interest on the business day Marcus receives your deposit.",
  },
  {
    question: "What are Marcus CD rates?",
    answer:
      "As of December 8, 2026, Marcus lists 4.60% APY on its 12-month High-Yield CD and 4.70% on its 18-month and 2-year CDs, plus 3.75% to 4.00% APY on No-Penalty CDs. All need a $500 minimum deposit.",
  },
];

const FAQ_SECTION = MARCUS_HYSA_FAQS.map((faq) => `### ${faq.question}\n\n${faq.answer}`).join("\n\n");

const CONTENT = `**Updated Dec 2026.** The Marcus by Goldman Sachs high-yield savings account (called the Online Savings Account) pays **3.50% APY as of December 8, 2026**. It has no fees, no minimum deposit and no minimum balance, and it is FDIC insured through Goldman Sachs Bank USA. The rate is variable, so check marcus.com for today's figure before you open an account.

| Marcus Online Savings Account | Details (as of Dec 8, 2026) |
| --- | --- |
| APY | 3.50% (variable) |
| Minimum deposit to open | $0 (account may be closed if not funded within 60 days) |
| Minimum balance | None |
| Monthly or transfer fees | None charged by Marcus |
| Withdrawal limit | No limit on number of withdrawals or transfers |
| Debit or ATM card | No; move money by ACH or wire transfer |
| Interest | Compounded daily, credited monthly |
| Maximum balance | $1,000,000 per account; $3,000,000 per owner across Marcus deposit accounts |
| FDIC insurance | Up to $250,000 per depositor, per FDIC-insured bank, per ownership category |
| Bank | Goldman Sachs Bank USA, Salt Lake City Branch, Member FDIC |

*Table: Marcus high-yield savings account rate and terms, read from marcus.com on December 8, 2026.*

*This page is general information, not financial advice. Rates change often; confirm the current APY and terms on marcus.com, and talk to a financial professional about your own situation.*

## What is the Marcus HYSA rate today?

3.50% APY as of December 8, 2026, according to marcus.com. Marcus says the APY may change at any time before or after the account is opened. For context, the FDIC's national rate for savings accounts was 0.39% as of November 16, 2026.

Marcus also runs a referral program: an existing account owner and a new customer they refer can each get a 1.00% APY boost on their Online Savings Account for 3 months, on top of the standard rate. An owner can refer up to 5 friends. Terms apply, and after 3 months the account goes back to the standard APY.

## Is the Goldman Sachs HYSA the same as Marcus?

Yes. Marcus by Goldman Sachs is a brand of Goldman Sachs Bank USA, and all Marcus deposit products are provided by Goldman Sachs Bank USA, Salt Lake City Branch. Goldman Sachs was founded in 1869. In the Federal Reserve's list of large US commercial banks (data as of June 30, 2026), Goldman Sachs Bank USA ranked fifth by consolidated assets. For how the parent firm compares with its biggest rival, see [Goldman Sachs vs JPMorgan](/compare/goldman-sachs-vs-jpmorgan).

## Does the Marcus HYSA have fees or a minimum?

No. Marcus does not require a minimum deposit to open the account or a minimum balance to keep it, and it does not charge fees on the account. It also does not charge for ACH or wire transfers in or out, although your other bank may. Marcus notes it may close an account that is not funded within 60 days, or one that does not keep a positive balance for 60 days.

## How do deposits and withdrawals work?

- **Adding money:** transfer from a linked account at another bank, or set up direct deposit from your employer. You start earning interest on the business day Marcus receives the deposit.
- **Taking money out:** send an ACH or wire transfer to a linked bank account. There is no debit card or ATM card.
- **Timing:** Marcus says transfers made through Marcus by 12 p.m. ET on a business day are processed by 5 p.m. ET that day. Your receiving bank decides when the funds become available.
- **Limits:** Marcus currently sets no limit on the number of withdrawals or transfers.

## How does Marcus compare with other online savings accounts?

| Account | APY | Minimum to earn APY | Monthly fee | Rate date |
| --- | --- | --- | --- | --- |
| Marcus Online Savings Account | 3.50% | None | None | Dec 8, 2026 |
| Ally Bank Savings Account | 3.20% (all balance tiers) | None | None | Dec 8, 2026 |
| Capital One 360 Performance Savings | 3.20% (all balances) | None | None | Dec 8, 2026 |
| American Express High Yield Savings | 3.20% | None | None | Dec 8, 2026 |

*Table: advertised savings APYs read from each bank's official page on December 8, 2026. All rates are variable.*

Rate is only one difference: features such as checking accounts, cards and ATM access vary by bank, so check each bank's own terms. See [Ally Bank vs Marcus by Goldman Sachs](/compare/ally-bank-vs-marcus-by-goldman-sachs) for a feature comparison, or [Chase vs Marcus](/compare/chase-vs-marcus) if you are weighing a branch bank against an online one.

## What are Marcus CD rates?

| Marcus CD | APY (Dec 8, 2026) | Minimum deposit |
| --- | --- | --- |
| 6-month High-Yield CD | 4.00% | $500 |
| 9-month High-Yield CD | 4.30% | $500 |
| 12-month High-Yield CD | 4.60% | $500 |
| 18-month High-Yield CD | 4.70% | $500 |
| 2-year High-Yield CD | 4.70% | $500 |
| 7-month No-Penalty CD | 3.75% | $500 |
| 11-month No-Penalty CD | 4.00% | $500 |
| 13-month No-Penalty CD | 3.80% | $500 |

*Table: Marcus CD rates from marcus.com, December 8, 2026.*

High-Yield CDs run from 6 months to 6 years and charge a penalty for withdrawing principal before maturity. Marcus offers a 10-day rate guarantee: if you deposit at least $500 within 10 days of opening and the rate on your term goes up in that time, you get the higher rate. No-Penalty CDs let you withdraw your full balance, with no penalty, starting 7 days after funding; partial withdrawals are not allowed. For the general trade-off between a savings account and a CD, see [HYSA vs CD](/compare/hysa-vs-cd).

## Is the Marcus HYSA safe?

Marcus deposit accounts are held at Goldman Sachs Bank USA, a member of the FDIC, which you can confirm in the FDIC's BankFind tool. The FDIC insures deposits up to $250,000 per depositor, per FDIC-insured bank, per ownership category. That means coverage can be higher for joint accounts (Marcus allows up to 4 joint owners) or for accounts with beneficiaries (up to 6). Marcus points customers to the FDIC's Electronic Deposit Insurance Estimator (EDIE) to work out their exact coverage.

All current figures in one place: see the [AversusB December 2026 price check](/blog/consumer-price-check-december-2026) for streaming, delivery and savings prices side by side.

## Frequently asked questions

${FAQ_SECTION}

## Sources

- [Marcus by Goldman Sachs: High Yield Online Savings Account](${MARCUS_HYSA})
- [Marcus by Goldman Sachs: FAQs](${MARCUS_FAQS})
- [Marcus by Goldman Sachs: High-Yield CDs](${MARCUS_CDS})
- [Marcus by Goldman Sachs: No-Penalty CDs](${MARCUS_NPCD})
- [Marcus by Goldman Sachs: FDIC deposit insurance](${MARCUS_FDIC})
- [Ally Bank: Savings Account](${ALLY_SAVINGS})
- [Capital One: 360 Performance Savings](${COF_360})
- [American Express: High Yield Savings Account](${AMEX_HYSA})
- [FDIC: National Rates and Rate Caps](${FDIC_RATES})
- [FDIC BankFind Suite](${FDIC_BANKFIND})
- [Federal Reserve: Large Commercial Banks](${FED_LBR})
- [Goldman Sachs: Our history](${GS_HISTORY})
`;

export const MARCUS_HYSA_ARTICLE: BlogArticle = {
  id: "blog-marcus-hysa",
  slug: MARCUS_HYSA_BLOG_SLUG,
  title: "Marcus by Goldman Sachs HYSA Rate: 3.50% APY (Dec 2026)",
  excerpt:
    "The Marcus (Goldman Sachs) high-yield savings account pays 3.50% APY as of December 8, 2026, with no fees or minimums. Terms, CD rates and how it compares.",
  content: CONTENT,
  category: "business",
  tags: ["marcus hysa", "goldman sachs hysa", "marcus by goldman sachs", "high yield savings account", "savings apy", "marcus cd rates"],
  metaTitle: "Marcus HYSA Rate 2026: APY, Fees & Limits",
  metaDescription:
    "See the Marcus by Goldman Sachs savings APY as of Dec 2026, plus fees, minimums, FDIC coverage and CD rates. Check today's rate before you open.",
  relatedComparisonSlugs: ["ally-bank-vs-marcus-by-goldman-sachs", "chase-vs-marcus", "hysa-vs-cd", "goldman-sachs-vs-jpmorgan"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: UPDATED_AT,
  viewCount: 0,
};
