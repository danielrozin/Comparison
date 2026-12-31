/**
 * Teachable vs Thinkific vs Kajabi: what each costs at your sales level.
 * New repo post, 20 December 2026 (course platforms category, daily build 1).
 *
 * Every price and fee was read on 20 December 2026 on the vendor's own page:
 * - teachable.com/pricing (Starter $29/$39 with 7.5% fee, 5 products, 1 admin;
 *   Builder $69/$89, 0%, 10 products, 1 admin; Growth $139/$189, 0%, 50 products, 5 admins;
 *   7-day trial; Teachable Payments US 2.9% + 30 cents)
 * - thinkific.com/pricing and /pricing/comparison (Start $82/$109, Grow $164/$219,
 *   Expand $374/$499; unlimited courses; admins 2/6/15; 30-day trial)
 * - support.thinkific.com articles 1500012376321 (Thinkific Payments US 2.9% + $0.30) and
 *   360030721393 (gateway fee 2.0/1.0/0.5% with Stripe or PayPal, waived on Thinkific Payments)
 * - kajabi.com/pricing (Basic $143/$179, Growth $199/$249, Pro $399/$499; products 5/50/unlimited;
 *   contacts 2,500/25,000/100,000; admins 2/11/26; Kajabi Payments 2.9/2.8/2.7% + 30 cents;
 *   outside processor 2/1/0.5%; 14-day trial)
 * Yearly totals are our arithmetic: annual-plan price x 12, plus Teachable Starter's 7.5%.
 * Card processing (about 2.9% + 30 cents on all three) is left out of the totals and
 * explained in its own section. No affiliate links (programs not joined).
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const COURSE_PLATFORM_COST_BLOG_SLUG = "teachable-vs-thinkific-vs-kajabi-cost";

const PUBLISHED_AT = "2026-12-20T00:00:00Z";

const TEACHABLE_PRICING = "https://teachable.com/pricing";
const THINKIFIC_PRICING = "https://www.thinkific.com/pricing/";
const THINKIFIC_GATEWAY = "https://support.thinkific.com/hc/en-us/articles/360030721393";
const KAJABI_PRICING = "https://kajabi.com/pricing";

export const COURSE_PLATFORM_COST_FAQS = [
  {
    question: "Which is the cheapest of Teachable, Thinkific and Kajabi?",
    answer:
      "Teachable Builder, at $69 a month billed annually ($828 a year) with no transaction fee, is the cheapest fee-free plan of the three as of December 2026. It allows 10 products and 1 admin. Teachable Starter is $29 a month billed annually but takes 7.5% of every sale.",
  },
  {
    question: "Is Teachable Starter worth it?",
    answer:
      "Only while you sell less than about $533 a month on annual billing. Builder costs $40 a month more, and Starter's 7.5% fee on $533 of sales is about $40, so above that level Builder is cheaper.",
  },
  {
    question: "Which course platform is cheapest for more than 10 courses?",
    answer:
      "Thinkific Start, at $82 a month billed annually ($984 a year), allows unlimited courses. Teachable Growth allows 50 products for $139 a month billed annually, and Kajabi Growth allows 50 for $199.",
  },
  {
    question: "When is Kajabi worth the higher price?",
    answer:
      "When it replaces tools you would otherwise pay for. Kajabi Basic costs $888 a year more than Teachable Builder on annual billing, about $74 a month, and includes unlimited marketing emails, landing pages, funnels and a website. If your email tool and website already cost more than that, Kajabi can come out even.",
  },
  {
    question: "Do Teachable, Thinkific and Kajabi have free plans?",
    answer:
      "No. None of the three lists a free plan. Their free trials are 7 days on Teachable, 30 days on Thinkific and 14 days on Kajabi.",
  },
];

const CONTENT = `**Updated December 20, 2026.** For most solo creators the cheapest course platform is **Teachable Builder at $69 a month billed annually ($828 a year)**, with no fee on sales and room for 10 products. Choose **Thinkific Start ($82 a month, $984 a year)** once you need more than 10 courses or a second admin, and **Kajabi Basic ($143 a month, $1,716 a year)** only if you will use its built-in email marketing, funnels and website instead of paying for separate tools. Teachable's $29 Starter plan looks cheapest but takes 7.5% of every sale.

Prices below are US list prices billed annually, read on each company's pricing page on December 20, 2026. Yearly totals are our arithmetic.

## Entry plans at a glance

| | Teachable | Thinkific | Kajabi |
| --- | --- | --- | --- |
| Cheapest plan, billed annually | Starter $29 a month + 7.5% fee | Start $82 a month | Basic $143 a month |
| Cheapest plan with no platform fee | Builder $69 a month | Start $82 a month | Basic $143 a month |
| Courses or products on that plan | 10 | Unlimited | 5 |
| Admins on that plan | 1 | 2 | 2 |
| Free trial | 7 days | 30 days | 14 days |

*Table: US list prices before tax, December 2026. No free plans on any of the three.*

## What a year costs at your sales level

This table adds up the plan price for 12 months on annual billing and, for Teachable Starter, its 7.5% fee on sales.

| Monthly course sales | Teachable Starter | Teachable Builder | Thinkific Start | Kajabi Basic |
| --- | --- | --- | --- | --- |
| $300 | $618 | $828 | $984 | $1,716 |
| $500 | $798 | $828 | $984 | $1,716 |
| $2,000 | $2,148 | $828 | $984 | $1,716 |
| $10,000 | $9,348 | $828 | $984 | $1,716 |

*Table: our arithmetic on list prices, December 2026. Card processing is extra on all four and left out.*

Three things stand out:

1. **Teachable Starter stops making sense at about $533 a month in sales.** Builder costs $40 a month more on annual billing, and 7.5% of $533 is $40. On monthly billing ($39 against $89) the gap is $50 and the switch point about $667.
2. **The fee-free plans cost the same whatever you sell.** On Builder, Start and Basic the platform takes nothing extra from sales when you use its own checkout, so the plan price is the platform cost.
3. **Kajabi costs $888 a year more than Teachable Builder and $732 more than Thinkific Start.** That is the price of its email, funnel and website tools.

For the head-to-head detail, see [Teachable vs Thinkific](/compare/teachable-vs-thinkific), [Kajabi vs Teachable](/compare/kajabi-vs-teachable) and [Kajabi vs Thinkific](/compare/kajabi-vs-thinkific).

## Card processing: what all three charge on each sale

All three run their own checkout at **2.9% + 30 cents per US card sale** on the entry plan, so processing barely changes the ranking. Kajabi lowers its rate to 2.8% on Growth and 2.7% on Pro; on $10,000 a month in sales that saves $120 a year on Growth.

The fees to avoid are the ones for using an outside processor. Thinkific adds 2.0% on Start, 1.0% on Grow and 0.5% on Expand if you connect Stripe instead of Thinkific Payments, on your first $1M of sales a calendar year ([Thinkific's fee table](${THINKIFIC_GATEWAY})). PayPal is available from Grow, not on Start. Kajabi adds 2%, 1% or 0.5% by plan for an outside processor other than PayPal. Teachable Starter's 7.5% applies however you are paid, and US schools using their own Stripe account pay a 2% integration fee.

## Which plan fits which creator

- **You are testing one course and expect under $500 a month:** Teachable Starter, $29 a month billed annually.
- **You sell up to 10 courses or downloads on your own:** Teachable Builder, $69 a month billed annually, no fee on sales.
- **You have more than 10 courses, or a co-host who needs an admin login:** Thinkific Start, $82 a month billed annually, unlimited courses and 2 admins. Teachable needs Growth ($139) for more than 1 admin.
- **You sell through an email list and funnels and want one subscription:** Kajabi Basic, $143 a month billed annually, with unlimited marketing emails for up to 2,500 contacts and 5 products.
- **You need more than 5 products and 2,500 contacts on Kajabi:** Kajabi Growth, $199 a month billed annually, with 50 products and 25,000 contacts.
- **You want a month to build before paying:** Thinkific, the only one of the three with a 30-day trial.

## Limits that push you up a plan

- **Teachable** prices by products: 5 on Starter, 10 on Builder, 50 on Growth. Admins: 1, 1 and 5.
- **Thinkific** never caps courses on Start, Grow or Expand, and allows 10,000 current students. Admins: 2, 6 and 15. Bulk email to students and removing Thinkific branding start on Grow.
- **Kajabi** prices by products and contacts: 5 products and 2,500 contacts on Basic, 50 and 25,000 on Growth, unlimited and 100,000 on Pro. Extra contacts cost $125 a month per 25,000.

## Is Kajabi worth it?

Kajabi Basic costs about $74 a month more than Teachable Builder on annual billing. For that you get unlimited marketing emails with no per-email charge, unlimited landing pages and funnels, a website and a community in the same subscription. If you would otherwise pay for an email marketing tool and website hosting that together cost $74 a month or more, Kajabi comes out even or ahead. If you already have both and are happy with them, Teachable or Thinkific will cost less.

## Prices and sources

- [Teachable plans and pricing](${TEACHABLE_PRICING}): Starter $29 / $39 (7.5% fee), Builder $69 / $89, Growth $139 / $189, annual / monthly.
- [Thinkific pricing](${THINKIFIC_PRICING}): Start $82 / $109, Grow $164 / $219, Expand $374 / $499.
- [Kajabi pricing](${KAJABI_PRICING}): Basic $143 / $179, Growth $199 / $249, Pro $399 / $499.

Prices change often and promotions come and go, so look at each plan page before you buy.`;

export const COURSE_PLATFORM_COST_ARTICLE: BlogArticle = {
  id: "blog-teachable-thinkific-kajabi-cost",
  slug: COURSE_PLATFORM_COST_BLOG_SLUG,
  title: "Teachable vs Thinkific vs Kajabi: What Each Costs at Your Sales Level (December 2026)",
  excerpt:
    "Teachable Builder is the cheapest fee-free plan at $69 a month billed annually. Thinkific Start ($82) wins past 10 courses, and Kajabi Basic ($143) only pays off if it replaces your email and website tools.",
  content: CONTENT,
  category: "business",
  tags: ["Teachable", "Thinkific", "Kajabi", "online course platforms", "course platform pricing", "transaction fees"],
  metaTitle: "Teachable vs Thinkific vs Kajabi: Real Cost",
  metaDescription:
    "What Teachable, Thinkific and Kajabi cost a year at $300 to $10,000 in monthly sales, with transaction fees, product limits and trials. December 2026 prices.",
  relatedComparisonSlugs: ["teachable-vs-thinkific", "kajabi-vs-teachable", "kajabi-vs-thinkific"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: PUBLISHED_AT,
  viewCount: 0,
};
