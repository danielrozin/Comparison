/**
 * Publish: FreeTaxUSA vs TurboTax (tax year 2026, filed in 2027).
 *
 * Hand-written, sourced article. Every price was read from FreeTaxUSA's,
 * TurboTax's and the IRS's own pages on 2026-12-07. Both companies label the
 * prices quoted here as tax year 2026 (returns filed in early 2027). TurboTax's
 * state price is not shown on its product pages, so it is not quoted.
 *
 * Run in CI against prod:
 *   gh workflow run publish-editorial.yml -f script=scripts/publish-freetaxusa-vs-turbotax.ts
 *
 * Idempotent: saveBlogArticle upserts by slug.
 */

import { saveBlogArticle, type BlogArticle } from "../src/lib/services/blog-generator";

const content = `# FreeTaxUSA vs TurboTax: Which Should You File With for Tax Year 2026?

*Prices checked on December 7, 2026, from FreeTaxUSA's, TurboTax's and the IRS's own pages. Both companies list these as prices for **tax year 2026** returns (the ones you file in early 2027). TurboTax's prices are introductory offers and can change. Sources are listed at the end.*

**For most people, FreeTaxUSA is cheaper:** federal filing is free for every tax situation it supports, including self-employment and rental income, and a state return costs $15.99. **TurboTax costs more but gives more hand-holding:** its do-it-yourself products run from $0 to $99 for federal (state is extra), and on-demand expert help runs $39 to $159 for federal. The one case where TurboTax can be cheaper is a truly simple return: TurboTax Free Edition charges $0 for federal and state if you only need Form 1040 with no extra schedules beyond a few it allows.

## FreeTaxUSA vs TurboTax at a glance

| | FreeTaxUSA | TurboTax Online |
|---|---|---|
| Federal return | Free for all supported situations | $0 (Free Edition, simple Form 1040 only); Deluxe $49; Premium $99 |
| State return | $15.99 per state | Free with Free Edition; extra on paid products (price not shown on product pages) |
| Self-employed (full Schedule C) | Free federal | Premium, $99 federal |
| Rental income (Schedule E) | Free federal | Premium, $99 federal |
| Stocks and crypto | Free federal | Premium, $99 federal |
| Live expert help | Pro Support, $44.99 | Expert Assist, $39–$159 federal |
| Expert does it for you | Not offered | Expert Full Service, from $150 (federal and state) |
| Audit help | Audit Defense, $19.99 | Free audit guidance; Audit Defense is a paid third-party add-on (price not shown) |
| Pay fees from your refund | $24.99 | "A $40 service fee may apply" |
| Import features | W-2 and 1099 photo/upload, stock and crypto upload, prior-year PDF from another software | Import, upload or snap a photo of your documents |

TurboTax's $49 Deluxe and $99 Premium prices are marked "Price ends 2/28." TurboTax says its strikethrough prices ($79 for Deluxe, $139 for Premium) reflect the "anticipated final, undiscounted prices for tax year 2026," and that prices depend on the date you file.

## What each one costs and covers

### FreeTaxUSA

FreeTaxUSA's pricing page lists federal returns as free "no matter your tax situation." Its supported-forms list includes W-2 wages, HSA deductions (Form 8889), self-employment income on Schedule C, rental real estate on Schedule E, stock sales (Form 1099-B) and crypto sales (Form 1099-DA). You pay **$15.99 per state return**.

Optional extras:

- **Deluxe Support, $7.99:** priority support, live chat, unlimited amended returns, 7-year tax file storage.
- **Pro Support, $44.99:** everything in Deluxe plus personal tax advice, access to a tax pro, phone support, live screen share and a "ProCheck" final review.
- **Audit Defense, $19.99:** an audit help team; FreeTaxUSA says it covers your federal return for 3 years and your state return for 4.
- **Amended returns:** $16.98. **Extensions:** free.
- **Prior-year returns:** federal free, state $18.99, for years 2019–2025.

FreeTaxUSA lists a few things it does not support, including foreign earned income (Form 2555), nonresident returns (Form 1040-NR) and filers living outside the U.S. If you're not sure it's trustworthy, see our look at [whether FreeTaxUSA is legit](/blog/is-freetaxusa-legit).

### TurboTax

TurboTax sells three ways to file, all labeled for tax year 2026:

- **Do it yourself:** Free Edition ($0), Deluxe ($49 federal) and Premium ($99 federal). State is extra on Deluxe and Premium.
- **Expert Assist:** you do your return with on-demand access to a tax expert and an expert final review. $39–$159 federal, depending on your situation. Expert Assist Deluxe is listed at $79 federal.
- **Expert Full Service:** an expert prepares and files for you. "Starting at $150" for federal and state, with the offer ending 3/31.

**Free Edition** covers simple Form 1040 returns only: W-2 income, the standard deduction, the Earned Income Tax Credit, Child Tax Credit, student loan interest and Schedule 1-A deductions. It does **not** cover itemized deductions, unemployment income, 1099-NEC or business income, stock or crypto sales, rental income, or "credits, deductions and income reported on other forms or schedules."

TurboTax's own form chart shows **HSAs (Form 8889) start at Deluxe**, Deluxe covers **Schedule C income only**, and the **full Schedule C, Schedule D (capital gains) and Schedule E (rentals) need Premium**.

## What 4 common filers would pay

Federal plus one state return, using the prices listed on December 7, 2026. TurboTax's state price for paid products isn't shown on its product pages, so it is written as "+ state."

| Filer | FreeTaxUSA | TurboTax DIY |
|---|---|---|
| **W-2 only**, standard deduction, no other schedules | $15.99 ($0 if your state has no income tax) | $0 with Free Edition |
| **W-2 + HSA** | $15.99 | Deluxe: $49 + state |
| **Freelancer** with Schedule C income and expenses | $15.99 | Premium: $99 + state |
| **Landlord** with rental income on Schedule E | $15.99 | Premium: $99 + state |

Adding expert help changes the math. With FreeTaxUSA Pro Support, any of these filers would pay $15.99 + $44.99 = **$60.98**. On TurboTax, Expert Assist runs $39–$159 for federal before state, and Expert Full Service starts at $150.

Two caveats: TurboTax's $49 and $99 are introductory prices that end 2/28, and its pages say paid prices depend on when you print or e-file. Check the price on screen before you pay.

## When TurboTax is worth paying for

- **Your return is truly simple.** If you qualify for TurboTax Free Edition, you pay $0 for federal and state, which beats FreeTaxUSA's $15.99 state fee.
- **You want a person to do it.** FreeTaxUSA doesn't offer a full-service option. TurboTax Expert Full Service does, starting at $150.
- **You want more guidance.** TurboTax's Expert Assist includes unlimited on-demand expert help and an expert final review of your return.

## When FreeTaxUSA is the better pick

- **You itemize, have an HSA, sold stock or crypto, freelance or own a rental.** These push TurboTax into Deluxe or Premium, while FreeTaxUSA's federal return stays free.
- **You're comfortable answering questions on your own** and only want help occasionally. Deluxe Support ($7.99) or Pro Support ($44.99) costs less than most TurboTax tiers.
- **You need to file a past year.** FreeTaxUSA files 2019–2025 federal returns free.

## Avoid the pay-from-refund fee

Both services let you pay their fees out of your refund, and both charge for it: **$24.99 at FreeTaxUSA** and, per TurboTax, **"a $40 service fee may apply."** Paying with a card avoids it. (For more on how payment fees add up, see our guide to [Cash App fees](/blog/cash-app-fees).)

## Free alternatives

- **IRS Free File (guided software):** The IRS page, last updated October 21, 2026, says "IRS Free File has closed. Please check back January 2027." It currently lists guided software for an adjusted gross income of **$95,000 or less**, with each partner setting its own rules. For the 2026 season (tax year 2025), the limit was $89,000. Always start at IRS.gov/freefile to get the free version.
- **Free File Fillable Forms:** available at any income level, but it does limited math and has no state filing.
- **IRS Direct File:** The Taxpayer Advocate Service says the program "will end for the 2026 filing season," and the IRS's Direct File page no longer loads. Don't plan on it for 2027 unless the IRS announces otherwise.
- **VITA and TCE:** IRS volunteer programs that "offer free basic tax return preparation to qualified individuals."

*This article compares prices and features. It is not tax advice. If your situation is complicated, talk to a qualified tax professional.*

## Frequently asked questions

### Is FreeTaxUSA really free?

Federal filing is free for every situation FreeTaxUSA supports, but state returns cost $15.99 each. Add-ons like Pro Support ($44.99) and Audit Defense ($19.99) are optional.

### Is TurboTax better than FreeTaxUSA?

TurboTax offers more live help and a full-service option, at a higher price. Both fill out the same IRS forms; FreeTaxUSA has no do-it-for-you service.

### Can I file self-employment income with FreeTaxUSA?

Yes, Schedule C self-employment income is included in FreeTaxUSA's free federal return. On TurboTax, the full Schedule C needs Premium ($99 federal before state).

### Does FreeTaxUSA support HSAs and rental property?

Yes, both are listed among its supported federal forms. HSA deductions use Form 8889 and rental income uses Schedule E, both included in the free federal return.

### Can I switch from TurboTax to FreeTaxUSA?

Yes, FreeTaxUSA says you can import a PDF of last year's return from another tax software to fill in your information. Keep a copy of last year's return and AGI handy to sign your e-file.

### When can I file my 2026 tax return?

The IRS usually starts accepting returns in late January. IRS Free File says to check back in January 2027, and TurboTax's full-service experts start preparing 2026 returns January 4, 2027.

## Sources

- [FreeTaxUSA: Pricing (2026 returns, supported and unsupported forms)](https://www.freetaxusa.com/pricing/)
- [FreeTaxUSA: Pro Support and Deluxe](https://www.freetaxusa.com/pro/)
- [FreeTaxUSA: Audit Defense](https://www.freetaxusa.com/audit/)
- [TurboTax Online 2026-2027: all products and fine print](https://turbotax.intuit.com/personal-taxes/online/)
- [TurboTax Free Edition](https://turbotax.intuit.com/personal-taxes/online/free-edition.jsp)
- [TurboTax Deluxe](https://turbotax.intuit.com/personal-taxes/online/deluxe.jsp)
- [TurboTax Premium (form chart)](https://turbotax.intuit.com/personal-taxes/online/premium/)
- [TurboTax Expert Assist Deluxe](https://turbotax.intuit.com/personal-taxes/online/live/deluxe.jsp)
- [IRS: Free File, do your taxes for free](https://www.irs.gov/filing/irs-free-file-do-your-taxes-for-free)
- [IRS: 2026 tax filing season opens with several free filing options available](https://www.irs.gov/newsroom/2026-tax-filing-season-opens-with-several-free-filing-options-available)
- [Taxpayer Advocate Service: Filing season resources (Direct File)](https://www.taxpayeradvocate.irs.gov/get-help/filing-returns/filing-season-resources/)
`;

const article: BlogArticle = {
  slug: "freetaxusa-vs-turbotax",
  title: "FreeTaxUSA vs TurboTax: Which Should You File With for Tax Year 2026?",
  excerpt:
    "FreeTaxUSA files federal free and charges $15.99 per state; TurboTax DIY runs $0–$99 federal plus state, with expert help from $39. Prices checked December 7, 2026 for tax year 2026, with costs for 4 common filers.",
  content,
  category: "finance",
  tags: ["freetaxusa", "turbotax", "tax software", "taxes", "irs free file"],
  metaTitle: "FreeTaxUSA vs TurboTax: 2026 Prices and Which to Use",
  metaDescription:
    "FreeTaxUSA: free federal, $15.99 state. TurboTax: $0–$99 federal plus state. See what 4 common filers pay and when TurboTax's live help is worth it.",
  relatedComparisonSlugs: [],
  sourceQuery: "freetaxusa vs turbotax",
  status: "published",
  publishedAt: new Date("2026-12-07T12:00:00Z"),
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
