/**
 * How to file your 2026 taxes for free. New repo post, 2 January 2027 (daily build), linked to
 * the new TurboTax vs H&R Block page.
 * Sources (read 1-2 January 2027):
 * - turbotax.intuit.com free-edition.jsp: "Simple Form 1040 returns only", what it covers and not.
 * - hrblock.com/online-tax-filing (copy of Jan 1, 2027): Free Online, "~51% of filers qualify",
 *   what it covers.
 * - irs.gov/e-file-do-your-taxes-for-free (updated Oct 21, 2026): "IRS Free File has closed.
 *   Please check back January 2027." The $95,000 figure on it isn't dated for 2027, so not used.
 * - irs.gov newsroom IR-2026-05 (Jan 9, 2026): last season's Free File limit, AGI $89,000 or less.
 * - irs.gov/individual-tax-filing (Dec 28, 2026): April 15, 2027 deadline. MeF status page
 *   (Dec 30, 2026): opening date for individual returns "TBD".
 * Not used: Direct File (irs.gov page refused our reader; no 2027 status found first-hand).
 * No affiliate links.
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const FILE_TAXES_FREE_BLOG_SLUG = "file-taxes-free";

const PUBLISHED_AT = "2027-01-02T00:00:00Z";

const TT_FREE = "https://turbotax.intuit.com/personal-taxes/online/free-edition.jsp";
const HRB_ONLINE = "https://www.hrblock.com/online-tax-filing/";
const IRS_FREE_FILE = "https://www.irs.gov/e-file-do-your-taxes-for-free";
const IRS_FREE_FILE_2026 = "https://www.irs.gov/newsroom/use-irs-free-file-to-conveniently-file-your-return-at-no-cost";
const IRS_FILING = "https://www.irs.gov/individual-tax-filing";

export const FILE_TAXES_FREE_FAQS = [
  {
    question: "Can I file my 2026 taxes for free?",
    answer:
      "Yes, if your return is simple. TurboTax Free Edition and H&R Block Free Online both file a simple federal return and a state return at no cost, and IRS Free File reopens in January 2027.",
  },
  {
    question: "Which free version covers unemployment income?",
    answer:
      "H&R Block Free Online covers unemployment income on Form 1099-G. TurboTax Free Edition doesn't, so you'd have to pay for Deluxe there.",
  },
  {
    question: "When does IRS Free File open in 2027?",
    answer:
      "The IRS says Free File has closed for now and to check back in January 2027. Last season it was open to people with adjusted gross income of $89,000 or less.",
  },
  {
    question: "When can I start filing in 2027?",
    answer:
      "The IRS hasn't set the date it starts accepting 2026 returns yet. You can prepare your return before then and file once it opens. The deadline is April 15, 2027.",
  },
  {
    question: "What makes a return too complicated to file for free?",
    answer:
      "At TurboTax, itemized deductions, freelance income, stock or crypto sales and rental income all need a paid edition. H&R Block's free version also leaves out most schedules beyond a few credits and deductions.",
  },
];

const CONTENT = `**Updated January 2, 2027.** You can file a **simple 2026 return for free** with TurboTax or H&R Block, state included. **H&R Block's free version covers more**, including unemployment income. IRS Free File reopens in January, and the deadline is **April 15, 2027**.

## The free options side by side

| | TurboTax Free Edition | H&R Block Free Online | IRS Free File |
| --- | --- | --- | --- |
| Federal return | Free | Free | Free |
| State return | Free | Free | Depends on the partner |
| Who qualifies | Simple Form 1040 only | About 51% of filers, H&R Block says | By income; last season $89,000 or less |
| Unemployment income | Not covered | Covered | Depends on the partner |
| Open now | Yes | Yes | Reopens January 2027 |

*Table: tax year 2026, read January 2, 2027. Sources: [TurboTax Free Edition](${TT_FREE}), [H&R Block](${HRB_ONLINE}), [IRS Free File](${IRS_FREE_FILE}), [last season's limit](${IRS_FREE_FILE_2026}).*

## What each free version covers

**TurboTax Free Edition:** W-2 wages, interest and dividends, the standard deduction, the Earned Income Tax Credit, the Child Tax Credit, student loan interest and taxable retirement distributions. It doesn't cover itemizing, unemployment income, freelance income, stock or crypto sales, or rental income.

**H&R Block Free Online:** Form 1040 with W-2 wages, interest and dividends up to $1,500, unemployment income, the Earned Income Tax Credit, the Child Tax Credit, student loan interest and retirement distributions.

**IRS Free File:** the IRS's program with private tax companies, open to people under an income limit. The IRS says it has closed for now and to check back in January 2027.

## Which one to use

- **You had unemployment income:** start with H&R Block Free Online.
- **W-2 wages and the standard deduction only:** either TurboTax or H&R Block works.
- **Freelance income, investments or itemized deductions:** neither free version covers you. See [TurboTax vs H&R Block](/compare/turbotax-vs-hr-block) for the paid editions, where H&R Block costs less at every level.
- **Lower income:** check IRS Free File when it reopens in January.

## When to file

The IRS hasn't set the date it starts accepting 2026 returns. You can prepare your return now and file once it opens. The deadline to file and pay is April 15, 2027 ([IRS](${IRS_FILING})).

For this year's brackets and standard deduction, see [the tax brackets by year](/blog/tax-brackets-standard-deduction-by-year).

## Frequently asked questions

${FILE_TAXES_FREE_FAQS.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n")}`;

export const FILE_TAXES_FREE_ARTICLE: BlogArticle = {
  id: "blog-file-taxes-free",
  slug: FILE_TAXES_FREE_BLOG_SLUG,
  title: "How to File Your 2026 Taxes for Free",
  excerpt:
    "TurboTax and H&R Block both file simple 2026 returns free, state included, and IRS Free File reopens in January. Who qualifies for each, and when to file.",
  content: CONTENT,
  category: "finance",
  tags: ["taxes", "TurboTax", "H&R Block", "IRS Free File", "free tax filing"],
  metaTitle: "How to File Your 2026 Taxes for Free",
  metaDescription:
    "TurboTax Free Edition, H&R Block Free Online and IRS Free File compared: who qualifies, what each covers, and the April 15, 2027 deadline.",
  relatedComparisonSlugs: ["turbotax-vs-hr-block"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: PUBLISHED_AT,
  viewCount: 0,
};
