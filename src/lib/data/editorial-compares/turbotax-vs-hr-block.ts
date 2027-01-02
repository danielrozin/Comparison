import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * TurboTax vs H&R Block, new page, 2 January 2027 (daily build; trend log Jan 2 pick 1).
 * Demand: "turbotax vs h&r block" about 1,300 US searches a month, KD 37 (Semrush, Dec 25 2026).
 * Sources, read 1-2 January 2027 (tax year 2026, filed in 2027):
 * - turbotax.intuit.com free-edition.jsp: "Simple Form 1040 returns only"; covers W-2, interest and
 *   dividends, standard deduction, EITC, CTC, student loan interest, taxable retirement
 *   distributions; not itemizing, 1099-G, 1099-NEC, stock or crypto sales, rental income; free state.
 * - deluxe.jsp: "$49*Federal", $79 struck through, "Price ends 2/28"; premium: "$99*Federal",
 *   $139 struck through ("formerly Self-Employed" on an October copy of the home page, not used).
 *   Disclaimer: strikethrough = "anticipated final, undiscounted prices for tax year 2026".
 *   The paid editions' state price sits behind a pop-up our reader couldn't open.
 * - live/deluxe.jsp: Expert Assist Deluxe "$79*Federal" with $129 beside it.
 * - live/full-service/flat-pricing: $150 and $399 "all in", federal and state, "Price ends 3/31";
 *   experts start "January 4, 2027".
 * - hrblock.com/online-tax-filing (copy of Jan 1, 2027): Free Online $0 and $0 state, "~51% of
 *   filers qualify"; Deluxe $40 ($70), Premium $70 ($110), Self-Employed $85 ($130), state
 *   "$39 per state filed"; no sale end date shown. Free Online covers Form 1040 with W-2,
 *   1099-INT/DIV up to $1,500, unemployment (1099-G), EITC, CTC, student loan interest,
 *   retirement distributions. Deluxe + Tax Pro Review $99 ($135). Virtual tax pro $145 flat for
 *   new clients, federal and state, "Ends 2/28". Offices: from $89 plus from $75 a state.
 * - hrblock.com/guarantees and TurboTax's Deluxe page: guarantee names.
 * - irs.gov individual-tax-filing (updated Dec 28, 2026): April 15, 2027 deadline; irs.gov MeF
 *   status (Dec 30, 2026): individual returns "TBD".
 * Not sourced: TurboTax's state price on paid editions, the IRS opening date.
 * winnerName null. No affiliate links (no tax program joined).
 */

const PUBLISHED = "2027-01-02T00:00:00Z";

const TT = "turbotax";
const HRB = "h-r-block";

const SOURCES = [
  {
    name: "TurboTax: Free Edition",
    url: "https://turbotax.intuit.com/personal-taxes/online/free-edition.jsp",
    description: "Who qualifies for the free federal and state return for tax year 2026.",
  },
  {
    name: "TurboTax: Deluxe",
    url: "https://turbotax.intuit.com/personal-taxes/online/deluxe.jsp",
    description: "Deluxe price until February 28, the later price, and TurboTax's guarantees.",
  },
  {
    name: "TurboTax: Premium",
    url: "https://turbotax.intuit.com/personal-taxes/online/premium/",
    description: "Premium price for investments and self-employment income.",
  },
  {
    name: "TurboTax: Expert Full Service prices",
    url: "https://turbotax.intuit.com/personal-taxes/online/live/full-service/flat-pricing/",
    description: "Flat prices with federal and state included, and the January 4, 2027 start.",
  },
  {
    name: "H&R Block: file taxes online",
    url: "https://www.hrblock.com/online-tax-filing/",
    description: "Free Online, Deluxe, Premium and Self-Employed prices, state fee and Tax Pro Review.",
  },
  {
    name: "H&R Block: guarantees",
    url: "https://www.hrblock.com/guarantees/",
    description: "Maximum Refund, 100% Accuracy, No Surprise and Audit Support guarantees.",
  },
  {
    name: "IRS: individual tax filing",
    url: "https://www.irs.gov/individual-tax-filing",
    description: "April 15, 2027 is the deadline to file and pay, updated December 28, 2026.",
  },
];

const SHORT_ANSWER =
  "Pick H&R Block to pay less: its paid editions cost $9 to $29 less than TurboTax's this season, and its free version also covers unemployment income. Pick TurboTax if you want an expert to do the whole return for a flat $150, federal and state included. Both have a free version for simple returns, and the filing deadline is April 15, 2027.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Deluxe costs $49 at TurboTax and $40 at H&R Block, before any state return.
- TurboTax's prices run until February 28 and then rise, to $79 for Deluxe and $139 for Premium. H&R Block shows no end date on its prices.
- H&R Block's Free Online covers unemployment income; TurboTax Free Edition doesn't.
- For self-employment income, TurboTax Premium is $99 and H&R Block Self-Employed is $85.
- H&R Block charges $39 for each state return on its paid editions. Both free versions include a free state return.

## What each edition costs

| Do it yourself | TurboTax | H&R Block |
| --- | --- | --- |
| Free | $0, simple Form 1040 only | $0, Form 1040 with a few more situations |
| Deluxe | $49, later $79 | $40 |
| Premium | $99, later $139 | $70 |
| Self-employed | Included in Premium | $85 |
| State return | Extra on paid editions | $39 each on paid editions |

*Table: federal prices for tax year 2026, read January 2, 2027. TurboTax's prices end February 28; the later figure is its own "anticipated final" price. H&R Block shows higher crossed-out prices of $70, $110 and $130.*

## Who can file for free

**TurboTax Free Edition** covers simple Form 1040 returns: W-2 wages, interest and dividends, the standard deduction, the Earned Income Tax Credit, the Child Tax Credit, student loan interest and taxable retirement distributions. It doesn't cover itemized deductions, unemployment income (Form 1099-G), freelance income (1099-NEC), stock or crypto sales, or rental income.

**H&R Block Free Online** covers Form 1040 with W-2 wages, interest and dividends up to $1,500, unemployment income, the Earned Income Tax Credit, the Child Tax Credit, student loan interest and retirement distributions. H&R Block says about 51% of filers qualify.

If you received unemployment in 2026, H&R Block's free version is the one that covers you.

## Help from a tax expert

| | TurboTax | H&R Block |
| --- | --- | --- |
| Expert checks your return | Expert Assist Deluxe, $79 | Deluxe + Tax Pro Review, $99 plus $39 a state |
| Expert does it all, online | Expert Full Service, $150 federal and state | Virtual tax pro, $145 federal and state, new clients |
| In person | None | Offices from $89, plus from $75 a state |

*Table: prices read January 2, 2027. TurboTax's Full Service price ends March 31, and experts start on January 4, 2027. H&R Block's virtual price ends February 28. TurboTax charges $399 all in for investors and the self-employed.*

## Guarantees

Both promise a maximum refund, accurate calculations and audit support. H&R Block adds a No Surprise Guarantee on its offices, and TurboTax an Expert Responsibility Guarantee on its expert services. Read each one's terms before relying on it.

## Who should pick which

- **Pick H&R Block if** you want the lowest price on a paid edition, or you had unemployment income and want to file free.
- **Pick TurboTax if** you want an expert to file for you at a flat $150, federal and state included.
- **Pick either free version if** you have W-2 wages, the standard deduction and little else.
- **File by April 15, 2027,** or ask for an extension by then.

See also [how to file your 2026 taxes for free](/blog/file-taxes-free), [the 2027 tax brackets](/blog/tax-brackets-standard-deduction-by-year) and [FreeTaxUSA vs TurboTax](/blog/freetaxusa-vs-turbotax).`;

const BUILT = buildEditorialComparison({
  slug: "turbotax-vs-hr-block",
  title: "TurboTax vs H&R Block",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "H&R Block is the better pick on price: every paid edition costs less than TurboTax's, and its free version covers unemployment income. TurboTax is the better pick if you want an expert to do your return for a flat $150, federal and state included.\n\nPrices for tax year 2026, read January 2, 2027.",
  category: "finance",
  publishedAt: PUBLISHED,
  updatedAt: PUBLISHED,
  entities: [
    {
      id: TT,
      slug: TT,
      name: "TurboTax",
      shortDesc: "Intuit's tax software: Free Edition, Deluxe $49 and Premium $99 until February 28, or an expert from $79.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: ["Expert Full Service at $150 with federal and state included", "Premium covers investments and self-employment", "Free Edition includes a free state return"],
      cons: ["Prices rise after February 28", "Free Edition excludes unemployment income", "Costs more than H&R Block at every paid level"],
      bestFor: "Handing the whole return to an expert",
    },
    {
      id: HRB,
      slug: HRB,
      name: "H&R Block",
      shortDesc: "Tax software and offices: Free Online, Deluxe $40, Premium $70 and Self-Employed $85, plus $39 a state.",
      imageUrl: null,
      entityType: "company",
      position: 1,
      pros: ["Lower prices on every paid edition", "Free Online covers unemployment income", "Offices for in-person help"],
      cons: ["$39 for each state on paid editions", "Self-employment needs its own $85 edition", "Virtual tax pro price is for new clients"],
      bestFor: "The lowest price on a do-it-yourself return",
    },
  ],
  keyDifferences: [
    { label: "Deluxe price", entityAValue: "$49, later $79", entityBValue: "$40", winner: "b" },
    { label: "Premium price", entityAValue: "$99, later $139", entityBValue: "$70", winner: "b" },
    { label: "Self-employed", entityAValue: "$99 Premium", entityBValue: "$85 Self-Employed", winner: "b" },
    { label: "Free version covers unemployment", entityAValue: "No", entityBValue: "Yes", winner: "b" },
    { label: "Expert files it for you", entityAValue: "$150 federal and state", entityBValue: "$145 virtual, new clients", winner: "tie" },
  ],
  attributes: [
    textAttr("free", "Free version", "Price", TT, HRB, "Free Edition, simple Form 1040", "Free Online, about 51% of filers"),
    textAttr("deluxe", "Deluxe", "Price", TT, HRB, "$49 to February 28, then $79", "$40"),
    textAttr("premium", "Premium", "Price", TT, HRB, "$99 to February 28, then $139", "$70"),
    textAttr("self", "Self-employed", "Price", TT, HRB, "Premium, $99", "Self-Employed, $85"),
    textAttr("state", "State return on paid editions", "Price", TT, HRB, "Extra", "$39 each"),
    textAttr("assist", "Expert review", "Help", TT, HRB, "Expert Assist Deluxe, $79", "Tax Pro Review, $99 plus state"),
    textAttr("full", "Expert does it all", "Help", TT, HRB, "$150 all in, $399 for investors and self-employed", "$145 virtual, new clients"),
    textAttr("office", "In person", "Help", TT, HRB, "None", "Offices from $89"),
  ],
  faqs: [
    {
      question: "Is H&R Block cheaper than TurboTax?",
      answer:
        "Yes, at every paid level this season: Deluxe is $40 against $49, and Premium $70 against $99. H&R Block charges $39 for each state return on paid editions.",
    },
    {
      question: "Is TurboTax Free Edition really free?",
      answer:
        "Yes, for simple Form 1040 returns, state included. It doesn't cover itemizing, unemployment income, freelance income, stock or crypto sales, or rental income.",
    },
    {
      question: "Who can use H&R Block Free Online?",
      answer:
        "People with Form 1040 and W-2 wages, interest and dividends up to $1,500, unemployment income, the Earned Income Tax Credit, the Child Tax Credit, student loan interest or retirement distributions. H&R Block says about 51% of filers qualify.",
    },
    {
      question: "When do TurboTax prices go up?",
      answer:
        "TurboTax's Deluxe and Premium prices end on February 28. After that it expects to charge $79 for Deluxe and $139 for Premium.",
    },
    {
      question: "What is the tax deadline in 2027?",
      answer: "April 15, 2027, for filing and paying your 2026 taxes.",
    },
    {
      question: "Which is better if I'm self-employed?",
      answer:
        "H&R Block costs less: its Self-Employed edition is $85, against $99 for TurboTax Premium. If you want an expert to file it for you, TurboTax charges $399 all in for the self-employed.",
    },
  ],
  relatedComparisons: [
    { slug: "hysa-vs-cd", title: "HYSA vs CD", category: "finance" },
    { slug: "trump-account-vs-529", title: "Trump Account vs 529", category: "finance" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "H&R Block for lower prices and a broader free version; TurboTax for a flat-price expert who files for you.",
    keyFact: "Deluxe: TurboTax $49, H&R Block $40. Premium: $99 and $70. Deadline April 15, 2027.",
  },
  citationStats: {
    sourceCount: SOURCES.length,
    dataPointCount: 38,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2027-01-02",
    sources: SOURCES.map(({ name, url }) => ({ name, url })),
  },
  resources: SOURCES.map(({ name, url, description }) => ({ type: "external" as const, label: name, url, description })),
  metaTitle: "TurboTax vs H&R Block: Prices for 2027",
});

BUILT.metadata.metaDescription =
  "H&R Block Deluxe is $40 and TurboTax Deluxe $49 until February 28. Compare free versions, self-employed prices, expert help and the April 15, 2027 deadline.";

export const TURBOTAX_VS_HR_BLOCK: EditorialComparison = BUILT;
