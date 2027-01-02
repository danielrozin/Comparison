/**
 * Tax brackets and standard deduction, 2027 against 2026. New repo post, 25 December 2026 (trending build 1).
 * Why now: "standard deduction changes 2027" was at 50K+ searches on Google Trends on 24 December 2026;
 * "2027 tax brackets" averages 6,600 a month (Semrush US) and was at its 12-month high.
 * Evergreen slug: add the next year's figures here when the IRS releases them each autumn.
 *
 * Sources read 25 December 2026:
 * - IRS release IR-2026-133 (5 November 2026) and Rev. Proc. 2026-35: every 2027 figure.
 * - Rev. Proc. 2025-32: every 2026 figure.
 * - irs.gov Working Families Tax Cuts page: senior deduction $6,000, 2025 to 2028, and its phase-out.
 * Worked examples: wages only, standard deduction, under 65, no credits, regular income tax. Computed from
 * the two rate tables; the 2027 base amounts were recomputed and match Rev. Proc. 2026-35.
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const TAX_BRACKETS_BLOG_SLUG = "tax-brackets-standard-deduction-by-year";

const PUBLISHED_AT = "2026-12-25T00:00:00Z";

const IRS_2027 =
  "https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2027-taxpayers-continue-to-benefit-from-the-working-families-tax-cuts";
const RP_2027 = "https://www.irs.gov/pub/irs-drop/rp-26-35.pdf";
const RP_2026 = "https://www.irs.gov/pub/irs-drop/rp-25-32.pdf";
const IRS_SENIOR = "https://www.irs.gov/newsroom/working-families-tax-cuts-individuals-and-workers";

export const TAX_BRACKETS_FAQS = [
  {
    question: "What is the standard deduction for 2027?",
    answer:
      "$16,600 if you're single or married filing separately, $33,200 if you're married filing jointly, and $24,925 for a head of household. That's $500, $1,000 and $775 more than in 2026.",
  },
  {
    question: "Which year's brackets do I use to file in early 2027?",
    answer:
      "The 2026 ones. A return you file in early 2027 covers income from 2026. The 2027 figures apply to money you earn in 2027, on the return you file in 2028.",
  },
  {
    question: "Did the tax rates change for 2027?",
    answer:
      "No. The seven rates stay at 10%, 12%, 22%, 24%, 32%, 35% and 37%. Only the income levels where each one starts moved up, by about 3.2%.",
  },
  {
    question: "Does a raise push all my income into a higher bracket?",
    answer:
      "No. Each rate applies only to the income inside its own band. If a raise takes you $1,000 into the 22% band, only that $1,000 is taxed at 22%.",
  },
  {
    question: "How much extra do people over 65 get?",
    answer:
      "For 2027, $2,100 more standard deduction if you're unmarried, or $1,700 for each spouse who is 65 or older. A separate senior deduction of up to $6,000 a person runs from 2025 through 2028 and shrinks above $75,000 of income, or $150,000 for a couple.",
  },
];

const CONTENT = `**Updated December 25, 2026.** For 2027 the standard deduction goes up to **$16,600** for single filers, **$33,200** for married couples filing jointly and **$24,925** for heads of household. The tax rates stay the same, and every bracket starts about 3.2% higher than in 2026. You'll use the **2026** numbers for the return you file in early 2027.

## Which year applies to you

- **Filing in early 2027:** use 2026. That return covers what you earned in 2026.
- **Checking your 2027 paycheck or planning ahead:** use 2027. Those figures go on the return you file in 2028.

## Standard deduction, 2027 vs 2026

| Filing status | 2026 | 2027 | Change |
| --- | --- | --- | --- |
| Single | $16,100 | $16,600 | +$500 |
| Married filing jointly | $32,200 | $33,200 | +$1,000 |
| Married filing separately | $16,100 | $16,600 | +$500 |
| Head of household | $24,150 | $24,925 | +$775 |
| Extra if 65 or older, or blind, unmarried | $2,050 | $2,100 | +$50 |
| Extra if 65 or older, or blind, married, each | $1,650 | $1,700 | +$50 |

*Table: federal amounts. Sources: [IRS figures for 2027](${RP_2027}) and [for 2026](${RP_2026}).*

## Tax brackets for single filers

| Rate | 2026 taxable income | 2027 taxable income |
| --- | --- | --- |
| 10% | Up to $12,400 | Up to $12,800 |
| 12% | $12,400 to $50,400 | $12,800 to $52,025 |
| 22% | $50,400 to $105,700 | $52,025 to $109,125 |
| 24% | $105,700 to $201,775 | $109,125 to $208,325 |
| 32% | $201,775 to $256,225 | $208,325 to $264,550 |
| 35% | $256,225 to $640,600 | $264,550 to $661,375 |
| 37% | Over $640,600 | Over $661,375 |

## Tax brackets for married couples filing jointly

| Rate | 2026 taxable income | 2027 taxable income |
| --- | --- | --- |
| 10% | Up to $24,800 | Up to $25,600 |
| 12% | $24,800 to $100,800 | $25,600 to $104,050 |
| 22% | $100,800 to $211,400 | $104,050 to $218,250 |
| 24% | $211,400 to $403,550 | $218,250 to $416,650 |
| 32% | $403,550 to $512,450 | $416,650 to $529,100 |
| 35% | $512,450 to $768,700 | $529,100 to $793,650 |
| 37% | Over $768,700 | Over $793,650 |

## Tax brackets for heads of household

| Rate | 2026 taxable income | 2027 taxable income |
| --- | --- | --- |
| 10% | Up to $17,700 | Up to $18,250 |
| 12% | $17,700 to $67,450 | $18,250 to $69,650 |
| 22% | $67,450 to $105,700 | $69,650 to $109,100 |
| 24% | $105,700 to $201,750 | $109,100 to $208,300 |
| 32% | $201,750 to $256,200 | $208,300 to $264,550 |
| 35% | $256,200 to $640,600 | $264,550 to $661,350 |
| 37% | Over $640,600 | Over $661,350 |

Taxable income is what's left after your deduction. If you earn $70,000 and take the $16,600 standard deduction, your taxable income for 2027 is $53,400.

## What the change is worth

If your pay stays the same, you owe a little less in 2027. These examples assume wages only, the standard deduction, nobody 65 or older, and no credits.

| Household | Tax for 2026 | Tax for 2027 | Saving |
| --- | --- | --- | --- |
| Single, $50,000 | $3,820 | $3,752 | $68 |
| Single, $70,000 | $6,570 | $6,290 | $280 |
| Single, $100,000 | $13,170 | $12,890 | $280 |
| Married, $100,000 | $7,640 | $7,504 | $136 |
| Married, $150,000 | $15,340 | $14,779 | $561 |
| Head of household, $60,000 | $3,948 | $3,844 | $104 |

*Table: federal income tax worked out from the two IRS rate tables, rounded to the dollar.*

The jump from $68 to $280 has a simple cause. At $70,000, some income that was taxed at 22% in 2026 now falls in the 12% band. If your pay rises by about 3.2% too, you'll pay about the same share of it in tax, which is what the yearly adjustment is for.

## What else changes in 2027

- **Child tax credit:** up to $2,300 a child, from $2,200.
- **Gifts:** you can give $20,000 to a person without a gift tax form, up from $19,000.
- **Earned income credit:** up to $8,496 with three or more children, up from $8,231.
- **Senior deduction:** still up to $6,000 a person aged 65 or older, through 2028 ([IRS](${IRS_SENIOR})).

The IRS published the 2027 figures on [November 5, 2026](${IRS_2027}). They can still change if Congress passes a new tax law.

## Where to go next

Ready to file for 2026? See [TurboTax vs H&R Block](/compare/turbotax-vs-hr-block) and [FreeTaxUSA vs TurboTax](/blog/freetaxusa-vs-turbotax). Saving for a child? See [Trump Account vs 529](/compare/trump-account-vs-529). For cash you won't need for a while, see [HYSA vs CD](/compare/hysa-vs-cd).

This is general information and not tax advice.`;

export const TAX_BRACKETS_ARTICLE: BlogArticle = {
  id: "blog-tax-brackets-standard-deduction-by-year",
  slug: TAX_BRACKETS_BLOG_SLUG,
  title: "2027 Tax Brackets and Standard Deduction vs 2026: What Changed",
  excerpt:
    "The 2027 standard deduction rises to $16,600 single and $33,200 joint. Every bracket next to 2026, which year to use when you file, and what the change is worth.",
  content: CONTENT,
  category: "finance",
  tags: ["2027 tax brackets", "standard deduction 2027", "2026 tax brackets", "federal income tax", "IRS", "personal finance"],
  metaTitle: "2027 Tax Brackets vs 2026: What Changed",
  metaDescription:
    "2027 tax brackets and standard deduction next to 2026: $16,600 single, $33,200 joint, $24,925 head of household, which year to use, and worked examples.",
  relatedComparisonSlugs: ["trump-account-vs-529", "hysa-vs-cd"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: PUBLISHED_AT,
  viewCount: 0,
};
