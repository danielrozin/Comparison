import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * ChatGPT vs Grok, rebuilt 1 January 2027 (daily build, trend log BUILD NEXT for Jan 1).
 * Why now: Grok 5 opened as a beta on December 31, 2026.
 * Demand: "chatgpt vs grok" about 1,600 US searches a month, KD 41 (Semrush, Dec 2026).
 * The old page was hidden from Google (PR 603) and still said "2026" with no prices.
 * Sources, read 1 January 2027:
 * - help.openai.com/en/articles/6950777: Plus costs $20 a month.
 * - openai.com/index/our-approach-to-advertising-and-expanding-access (Jan 16, 2026): Go $8 a
 *   month in the U.S.; ads tested on Free and Go; Plus, Pro, Business and Enterprise have no ads.
 * - help.openai.com/en/articles/20001354: names Pro $100 and Pro $200; Free and Go have unlimited
 *   everyday text chats, with separate limits on files, images and voice.
 * - openai.com/index/introducing-gpt-6-3-astra: rolling out to Plus, Pro, Business, Edu and
 *   Enterprise; API $8 input and $40 output per million tokens.
 * - docs.grok.com/x-subscription/pricing (updated Dec 16, 2026): Free $0 (Limited), Plus $8 (Base),
 *   Premium $30 (4x), Super $100 (15x), Ultra $200 (50x).
 * - spacexsi.com/news/grok-5 (Dec 31, 2026): Grok 5 in beta, apply at grok.com/grok-5-beta;
 *   API $2 input and $6 output per million tokens, 50% off during the beta; 1M context costs 3x after.
 * - docs.grok.com/developers/models/grok-5-beta: API "limited to selected enterprise teams during the
 *   beta"; 576,000-token context; beta prices half of list.
 * The ChatGPT pricing page shows no dollar amounts, so prices come from OpenAI's help pages.
 * winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-04-25T14:01:10.911Z";
const UPDATED = "2027-01-01T00:00:00Z";

const GPT = "chatgpt";
const GROK = "grok-premium";

const SOURCES = [
  {
    name: "OpenAI Help Center: what is ChatGPT Plus",
    url: "https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus",
    description: "ChatGPT Plus costs $20 a month.",
  },
  {
    name: "OpenAI: advertising and ChatGPT Go",
    url: "https://openai.com/index/our-approach-to-advertising-and-expanding-access/",
    description: "ChatGPT Go at $8 a month in the U.S., ads on Free and Go, none on Plus and Pro, January 16, 2026.",
  },
  {
    name: "OpenAI Help Center: models in each ChatGPT plan",
    url: "https://help.openai.com/en/articles/20001354-gpt-6-and-other-models-in-chatgpt",
    description: "Which models each plan gets, the two Pro plans at $100 and $200, and Free and Go limits.",
  },
  {
    name: "OpenAI: introducing GPT-6.3 Astra",
    url: "https://openai.com/index/introducing-gpt-6-3-astra/",
    description: "New model for Plus, Pro, Business, Edu and Enterprise, and its API price.",
  },
  {
    name: "Grok docs: plans and usage",
    url: "https://docs.grok.com/x-subscription/pricing",
    description: "Free, Plus, Premium, Super and Ultra prices and usage levels, updated December 16, 2026.",
  },
  {
    name: "SpaceX Super Intelligence: Grok 5",
    url: "https://spacexsi.com/news/grok-5",
    description: "Grok 5 beta, how to apply, and its API price, December 31, 2026.",
  },
  {
    name: "Grok docs: Grok 5 beta model",
    url: "https://docs.grok.com/developers/models/grok-5-beta",
    description: "API open to selected enterprise teams during the beta, 576,000-token context, text and image input.",
  },
];

const SHORT_ANSWER =
  "Pick ChatGPT if you want the newest model on a $20 plan with no ads: ChatGPT Plus includes GPT-6.3 Astra. Pick Grok if you want the cheapest paid plan with more room, or want to apply for Grok 5, which opened as a beta on December 31, 2026. Both start free, both have an $8 plan and both top out at $200 a month.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Entry plans cost the same: ChatGPT Go and Grok Plus are both $8 a month.
- ChatGPT Plus is $20 and has no ads. OpenAI tests ads on Free and Go.
- Grok's middle plan, Premium, is $30 and gives four times the usage of Grok Plus.
- Grok 5 is a beta you apply for. GPT-6.3 Astra is already in ChatGPT Plus, Pro, Business, Edu and Enterprise.
- For developers, Grok 5's API is cheaper per token: $2 in and $6 out per million, against $8 and $40 for GPT-6.3 Astra.

## What each plan costs

| Monthly price | ChatGPT | Grok |
| --- | --- | --- |
| Free | Free | Free, limited use |
| $8 | Go, may show ads | Plus, base usage |
| $20 | Plus, no ads | None |
| $30 | None | Premium, 4x usage |
| $100 | Pro | Super, 15x usage |
| $200 | Pro | Ultra, 50x usage |

*Table: U.S. prices before tax, January 2027. Grok's usage levels are multiples of Grok Plus.*

OpenAI sells two Pro plans, at $100 and $200 a month. Grok's plans come with an X subscription, so the free tier includes standard X.

## Which model you get

**ChatGPT:** GPT-6.3 Astra is rolling out to Plus, Pro, Business, Edu and Enterprise. Free and Go get unlimited everyday text chats on a smaller model, with separate limits on file uploads, images and voice.

**Grok:** Grok 5 launched as a beta on December 31, 2026. You apply for access at grok.com/grok-5-beta, and business customers go through their account team. Grok's usage pool covers its models across Grok and Grok Build.

If the newest model is the reason you're paying, ChatGPT Plus gets it to you today for $20. On Grok it depends on being let into the beta.

## Ads

OpenAI tests ads for signed-in adults in the U.S. on Free and Go. Plus, Pro, Business and Enterprise have no ads. If you want ChatGPT without ads, the cheapest way is Plus at $20.

## For developers

| Per million tokens | GPT-6.3 Astra | Grok 5 |
| --- | --- | --- |
| Input | $8 | $2 |
| Output | $40 | $6 |

*Table: list API prices, January 2027. Grok 5's API is 50% off while in beta, and its 1M-token long context will cost 3x after the beta.*

During the beta, Grok 5's API is open only to selected enterprise teams, with a 576,000-token context window. GPT-6.3 Astra is available to any developer with an OpenAI account.

## Who should pick which

- **Pick ChatGPT Plus if** you want the newest model now, no ads, and one plan at $20.
- **Pick Grok Plus if** you want the cheapest paid plan and already use X.
- **Pick Grok Premium if** you hit Grok's limits: $30 for four times the usage.
- **Pick Grok 5's API if** your team has beta access and cost per token matters most.

See also [ChatGPT vs Claude](/compare/chatgpt-vs-claude) and [ChatGPT vs Copilot](/compare/chatgpt-vs-copilot).`;

const BUILT = buildEditorialComparison({
  slug: "chatgpt-vs-grok",
  title: "ChatGPT vs Grok",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "ChatGPT is the better pick for most people paying $20 a month: Plus includes GPT-6.3 Astra and has no ads. Grok is the better pick for the cheapest paid plan, for more usage at $30, or for developers who want Grok 5's lower API prices. Grok 5 itself is a beta you have to apply for.\n\nU.S. prices as of January 2027.",
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: GPT,
      slug: GPT,
      name: "ChatGPT",
      shortDesc: "OpenAI's assistant: free, Go at $8, Plus at $20, and Pro at $100 or $200 a month.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: ["GPT-6.3 Astra on Plus, Pro and Business", "No ads from Plus up", "Unlimited everyday text chats on Free"],
      cons: ["Ads tested on Free and Go", "Nothing between $20 and $100", "API costs more per token than Grok 5"],
      bestFor: "The newest model on a $20 plan with no ads",
    },
    {
      id: GROK,
      slug: GROK,
      name: "Grok",
      shortDesc: "The assistant built into X: free, then Plus $8, Premium $30, Super $100 and Ultra $200 a month.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: ["$30 Premium plan with 4x usage", "Comes with an X subscription", "Grok 5 API at $2 in and $6 out per million tokens"],
      cons: ["Grok 5 is a beta you apply for", "No $20 plan", "Plan prices tied to X subscriptions"],
      bestFor: "Cheap paid plans and X users",
    },
  ],
  keyDifferences: [
    { label: "Cheapest paid plan", entityAValue: "Go, $8", entityBValue: "Plus, $8", winner: "tie" },
    { label: "Newest model", entityAValue: "GPT-6.3 Astra on Plus, Pro and Business", entityBValue: "Grok 5, beta by application", winner: "a" },
    { label: "Ads", entityAValue: "Tested on Free and Go", entityBValue: "None named on Grok's plans", winner: "tie" },
    { label: "Middle plan", entityAValue: "Plus, $20", entityBValue: "Premium, $30 with 4x usage", winner: "tie" },
    { label: "API price per million tokens", entityAValue: "$8 in, $40 out", entityBValue: "$2 in, $6 out", winner: "b" },
  ],
  attributes: [
    textAttr("free", "Free plan", "Price", GPT, GROK, "Yes, unlimited everyday text chats", "Yes, limited use"),
    textAttr("entry", "Cheapest paid plan", "Price", GPT, GROK, "Go, $8 a month", "Plus, $8 a month"),
    textAttr("middle", "Middle plan", "Price", GPT, GROK, "Plus, $20 a month", "Premium, $30 a month"),
    textAttr("top", "Top plans", "Price", GPT, GROK, "Pro, $100 or $200 a month", "Super $100, Ultra $200 a month"),
    textAttr("model", "Newest model", "Models", GPT, GROK, "GPT-6.3 Astra", "Grok 5 (beta)"),
    textAttr("access", "Who gets the newest model", "Models", GPT, GROK, "Plus, Pro, Business, Edu, Enterprise", "Beta users who apply"),
    textAttr("ads", "Ads", "Features", GPT, GROK, "Tested on Free and Go", "Not named"),
    textAttr("api", "API price per million tokens", "Developers", GPT, GROK, "$8 input, $40 output", "$2 input, $6 output"),
  ],
  faqs: [
    {
      question: "Is Grok cheaper than ChatGPT?",
      answer:
        "At the entry level they cost the same: ChatGPT Go and Grok Plus are both $8 a month. ChatGPT Plus is $20 and Grok Premium is $30. Both top plans are $200 a month.",
    },
    {
      question: "Can I use Grok 5 now?",
      answer:
        "Only if you're let into the beta. Grok 5 launched as a beta on December 31, 2026, and you apply at grok.com/grok-5-beta. Business customers ask their account team.",
    },
    {
      question: "Does ChatGPT have ads?",
      answer:
        "OpenAI tests ads for signed-in adults in the U.S. on the Free and Go plans. Plus, Pro, Business and Enterprise have no ads.",
    },
    {
      question: "Which ChatGPT plans get GPT-6.3 Astra?",
      answer: "Plus, Pro, Business, Edu and Enterprise. Free and Go use a smaller model.",
    },
    {
      question: "Is the Grok 5 API cheaper than OpenAI's?",
      answer:
        "Yes, per token. Grok 5 lists $2 per million input tokens and $6 per million output tokens, half price during the beta, when only selected enterprise teams can use it. GPT-6.3 Astra lists $8 and $40.",
    },
    {
      question: "Do I need X to use Grok?",
      answer:
        "Grok's plans come with an X subscription: the free tier includes standard X, and the paid plans run from $8 to $200 a month.",
    },
  ],
  relatedComparisons: [
    { slug: "chatgpt-vs-claude", title: "ChatGPT vs Claude", category: "software" },
    { slug: "chatgpt-vs-copilot", title: "ChatGPT vs Copilot", category: "software" },
    { slug: "chatgpt-vs-claude-vs-gemini", title: "ChatGPT vs Claude vs Gemini", category: "software" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "ChatGPT for the newest model at $20 with no ads; Grok for the cheapest paid plans and the lower API price.",
    keyFact: "ChatGPT: Go $8, Plus $20, Pro $100 or $200. Grok: Plus $8, Premium $30, Super $100, Ultra $200.",
  },
  citationStats: {
    sourceCount: SOURCES.length,
    dataPointCount: 30,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2027-01-01",
    sources: SOURCES.map(({ name, url }) => ({ name, url })),
  },
  resources: SOURCES.map(({ name, url, description }) => ({ type: "external" as const, label: name, url, description })),
  metaTitle: "ChatGPT vs Grok: Plans, Prices and Grok 5",
});

BUILT.metadata.metaDescription =
  "ChatGPT Go and Grok Plus both cost $8 a month; ChatGPT Plus is $20 with no ads. Compare plans, GPT-6.3 Astra, the Grok 5 beta and API prices.";

export const CHATGPT_VS_GROK: EditorialComparison = BUILT;
