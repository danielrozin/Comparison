/**
 * HBO Max and Paramount+ bundle: what we know. New repo post, 31 December 2026 (daily build, trend
 * log Dec 31 pick 2). Chosen because Skydance has promised the bundle for early 2027, people are
 * deciding now whether to keep one or both, and the post links the new HBO Max vs Paramount+ page.
 *
 * Sources (read Dec 30-31, 2026):
 * - Skydance Q3 2026 shareholder letter, November 9, 2026 (ir.paramount.com): bundle of HBO Max and
 *   Paramount+ planned for early 2027, "at an even greater value"; more details "in the coming months".
 * - paramountplus.com, "What's happening to Paramount+", November 19, 2026: Skydance completed its
 *   merger of Paramount and Warner Bros. Discovery on October 6, 2026; launch date, bundle price and
 *   details not announced; Essential $8.99, Premium $13.99.
 * - help.hbomax.com plans page: Basic with Ads $10.99, Standard $18.49, Premium $22.99 a month;
 *   yearly $109.99, $184.99, $229.99.
 * - paramountplus.com CBS guide: NFL on CBS on both plans; live CBS station on Premium.
 * No affiliate links.
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const HBO_PARAMOUNT_BUNDLE_BLOG_SLUG = "hbo-max-paramount-plus-bundle";

const PUBLISHED_AT = "2026-12-31T00:00:00Z";

const SKYDANCE_LETTER = "https://ir.paramount.com/static-files/af510edc-00d2-44ca-8e8c-b73466e99694";
const PARAMOUNT_UPDATE = "https://www.paramountplus.com/sneak-peak/whats-happening-to-paramount-plus/";
const HBO_PLANS = "https://help.hbomax.com/Answer/Detail/000002547";

export const HBO_PARAMOUNT_BUNDLE_FAQS = [
  {
    question: "When does the HBO Max and Paramount+ bundle start?",
    answer:
      "Skydance says early 2027. It hasn't given an exact date, and Paramount+ said on November 19, 2026 that the launch date hadn't been announced.",
  },
  {
    question: "How much will the HBO Max and Paramount+ bundle cost?",
    answer:
      "No price has been announced. Skydance says the bundle will offer both services at an even greater value than buying them separately, which today costs $19.98 a month with ads.",
  },
  {
    question: "Are HBO Max and Paramount+ merging into one app?",
    answer:
      "Their owners merged on October 6, 2026. Skydance calls the bundle its first step toward bringing the two services together and says it will share more of its streaming plans in the coming months.",
  },
  {
    question: "Will my HBO Max or Paramount+ price change?",
    answer:
      "Neither company has announced a 2027 price change in the U.S. Paramount+ says any future pricing or plan changes will be officially communicated.",
  },
  {
    question: "Should I cancel one of them now?",
    answer:
      "Only if you don't use it. If you want both, stay on monthly plans rather than yearly ones until the bundle price is out, so you can switch without losing money.",
  },
];

const CONTENT = `HBO Max and Paramount+ now have the same owner, and it plans to sell them together in **early 2027**. There's no price or date yet. Here's what Skydance has said, what both cost today, and what to do until the bundle arrives.

## What's been announced

Skydance completed its merger of Paramount and Warner Bros. Discovery on **October 6, 2026**. In its [November 9 letter to shareholders](${SKYDANCE_LETTER}), it said its first step toward bringing Paramount+ and HBO Max together is to offer them in a single bundle, and that starting in early 2027 people will be able to subscribe to both "at an even greater value".

[Paramount+'s own update](${PARAMOUNT_UPDATE}) on November 19 says the exact launch date, bundle price and subscription details haven't been announced.

## What both cost today

| | HBO Max | Paramount+ | Both |
| --- | --- | --- | --- |
| With ads | $10.99 | $8.99 | $19.98 |
| Without ads | $18.49 | $13.99 | $32.48 |
| With 4K on HBO Max | $22.99 | $13.99 | $36.98 |

*Table: U.S. monthly prices before tax, from [HBO Max's plans page](${HBO_PLANS}) and Paramount+'s November 2026 update.*

Paramount+'s cheaper Essential plan includes the NFL games on CBS in your area, and Premium adds your live CBS station. HBO Max's Standard and Premium plans include its live sports.

## What to do until the bundle is out

1. **Keep paying monthly.** HBO Max's yearly plans ($109.99, $184.99 and $229.99) save about 16%, but locking in a year now could cost you if the bundle is cheaper.
2. **Drop the one you don't watch.** The bundle only helps if you'd use both.

For a full side-by-side of the two services, see [HBO Max vs Paramount+](/compare/hbo-max-vs-paramount-plus).

## Frequently asked questions

${HBO_PARAMOUNT_BUNDLE_FAQS.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n")}`;

export const HBO_PARAMOUNT_BUNDLE_ARTICLE: BlogArticle = {
  id: "blog-hbo-max-paramount-plus-bundle",
  slug: HBO_PARAMOUNT_BUNDLE_BLOG_SLUG,
  title: "HBO Max and Paramount+ Bundle: What We Know So Far",
  excerpt:
    "Skydance plans to bundle HBO Max and Paramount+ in early 2027, with no price yet. What both cost today and what to do until the bundle is out.",
  content: CONTENT,
  category: "entertainment",
  tags: ["HBO Max", "Paramount+", "streaming bundle", "Skydance", "streaming prices"],
  metaTitle: "HBO Max and Paramount+ Bundle: What We Know",
  metaDescription:
    "Skydance plans an HBO Max and Paramount+ bundle in early 2027, with no price or date yet. Both cost $19.98 a month with ads today. What to do until then.",
  relatedComparisonSlugs: ["hbo-max-vs-paramount-plus", "hulu-vs-paramount-plus", "hbo-max-vs-peacock"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: PUBLISHED_AT,
  viewCount: 0,
};
