import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * beehiiv vs Substack, opened 21 December 2026 (newsletter platforms, daily build 2).
 * Official sources, read 21 December 2026:
 * - beehiiv.com/pricing: Free up to 2,500 subscribers, 1 publication, 1 seat; Lite $49/mo on
 *   yearly billing, up to 100,000 subscribers, 3 publications, 2 seats, paid subscriptions,
 *   ad monetization, automations; Pro $95/mo yearly, up to 250,000, 10 publications, 10 seats,
 *   removes beehiiv branding. 0% of paid subscription and digital product revenue; Stripe
 *   2.9% + $0.30. Yearly saves up to 20%.
 * - beehiiv.com/blog/email-marketing-pricing (beehiiv's own guide, October 2026): Lite $49
 *   yearly / $59 month to month and Pro $95 / $109 at 1,000 subscribers; prices rise with
 *   subscriber count.
 * - support.substack.com (Stripe connect article): "If you add paid subscriptions, we charge
 *   10%, and Stripe charges a credit card fee and a billing fee." Substack FAQ: publishing is
 *   free if content is free; Stripe card fee 2.9% + $0.30.
 * Yearly-cost examples are our arithmetic. winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-12-21T00:00:00Z";

const BEEHIIV_PRICING = "https://www.beehiiv.com/pricing";
const BEEHIIV_GUIDE = "https://www.beehiiv.com/blog/email-marketing-pricing";
const SUBSTACK_STRIPE = "https://support.substack.com/hc/en-us/articles/34520598069396-How-do-I-connect-to-Stripe-on-the-Substack-app-to-start-receiving-payments";
const SUBSTACK_PAID = "https://support.substack.com/hc/en-us/articles/360037607131-How-much-does-Substack-cost";

const SHORT_ANSWER =
  "Pick Substack if you are starting out or your newsletter is free: publishing costs nothing at any list size, and Substack only takes 10% once readers pay. Pick beehiiv once paid subscriptions earn more than a few hundred dollars a month: beehiiv takes 0% of paid revenue, and its Lite plan is $49 a month billed yearly at 1,000 subscribers. At $1,000 a month in paid revenue, Substack's 10% is $1,200 a year against $588 a year for beehiiv Lite at that tier. Prices as of December 2026.";

const COST_TABLE = [
  "| Paid revenue per month | Substack (10% fee) | beehiiv Lite, 1,000-subscriber price |",
  "| --- | --- | --- |",
  "| $0 (free newsletter) | $0 | $0 on Free (up to 2,500 subscribers) |",
  "| $300 | $360 a year | $588 a year |",
  "| $1,000 | $1,200 a year | $588 a year |",
  "| $5,000 | $6,000 a year | $588 a year |",
  "",
  "*Table: our arithmetic. Substack's 10% of paid revenue for 12 months against beehiiv Lite at $49 a month billed yearly. Stripe's card fees apply on both and are left out. beehiiv's price rises with subscriber count, so a larger list pays more than this.*",
].join("\n");

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Substack is free to use and takes 10% of paid subscription revenue, plus Stripe's card and billing fees.
- beehiiv takes 0% of paid subscription revenue. Paid subscriptions start on Lite, $49 a month billed yearly or $59 month to month at 1,000 subscribers.
- beehiiv Free covers up to 2,500 subscribers with 1 publication but no paid subscriptions.
- At $49 a month, beehiiv Lite costs the same as Substack's 10% on $490 a month of paid revenue. Past that, beehiiv is cheaper at the 1,000-subscriber price.
- beehiiv Lite adds ad monetization and automations; Pro ($95 a month billed yearly) removes beehiiv branding and allows 10 publications.

## What each costs

${COST_TABLE}

## How the fees work

Substack charges nothing to publish free posts, at any list size. When you turn on paid subscriptions, Substack takes 10% and Stripe charges a card fee (2.9% + $0.30 per US card payment) and a 0.7% billing fee on recurring payments. Your cost grows with your revenue.

beehiiv charges a monthly plan fee instead. Its Free plan covers up to 2,500 subscribers. Lite, at $49 a month billed yearly or $59 month to month at 1,000 subscribers, adds paid subscriptions, ad monetization and automations for up to 100,000 subscribers. beehiiv takes 0% of paid subscription and digital product revenue; Stripe's 2.9% + $0.30 still applies. Your cost grows with your list, not your revenue.

## Plans side by side

| | Substack | beehiiv |
| --- | --- | --- |
| Free to publish | Yes, any list size | Free plan up to 2,500 subscribers |
| Fee on paid subscriptions | 10% + Stripe fees | 0% + Stripe fees |
| Cheapest plan with paid subscriptions | Free (10% fee) | Lite: $49 a month yearly, $59 monthly |
| Publications and seats | Not priced by plan | Free 1 / 1, Lite 3 / 2, Pro 10 / 10 |
| Ads | Sponsorships, still being tested with small groups of bestsellers | Ad monetization from Lite |

*Table: plan terms from each company, December 2026.*

## Who should pick which

- **Pick Substack if** your newsletter is free, you are testing an idea, or paid revenue is under about $490 a month.
- **Pick beehiiv Free if** you want your own branded site and newsletter tools for up to 2,500 readers without paid subscriptions.
- **Pick beehiiv Lite if** paid subscriptions bring in more than about $490 a month, or you want ad revenue and automations.

For self-hosted publishing with no platform fee, see [Ghost vs Substack](/compare/ghost-vs-substack). For email marketing beyond a newsletter, see [Kit vs Mailchimp](/compare/mailchimp-vs-convertkit). For all four side by side, read [what a newsletter platform costs at your size](/blog/newsletter-platform-costs-beehiiv-substack-ghost-kit).`;

const BUILT = buildEditorialComparison({
  slug: "beehiiv-vs-substack",
  title: "beehiiv vs Substack",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Substack is the better start for a free newsletter: it costs nothing to publish and takes 10% only when readers pay. beehiiv is the better home once paid subscriptions pass about $490 a month, because it takes 0% of that revenue and Lite costs $49 a month billed yearly at 1,000 subscribers.\n\nPrices as of December 2026.",
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: "2026-12-31T00:00:00Z",
  entities: [
    {
      id: "beehiiv",
      slug: "beehiiv",
      name: "beehiiv",
      shortDesc: "Newsletter platform with a free plan up to 2,500 subscribers and 0% fee on paid subscriptions.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: [
        "0% of paid subscription revenue",
        "Free plan up to 2,500 subscribers",
        "Ad monetization and automations from Lite",
      ],
      cons: [
        "Paid subscriptions need Lite, $49 a month billed yearly",
        "Plan price rises with subscriber count",
        "beehiiv branding stays until Pro",
      ],
      bestFor: "Newsletters earning real paid revenue",
    },
    {
      id: "substack",
      slug: "substack",
      name: "Substack",
      shortDesc: "Free publishing platform that takes 10% of paid subscription revenue.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: [
        "Free to publish at any list size",
        "No monthly fee",
        "Cost is zero until readers pay",
      ],
      cons: [
        "Takes 10% of paid subscription revenue",
        "Stripe card and billing fees on top",
        "Fee grows with every paid subscriber",
      ],
      bestFor: "Free newsletters and writers starting out",
    },
  ],
  keyDifferences: [
    { label: "Fee on paid subscriptions", entityAValue: "0% + Stripe fees", entityBValue: "10% + Stripe fees", winner: "tie" },
    { label: "Monthly cost", entityAValue: "Free up to 2,500; Lite $49 a month billed yearly at 1,000 subscribers", entityBValue: "$0", winner: "tie" },
    { label: "Break-even paid revenue", entityAValue: "About $490 a month at Lite's 1,000-subscriber price", entityBValue: "About $490 a month", winner: "tie" },
  ],
  attributes: [
    textAttr("platform-fee", "Fee on paid revenue", "Fees", "beehiiv", "substack", "0%", "10%"),
    textAttr("card-fee", "Card processing", "Fees", "beehiiv", "substack", "Stripe 2.9% + $0.30", "Stripe 2.9% + $0.30, plus 0.7% on recurring payments"),
    textAttr("free", "Free option", "Pricing", "beehiiv", "substack", "Free plan up to 2,500 subscribers", "Free to publish at any size"),
    textAttr("paid-plan", "Plan needed for paid subscriptions", "Pricing", "beehiiv", "substack", "Lite: $49 a month billed yearly, $59 billed monthly, at 1,000 subscribers", "None; 10% fee applies"),
    textAttr("publications", "Publications and seats", "Limits", "beehiiv", "substack", "Free 1 / 1, Lite 3 / 2, Pro 10 / 10", "Not priced by plan"),
  ],
  faqs: [
    {
      question: "Is beehiiv cheaper than Substack?",
      answer:
        "Once paid revenue passes about $490 a month, yes. Substack takes 10% of paid subscription revenue, while beehiiv takes 0% and charges $49 a month billed yearly for Lite at 1,000 subscribers. For a free newsletter, Substack costs nothing at any size and beehiiv is free up to 2,500 subscribers.",
    },
    {
      question: "How much does Substack take from paid subscriptions?",
      answer:
        "Substack charges 10% of paid subscription revenue. Stripe also charges a card fee (2.9% + $0.30 per US card payment) and a 0.7% billing fee on recurring payments.",
    },
    {
      question: "Does beehiiv take a cut of paid subscriptions?",
      answer:
        "No. beehiiv takes 0% of paid subscription and digital product revenue. Stripe's processing fee of 2.9% + $0.30 per transaction still applies, and paid subscriptions require the Lite plan or higher.",
    },
    {
      question: "How much does beehiiv cost?",
      answer:
        "As of December 2026, beehiiv Free is $0 up to 2,500 subscribers. Lite is $49 a month billed yearly or $59 month to month at 1,000 subscribers, and Pro is $95 or $109. Lite and Pro prices rise with subscriber count.",
    },
    {
      question: "Can I start a newsletter for free on beehiiv and Substack?",
      answer:
        "Yes. Substack is free to publish at any list size. beehiiv's Free plan covers up to 2,500 subscribers with 1 publication, without paid subscriptions.",
    },
  ],
  relatedComparisons: [
    { slug: "ghost-vs-substack", title: "Ghost vs Substack", category: "software" },
    { slug: "mailchimp-vs-convertkit", title: "Kit vs Mailchimp", category: "software" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Substack for a free or new newsletter; beehiiv once paid revenue passes about $490 a month.",
    keyFact: "Substack takes 10% of paid revenue; beehiiv takes 0% and Lite is $49 a month billed yearly at 1,000 subscribers.",
  },
  citationStats: {
    sourceCount: 4,
    dataPointCount: 18,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-31",
    sources: [
      { name: "beehiiv: Pricing", url: BEEHIIV_PRICING },
      { name: "beehiiv: Free, Lite, Pro and Enterprise pricing guide", url: BEEHIIV_GUIDE },
      { name: "Substack Help: Connecting Stripe to receive payments", url: SUBSTACK_STRIPE },
      { name: "Substack Help: How much does Substack cost?", url: SUBSTACK_PAID },
    ],
  },
  resources: [
    { type: "external", label: "beehiiv: Pricing", url: BEEHIIV_PRICING, description: "Free up to 2,500 subscribers; Lite $49 and Pro $95 a month billed yearly; 0% take rate." },
    { type: "external", label: "beehiiv: Free, Lite, Pro and Enterprise pricing guide", url: BEEHIIV_GUIDE, description: "Lite $49 yearly / $59 monthly and Pro $95 / $109 at 1,000 subscribers." },
    { type: "external", label: "Substack Help: Connecting Stripe to receive payments", url: SUBSTACK_STRIPE, description: "Substack charges 10% on paid subscriptions; Stripe adds card and billing fees." },
    { type: "external", label: "Substack Help: How much does Substack cost?", url: SUBSTACK_PAID, description: "Free to publish; 10% of paid subscriptions; Stripe 2.9% + $0.30 on US cards and 0.7% on recurring payments; custom domain $50 once." },
  ],
  metaTitle: "beehiiv vs Substack: Fees and Real Cost",
});

BUILT.metadata.metaDescription =
  "beehiiv vs Substack in December 2026: Substack's 10% cut vs beehiiv's 0% fee and $49 Lite plan, with the paid revenue where each is cheaper.";

export const BEEHIIV_VS_SUBSTACK: EditorialComparison = BUILT;
