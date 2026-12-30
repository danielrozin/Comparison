/**
 * Verizon price increase on older plans: what changes on January 7, 2027. New repo post, 30 December 2026
 * (daily build, trend log Dec 30 pick 1). Chosen because the date is fixed and near, Verizon states it on
 * its own support page, and the post links the refreshed T-Mobile vs Verizon page.
 *
 * Sources (read Dec 29-30, 2026):
 * - verizon.com/support/legacy-plan-price-adjustments-faqs: from the 1/7/27 bill cycle, +$1 a line on Get
 *   More Unlimited, Play More Unlimited, Beyond Unlimited 1.0 and 2.0, 5G Beyond/Above and Above
 *   Unlimited, with 50 GB of high-speed hotspot data; +$5 a line on Get More 3.0 and 4.0, Play More 3.0 and
 *   4.0 and One Unlimited for iPhone, with hotspot raised to 100 GB; plus taxes and fees; current Unlimited
 *   and Simplicity plans and connected devices not affected; no action needed to keep a plan.
 * - verizon.com/plans/unlimited/myplan: 1 line with AutoPay and paper-free billing Unlimited Welcome $65,
 *   Plus $80, Ultimate $95; 4+ lines $30, $45, $60 a line (standard rates, read live Dec 30); +$10 a line without AutoPay.
 * - t-mobile.com/plans and T-Mobile newsroom (Oct 26, 2026): T-Mix Standard $55, More $75, Loaded $95 for
 *   one line with AutoPay, plus taxes and a $5.49 a line fee.
 * No affiliate links.
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const VERIZON_PRICE_BLOG_SLUG = "verizon-price-increase-older-plans";

const PUBLISHED_AT = "2026-12-30T00:00:00Z";

const VZ_LEGACY = "https://www.verizon.com/support/legacy-plan-price-adjustments-faqs/";
const VZ_PLANS = "https://www.verizon.com/plans/unlimited/myplan/";
const TMO_PLANS = "https://www.t-mobile.com/plans/?tab=national";

export const VERIZON_PRICE_FAQS = [
  {
    question: "When does Verizon's price increase start?",
    answer: "With the January 7, 2027 bill cycle, on 11 older unlimited plans. Verizon's current Unlimited and Simplicity plans don't change.",
  },
  {
    question: "How much is Verizon going up?",
    answer:
      "$1 a line a month on Get More Unlimited, Play More Unlimited, Beyond Unlimited 1.0 and 2.0, 5G Beyond/Above and Above Unlimited. $5 a line on Get More 3.0 and 4.0, Play More 3.0 and 4.0 and One Unlimited for iPhone. Taxes and fees come on top.",
  },
  {
    question: "Do I get anything for the higher price?",
    answer:
      "More hotspot data: 50 GB of high-speed hotspot on the plans going up $1, and 100 GB on the plans going up $5.",
  },
  {
    question: "Does the increase apply to tablets and watches?",
    answer: "No. Verizon says tablets, smartwatches and other connected devices aren't affected.",
  },
  {
    question: "Do I have to change plans?",
    answer:
      "No. Your plan stays as it is at the new price. You can compare it with Verizon's current plans and switch in the My Verizon app if one costs less for your lines.",
  },
];

const CONTENT = `Verizon raises the price of 11 older unlimited plans from the **January 7, 2027** bill cycle, by **$1 or $5 a line** a month. If you're on one of them, there's nothing you have to do, but it's a good moment to check whether a current plan costs less.

## Which plans go up, and by how much

| Plans | More a line each month | Hotspot after the change |
| --- | --- | --- |
| Get More Unlimited, Play More Unlimited, Beyond Unlimited 1.0 and 2.0, 5G Beyond/Above, Above Unlimited | $1 | 50 GB high-speed |
| Get More Unlimited 3.0 and 4.0, Play More Unlimited 3.0 and 4.0, One Unlimited for iPhone | $5 | 100 GB |

*Table: [Verizon's notice](${VZ_LEGACY}), read December 29, 2026. Taxes and fees are extra.*

Verizon's current Unlimited and Simplicity plans don't change, and neither do lines for tablets, smartwatches or other connected devices.

## What it costs a family

On a $5 plan, a four-line account pays $20 more a month, or $240 more a year. On a $1 plan, four lines pay $4 more a month, or $48 a year.

## Should you switch plans?

Compare your new total with what you'd pay on a current plan:

| One line, with AutoPay | Verizon | T-Mobile |
| --- | --- | --- |
| Cheapest unlimited | $65 (Unlimited Welcome) | $55 (T-Mix Standard), plus a $5.49 fee |
| Middle plan | $80 (Unlimited Plus) | $75 (T-Mix More), plus a $5.49 fee |
| Top plan | $95 (Unlimited Ultimate) | $95 (T-Mix Loaded), plus a $5.49 fee |

*Table: [Verizon's plans page](${VZ_PLANS}) and [T-Mobile's plans page](${TMO_PLANS}), read December 29-30, 2026. Verizon's prices need AutoPay and paper-free billing; both add taxes.*

With four lines and AutoPay, Verizon's Unlimited Welcome is $30 a line ($120 a month) and T-Mobile's T-Mix Standard is $115 a month, before each carrier's per-line fees, so price your own lines at checkout. Check which perks your older plan includes before you switch, since plans differ in what they bundle. The full carrier comparison is on [T-Mobile vs Verizon](/compare/t-mobile-vs-verizon).

## What to do before January 7

1. **Check your plan's name** in the My Verizon app.
2. **Work out your new total** from the increase for your plan and your number of lines.
3. **Compare it with a current plan** for the same number of lines, counting perks you use.
4. **Switch only if it saves money** once perks and every line are counted.

## Frequently asked questions

${VERIZON_PRICE_FAQS.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n")}`;

export const VERIZON_PRICE_ARTICLE: BlogArticle = {
  id: "blog-verizon-price-increase-older-plans",
  slug: VERIZON_PRICE_BLOG_SLUG,
  title: "Verizon Price Increase: Which Older Plans Go Up on January 7",
  excerpt:
    "Verizon raises 11 older unlimited plans by $1 or $5 a line from the January 7, 2027 bill cycle. Which plans, what you get, and whether to switch.",
  content: CONTENT,
  category: "technology",
  tags: ["Verizon", "price increase", "unlimited plans", "T-Mobile", "phone plans"],
  metaTitle: "Verizon Price Increase on Older Plans: Jan 7",
  metaDescription:
    "Verizon raises 11 older unlimited plans by $1 or $5 a line from the January 7, 2027 bill cycle. See which plans, the extra hotspot data and current prices.",
  relatedComparisonSlugs: ["t-mobile-vs-verizon"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: PUBLISHED_AT,
  viewCount: 0,
};
