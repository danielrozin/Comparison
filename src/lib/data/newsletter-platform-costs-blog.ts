/**
 * Newsletter platform costs: beehiiv vs Substack vs Ghost vs Kit.
 * New repo post, 21 December 2026 (newsletter platforms, daily build 2).
 *
 * Every price and fee was read on 21 December 2026 on the company's own page:
 * - beehiiv.com/pricing (Free up to 2,500; Lite $49, Pro $95 a month billed yearly; 0% take rate;
 *   Stripe 2.9% + $0.30) and beehiiv.com/blog/email-marketing-pricing (Lite $59 and Pro $109
 *   month to month at 1,000 subscribers)
 * - support.substack.com Stripe article (10% on paid subscriptions plus Stripe card and billing
 *   fees) and faq.substack.com (free to publish free content)
 * - ghost.org/pricing (Starter $18, Publisher $29, Business $199 a month billed yearly from
 *   1,000 members; Starter has no paid subscriptions; 0% fee)
 * - kit.com/plans (Free up to 10,000 subscribers; Creator $39 a month or $390 a year at 1,000;
 *   3.5% + 30c per sale including card processing, of which Kit says it keeps 0.6%)
 * Yearly totals are our arithmetic and leave out card processing, except where noted for Kit.
 * No affiliate links.
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const NEWSLETTER_PLATFORM_COSTS_BLOG_SLUG = "newsletter-platform-costs-beehiiv-substack-ghost-kit";

const PUBLISHED_AT = "2026-12-21T00:00:00Z";

const BEEHIIV_PRICING = "https://www.beehiiv.com/pricing";
const SUBSTACK_STRIPE = "https://support.substack.com/hc/en-us/articles/34520598069396-How-do-I-connect-to-Stripe-on-the-Substack-app-to-start-receiving-payments";
const GHOST_PRICING = "https://ghost.org/pricing";
const KIT_PLANS = "https://kit.com/plans";

export const NEWSLETTER_PLATFORM_COSTS_FAQS = [
  {
    question: "What is the best newsletter platform?",
    answer:
      "It depends on whether readers pay. For a free newsletter, Substack (free at any size) and Kit (free up to 10,000 subscribers) cost nothing. For a paid newsletter earning more than a few hundred dollars a month, beehiiv and Ghost take 0% of paid revenue for a flat monthly fee, while Substack takes 10%. Prices as of December 2026.",
  },
  {
    question: "Which newsletter platform takes the smallest cut of paid subscriptions?",
    answer:
      "beehiiv and Ghost(Pro) take 0% of paid subscription revenue, and Kit says it keeps 0.6% of its 3.5% + 30 cents fee, which includes card processing. Substack takes 10% plus Stripe's fees.",
  },
  {
    question: "Is Substack really free?",
    answer:
      "Publishing is free at any list size if your newsletter is free. Once you add paid subscriptions, Substack takes 10% of that revenue, and Stripe charges a card fee and a billing fee.",
  },
  {
    question: "When is beehiiv cheaper than Substack?",
    answer:
      "Once paid revenue passes about $490 a month, at beehiiv Lite's 1,000-subscriber price of $49 a month billed yearly. Substack's 10% of $490 is $49. beehiiv's price rises with subscriber count, so check your tier.",
  },
  {
    question: "Can I run a paid newsletter for free?",
    answer:
      "On Kit, yes: paid newsletters work on the Free plan up to 10,000 subscribers, for 3.5% + 30 cents per sale including card processing. On Substack you pay nothing up front but give up 10% of paid revenue. beehiiv and Ghost need a paid plan for paid subscriptions.",
  },
];

const CONTENT = `**Updated December 21, 2026.** For a **free newsletter**, the cheapest homes are **Substack** (free at any size) and **Kit** (free up to 10,000 subscribers). For a **paid newsletter**, Substack's 10% cut gets expensive fast: once paid revenue passes about **$290 a month**, **Ghost(Pro) Publisher ($29 a month billed yearly)** costs less, and past about **$490 a month**, **beehiiv Lite ($49 a month billed yearly)** does too. Kit's Free plan is the outlier: it lets you charge readers with no monthly fee, for 3.5% + 30 cents per sale including card processing.

Prices below are US list prices read on each company's own pricing page on December 21, 2026, at the 1,000-subscriber tier where plans price by list size. Yearly totals are our arithmetic.

## The four platforms at a glance

| | Substack | beehiiv | Ghost(Pro) | Kit |
| --- | --- | --- | --- | --- |
| Free option | Free at any size | Free up to 2,500 subscribers | None (Starter $18 a month yearly) | Free up to 10,000 subscribers |
| Cheapest plan with paid subscriptions | Free | Lite: $49 a month yearly, $59 monthly | Publisher: $29 a month yearly | Free |
| Platform cut of paid revenue | 10% | 0% | 0% | 3.5% + 30 cents incl. card fees |
| Card processing | Stripe fees on top | Stripe 2.9% + $0.30 on top | Processor fees on top | Included in Kit's fee |

*Table: plan terms from each company, December 2026.*

## What a year costs at 1,000 subscribers

| Paid revenue per month | Substack | beehiiv | Ghost(Pro) | Kit Free |
| --- | --- | --- | --- | --- |
| $0 (free newsletter) | $0 | $0 (Free) | $216 (Starter) | $0 |
| $300 | $360 | $588 (Lite) | $348 (Publisher) | About $22 |
| $1,000 | $1,200 | $588 (Lite) | $348 (Publisher) | About $72 |
| $5,000 | $6,000 | $588 (Lite) | $348 (Publisher) | About $360 |

*Table: our arithmetic. Substack is 10% of paid revenue; beehiiv and Ghost are 12 months of the yearly-billing price; Kit is the 0.6% share Kit says it keeps from its 3.5% + 30 cents fee. Card processing (about 2.9% + 30 cents) is extra on Substack, beehiiv and Ghost and left out.*

Three things stand out:

1. **Substack is the cheapest only while paid revenue is small.** Its 10% equals Ghost Publisher's $29 at $290 a month and beehiiv Lite's $49 at $490 a month.
2. **beehiiv and Ghost cost the same whatever you earn.** Their price follows your list size, not your revenue.
3. **Kit Free is hard to beat for a paid newsletter under 10,000 subscribers**, as long as you can live without automated sequences and with Kit branding.

For the head-to-head detail, see [beehiiv vs Substack](/compare/beehiiv-vs-substack), [Ghost vs Substack](/compare/ghost-vs-substack) and [Kit vs Mailchimp](/compare/mailchimp-vs-convertkit).

## What each platform is best at

- **Substack:** zero setup cost and zero monthly fee. You pay only when readers pay. Best for a free newsletter or a writer testing paid posts. ([Substack's fee terms](${SUBSTACK_STRIPE}))
- **beehiiv:** a free plan up to 2,500 subscribers, then Lite at $49 a month billed yearly with paid subscriptions, ad monetization and automations, and 3 publications. Best for a newsletter that will earn from both subscriptions and ads. ([beehiiv pricing](${BEEHIIV_PRICING}))
- **Ghost(Pro):** a branded site that works with your own domain on every plan, plus a .link domain free for the first year. Publisher at $29 a month billed yearly adds paid subscriptions at a 0% fee, 3 staff users and 3 newsletters. Best for a publication that wants a full website. ([Ghost pricing](${GHOST_PRICING}))
- **Kit:** an email-first platform. Free covers up to 10,000 subscribers with no sending limit, paid newsletters and digital product sales. Creator, at $39 a month or $390 a year at 1,000 subscribers, adds unlimited automations, sequences and branding removal. Best for creators who also sell products. ([Kit plans](${KIT_PLANS}))

## How to choose

1. **Will readers pay?** If not, start on Substack or Kit Free and pay nothing.
2. **How much will paid subscriptions earn?** Under about $290 a month, Substack's 10% is the cheapest of the paid options. Above that, Ghost and beehiiv win, and the gap grows with revenue.
3. **Do you want ad revenue?** beehiiv includes ad monetization from Lite.
4. **Do you need a full website or several writers?** Ghost Publisher gives 3 staff users and a full website on your own domain; beehiiv Pro gives 10 seats and 10 publications.
5. **Do you sell products too?** Kit sells digital products on every plan.

Prices change often and most plans rise with list size, so check each pricing page at your subscriber count before you move.`;

export const NEWSLETTER_PLATFORM_COSTS_ARTICLE: BlogArticle = {
  id: "blog-newsletter-platform-costs",
  slug: NEWSLETTER_PLATFORM_COSTS_BLOG_SLUG,
  title: "Best Newsletter Platform: What beehiiv, Substack, Ghost and Kit Cost (December 2026)",
  excerpt:
    "Substack and Kit are free for a free newsletter. Once paid revenue passes about $290 a month, Ghost ($29) beats Substack's 10% cut, and past $490 beehiiv Lite ($49) does too.",
  content: CONTENT,
  category: "business",
  tags: ["newsletter platforms", "beehiiv", "Substack", "Ghost", "Kit", "ConvertKit", "paid newsletter"],
  metaTitle: "Best Newsletter Platform: Real Costs (2026)",
  metaDescription:
    "What beehiiv, Substack, Ghost and Kit cost a year at 1,000 subscribers and $0 to $5,000 a month in paid revenue. December 2026 prices and fees.",
  relatedComparisonSlugs: ["beehiiv-vs-substack", "ghost-vs-substack", "mailchimp-vs-convertkit"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: PUBLISHED_AT,
  viewCount: 0,
};
