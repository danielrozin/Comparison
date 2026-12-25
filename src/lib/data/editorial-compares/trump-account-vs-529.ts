import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Trump Account vs 529 plan, opened 25 December 2026 (trending build 1).
 * Why now: "trump account for kids" was at 500K+ searches and still active on Google Trends (US, past
 * 7 days, read 25 December 2026) after SpaceX shares landed in claimed accounts on 21 December.
 * Sources, read 25 December 2026:
 * - irs.gov/instructions/i4547: under 18 at year end with an SSN; $1,000 for US citizens born 2025-2028;
 *   $5,000 a year from family and employers together (employers up to $2,500 of it), indexed after 2027;
 *   $1,000 deposit and charity or government gifts sit outside the limit; no withdrawals before 1 January
 *   of the year the child turns 18, then traditional IRA rules; US index funds only.
 * - Treasury release, 21 December 2026: claim in the official app; two SpaceX shares for children born by
 *   31 December 2026 if claimed by December 2028; $13 billion deposited since 4 July 2026.
 * - Fidelity: own contributions are after tax and come out untaxed; earnings, the $1,000 and employer money
 *   are taxed; fund costs capped at 0.10%.
 * - irs.gov/taxtopics/tc557: no 10% additional tax on IRA money spent on higher education or up to $10,000
 *   on a first home.
 * - investor.gov 529 bulletin: tax-free for qualified education; K-12 up to $20,000 a year; loans up to
 *   $10,000; 10% additional tax on earnings otherwise; Roth IRA rollover up to $35,000 after 15 years.
 * - irs.gov 529 Q&A: changing the beneficiary to a family member has no tax consequences; gifts over $19,000.
 * - savingforcollege.com: no yearly federal limit; states set lifetime maximums.
 * - irs.gov 2027 adjustments: gift exclusion $19,000 for 2026, $20,000 for 2027.
 * - EdSource, 28 October 2026: no Education Department guidance yet on Trump Accounts and the FAFSA.
 * The Dell $250 ZIP-code income limit is left out: two news sources give different figures.
 * winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-12-25T00:00:00Z";

const IRS_4547 = "https://www.irs.gov/instructions/i4547";
const TREASURY = "https://content.govdelivery.com/accounts/USTREAS/bulletins/4373b9c";
const FIDELITY = "https://www.fidelity.com/learning-center/personal-finance/trump-accounts";
const IRS_557 = "https://www.irs.gov/taxtopics/tc557";
const INVESTOR_529 =
  "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/introduction-529-plans-investor-bulletin";
const IRS_529 = "https://www.irs.gov/newsroom/529-plans-questions-and-answers";
const SFC_LIMITS = "https://www.savingforcollege.com/article/do-529-plans-have-annual-contribution-limits";
const IRS_2027 =
  "https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2027-taxpayers-continue-to-benefit-from-the-working-families-tax-cuts";
const EDSOURCE = "https://edsource.org/2026/trump-accounts-financial-aid-uncertainty/769041";

const SHORT_ANSWER =
  "Claim the Trump Account for the free money, then use a 529 for your own college savings. A child born from 2025 through 2028 gets $1,000 from the Treasury, and claiming costs nothing. For money you add yourself, a 529 is stronger if it will pay for school, because withdrawals for education are free of federal tax. Trump Account earnings are taxed when they come out. Rules as of December 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- You can have both. Opening one doesn't stop you from using the other.
- The $1,000 Treasury deposit is for U.S. citizens born January 1, 2025 through December 31, 2028.
- Family and employers together can add up to $5,000 a year per child to a Trump Account. A 529 has no set yearly limit, but giving more than $19,000 to one child in 2026 ($20,000 in 2027) can mean a gift tax form.
- 529 earnings are free of federal tax when they pay for education. Trump Account earnings are taxed as income.
- Trump Account money is locked until January 1 of the year the child turns 18. 529 money can come out any time, with tax and a 10% charge on the earnings if it isn't for education.

## How they differ

A 529 is an education account. You put in after-tax money, it grows, and it comes out free of federal tax for college, trade credentials, apprenticeships, up to $20,000 a year of K-12 costs and up to $10,000 of student loans. Many states add a deduction or a match, often only for their own plan.

A Trump Account is a retirement account for a child. It holds low-cost funds that track U.S. stocks, and from the year the child turns 18 it follows traditional IRA rules. Its draw is money from other people: the Treasury's $1,000, gifts from donors and up to $2,500 a year from a parent's employer.

## The rules side by side

| | Trump Account | 529 plan |
| --- | --- | --- |
| Who can have one | Child under 18 with a Social Security number | No age limit |
| Free money | $1,000 if born 2025 to 2028, plus donor gifts | Some states match or give a deduction |
| Yearly limit | $5,000 from family and employers together | No set yearly limit; states set a lifetime maximum |
| Investments | Funds tracking U.S. stocks | Menu set by the state's plan |
| Withdrawals | From the year the child turns 18 | Any time |
| Tax when used for college | Earnings taxed as income | No federal tax |
| Tax when used for something else | Earnings taxed, plus 10% before age 59½ unless an exception applies | Earnings taxed, plus 10% |
| Left over | Stays as a retirement account | New beneficiary, or up to $35,000 to a Roth IRA after 15 years |

*Table: federal rules, December 2026. State tax rules vary.*

## What the tax gap looks like

Say you put in $2,000, it grows to $5,000, and your child spends all of it on tuition. From a 529, the federal tax is $0. From a Trump Account, the $3,000 of growth is taxed as income: $360 at the 12% rate. The 10% early withdrawal tax doesn't apply to IRA money spent on higher education, so $360 is the whole gap. The bigger the growth, the wider it gets.

The $1,000 from the Treasury is taxed when it comes out too. It's still free money, so it's worth claiming.

## The gifts worth claiming now

- **Treasury $1,000:** U.S. citizens born January 1, 2025 through December 31, 2028.
- **Two SpaceX shares:** children born by December 31, 2026, if a parent claims the account by December 2028. They reached more than 9 million claimed accounts on December 21, 2026.
- **Employer money:** up to $2,500 a year, if a parent's job offers it. It counts toward the $5,000.

The Treasury has already opened an account for every eligible child with a Social Security number. A parent or guardian still has to claim it in the official Trump Accounts app.

## What isn't settled

Financial aid is the open question. By late October 2026 the Education Department hadn't said how Trump Accounts count on the FAFSA. A 529 generally does affect need-based aid.

## Who should pick which

- **Claim the Trump Account if** your child is under 18, especially if they were born in 2025 or later.
- **Put your own savings in a 529 if** the money is for school, or your state gives you a deduction.
- **Add your own money to a Trump Account if** you want a long-term nest egg that isn't tied to education.

This is general information and not tax advice. See also [Roth IRA vs 401(k)](/compare/roth-ira-vs-401k), [HYSA vs CD](/compare/hysa-vs-cd) and [the 2027 tax brackets](/blog/tax-brackets-standard-deduction-by-year).`;

const BUILT = buildEditorialComparison({
  slug: "trump-account-vs-529",
  title: "Trump Account vs 529 Plan",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "They do different jobs, and you can have both. Claim the Trump Account for the $1,000 Treasury deposit and any donor or employer money. Put your own college savings in a 529, where withdrawals for education are free of federal tax.\n\nAdd your own money to a Trump Account only if you want a long-term nest egg that isn't tied to school. Rules as of December 2026.",
  category: "finance",
  publishedAt: PUBLISHED,
  updatedAt: PUBLISHED,
  entities: [
    {
      id: "trump-account",
      slug: "trump-account",
      name: "Trump Account",
      shortDesc: "Investment account for children under 18, with a $1,000 Treasury deposit for those born 2025 to 2028.",
      imageUrl: null,
      entityType: "product",
      position: 0,
      pros: [
        "$1,000 from the Treasury for U.S. citizens born 2025 to 2028",
        "Employers can add up to $2,500 a year",
        "Not tied to education",
      ],
      cons: [
        "Earnings are taxed as income when withdrawn",
        "Locked until the year the child turns 18",
        "$5,000 a year limit from family and employers",
      ],
      bestFor: "Collecting the free deposits, or a long-term nest egg",
    },
    {
      id: "529-plan",
      slug: "529-plan",
      name: "529 Plan",
      shortDesc: "State-run education savings plan; withdrawals for school are free of federal tax.",
      imageUrl: null,
      entityType: "product",
      position: 1,
      pros: [
        "No federal tax on withdrawals for education",
        "Many states give a deduction or a match",
        "Covers college, credentials and up to $20,000 a year of K-12",
      ],
      cons: [
        "Tax plus 10% on earnings if not used for education",
        "No federal deposit to start it",
        "Can affect need-based financial aid",
      ],
      bestFor: "Your own savings for college, trade school or private school",
    },
  ],
  keyDifferences: [
    { label: "Free federal deposit", entityAValue: "$1,000 if born 2025 to 2028", entityBValue: "None", winner: "tie" },
    { label: "Tax when used for college", entityAValue: "Earnings taxed as income", entityBValue: "No federal tax", winner: "tie" },
    { label: "Yearly limit", entityAValue: "$5,000 per child", entityBValue: "No set yearly limit", winner: "tie" },
    { label: "When you can withdraw", entityAValue: "From the year the child turns 18", entityBValue: "Any time", winner: "tie" },
  ],
  attributes: [
    textAttr("deposit", "Free federal deposit", "Money in", "trump-account", "529-plan", "$1,000 for U.S. citizens born 2025 to 2028", "None"),
    textAttr("limit", "Yearly limit", "Money in", "trump-account", "529-plan", "$5,000 from family and employers together", "No set yearly limit"),
    textAttr("employer", "Employer money", "Money in", "trump-account", "529-plan", "Up to $2,500 a year, inside the $5,000", "Depends on the employer"),
    textAttr("invest", "Investments", "Growth", "trump-account", "529-plan", "Low-cost funds tracking U.S. stocks", "Menu set by the state's plan"),
    textAttr("access", "Withdrawals", "Money out", "trump-account", "529-plan", "From January 1 of the year the child turns 18", "Any time"),
    textAttr("college", "Tax when used for college", "Money out", "trump-account", "529-plan", "Earnings taxed as income", "No federal tax"),
    textAttr("other", "Tax for other uses", "Money out", "trump-account", "529-plan", "Earnings taxed, plus 10% before 59½ unless an exception applies", "Earnings taxed, plus 10%"),
    textAttr("aid", "Financial aid", "Money out", "trump-account", "529-plan", "Not settled as of late October 2026", "Generally affects need-based aid"),
  ],
  faqs: [
    {
      question: "Can I have both a Trump Account and a 529?",
      answer:
        "Yes. They're separate accounts with separate rules, and money in one doesn't lower what you can put in the other.",
    },
    {
      question: "Is a Trump Account better than a 529 for college?",
      answer:
        "Not for money you add yourself. 529 withdrawals for education are free of federal tax, and Trump Account earnings are taxed as income. The Trump Account still wins on free deposits, such as the Treasury's $1,000.",
    },
    {
      question: "Who gets the $1,000 Trump Account deposit?",
      answer:
        "U.S. citizens born January 1, 2025 through December 31, 2028 who have a Social Security number. Older children under 18 can have an account without the $1,000.",
    },
    {
      question: "How do I claim my child's Trump Account?",
      answer:
        "Use the official Trump Accounts app, linked from TrumpAccounts.gov. A parent or guardian confirms who they are and their link to the child, reviews the details and accepts the account terms.",
    },
    {
      question: "How much can I put in a Trump Account each year?",
      answer:
        "Up to $5,000 per child from family, friends and employers together, with employers limited to $2,500 of that. The Treasury's $1,000 and gifts from charities or governments don't count. The limits rise with inflation after 2027.",
    },
    {
      question: "What happens to a 529 if my child doesn't go to college?",
      answer:
        "You can change the beneficiary to another family member, use it for a trade credential or apprenticeship, or move up to $35,000 to the child's Roth IRA once the account is 15 years old, within yearly Roth limits. Otherwise the earnings are taxed, plus 10%.",
    },
  ],
  relatedComparisons: [
    { slug: "roth-ira-vs-401k", title: "Roth IRA vs 401(k)", category: "finance" },
    { slug: "hysa-vs-cd", title: "HYSA vs CD", category: "finance" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Trump Account for the free deposits; 529 for your own education savings.",
    keyFact: "Trump Account: $1,000 for children born 2025 to 2028 and taxed earnings. 529: no federal tax when it pays for education.",
  },
  citationStats: {
    sourceCount: 9,
    dataPointCount: 24,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-25",
    sources: [
      { name: "IRS: Instructions for Form 4547, Trump Account elections", url: IRS_4547 },
      { name: "U.S. Treasury: SpaceX share deposits, December 21, 2026", url: TREASURY },
      { name: "Fidelity: What are Trump Accounts", url: FIDELITY },
      { name: "IRS Topic 557: Tax on early IRA withdrawals", url: IRS_557 },
      { name: "Investor.gov: An introduction to 529 plans", url: INVESTOR_529 },
      { name: "IRS: 529 plans, questions and answers", url: IRS_529 },
      { name: "Saving for College: 529 contribution limits", url: SFC_LIMITS },
      { name: "IRS: 2027 inflation adjustments", url: IRS_2027 },
      { name: "EdSource: Trump Accounts and financial aid", url: EDSOURCE },
    ],
  },
  resources: [
    { type: "external", label: "IRS: Instructions for Form 4547, Trump Account elections", url: IRS_4547, description: "Who qualifies, the $1,000 deposit, the $5,000 and $2,500 limits, and when money can come out." },
    { type: "external", label: "U.S. Treasury: SpaceX share deposits, December 21, 2026", url: TREASURY, description: "Two SpaceX shares per claimed account, the December 2028 claim date and how to claim." },
    { type: "external", label: "Fidelity: What are Trump Accounts", url: FIDELITY, description: "How each kind of contribution is taxed, and the 0.10% cap on fund costs." },
    { type: "external", label: "IRS Topic 557: Tax on early IRA withdrawals", url: IRS_557, description: "Exceptions to the 10% tax, including higher education and up to $10,000 for a first home." },
    { type: "external", label: "Investor.gov: An introduction to 529 plans", url: INVESTOR_529, description: "What 529 money can pay for, the 10% tax on other uses, and the $35,000 Roth IRA rollover." },
    { type: "external", label: "IRS: 529 plans, questions and answers", url: IRS_529, description: "Changing the beneficiary to another family member has no tax consequences." },
    { type: "external", label: "Saving for College: 529 contribution limits", url: SFC_LIMITS, description: "No yearly federal limit; each state sets a lifetime maximum." },
    { type: "external", label: "IRS: 2027 inflation adjustments", url: IRS_2027, description: "Yearly gift exclusion: $19,000 per person for 2026 and $20,000 for 2027." },
    { type: "external", label: "EdSource: Trump Accounts and financial aid", url: EDSOURCE, description: "October 28, 2026: no Education Department guidance yet on the FAFSA." },
  ],
  metaTitle: "Trump Account vs 529: Which to Use",
});

BUILT.metadata.metaDescription =
  "Trump Account vs 529 in December 2026: who gets the $1,000 deposit, the $5,000 limit, how each is taxed for college, and why many families use both.";

export const TRUMP_ACCOUNT_VS_529: EditorialComparison = BUILT;
