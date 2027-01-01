/**
 * Grok 5 beta: who can use it and what it costs. New repo post, 1 January 2027 (daily build).
 * Chosen because Grok 5 opened as a beta on December 31, 2026, people are searching how to get it,
 * and the post links the rebuilt ChatGPT vs Grok page.
 *
 * Sources (read 1 January 2027):
 * - spacexsi.com/news/grok-5 (December 31, 2026): Grok 5 in beta; apply at grok.com/grok-5-beta;
 *   enterprise customers contact their account team; API $2 input, $6 output, $0.20 cached per
 *   million tokens, 50% off during the beta; 1M-token long context at 3x after the beta; built for
 *   coding, engineering and knowledge work.
 * - docs.grok.com/developers/models/grok-5-beta: API "limited to selected enterprise teams during the
 *   beta"; 576,000-token context; text and image in, text out; beta prices $1 / $3 under 256k tokens.
 * - docs.grok.com/x-subscription/pricing (updated Dec 16, 2026): Free, Plus $8, Premium $30,
 *   Super $100, Ultra $200, usage Limited / Base / 4x / 15x / 50x.
 * - ChatGPT prices from help.openai.com (Plus $20) and openai.com (Go $8, January 16, 2026).
 * The maker's own test scores are left out: they are its claims on its own tests.
 * No affiliate links.
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const GROK_5_BETA_BLOG_SLUG = "grok-5-beta";

const PUBLISHED_AT = "2027-01-01T00:00:00Z";

const GROK_5_POST = "https://spacexsi.com/news/grok-5";
const GROK_5_DOCS = "https://docs.grok.com/developers/models/grok-5-beta";
const GROK_PLANS = "https://docs.grok.com/x-subscription/pricing";

export const GROK_5_BETA_FAQS = [
  {
    question: "Is Grok 5 out?",
    answer:
      "Only as a beta. It launched on December 31, 2026, and you have to apply for access. There's no date yet for everyone.",
  },
  {
    question: "How do I get access to Grok 5?",
    answer:
      "Apply at grok.com/grok-5-beta. Businesses that already work with Grok's maker go through their account team.",
  },
  {
    question: "Which Grok plan do I need for Grok 5?",
    answer:
      "The launch post doesn't tie the beta to a plan. Grok's plans run from free to $200 a month: Plus $8, Premium $30, Super $100 and Ultra $200.",
  },
  {
    question: "How much does the Grok 5 API cost?",
    answer:
      "The list price is $2 per million input tokens and $6 per million output tokens. During the beta it's half that, and only selected enterprise teams can use it.",
  },
  {
    question: "How big is Grok 5's context window?",
    answer:
      "576,000 tokens in the beta. A 1-million-token long-context option will cost three times the standard price after the beta.",
  },
];

const CONTENT = `**Updated January 1, 2027.** Grok 5 opened as a **beta** on December 31, 2026. You can't just switch it on: you **apply for access**, and the API is limited to selected enterprise teams for now. Here's who can use it, what it costs and what to do if you're choosing between Grok and ChatGPT today.

## Who can use Grok 5 now

| | Access | How |
| --- | --- | --- |
| People using Grok | Beta, by application | Apply at grok.com/grok-5-beta |
| Business customers | Beta | Through their account team |
| Developers (API) | Selected enterprise teams only | Teams without access don't see the model |

*Table: Grok 5 access, January 1, 2027. Sources: [Grok 5 launch post](${GROK_5_POST}), [Grok 5 model docs](${GROK_5_DOCS}).*

Grok's maker says it built Grok 5 for coding, engineering and knowledge work, and for hard problems in math and science. Its launch post also reports scores from its own internal tests, which no one outside has repeated yet, so treat them as the maker's claims.

## What it costs

For people using the app, the launch post doesn't say which plan the beta needs. Grok's plans are:

| Plan | Price a month | Usage |
| --- | --- | --- |
| Free | $0 | Limited |
| Plus | $8 | Base |
| Premium | $30 | 4x Plus |
| Super | $100 | 15x Plus |
| Ultra | $200 | 50x Plus |

*Table: Grok plans, updated December 16, 2026. Source: [Grok plans](${GROK_PLANS}).*

For developers, Grok 5's list price is **$2 per million input tokens and $6 per million output tokens**, with cached input at $0.20. It's 50% off during the beta. The context window is 576,000 tokens, and a 1-million-token option will cost three times the standard price once the beta ends.

## Should you wait for Grok 5 or pick ChatGPT now?

If you want the newest model today without applying for anything, ChatGPT Plus at $20 a month includes OpenAI's newest model, GPT-6.3 Astra, and has no ads. Grok's cheapest paid plan is $8, the same as ChatGPT Go.

- **Wait for Grok 5 if** you already pay for Grok and can get into the beta.
- **Pick ChatGPT Plus if** you want the newest model now, on one $20 plan.
- **Look at Grok Premium if** you hit Grok's limits: $30 for four times the usage of Plus.

For plan-by-plan prices, ads and API costs side by side, see [ChatGPT vs Grok](/compare/chatgpt-vs-grok).

Comparing other assistants too? See [ChatGPT vs Claude](/compare/chatgpt-vs-claude) and [ChatGPT vs Copilot](/compare/chatgpt-vs-copilot).

## Frequently asked questions

${GROK_5_BETA_FAQS.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n")}`;

export const GROK_5_BETA_ARTICLE: BlogArticle = {
  id: "blog-grok-5-beta",
  slug: GROK_5_BETA_BLOG_SLUG,
  title: "Grok 5 Beta: Who Can Use It and What It Costs",
  excerpt:
    "Grok 5 opened as a beta on December 31, 2026. You apply for access, and the API is for selected enterprise teams. Prices, plans and how it compares.",
  content: CONTENT,
  category: "technology",
  tags: ["Grok", "Grok 5", "AI assistants", "ChatGPT", "AI pricing"],
  metaTitle: "Grok 5 Beta: Who Can Use It and What It Costs",
  metaDescription:
    "Grok 5 launched as a beta on December 31, 2026: apply for access, API for selected enterprise teams at $2 and $6 per million tokens. Plans and prices.",
  relatedComparisonSlugs: ["chatgpt-vs-grok", "chatgpt-vs-claude", "chatgpt-vs-copilot"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: PUBLISHED_AT,
  viewCount: 0,
};
