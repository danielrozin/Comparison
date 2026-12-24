import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Aura vs Incogni, opened 19 December 2026.
 * Every figure below was read on the vendors' own pages on 19 December 2026:
 * - aura.com/pricing: Individual $12/mo billed annually or $15 billed monthly (1 adult,
 *   10 devices, $1M insurance); Couple $22/mo or $29 monthly (2 adults, $2M); Family $32/mo or
 *   $50 monthly (5 adults, unlimited kids and devices, $5M). Data removal from 525+ data
 *   brokers, people search sites and junk-mailers plus Google search results. 3-bureau credit
 *   monitoring; antivirus, VPN and password manager; Instant Credit Lock; 24/7 support.
 *   14-day free trial, once per customer. 60-day money-back guarantee on annual plans bought on
 *   Aura's websites. The "Save X%" labels are left out.
 * - incogni.com/pricing: Standard $7.99/mo billed annually ($95.88), Unlimited $14.99/mo
 *   ($179.88), Family $15.99/mo ($191.88), Family Unlimited $22.99/mo ($275.88); Standard
 *   billed monthly $15.98 (FAQ). 420+ data brokers; up to 3 emails, 3 addresses and 3 phone
 *   numbers; Unlimited adds unlimited custom removal requests, Exposure Scanner, Privacy Score
 *   and live phone support; Family plans up to 5 members; 30-day money-back guarantee.
 *   Insurance and credit monitoring are not part of those four plans.
 * - support.incogni.com "Plans and prices of Incogni service" (updated November 9, 2026):
 *   420+ sites on every plan; 12-month plans paid upfront; Family plans up to 5 members.
 * - The same support article: Protect, an individual plan for U.S. residents only, with up to
 *   $1M identity-theft insurance, TransUnion credit monitoring, 24/7 dark web monitoring and
 *   credit-freeze assistance; Concierge, U.S. only, up to 5 adults, up to $1M identity-theft
 *   recovery, VPN, password manager, antivirus. No prices given for either, so none are used.
 *   It lists custom removals on Family too, the pricing page does not, so Family is not
 *   described either way on custom removals.
 * winnerName null; every row is a tie. dataPointCount 0. No shop link on the entities.
 */

const PUBLISHED = "2026-12-19T00:00:00Z";
const SOURCE_DATE = "2026-12-19";

const AURA = "aura";
const INCOGNI = "incogni";

const AURA_PRICING = "https://www.aura.com/pricing";
const IN_PRICING = "https://incogni.com/pricing";
const IN_SUPPORT = "https://support.incogni.com/hc/en-us/articles/26753632381970-Plans-and-prices-of-Incogni-service";

const SHORT_ANSWER = `Choose Incogni if you only want your details removed from data brokers at the lower price: Standard is $7.99 a month billed annually ($95.88 a year) and covers 420+ data brokers. Choose Aura if you want data removal from 525+ sites as part of a wider plan with $1 million of identity theft insurance, 3-bureau credit monitoring, antivirus, a VPN and a password manager, at $12 a month billed annually for one adult.`;

const PRICE_TABLE = [
  "Regular US list prices as of December 2026, before tax.",
  "| Plan | Aura | Incogni |",
  "| --- | --- | --- |",
  "| One person, billed yearly | Individual: $12 a month | Standard: $7.99 a month ($95.88 a year) |",
  "| One person, billed monthly | Individual: $15 a month | Standard: $15.98 a month |",
  "| Family, billed yearly | Family: $32 a month, 5 adults and unlimited kids | Family: $15.99 a month ($191.88 a year), up to 5 members |",
  "| Data removal | 525+ sites plus Google search results | 420+ data brokers |",
  "| Identity theft insurance | $1 million per adult | Not on Standard, Unlimited or Family. Protect: up to $1 million, U.S. only |",
  "| Credit monitoring | 3 bureaus | Not on Standard, Unlimited or Family. Protect: TransUnion |",
  "| Antivirus, VPN, password manager | Included | Not on Standard, Unlimited or Family |",
  "| Trial and refund | 14-day free trial; 60-day money-back guarantee on annual plans | 30-day money-back guarantee |",
].join("\n");

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways.

- Incogni Standard lists at $7.99 a month billed annually, or $95.88 a year. Aura Individual is $12 a month billed annually.
- Incogni is mainly a data removal service. Aura is an identity theft protection plan that includes data removal.
- Aura covers 525+ data brokers, people-search sites and junk-mail lists, plus Google search results. Incogni covers 420+ data brokers.
- Every Aura plan adds $1 million of insurance per adult, 3-bureau credit monitoring, antivirus, a VPN and a password manager.
- Incogni Unlimited adds unlimited custom removal requests for sites outside its automated list.
- Prices are regular US list prices as of December 2026; check both pricing pages before you buy.

## Which one to choose

Choose Incogni if data brokers are the problem you want solved and you do not need insurance, credit monitoring or device security in the same plan. Choose Aura if you want one subscription for identity monitoring, insurance, device security and data removal.

${PRICE_TABLE}

## Price and billing

As of December 2026, Incogni Standard is $7.99 a month billed annually ($95.88 a year), or $15.98 a month billed monthly. Unlimited is $14.99 a month billed annually ($179.88 a year). Family is $15.99 a month billed annually ($191.88 a year) and Family Unlimited is $22.99 a month billed annually ($275.88 a year). Incogni's 12-month plans are paid upfront.

Aura Individual is $12 a month billed annually or $15 billed monthly, for 1 adult and 10 devices. Couple is $22 a month billed annually or $29 billed monthly. Family is $32 a month billed annually or $50 billed monthly, for 5 adults with unlimited kids and devices.

## Data removal

Incogni sends automated removal requests to 420+ data brokers and repeats them over the subscription. Each plan covers up to 3 email addresses, 3 home addresses and 3 phone numbers. Unlimited adds unlimited custom removal requests, an Exposure Scanner, a Privacy Score and live phone support.

Aura removes your details from 525+ data brokers, people-search sites and junk-mail lists, and from Google search results, on its Individual, Couple and Family plans.

## What Aura adds

Each adult on an Aura plan is backed by a $1 million insurance policy for eligible losses and fees, underwritten by American Bankers Insurance Company of Florida, an Assurant company. Aura monitors Equifax, TransUnion and Experian and includes Instant Credit Lock, financial transaction alerts, home and auto title monitoring, antivirus, a VPN, a password manager and U.S.-based fraud remediation.

Incogni Standard, Unlimited and Family plans cover data removal only. For U.S. residents, Incogni also sells Protect, an individual plan that adds up to $1 million in identity theft insurance, TransUnion credit monitoring, 24/7 dark web monitoring and credit-freeze assistance, and Concierge, which covers up to 5 adults with a dedicated privacy specialist and includes a VPN, a password manager and antivirus.

## Families

Incogni Family covers up to 5 members for $15.99 a month billed annually. Aura Family covers 5 adults and unlimited kids for $32 a month billed annually, with $5 million of insurance across the plan.

## Trials and refunds

Aura offers a 14-day free trial, once per customer, and a 60-day money-back guarantee on annual plans bought on its websites. Incogni offers a 30-day money-back guarantee on all plans.

## More on privacy tools

See DeleteMe vs Incogni for another data removal service, and Aura vs LifeLock for identity theft protection plans.`;

const FAQS = [
  {
    question: "Is Aura or Incogni cheaper?",
    answer:
      "Incogni, on list price. Incogni Standard is $7.99 a month billed annually, or $95.88 a year. Aura Individual is $12 a month billed annually or $15 billed monthly, and it includes identity theft insurance, credit monitoring and device security as well as data removal. Prices are regular US list prices as of December 2026.",
  },
  {
    question: "Does Aura remove data from data brokers like Incogni does?",
    answer:
      "Yes. Aura's Individual, Couple and Family plans remove your details from 525+ data brokers, people-search sites and junk-mail lists, and from Google search results. Incogni covers 420+ data brokers, and Unlimited adds unlimited custom removal requests.",
  },
  {
    question: "Does Incogni include identity theft insurance?",
    answer:
      "Not on Standard, Unlimited or Family, which cover data removal. Incogni Protect, an individual plan for U.S. residents, adds up to $1 million in identity theft insurance and TransUnion credit monitoring. Every Aura plan for adults includes a $1 million insurance policy for each adult, plus 3-bureau credit monitoring with Equifax, TransUnion and Experian.",
  },
  {
    question: "Which is better for a family?",
    answer:
      "Incogni Family covers up to 5 members for $15.99 a month billed annually ($191.88 a year). Aura Family covers 5 adults and unlimited kids for $32 a month billed annually, with $5 million of insurance, credit monitoring and device security across the plan.",
  },
  {
    question: "Can I try Aura or Incogni before paying?",
    answer:
      "Aura offers a 14-day free trial, once per customer, and a 60-day money-back guarantee on annual plans bought on its websites. Incogni offers a 30-day money-back guarantee on all plans.",
  },
  {
    question: "Do I need Incogni if I have Aura?",
    answer:
      "Aura plans already include data removal from 525+ sites. Incogni Unlimited adds unlimited custom removal requests for sites outside its automated list, which can matter if your details appear on smaller sites.",
  },
];

const VERDICT = `Choose Incogni if data removal is all you need: Standard is $95.88 a year billed annually and covers 420+ data brokers. Choose Aura if you want data removal from 525+ sites together with $1 million of insurance, 3-bureau credit monitoring and device security, from $12 a month billed annually.

Prices are regular US list prices as of December 2026; check both pricing pages before you buy.`;

const BUILT = buildEditorialComparison({
  slug: "aura-vs-incogni",
  title: "Aura vs Incogni",
  shortAnswer: SHORT_ANSWER,
  verdict: VERDICT,
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: PUBLISHED,
  entities: [
    {
      id: AURA,
      slug: AURA,
      name: "Aura",
      shortDesc:
        "Identity theft protection with data removal from 525+ sites, $1 million insurance, antivirus and VPN. Individual $12 a month billed annually.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: [
        "Data removal from 525+ sites plus Google search results",
        "$1 million insurance per adult and 3-bureau credit monitoring",
        "Antivirus, VPN and password manager included",
        "14-day free trial",
      ],
      cons: [
        "Individual is $12 a month billed annually, against $7.99 for Incogni Standard",
        "Individual is $15 a month on monthly billing",
        "Money-back guarantee covers annual plans only",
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
        "Unlimited custom removal requests on the Unlimited plan",
        "Family plans cover up to 5 members",
        "30-day money-back guarantee on all plans",
      ],
      cons: [
        "No insurance or credit monitoring on Standard, Unlimited or Family",
        "No antivirus, VPN or password manager on Standard, Unlimited or Family",
        "Covers 420+ data brokers, against 525+ sites at Aura",
      ],
      bestFor: null,
    },
  ],
  keyDifferences: [
    {
      label: "One person",
      entityAValue: "$12 a month billed annually, or $15 billed monthly",
      entityBValue: "$7.99 a month billed annually ($95.88), or $15.98 billed monthly",
      winner: "tie",
    },
    {
      label: "Data removal",
      entityAValue: "525+ sites plus Google search results",
      entityBValue: "420+ data brokers, custom requests on Unlimited",
      winner: "tie",
    },
    {
      label: "Insurance and credit",
      entityAValue: "$1 million per adult, 3-bureau monitoring",
      entityBValue: "Not on Standard, Unlimited or Family. Protect adds them, U.S. only",
      winner: "tie",
    },
    {
      label: "Trial and refund",
      entityAValue: "14-day trial, 60-day guarantee on annual plans",
      entityBValue: "30-day money-back guarantee",
      winner: "tie",
    },
  ],
  attributes: [
    textAttr(
      "individual-price",
      "One-person plan",
      "Pricing",
      AURA,
      INCOGNI,
      "Individual: $12 a month billed annually, $15 billed monthly",
      "Standard: $7.99 a month billed annually ($95.88), $15.98 billed monthly",
    ),
    textAttr(
      "family-price",
      "Family plan",
      "Pricing",
      AURA,
      INCOGNI,
      "Family: $32 a month billed annually, 5 adults and unlimited kids",
      "Family: $15.99 a month billed annually, up to 5 members",
    ),
    textAttr(
      "data-removal",
      "Data removal",
      "Features",
      AURA,
      INCOGNI,
      "525+ data brokers, people-search sites and junk-mail lists, plus Google search results",
      "420+ data brokers; up to 3 emails, 3 addresses and 3 phone numbers",
    ),
    textAttr(
      "insurance",
      "Identity theft insurance",
      "Protection",
      AURA,
      INCOGNI,
      "$1 million per adult",
      "Not on Standard, Unlimited or Family. Protect: up to $1 million, U.S. only",
    ),
    textAttr(
      "credit",
      "Credit monitoring",
      "Protection",
      AURA,
      INCOGNI,
      "Equifax, TransUnion and Experian",
      "Not on Standard, Unlimited or Family. Protect: TransUnion",
    ),
    textAttr(
      "device-security",
      "Antivirus, VPN, password manager",
      "Features",
      AURA,
      INCOGNI,
      "Included on every plan",
      "Not on Standard, Unlimited or Family. Included in Concierge",
    ),
  ],
  faqs: FAQS,
  relatedComparisons: [
    {
      slug: "deleteme-vs-incogni",
      title: "DeleteMe vs Incogni",
      category: "software",
    },
    {
      slug: "aura-vs-lifelock",
      title: "Aura vs LifeLock",
      category: "software",
    },
    {
      slug: "nordvpn-vs-surfshark",
      title: "NordVPN vs Surfshark",
      category: "software",
    },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: null,
    keyFact:
      "As of December 2026, Incogni Standard lists at $7.99 a month billed annually ($95.88 a year) and Aura Individual at $12 a month billed annually. Aura adds $1 million of insurance, credit monitoring and device security.",
  },
  citationStats: {
    sourceCount: 3,
    dataPointCount: 0,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: SOURCE_DATE,
    sources: [
      { name: "Aura: Choose your plan", url: AURA_PRICING },
      { name: "Incogni: Pricing", url: IN_PRICING },
      { name: "Incogni Support: Plans and prices of Incogni service", url: IN_SUPPORT },
    ],
  },
  resources: [
    {
      type: "external",
      label: "Aura pricing",
      url: AURA_PRICING,
      description:
        "Individual $12, Couple $22 and Family $32 a month billed annually. Data removal from 525+ sites. $1 million insurance per adult. 14-day trial.",
    },
    {
      type: "external",
      label: "Incogni pricing",
      url: IN_PRICING,
      description:
        "Standard $7.99, Unlimited $14.99, Family $15.99 and Family Unlimited $22.99 a month billed annually. 420+ data brokers. 30-day money-back guarantee.",
    },
    {
      type: "external",
      label: "Incogni plans and prices",
      url: IN_SUPPORT,
      description:
        "Automated removals from 420+ sites on every plan. Family plans up to 5 members. 12-month plans paid upfront.",
    },
  ],
  metaTitle: "Aura vs Incogni",
});

BUILT.metadata.metaDescription =
  "Aura vs Incogni in December 2026: prices, data broker coverage, insurance, credit monitoring and refunds. See which privacy service fits you.";

export const AURA_VS_INCOGNI: EditorialComparison = BUILT;
