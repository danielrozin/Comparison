import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Ghost vs Substack, opened 21 December 2026 (newsletter platforms, daily build 2).
 * Official sources, read 21 December 2026:
 * - ghost.org/pricing: Ghost(Pro) billed yearly: Starter $18/mo (1,000 members, 1 staff user,
 *   1 newsletter, no paid subscriptions); Publisher $29/mo (1,000 members, 3 staff users,
 *   3 newsletters, paid subscriptions, 0% transaction fee); Business $199/mo (15 staff users,
 *   10 newsletters, 0%); Custom by quote. Payment processor fees still apply. Free custom
 *   domain on all plans. Monthly-billing prices are not printed.
 * - support.substack.com (Stripe connect article): Substack charges 10% on paid subscriptions;
 *   Stripe charges a card fee and a billing fee. faq.substack.com: publishing free content is free;
 *   Stripe card fee 2.9% + $0.30.
 * Cost examples are our arithmetic. winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-12-21T00:00:00Z";

const GHOST_PRICING = "https://ghost.org/pricing";
const SUBSTACK_STRIPE = "https://support.substack.com/hc/en-us/articles/34520598069396-How-do-I-connect-to-Stripe-on-the-Substack-app-to-start-receiving-payments";
const SUBSTACK_PAID = "https://support.substack.com/hc/en-us/articles/360037607131-How-much-does-Substack-cost";

const SHORT_ANSWER =
  "Pick Substack if your newsletter is free or paid revenue is small: it costs nothing to publish and takes 10% only when readers pay. Pick Ghost if you want your own branded site and keep all paid revenue: Ghost(Pro) Publisher is $29 a month billed yearly for 1,000 members, with a 0% fee on paid subscriptions. Ghost becomes cheaper once paid revenue passes about $290 a month. Prices as of December 2026.";

const COST_TABLE = [
  "| Paid revenue per month | Substack (10% fee) | Ghost(Pro) Publisher, 1,000 members |",
  "| --- | --- | --- |",
  "| $0 (free newsletter) | $0 | $348 a year (Starter, no paid subscriptions: $216) |",
  "| $300 | $360 a year | $348 a year |",
  "| $1,000 | $1,200 a year | $348 a year |",
  "| $5,000 | $6,000 a year | $348 a year |",
  "",
  "*Table: our arithmetic. Substack's 10% of paid revenue for 12 months against Ghost(Pro) at its yearly-billing price. Stripe's card fees apply on both and are left out. Ghost's price rises with member count.*",
].join("\n");

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Substack charges no monthly fee and takes 10% of paid subscription revenue, plus Stripe's card and billing fees.
- Ghost(Pro) charges a monthly plan fee and takes 0% of paid subscription revenue; payment processor fees still apply.
- Ghost(Pro) Starter, $18 a month billed yearly, does not include paid subscriptions. Publisher, $29 a month billed yearly, does.
- At $29 a month, Ghost Publisher costs the same as Substack's 10% on $290 a month of paid revenue.
- Every Ghost(Pro) plan works with your own domain and includes a .link domain free for the first year. Substack charges $50 once for a custom domain.
- Ghost(Pro) Publisher allows 3 staff users and 3 newsletters.

## What each costs

${COST_TABLE}

## How the fees work

Substack is free to publish at any list size. When readers pay, Substack takes 10% and Stripe adds a card fee (2.9% + $0.30 per US card payment) and a 0.7% billing fee on recurring payments. Cost follows revenue.

Ghost(Pro) is a hosted subscription. Starter is $18 a month billed yearly for 1,000 members with 1 staff user and 1 newsletter, but no paid subscriptions. Publisher is $29 a month billed yearly for 1,000 members, with paid subscriptions at a 0% Ghost fee, 3 staff users and 3 newsletters. Business is $199 a month billed yearly with 15 staff users and 10 newsletters. Cost follows audience size, not revenue. Stripe's card fee and 0.7% billing fee apply on Ghost too.

## Who should pick which

- **Pick Substack if** your newsletter is free, you are testing an idea, or paid revenue is under about $290 a month.
- **Pick Ghost(Pro) Publisher if** paid revenue passes about $290 a month, or you want a branded site on your own domain with up to 3 staff users.
- **Pick Ghost(Pro) Starter if** you want your own branded site and newsletter for a free audience of up to 1,000 members.

For the other big 0% option, see [beehiiv vs Substack](/compare/beehiiv-vs-substack). For an email-first tool that also sells products, see [Kit vs Mailchimp](/compare/mailchimp-vs-convertkit). For all four side by side, read [what a newsletter platform costs at your size](/blog/newsletter-platform-costs-beehiiv-substack-ghost-kit).`;

const BUILT = buildEditorialComparison({
  slug: "ghost-vs-substack",
  title: "Ghost vs Substack",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Substack is the better start for a free newsletter, since it costs nothing until readers pay and then takes 10%. Ghost(Pro) Publisher, at $29 a month billed yearly for 1,000 members with a 0% fee, is the better home once paid revenue passes about $290 a month or you want your own branded site.\n\nPrices as of December 2026.",
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: "2026-12-31T00:00:00Z",
  entities: [
    {
      id: "ghost",
      slug: "ghost",
      name: "Ghost",
      shortDesc: "Publishing platform; Ghost(Pro) hosting from $18 a month billed yearly, 0% fee on paid subscriptions.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: [
        "0% fee on paid subscriptions",
        "Your own domain on every Ghost(Pro) plan, with a .link domain free for a year",
        "Publisher: 3 staff users and 3 newsletters",
      ],
      cons: [
        "Starter ($18 billed yearly) has no paid subscriptions",
        "Monthly fee even with no paid revenue",
        "Price rises with member count",
      ],
      bestFor: "Publishers who want their own branded site and all paid revenue",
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
    { label: "Fee on paid subscriptions", entityAValue: "0% + processor fees", entityBValue: "10% + Stripe fees", winner: "tie" },
    { label: "Monthly cost", entityAValue: "From $18 billed yearly; $29 for paid subscriptions", entityBValue: "$0", winner: "tie" },
    { label: "Break-even paid revenue", entityAValue: "About $290 a month on Publisher", entityBValue: "About $290 a month", winner: "tie" },
  ],
  attributes: [
    textAttr("platform-fee", "Fee on paid revenue", "Fees", "ghost", "substack", "0%", "10%"),
    textAttr("entry", "Entry price", "Pricing", "ghost", "substack", "Starter $18 a month billed yearly, no paid subscriptions", "Free"),
    textAttr("paid-plan", "Plan needed for paid subscriptions", "Pricing", "ghost", "substack", "Publisher: $29 a month billed yearly, 1,000 members", "None; 10% fee applies"),
    textAttr("staff", "Staff users", "Limits", "ghost", "substack", "1 / 3 / 15 by plan", "Not priced by plan"),
    textAttr("domain", "Custom domain", "Features", "ghost", "substack", "Included on every Ghost(Pro) plan", "$50 once"),
  ],
  faqs: [
    {
      question: "Is Ghost cheaper than Substack?",
      answer:
        "Once paid revenue passes about $290 a month, yes. Ghost(Pro) Publisher is $29 a month billed yearly for 1,000 members with a 0% fee on paid subscriptions, while Substack takes 10% of paid revenue. For a free newsletter, Substack costs nothing.",
    },
    {
      question: "Does Ghost take a cut of paid subscriptions?",
      answer:
        "No. Ghost(Pro) charges a 0% transaction fee on paid subscriptions on Publisher, Business and Custom. Payment processor fees still apply. Starter does not include paid subscriptions.",
    },
    {
      question: "How much does Substack take from paid subscriptions?",
      answer:
        "Substack charges 10% of paid subscription revenue. Stripe also charges a card fee (2.9% + $0.30 per US card payment) and a 0.7% billing fee on recurring payments.",
    },
    {
      question: "How much does Ghost(Pro) cost?",
      answer:
        "As of December 2026, Ghost(Pro) billed yearly is $18 a month for Starter, $29 for Publisher and $199 for Business. Starter and Publisher start at 1,000 members, and prices rise with member count.",
    },
    {
      question: "Can I use my own domain on Ghost and Substack?",
      answer:
        "Yes on both. Every Ghost(Pro) plan works with your own domain and includes a .link domain free for the first year, after which it renews at the standard rate. Substack charges a one-time $50 to use a custom domain.",
    },
  ],
  relatedComparisons: [
    { slug: "beehiiv-vs-substack", title: "beehiiv vs Substack", category: "software" },
    { slug: "mailchimp-vs-convertkit", title: "Kit vs Mailchimp", category: "software" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Substack for a free or new newsletter; Ghost once paid revenue passes about $290 a month.",
    keyFact: "Substack takes 10% of paid revenue; Ghost(Pro) Publisher is $29 a month billed yearly with a 0% fee.",
  },
  citationStats: {
    sourceCount: 3,
    dataPointCount: 16,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-31",
    sources: [
      { name: "Ghost: Ghost(Pro) plans and pricing", url: GHOST_PRICING },
      { name: "Substack Help: Connecting Stripe to receive payments", url: SUBSTACK_STRIPE },
      { name: "Substack Help: How much does Substack cost?", url: SUBSTACK_PAID },
    ],
  },
  resources: [
    { type: "external", label: "Ghost: Ghost(Pro) plans and pricing", url: GHOST_PRICING, description: "Starter $18, Publisher $29, Business $199 a month billed yearly; 0% fee on paid subscriptions." },
    { type: "external", label: "Substack Help: Connecting Stripe to receive payments", url: SUBSTACK_STRIPE, description: "Substack charges 10% on paid subscriptions; Stripe adds card and billing fees." },
    { type: "external", label: "Substack Help: How much does Substack cost?", url: SUBSTACK_PAID, description: "Free to publish; 10% of paid subscriptions; Stripe 2.9% + $0.30 on US cards and 0.7% on recurring payments; custom domain $50 once." },
  ],
  metaTitle: "Ghost vs Substack: Fees and Real Cost",
});

BUILT.metadata.metaDescription =
  "Ghost vs Substack in December 2026: Substack's 10% cut vs Ghost(Pro) at $29 a month billed yearly with a 0% fee, and the paid revenue where each is cheaper.";

export const GHOST_VS_SUBSTACK: EditorialComparison = BUILT;
