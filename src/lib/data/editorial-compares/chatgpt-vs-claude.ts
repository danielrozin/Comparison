import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * AI models category, Phase 1 pilot: ChatGPT vs Claude rebuild.
 * Replaces the stale DB row (GPT-4o / Claude 3.5 era, blank Claude price).
 * Facts read 16 December 2026 from OpenAI's and Anthropic's own plan, pricing
 * and model pages. No winner: picks are by use case. Our own same-prompt test
 * results are a follow-up and are not on the page yet.
 *
 * Claude model tiers are named without version numbers on purpose; versions
 * come from Anthropic's models page when the tests land.
 */

const A = "chatgpt";
const B = "claude";

const CHATGPT_PLANS = "https://chatgpt.com/pricing/";
const CHATGPT_PRICES = "https://learn.chatgpt.com/docs/pricing";
const ASTRA_MODEL = "https://developers.openai.com/api/docs/models/gpt-6.3-astra";
const DOTS = "https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/";
const CLAUDE_PLANS = "https://claude.com/pricing";
const CLAUDE_API = "https://platform.claude.com/docs/en/about-claude/pricing";

const SOURCE_DATE = "2026-12-16";
const UPDATED = "2026-12-16T00:00:00Z";
const ORIGINALLY_PUBLISHED = "2025-06-01T00:00:00Z";
const PLANS = "Plans and prices";
const FEATURES = "Features";
const API = "API";

const SHORT_ANSWER =
  "ChatGPT and Claude both cost $20 a month for the main paid plan and both have a free tier. Pick ChatGPT if you want image creation, a cheaper $8 Go plan, and dots, OpenAI's proactive agents on Plus and Pro. Pick Claude if you want Claude Code and Claude Duet on the $20 Pro plan, or a $100 Max plan between Pro and the top tier. At the top of each API, GPT-6.3 Astra and Claude Fable 5.2 both cost $8 per million input tokens and $40 per million output tokens.";

const FAQS = [
  {
    question: "Is Claude or ChatGPT better in 2026?",
    answer:
      "It depends on the job. ChatGPT includes image creation on every plan and dots, proactive agents, on Plus and Pro. Claude Pro includes Claude Code and Claude Duet, and Claude's free plan includes file creation, code execution and memory. Both main paid plans cost $20 a month.",
  },
  {
    question: "How much do ChatGPT Plus and Claude Pro cost?",
    answer:
      "ChatGPT Plus is $20 a month. Claude Pro is $20 a month billed monthly, or $17 a month with annual billing ($200 up front). ChatGPT also has an $8 Go plan, which may include ads.",
  },
  {
    question: "What do the top ChatGPT and Claude plans cost?",
    answer:
      "ChatGPT Pro comes in three tiers at $100, $200 or $500 a month. Claude has Max at $100 a month (5x Pro usage) and Ultra at $200 a month (10x Pro usage on a weekly basis).",
  },
  {
    question: "Can Claude make images like ChatGPT?",
    answer:
      "Image creation is part of every ChatGPT plan, with more on paid plans. Claude's plans list file creation, code execution and Artifacts, but no image creation.",
  },
  {
    question: "Which is cheaper through the API, GPT-6.3 Astra or Claude?",
    answer:
      "GPT-6.3 Astra and Claude Fable 5.2 both cost $8 per million input tokens and $40 per million output tokens. Claude Sonnet 5.5 costs $2 and $10. GPT-6.3 Astra charges $16 and $60 for the whole request once input passes 272,000 tokens.",
  },
  {
    question: "What are ChatGPT dots and Claude Duet?",
    answer:
      "Both are proactive personal agents that work in the background. OpenAI's dots are on ChatGPT Plus, Pro and Business and can watch bills, prices and listings and send a morning brief. Claude Duet is on Claude Pro, subject to billing country, and on Team plans.",
  },
];

const VERDICT = `Pick ChatGPT for image creation, the cheapest paid plan ($8 Go), and dots, OpenAI's proactive agents on Plus and Pro.

Pick Claude for Claude Code and Claude Duet on the $20 Pro plan, a free plan with file creation and code execution, and a $100 Max plan between Pro and the top tier.

On the API, the flagship models cost the same: $8 per million input tokens and $40 per million output tokens for GPT-6.3 Astra and Claude Fable 5.2.`;

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Main paid plan: ChatGPT Plus and Claude Pro are both $20 a month; Claude Pro drops to $17 a month on annual billing.
- Cheapest paid plan: ChatGPT Go at $8 a month, which may include ads. Claude has no plan between Free and Pro.
- Top plans: ChatGPT Pro at $100, $200 or $500 a month; Claude Max at $100 and Ultra at $200.
- Agents: dots on ChatGPT Plus and Pro; Claude Duet on Claude Pro (subject to billing country) and Team.
- Coding: Codex on ChatGPT Plus (limited on Free and Go); Claude Code on Claude Pro and up, not on Free.
- API flagships: GPT-6.3 Astra and Claude Fable 5.2 both $8 input and $40 output per million tokens.

Plans and prices

ChatGPT has five consumer tiers: Free ($0), Go ($8 a month), Plus ($20 a month) and Pro from $100 a month in three tiers ($100, $200 or $500). Claude has Free ($0), Pro ($20 a month, or $17 a month billed annually at $200), Max ($100 a month, 5x Pro usage) and Ultra ($200 a month, 10x Pro usage on a weekly basis). For teams, ChatGPT Business is $25 per user per month billed monthly or $20 billed annually; Claude Team Standard seats are $25 monthly or $20 annually, and Premium seats are $125 monthly or $100 annually.

Models in the apps

ChatGPT Plus includes GPT-6.3 Astra, OpenAI's newest flagship, alongside the Sol, Terra and Luna models. ChatGPT Free and Go use GPT-6.1 Terra and GPT-6 Luna. Claude Free uses Sonnet and Haiku; Claude Pro adds Opus, and Fable is available on Pro through usage credits and on Max and Ultra up to half of the weekly limit.

Agents and coding

OpenAI's dots are proactive agents on ChatGPT Plus, Pro and Business. They can flag rising bills, look for price drops on recent purchases, watch for listings and send a weekday morning brief, and they connect to Google, Microsoft and iCloud mail and calendars. Claude Duet, Anthropic's proactive assistant, is on Claude Pro subject to billing country, and on Team plans. For coding, ChatGPT Plus includes Codex on desktop, web and mobile, and Claude Pro includes Claude Code.

Images, voice and memory

ChatGPT includes image creation on every plan, with more on Go and Plus and faster creation on Pro. Claude's plans list web search, file creation, code execution, memory, Artifacts and voice mode, including on the free plan, but no image creation.

API prices

GPT-6.3 Astra costs $8 per million input tokens and $40 per million output tokens, with a 1,050,000-token context window; once input passes 272,000 tokens, the whole request costs $16 input and $60 output. Claude Fable 5.2 costs the same $8 and $40 with a 1M-token context window at standard pricing. Lower down, Claude Sonnet 5.5 costs $2 and $10 and Claude Opus costs $4 and $20.

Who should pick which

Pick ChatGPT if you want images, the $8 Go plan or dots. Pick Claude if you want Claude Code or Claude Duet on a $20 plan, or a $100 Max plan. Heavy users can compare ChatGPT Pro at $100 to $500 with Claude Max and Ultra at $100 and $200.`;

const BUILT = buildEditorialComparison({
  slug: "chatgpt-vs-claude",
  title: "ChatGPT vs Claude: Plans, Prices, Agents and API",
  shortAnswer: SHORT_ANSWER,
  verdict: VERDICT,
  category: "software",
  publishedAt: ORIGINALLY_PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: A,
      slug: A,
      name: "ChatGPT",
      shortDesc:
        "OpenAI's AI assistant, with Free, Go, Plus and Pro plans, image creation, Codex and dots agents.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: [
        "Image creation on every plan",
        "$8 Go plan between Free and Plus",
        "Dots, proactive agents, on Plus and Pro",
        "GPT-6.3 Astra on Plus and Pro",
      ],
      cons: [
        "Go plan may include ads",
        "Top Pro tier costs up to $500 a month",
        "No dots on Free or Go",
      ],
      bestFor: "People who want images, a cheap paid plan or dots agents",
    },
    {
      id: B,
      slug: B,
      name: "Claude",
      shortDesc:
        "Anthropic's AI assistant, with Free, Pro, Max and Ultra plans, Claude Code and Claude Duet.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: [
        "Claude Code and Claude Duet on the $20 Pro plan",
        "Free plan with file creation, code execution and memory",
        "$100 Max plan with 5x Pro usage",
        "$17 a month for Pro on annual billing",
      ],
      cons: [
        "No image creation in the plans",
        "No plan between Free and $20 Pro",
        "No Claude Code on the free plan",
      ],
      bestFor: "People who want Claude Code, Claude Duet or a mid-priced heavy-use plan",
    },
  ],
  keyDifferences: [
    { label: "Main paid plan", entityAValue: "Plus, $20 a month", entityBValue: "Pro, $20 a month ($17 annual)", winner: "tie" },
    { label: "Cheapest paid plan", entityAValue: "Go, $8 a month", entityBValue: "Pro, $20 a month", winner: "a" },
    { label: "Image creation", entityAValue: "On every plan", entityBValue: "Not in the plans", winner: "a" },
    { label: "Coding agent on the $20 plan", entityAValue: "Codex", entityBValue: "Claude Code", winner: "tie" },
    { label: "API flagship price", entityAValue: "$8 / $40 per million tokens", entityBValue: "$8 / $40 per million tokens", winner: "tie" },
  ],
  attributes: [
    textAttr("maker", "Maker", PLANS, A, B, "OpenAI", "Anthropic"),
    textAttr("free-plan", "Free plan", PLANS, A, B, "$0: GPT-6.1 Terra and GPT-6 Luna, limited image creation and voice", "$0: Sonnet and Haiku, web search, file creation, code execution, memory, voice"),
    textAttr("cheapest-paid", "Cheapest paid plan", PLANS, A, B, "Go, $8 a month (may include ads)", "Pro, $20 a month"),
    textAttr("main-plan", "Main paid plan", PLANS, A, B, "Plus, $20 a month", "Pro, $20 a month or $17 a month billed annually"),
    textAttr("top-plans", "Top plans", PLANS, A, B, "Pro: $100, $200 or $500 a month", "Max $100 a month (5x Pro); Ultra $200 a month (10x Pro weekly)"),
    textAttr("team-plan", "Team plan per user", PLANS, A, B, "Business: $25 monthly or $20 annually", "Team Standard: $25 monthly or $20 annually; Premium $125 or $100"),
    textAttr("flagship-app", "Top model on the $20 plan", FEATURES, A, B, "GPT-6.3 Astra", "Opus; Fable through usage credits"),
    textAttr("agents", "Proactive agent", FEATURES, A, B, "Dots on Plus, Pro and Business", "Claude Duet on Pro (subject to billing country) and Team"),
    textAttr("coding", "Coding agent", FEATURES, A, B, "Codex on Plus; limited on Free and Go", "Claude Code on Pro and up; not on Free"),
    textAttr("images", "Image creation", FEATURES, A, B, "Every plan; more on paid plans", "Not in the plans", "a"),
    textAttr("api-flagship", "API flagship (per million tokens)", API, A, B, "GPT-6.3 Astra: $8 input, $40 output", "Claude Fable 5.2: $8 input, $40 output"),
    textAttr("api-context", "API flagship context window", API, A, B, "1,050,000 tokens; $16 / $60 once input passes 272,000", "1M tokens at standard pricing"),
    textAttr("api-mid", "Mid-priced API model", API, A, B, "See OpenAI pricing", "Claude Sonnet 5.5: $2 input, $10 output"),
  ],
  faqs: FAQS,
  relatedComparisons: [
    { slug: "chatgpt-vs-gemini", title: "ChatGPT vs Gemini", category: "software" },
    { slug: "claude-vs-gemini", title: "Claude vs Gemini", category: "software" },
    { slug: "chatgpt-vs-copilot", title: "ChatGPT vs Copilot", category: "software" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason:
      "ChatGPT for images, the $8 Go plan and dots; Claude for Claude Code and Claude Duet on the $20 Pro plan.",
    keyFact: "ChatGPT Plus and Claude Pro both cost $20 a month.",
  },
  citationStats: {
    sourceCount: 6,
    dataPointCount: 24,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: SOURCE_DATE,
    sources: [
      { name: "OpenAI: ChatGPT plans and pricing", url: CHATGPT_PLANS },
      { name: "OpenAI: ChatGPT pricing", url: CHATGPT_PRICES },
      { name: "OpenAI: GPT-6.3 Astra model", url: ASTRA_MODEL },
      { name: "OpenAI: Bringing dots to more people in ChatGPT", url: DOTS },
      { name: "Anthropic: Claude plans and pricing", url: CLAUDE_PLANS },
      { name: "Anthropic: Claude API pricing", url: CLAUDE_API },
    ],
  },
  resources: [
    { type: "external", label: "OpenAI: ChatGPT plans and pricing", url: CHATGPT_PLANS, description: "Models, dots, Codex, image creation, voice and memory by ChatGPT plan." },
    { type: "external", label: "OpenAI: ChatGPT pricing", url: CHATGPT_PRICES, description: "Free $0, Go $8, Plus $20, Pro from $100 ($100, $200 or $500), Business $20 annual or $25 monthly per user." },
    { type: "external", label: "OpenAI: GPT-6.3 Astra model", url: ASTRA_MODEL, description: "1,050,000-token context window; $8 input and $40 output per million tokens; long-context rates once input passes 272,000 tokens." },
    { type: "external", label: "OpenAI: Bringing dots to more people in ChatGPT", url: DOTS, description: "Dots, proactive personal agents, on ChatGPT Plus, Pro and Business worldwide." },
    { type: "external", label: "Anthropic: Claude plans and pricing", url: CLAUDE_PLANS, description: "Free, Pro $20 ($17 annual), Max $100, Ultra $200, Team and Enterprise; Claude Code and Duet by plan." },
    { type: "external", label: "Anthropic: Claude API pricing", url: CLAUDE_API, description: "Claude Fable 5.2 $8 / $40, Opus $4 / $20, Sonnet 5.5 $2 / $10 per million tokens; 1M-token context at standard pricing." },
  ],
  metaTitle: "Claude vs ChatGPT: Plans, Prices, Agents | A Versus B",
});

BUILT.metadata.metaDescription =
  "Claude vs ChatGPT in December 2026: $20 Plus vs $20 Pro, ChatGPT Go at $8, Max and Pro tiers, dots vs Claude Duet, Codex vs Claude Code and API prices.";

export const CHATGPT_VS_CLAUDE: EditorialComparison = BUILT;
