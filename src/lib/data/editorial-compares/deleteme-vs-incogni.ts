import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * DeleteMe vs Incogni, opened 19 December 2026.
 * Every figure below was read on the vendors' own pages on 19 December 2026:
 * - joindeleteme.com/privacy-protection-plans/: 1-year plans for 1, 2 and 4 people and 2-year
 *   terms; custom removal requests plus automated removals on every plan; quarterly privacy
 *   reports; unlimited aliases, previous names and email addresses; email and phone masking;
 *   a personal DeleteMe expert; email, chat and phone support; "100% Satisfaction Guarantee"
 *   (no terms given); U.S. residents only; automatically renews. Business: contact sales.
 *   The plan grid renders its dollar amounts with script, so the per-plan prices are not used.
 * - help.joindeleteme.com "Choosing your DeleteMe Plan" and joindeleteme.com/?p=18: standard
 *   coverage starts at $129 a year (1 person, 1 year). Help center "How much does DeleteMe
 *   cost": four privacy reports a year.
 * - incogni.com/pricing: Standard $7.99/mo billed annually ($95.88), Unlimited $14.99/mo
 *   ($179.88), Family $15.99/mo ($191.88), Family Unlimited $22.99/mo ($275.88); Standard
 *   billed monthly $15.98 (FAQ). 420+ data brokers; up to 3 emails, 3 addresses and 3 phone
 *   numbers; Unlimited adds unlimited custom removal requests, Exposure Scanner, Privacy Score
 *   and live phone support; Family plans up to 5 members; 30-day money-back guarantee.
 *   Operator: Incogni Inc., Mission Viejo, California.
 * - support.incogni.com "Plans and prices of Incogni service" (updated November 9, 2026):
 *   420+ sites on every plan; 12-month plans are paid upfront; Family plans up to 5 members.
 *   Protect (U.S. only, individual): up to $1M identity theft insurance, TransUnion credit
 *   monitoring, dark web monitoring; no price given, so no price is used. The support article
 *   lists custom removals on Family too, the pricing page does not, so Family is not described
 *   either way on custom removals.
 * Left out: DeleteMe's 2-person, family and 2-year prices (not rendered on the plan page and an
 *   undated copy elsewhere), DeleteMe's data broker count (its own pages give 30+, 50+ and 750+),
 *   Incogni's monthly prices other than Standard, and any coupon or launch discount.
 * winnerName null; every row is a tie. dataPointCount 0. No shop link on the entities.
 */

const PUBLISHED = "2026-12-19T00:00:00Z";
const SOURCE_DATE = "2026-12-31";
const UPDATED = "2026-12-31T00:00:00Z";

const DELETEME = "deleteme";
const INCOGNI = "incogni";

const DM_PLANS = "https://joindeleteme.com/privacy-protection-plans/";
const DM_HELP_PLAN = "https://help.joindeleteme.com/hc/en-us/articles/8583943913235-Choosing-your-DeleteMe-Plan";
const DM_HELP_COST = "https://help.joindeleteme.com/hc/en-us/articles/8170827356563-How-much-does-DeleteMe-cost";
const IN_PRICING = "https://incogni.com/pricing";
const IN_SUPPORT = "https://support.incogni.com/hc/en-us/articles/26753632381970-Plans-and-prices-of-Incogni-service";
const DM_REFUND = "https://help.joindeleteme.com/hc/en-us/articles/8171940305683-What-is-your-refund-policy-for-DeleteMe-subscriptions";
const DM_CUSTOM = "https://joindeleteme.com/blog/new-deleteme-dashboard-custom-removals/";
const IN_ABOUT = "https://incogni.com/about-us";
const IN_PROTECT = "https://support.incogni.com/hc/en-us/articles/32595216826898-What-does-Protect-plan-offer-and-how-to-get-it";

const SHORT_ANSWER = `Choose Incogni if you want the lower price or month-to-month billing: Standard is $7.99 a month billed annually ($95.88 a year) or $15.98 billed monthly, and it sends automated removal requests to 420+ data brokers. Choose DeleteMe if you want custom removal requests, quarterly privacy reports and a personal privacy expert on every plan, starting at $129 a year for one person.`;

const PRICE_TABLE = [
  "Regular US list prices as of December 2026, before tax.",
  "| Plan | DeleteMe | Incogni |",
  "| --- | --- | --- |",
  "| One person, billed yearly | $129 a year (1-year plan) | Standard: $7.99 a month ($95.88 a year) |",
  "| One person, billed monthly | Not offered. Plans run for 1 or 2 years | Standard: $15.98 a month |",
  "| One person, custom removals | Included on every plan | Unlimited: $14.99 a month billed annually ($179.88 a year) |",
  "| Family | Plans for 2 and 4 people | Family: $15.99 a month billed annually ($191.88 a year), up to 5 members |",
  "| Larger family plan | Plans for 4 people | Family Unlimited: $22.99 a month billed annually ($275.88 a year), up to 5 members |",
  "| Data brokers covered | Major data broker and people-search sites | 420+ |",
  "| Extras | Quarterly privacy reports and a personal expert | Unlimited plans add an Exposure Scanner and a Privacy Score |",
  "| Refund | Full until your first privacy report, then pro-rated | 30-day money-back guarantee |",
].join("\n");

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways.

- Incogni Standard lists at $7.99 a month billed annually, which is $95.88 a year. DeleteMe starts at $129 a year for one person.
- Incogni also sells Standard month to month at $15.98. DeleteMe plans run for 1 or 2 years.
- DeleteMe includes custom removal requests on every plan. At Incogni they come with Unlimited, not with Standard.
- Incogni sends automated removal requests to 420+ data brokers and covers up to 3 emails, 3 addresses and 3 phone numbers per person.
- DeleteMe sends four privacy reports a year and assigns a personal DeleteMe expert. DeleteMe plans are for U.S. residents only.
- Prices are regular US list prices as of December 2026; check both pricing pages before you buy.

## Which one to choose

Choose Incogni for the lowest yearly price, for month-to-month billing, or for a family plan that covers up to 5 members. Choose DeleteMe if you want custom removal requests, quarterly reports and a personal privacy expert on every plan.

${PRICE_TABLE}

## Price and billing

As of December 2026, Incogni sells four data removal plans. Standard is $7.99 a month billed annually ($95.88 a year), or $15.98 a month billed monthly. Unlimited is $14.99 a month billed annually ($179.88 a year). Family is $15.99 a month billed annually ($191.88 a year) and Family Unlimited is $22.99 a month billed annually ($275.88 a year). Incogni's 12-month plans are paid upfront at purchase. Incogni is owned by Surfshark, a VPN company.

DeleteMe standard coverage starts at $129 a year for one person on a 1-year plan. DeleteMe also sells plans for 2 and 4 people and 2-year terms, and offers discounts for multi-person and family plans. Plans renew automatically unless canceled.

Over a year for one person, the list prices come to $95.88 for Incogni Standard on yearly billing and $129 for DeleteMe. Incogni Unlimited, which adds custom removal requests, is $179.88 a year.

## How removal works

Incogni's standard removals are automated. It sends removal requests to 420+ data brokers and repeats them over the subscription. Each plan covers up to 3 email addresses, 3 home addresses and 3 phone numbers. Unlimited adds unlimited custom removal requests for sites outside the automated list, handled by its privacy experts, an Exposure Scanner, a Privacy Score and live phone support.

DeleteMe combines automated services with custom removal requests on every plan. New customers can send custom requests once their first privacy report has arrived. It removes unlimited aliases, previous names and email addresses, and adds email and phone masking tools. Each customer gets a personal DeleteMe expert and four privacy reports a year, with support by email, chat and phone.

## Families

Incogni Family and Family Unlimited cover up to 5 members, with family account management. DeleteMe sells 2-person and 4-person plans, each with the same features as the 1-person plan.

## Guarantees and availability

Incogni offers a 30-day money-back guarantee on all plans. DeleteMe advertises a 100% satisfaction guarantee. You can get a full refund until your first privacy report arrives, and a pro-rated refund for unused time after that. The first report comes about a week after you sign up. DeleteMe's consumer plans are for U.S. residents only.

## Identity theft protection

Both services focus on removing listings from data brokers and people-search sites. Incogni also sells Protect, an individual plan for U.S. residents that adds up to $1 million in identity theft insurance and TransUnion credit monitoring. Residents of New York and Washington get the plan without the insurance. For full identity theft protection plans, see Aura vs Incogni and Aura vs LifeLock.`;

const FAQS = [
  {
    question: "Is Incogni or DeleteMe cheaper?",
    answer:
      "Incogni, on list price. Incogni Standard is $7.99 a month billed annually, which is $95.88 a year, or $15.98 a month billed monthly. DeleteMe starts at $129 a year for one person on a 1-year plan. Prices are regular US list prices as of December 2026.",
  },
  {
    question: "How many data brokers does Incogni cover?",
    answer:
      "Incogni sends automated removal requests to 420+ data brokers on every plan, covering up to 3 email addresses, 3 home addresses and 3 phone numbers. The Unlimited and Family Unlimited plans add unlimited custom removal requests for sites outside that list.",
  },
  {
    question: "Does DeleteMe do custom removal requests?",
    answer:
      "Yes. Every DeleteMe plan includes custom removal requests alongside its automated removals, plus quarterly privacy reports and a personal DeleteMe expert. At Incogni, custom removals come with Unlimited at $14.99 a month billed annually; Standard does not include them.",
  },
  {
    question: "Can I pay monthly for DeleteMe or Incogni?",
    answer:
      "Incogni, yes: Standard is $15.98 a month on monthly billing, against $7.99 a month billed annually. DeleteMe plans run for 1 or 2 years and renew automatically unless canceled.",
  },
  {
    question: "Which is better for a family?",
    answer:
      "Incogni Family covers up to 5 members for $15.99 a month billed annually ($191.88 a year), and Family Unlimited is $22.99 a month billed annually. DeleteMe sells 2-person and 4-person plans with custom removals and quarterly reports included.",
  },
  {
    question: "Do DeleteMe or Incogni offer a refund?",
    answer:
      "Incogni offers a 30-day money-back guarantee on all plans; contact its support within 30 days of signing up. DeleteMe advertises a 100% satisfaction guarantee: you can get a full refund until your first privacy report arrives, about a week after you sign up, and a pro-rated refund for unused time after that. DeleteMe plans are for U.S. residents only.",
  },
];

const VERDICT = `Choose Incogni if price or monthly billing matters most: Standard is $95.88 a year billed annually and covers 420+ data brokers. Choose DeleteMe if you want custom removal requests, quarterly reports and a personal privacy expert on every plan, from $129 a year.

Prices are regular US list prices as of December 2026; check both pricing pages before you buy.`;

const BUILT = buildEditorialComparison({
  slug: "deleteme-vs-incogni",
  title: "DeleteMe vs Incogni",
  shortAnswer: SHORT_ANSWER,
  verdict: VERDICT,
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: DELETEME,
      slug: DELETEME,
      name: "DeleteMe",
      shortDesc:
        "Data removal service with custom removal requests, quarterly privacy reports and a personal expert on every plan. From $129 a year for one person.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: [
        "Custom removal requests included on every plan",
        "Four privacy reports a year and a personal DeleteMe expert",
        "Removes unlimited aliases, previous names and email addresses",
        "Email, chat and phone support, plus email and phone masking tools",
      ],
      cons: [
        "Starts at $129 a year, against $95.88 for Incogni Standard",
        "No month-to-month plan: terms run 1 or 2 years",
        "Consumer plans are for U.S. residents only",
      ],
      bestFor: null,
    },
    {
      id: INCOGNI,
      slug: INCOGNI,
      name: "Incogni",
      shortDesc:
        "Automated data removal from 420+ data brokers. Standard $7.99 a month billed annually, or $15.98 billed monthly. 30-day money-back guarantee.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: [
        "Standard lists at $95.88 a year billed annually",
        "Month-to-month option at $15.98",
        "420+ data brokers on every plan",
        "Family plans cover up to 5 members",
      ],
      cons: [
        "Custom removals need Unlimited ($179.88 a year), not Standard",
        "Up to 3 emails, 3 addresses and 3 phone numbers per person",
        "12-month plans are paid upfront",
      ],
      bestFor: null,
    },
  ],
  keyDifferences: [
    {
      label: "One person",
      entityAValue: "From $129 a year",
      entityBValue: "$7.99 a month billed annually ($95.88), or $15.98 billed monthly",
      winner: "tie",
    },
    {
      label: "Custom removals",
      entityAValue: "Included on every plan",
      entityBValue: "Unlimited plan, not Standard",
      winner: "tie",
    },
    {
      label: "Coverage",
      entityAValue: "Major data broker and people-search sites, plus custom requests",
      entityBValue: "420+ data brokers",
      winner: "tie",
    },
    {
      label: "Refund",
      entityAValue: "Full until your first privacy report, then pro-rated",
      entityBValue: "30-day money-back guarantee",
      winner: "tie",
    },
  ],
  attributes: [
    textAttr(
      "individual-price",
      "One-person plan",
      "Pricing",
      DELETEME,
      INCOGNI,
      "From $129 a year on a 1-year plan",
      "Standard: $7.99 a month billed annually ($95.88), $15.98 billed monthly",
    ),
    textAttr(
      "family-price",
      "Family plan",
      "Pricing",
      DELETEME,
      INCOGNI,
      "Plans for 2 and 4 people",
      "Family: $15.99 a month billed annually, up to 5 members",
    ),
    textAttr(
      "coverage",
      "Data brokers",
      "Features",
      DELETEME,
      INCOGNI,
      "Major data broker and people-search sites",
      "420+ data brokers",
    ),
    textAttr(
      "custom-removals",
      "Custom removal requests",
      "Features",
      DELETEME,
      INCOGNI,
      "Every plan",
      "Unlimited plan, not Standard",
    ),
    textAttr(
      "reports",
      "Reports and support",
      "Features",
      DELETEME,
      INCOGNI,
      "Four privacy reports a year, a personal expert, email, chat and phone support",
      "Live phone support on Unlimited plans",
    ),
    textAttr(
      "guarantee",
      "Refund",
      "Pricing",
      DELETEME,
      INCOGNI,
      "Full until your first privacy report, then pro-rated for unused time",
      "30-day money-back guarantee on all plans",
    ),
  ],
  faqs: FAQS,
  relatedComparisons: [
    {
      slug: "aura-vs-incogni",
      title: "Aura vs Incogni",
      category: "software",
    },
    {
      slug: "aura-vs-lifelock",
      title: "Aura vs LifeLock",
      category: "software",
    },
    {
      slug: "1password-vs-lastpass",
      title: "1Password vs LastPass",
      category: "software",
    },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: null,
    keyFact:
      "As of December 2026, Incogni Standard lists at $7.99 a month billed annually ($95.88 a year) and DeleteMe starts at $129 a year for one person. Incogni covers 420+ data brokers; DeleteMe adds custom removal requests on every plan.",
  },
  citationStats: {
    sourceCount: 9,
    dataPointCount: 0,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: SOURCE_DATE,
    sources: [
      { name: "DeleteMe: Privacy protection plans", url: DM_PLANS },
      { name: "DeleteMe Help Center: Choosing your DeleteMe plan", url: DM_HELP_PLAN },
      { name: "DeleteMe Help Center: How much does DeleteMe cost", url: DM_HELP_COST },
      { name: "Incogni: Pricing", url: IN_PRICING },
      { name: "Incogni Support: Plans and prices of Incogni service", url: IN_SUPPORT },
      { name: "DeleteMe Help Center: Refund policy", url: DM_REFUND },
      { name: "DeleteMe: The new dashboard with custom removals", url: DM_CUSTOM },
      { name: "Incogni: About us", url: IN_ABOUT },
      { name: "Incogni Support: What does the Protect plan offer", url: IN_PROTECT },
    ],
  },
  resources: [
    {
      type: "external",
      label: "DeleteMe plans",
      url: DM_PLANS,
      description:
        "1-year plans for 1, 2 and 4 people and 2-year terms. Custom removal requests, quarterly privacy reports and a personal expert on every plan. U.S. residents only.",
    },
    {
      type: "external",
      label: "DeleteMe: Choosing your plan",
      url: DM_HELP_PLAN,
      description: "Standard coverage starts at $129 a year. Discounts for multi-person and family plans.",
    },
    {
      type: "external",
      label: "DeleteMe: How much does DeleteMe cost",
      url: DM_HELP_COST,
      description: "Ongoing monitoring, re-removals and four privacy reports a year.",
    },
    {
      type: "external",
      label: "Incogni pricing",
      url: IN_PRICING,
      description:
        "Standard $7.99, Unlimited $14.99, Family $15.99 and Family Unlimited $22.99 a month billed annually. Standard $15.98 billed monthly. 420+ data brokers. 30-day money-back guarantee.",
    },
    {
      type: "external",
      label: "Incogni plans and prices",
      url: IN_SUPPORT,
      description:
        "Automated removals from 420+ sites on every plan. Family plans up to 5 members. 12-month plans paid upfront.",
    },
    {
      type: "external",
      label: "DeleteMe refund policy",
      url: DM_REFUND,
      description:
        "Full refund before the first privacy report, pro-rated refund for unused time after that.",
    },
    {
      type: "external",
      label: "DeleteMe custom removals",
      url: DM_CUSTOM,
      description:
        "Custom requests open after the first privacy report.",
    },
    {
      type: "external",
      label: "About Incogni",
      url: IN_ABOUT,
      description:
        "Incogni is owned by Surfshark.",
    },
    {
      type: "external",
      label: "Incogni Protect plan",
      url: IN_PROTECT,
      description:
        "For U.S. residents. No insurance for residents of New York and Washington.",
    },
  ],
  metaTitle: "DeleteMe vs Incogni",
});

BUILT.metadata.metaDescription =
  "DeleteMe vs Incogni in December 2026: prices, data broker coverage, custom removals, family plans and refunds. See which data removal service fits you.";

export const DELETEME_VS_INCOGNI: EditorialComparison = BUILT;
