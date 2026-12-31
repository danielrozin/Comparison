import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Semrush vs Ahrefs (canonical slug ahrefs-vs-semrush), opened 19 December 2026.
 * US searches: "semrush vs ahrefs" 8,100/mo, keyword difficulty 13.
 * Every price and limit below was read on 19 December 2026 from the vendors' own pages:
 * - semrush.com/prices: SEO $139 monthly or $117.33/mo billed annually; Starter (SEO + AI
 *   Search) $199 or $165.17; Pro+ $299 or $248.17; Advanced $549 or $455.67; Enterprise
 *   custom. Websites 5/5/15/40, keywords tracked daily 500/500/1,500/5,000, AI prompts daily
 *   Starter 50, Pro+ 100, Advanced 200. Historical SEO data from Pro+, API from Advanced.
 * - semrush.com/kb/856-subscription-plans-comparison ("Updated today"): plan names Free, SEO,
 *   Starter, Pro+, Advanced, Enterprise; "Annual billing saves up to 17%", paid upfront; free
 *   account 1 demo project and 10 reports per day; "Most Semrush toolkits include a 7-day free
 *   trial", exports disabled during trials; additional user on SEO-included plans from $45/mo.
 * - ahrefs.com/pricing: Starter $29/mo, Lite $129, Standard $249, Advanced $449, Enterprise
 *   custom; 1 user included (Enterprise from 3); add up to 2/5/10 users at $40/$60/$80 a month;
 *   unverified projects 5/20/50, verified unlimited; tracked keywords 750/2,000/5,000; Rank
 *   Tracker updates weekly; history 6 months/2 years/5 years; credits 1,000 per user on Lite,
 *   unlimited above; tracked AI prompts 5/10/20; "Pay annually, save up to 17%"; refunds not
 *   issued in general.
 * - ahrefs.com/blog/ahrefs-pricing (updated 17 Nov 2026): Starter limits (100 credits, 1
 *   unverified project, 1 month of history, 50 Rank Tracker keywords); Starter is monthly
 *   only; other plans monthly or annual with 2 free months.
 * - help.ahrefs.com articles 13002606 (free account: 6 tools; Site Explorer and Site Audit
 *   for sites you prove you own; 5,000 crawl credits a month per project) and 3493211
 *   (Standard yearly $2,490).
 * Database-size claims and time-limited promotions are deliberately left out. Semrush's
 * results-per-report figures are left out because its knowledge base lists them only for
 * the older Pro, Guru and Business plan names.
 * winnerName null; every row is a tie. dataPointCount 0. No shop link on the entities.
 */

const PUBLISHED = "2026-12-19T00:00:00Z";
const SOURCE_DATE = "2026-12-31";

const SEMRUSH = "semrush";
const AHREFS = "ahrefs";

const SEMRUSH_PRICING = "https://www.semrush.com/prices/";
const SEMRUSH_PLANS_KB = "https://www.semrush.com/kb/856-subscription-plans-comparison";
const AHREFS_PRICING = "https://ahrefs.com/pricing";
const AHREFS_PLANS_GUIDE = "https://ahrefs.com/blog/ahrefs-pricing/";
const AHREFS_FREE = "https://help.ahrefs.com/en/articles/13002606-what-can-i-use-for-free-in-ahrefs";
const AHREFS_YEARLY = "https://help.ahrefs.com/en/articles/3493211-how-does-2-months-free-discount-work-with-a-yearly-plan";

const SHORT_ANSWER = `Choose Semrush if you want daily rank tracking and plans that add AI search tracking: the SEO plan is $139 a month and tracks 500 keywords daily across 5 websites. Choose Ahrefs if you want a $29 Starter plan or free Site Explorer and Site Audit for sites you own, and weekly rank updates are enough: Lite is $129 a month with 750 tracked keywords for 1 user.`;

const PRICE_TABLE = [
  "Regular US list prices as of December 2026, before tax.",
  "| Plan level | Semrush | Ahrefs |",
  "| --- | --- | --- |",
  "| Free | Free account: 1 demo project, 10 reports per day | Ahrefs Free: Site Explorer and Site Audit for sites you own |",
  "| Entry paid plan | None below the SEO plan | Starter: $29 a month, billed monthly only |",
  "| Core plan | SEO: $139 a month, or $117.33 a month billed annually | Lite: $129 a month |",
  "| Mid plan | Pro+: $299 a month, or $248.17 a month billed annually | Standard: $249 a month, or $2,490 a year |",
  "| Large plan | Advanced: $549 a month, or $455.67 a month billed annually | Advanced: $449 a month |",
  "| Keywords tracked | 500, 1,500 or 5,000, updated daily | 750, 2,000 or 5,000, updated weekly |",
  "| Yearly billing | Saves up to 17%, paid upfront | Saves up to 17% (2 months free); not on Starter |",
].join("\n");

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways.

- Semrush's SEO plan lists at $139 a month billed monthly, or $117.33 a month billed annually. Ahrefs Lite lists at $129 a month.
- Semrush tracks keyword rankings daily. Ahrefs Rank Tracker updates weekly on every listed plan.
- Ahrefs has a $29 a month Starter plan, billed monthly only. Semrush's lowest paid plan is the $139 SEO plan.
- Both have a free option: a Semrush free account with 1 demo project and 10 reports per day, and Ahrefs Free for sites you prove you own.
- Both say yearly billing saves up to 17%.
- Prices are regular US list prices as of December 2026; check both pricing pages before you buy.

## Which one to choose

Choose Semrush if daily rank updates matter, or if you want AI search prompt tracking in the same plan family as your SEO tools. Choose Ahrefs if you want the lowest entry price, a free way to audit a site you own, or more tracked keywords per dollar at the core plan level and can live with weekly updates.

${PRICE_TABLE}

## Price and billing

As of December 2026, Semrush sells four self-serve plans. SEO is $139 a month, Starter (SEO plus AI Search) is $199, Pro+ is $299 and Advanced is $549 on monthly billing. Billed annually, they come to $117.33, $165.17, $248.17 and $455.67 a month. Semrush says annual billing saves up to 17% and that an annual subscription is paid for the whole year upfront. Enterprise pricing is custom.

Ahrefs lists Starter at $29 a month, Lite at $129, Standard at $249 and Advanced at $449, with custom Enterprise pricing. Starter is billed monthly only. The other plans can be billed yearly with 2 months free, so Standard comes to $2,490 a year against $249 a month. Ahrefs says it does not issue refunds in general; on a monthly plan you can ask for one if you have not used the service.

## Rank tracking

Semrush tracks 500 keywords daily on the SEO and Starter plans, 1,500 on Pro+ and 5,000 on Advanced. Ahrefs tracks 50 keywords on Starter, 750 on Lite, 2,000 on Standard and 5,000 on Advanced, and lists the Rank Tracker update frequency as weekly on every plan from Lite up.

At the core plan level, Ahrefs Lite tracks more keywords (750) than the Semrush SEO plan (500) and costs $10 less a month on monthly billing. Semrush updates those rankings every day.

## Projects, users and history

Semrush counts websites to monitor: 5 on SEO and Starter, 15 on Pro+ and 40 on Advanced. Historical SEO data is listed from Pro+ up, and API data integration on Advanced. Extra users on plans that include SEO start at $45 a month.

Ahrefs counts unverified projects: 1 on Starter, 5 on Lite, 20 on Standard and 50 on Advanced. Projects for sites you verify are unlimited on paid plans. Each plan includes 1 user, and you can add up to 2 users on Lite at $40 a month each, up to 5 on Standard at $60 and up to 10 on Advanced at $80. Historical data covers 1 month on Starter, 6 months on Lite, 2 years on Standard and 5 years on Advanced.

Ahrefs meters research with credits: 100 a month on Starter and 1,000 per user a month on Lite. Standard and Advanced have unlimited credits.

## AI search tracking

Semrush's Starter, Pro+ and Advanced plans add AI search tools, with 50, 100 and 200 AI prompts a day. Ahrefs plans include 5 tracked AI prompts on Lite, 10 on Standard and 20 on Advanced, and Ahrefs sells Brand Radar as an add-on: from $199 a month for each AI platform, or from $50 a month for prompts of your own.

## Free options and trials

A free Semrush account gives 1 demo project and 10 reports per day. Semrush says most of its toolkits include a 7-day free trial, which you can cancel before it ends; exports are turned off during a trial.

Ahrefs Free gives 6 tools, including Site Explorer and Site Audit for websites you can prove you own. Site Audit gets 5,000 crawl credits a month per project. Ahrefs suggests Starter or a higher plan for sites larger than 5,000 URLs.

## More on marketing analytics

For traffic analytics rather than SEO research, see GA4 vs Plausible and Google Analytics vs Microsoft Clarity.`;

const FAQS = [
  {
    question: "Is Semrush or Ahrefs cheaper?",
    answer:
      "Ahrefs has the lower entry price: Starter is $29 a month and Lite is $129 a month. Semrush's lowest paid plan, SEO, is $139 a month billed monthly or $117.33 a month billed annually. Both say yearly billing saves up to 17%. Prices are regular US list prices as of December 2026.",
  },
  {
    question: "Which tool updates keyword rankings more often?",
    answer:
      "Semrush tracks keywords daily: 500 on the SEO plan, 1,500 on Pro+ and 5,000 on Advanced. Ahrefs Rank Tracker updates weekly on Lite, Standard, Advanced and Enterprise, with 750, 2,000 and 5,000 tracked keywords on the first three.",
  },
  {
    question: "Do Semrush and Ahrefs have free plans?",
    answer:
      "Both have a free option. A free Semrush account gives 1 demo project and 10 reports per day. Ahrefs Free gives 6 tools, including Site Explorer and Site Audit for websites you can prove you own, with 5,000 Site Audit crawl credits a month per project.",
  },
  {
    question: "Does Semrush or Ahrefs offer a free trial?",
    answer:
      "Semrush says most of its toolkits include a 7-day free trial that you can cancel before it ends, with exports turned off during the trial. Ahrefs offers Ahrefs Free and a $29 a month Starter plan, and says it does not issue refunds in general.",
  },
  {
    question: "How many users do Semrush and Ahrefs plans include?",
    answer:
      "Each Ahrefs plan from Lite to Advanced includes 1 user. You can add up to 2 users on Lite at $40 a month each, up to 5 on Standard at $60 and up to 10 on Advanced at $80. On Semrush plans that include SEO, each extra user starts at $45 a month.",
  },
  {
    question: "Can I pay yearly for Semrush or Ahrefs?",
    answer:
      "Yes for both. Semrush says annual billing saves up to 17% and is paid for the whole year upfront; the SEO plan comes to $117.33 a month that way. Ahrefs gives 2 months free on yearly plans, so Standard is $2,490 a year. Ahrefs Starter is billed monthly only.",
  },
];

const VERDICT = `Choose Semrush if you want daily rank tracking and AI search prompt tracking in the same plan family, starting at $139 a month. Choose Ahrefs if you want a $29 Starter plan, free tools for sites you own, or 750 tracked keywords on the $129 Lite plan, and weekly rank updates are enough.

Prices are regular US list prices as of December 2026; check both pricing pages before you buy.`;

const BUILT = buildEditorialComparison({
  slug: "ahrefs-vs-semrush",
  title: "Semrush vs Ahrefs",
  shortAnswer: SHORT_ANSWER,
  verdict: VERDICT,
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: "2026-12-31T00:00:00Z",
  entities: [
    {
      id: SEMRUSH,
      slug: SEMRUSH,
      name: "Semrush",
      shortDesc:
        "SEO and AI search platform. SEO plan $139 a month, or $117.33 a month billed annually. 500 keywords tracked daily.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: [
        "Keyword rankings update daily",
        "Starter, Pro+ and Advanced add 50 to 200 AI prompts a day",
        "Free account with 1 demo project and 10 reports per day",
        "7-day free trial on most toolkits",
      ],
      cons: [
        "Lowest paid plan is $139 a month on monthly billing",
        "SEO plan tracks 500 keywords, against 750 on Ahrefs Lite",
        "Extra users start at $45 a month",
      ],
      bestFor: null,
    },
    {
      id: AHREFS,
      slug: AHREFS,
      name: "Ahrefs",
      shortDesc:
        "SEO toolset. Starter $29 a month, Lite $129, Standard $249 and Advanced $449. Free Site Explorer and Site Audit for sites you own.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: [
        "Starter plan at $29 a month",
        "Lite tracks 750 keywords for $129 a month",
        "Ahrefs Free covers Site Explorer and Site Audit for sites you own",
        "Unlimited verified projects on paid plans",
      ],
      cons: [
        "Rank Tracker updates weekly",
        "Lite includes 1,000 credits per user a month",
        "Refunds are not issued in general",
      ],
      bestFor: null,
    },
  ],
  keyDifferences: [
    {
      label: "Lowest paid plan",
      entityAValue: "SEO: $139 a month, or $117.33 a month billed annually",
      entityBValue: "Starter: $29 a month, billed monthly only",
      winner: "tie",
    },
    {
      label: "Rank tracking",
      entityAValue: "500 to 5,000 keywords, updated daily",
      entityBValue: "750 to 5,000 keywords on Lite to Advanced, updated weekly",
      winner: "tie",
    },
    {
      label: "Free option",
      entityAValue: "Free account: 1 demo project, 10 reports per day",
      entityBValue: "Ahrefs Free: Site Explorer and Site Audit for sites you own",
      winner: "tie",
    },
    {
      label: "Yearly billing",
      entityAValue: "Saves up to 17%, paid upfront",
      entityBValue: "2 months free; Starter is monthly only",
      winner: "tie",
    },
  ],
  attributes: [
    textAttr(
      "core-plan-price",
      "Core plan price",
      "Pricing",
      SEMRUSH,
      AHREFS,
      "SEO: $139 a month billed monthly, $117.33 a month billed annually",
      "Lite: $129 a month",
    ),
    textAttr(
      "mid-plan-price",
      "Mid plan price",
      "Pricing",
      SEMRUSH,
      AHREFS,
      "Pro+: $299 a month billed monthly, $248.17 a month billed annually",
      "Standard: $249 a month, or $2,490 a year",
    ),
    textAttr(
      "large-plan-price",
      "Large plan price",
      "Pricing",
      SEMRUSH,
      AHREFS,
      "Advanced: $549 a month billed monthly, $455.67 a month billed annually",
      "Advanced: $449 a month",
    ),
    textAttr(
      "tracked-keywords",
      "Tracked keywords",
      "Rank tracking",
      SEMRUSH,
      AHREFS,
      "500 on SEO and Starter, 1,500 on Pro+, 5,000 on Advanced, updated daily",
      "50 on Starter, 750 on Lite, 2,000 on Standard, 5,000 on Advanced, updated weekly",
    ),
    textAttr(
      "projects",
      "Projects",
      "Limits",
      SEMRUSH,
      AHREFS,
      "5 websites on SEO and Starter, 15 on Pro+, 40 on Advanced",
      "Unverified: 1 on Starter, 5 on Lite, 20 on Standard, 50 on Advanced. Verified: unlimited on paid plans",
    ),
    textAttr(
      "users",
      "Users",
      "Limits",
      SEMRUSH,
      AHREFS,
      "Extra users from $45 a month on plans that include SEO",
      "1 included. Up to 2 more on Lite at $40, 5 on Standard at $60, 10 on Advanced at $80 a month each",
    ),
    textAttr(
      "ai-search",
      "AI search tracking",
      "Features",
      SEMRUSH,
      AHREFS,
      "50 AI prompts a day on Starter, 100 on Pro+, 200 on Advanced",
      "5 tracked AI prompts on Lite, 10 on Standard, 20 on Advanced. Brand Radar add-on from $199 a month per AI platform, or $50 for your own prompts",
    ),
    textAttr(
      "free-and-trial",
      "Free plan and trial",
      "Pricing",
      SEMRUSH,
      AHREFS,
      "Free account with 1 demo project and 10 reports per day. 7-day free trial on most toolkits",
      "Ahrefs Free: 6 tools, Site Explorer and Site Audit for sites you own",
    ),
  ],
  faqs: FAQS,
  relatedComparisons: [
    {
      slug: "ga4-vs-plausible-analytics",
      title: "GA4 vs Plausible: Event Analytics vs Cookieless",
      category: "software",
    },
    {
      slug: "google-analytics-vs-microsoft-clarity",
      title: "Google Analytics vs Microsoft Clarity",
      category: "software",
    },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: null,
    keyFact:
      "As of December 2026, the Semrush SEO plan lists at $139 a month (or $117.33 a month billed annually) with 500 keywords tracked daily, and Ahrefs Lite lists at $129 a month with 750 keywords updated weekly.",
  },
  citationStats: {
    sourceCount: 6,
    dataPointCount: 0,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: SOURCE_DATE,
    sources: [
      { name: "Semrush: Plans & Pricing", url: SEMRUSH_PRICING },
      { name: "Semrush Knowledge Base: Subscription plans & Toolkits", url: SEMRUSH_PLANS_KB },
      { name: "Ahrefs: Plans & Pricing", url: AHREFS_PRICING },
      { name: "Ahrefs: How To Choose the Right Ahrefs Plan in 2026", url: AHREFS_PLANS_GUIDE },
      { name: "Ahrefs Help: What can I use for free in Ahrefs?", url: AHREFS_FREE },
      { name: "Ahrefs Help: How the 2 months free discount works with a yearly plan", url: AHREFS_YEARLY },
    ],
  },
  resources: [
    {
      type: "external",
      label: "Semrush pricing",
      url: SEMRUSH_PRICING,
      description:
        "SEO $139, Starter $199, Pro+ $299 and Advanced $549 a month on monthly billing. 500 to 5,000 keywords tracked daily.",
    },
    {
      type: "external",
      label: "Semrush subscription plans",
      url: SEMRUSH_PLANS_KB,
      description:
        "Annual billing saves up to 17%. Free account: 1 demo project, 10 reports per day. 7-day trial on most toolkits.",
    },
    {
      type: "external",
      label: "Ahrefs pricing",
      url: AHREFS_PRICING,
      description:
        "Starter $29, Lite $129, Standard $249 and Advanced $449 a month. 750 to 5,000 tracked keywords, updated weekly.",
    },
    {
      type: "external",
      label: "Ahrefs plan guide",
      url: AHREFS_PLANS_GUIDE,
      description:
        "Starter limits: 100 credits, 1 unverified project, 50 tracked keywords. Starter is billed monthly only.",
    },
    {
      type: "external",
      label: "Ahrefs Free",
      url: AHREFS_FREE,
      description:
        "6 free tools. Site Explorer and Site Audit for sites you own, with 5,000 crawl credits a month per project.",
    },
    {
      type: "external",
      label: "Ahrefs yearly billing",
      url: AHREFS_YEARLY,
      description: "Yearly plans get 2 months free: Standard is $2,490 a year against $249 a month.",
    },
  ],
  metaTitle: "Semrush vs Ahrefs",
});

BUILT.metadata.metaDescription =
  "Semrush vs Ahrefs in December 2026: list prices, tracked keywords, daily vs weekly rank updates, free tiers and yearly billing for both SEO tools.";

export const AHREFS_VS_SEMRUSH: EditorialComparison = BUILT;
