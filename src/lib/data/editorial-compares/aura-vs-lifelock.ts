import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Aura vs LifeLock, opened 19 December 2026.
 * Every figure below was read on the vendors' own pages on 19 December 2026:
 * - aura.com/pricing: Individual $12/mo billed annually or $15 billed monthly (1 adult,
 *   10 devices, $1M insurance); Couple $22/mo or $29 monthly (2 adults, 20 devices, $2M);
 *   Family $32/mo or $50 monthly (5 adults, unlimited kids and devices, $5M); each adult
 *   backed by a $1,000,000 policy underwritten by American Bankers Insurance Company of Florida,
 *   an Assurant company. 3-bureau credit monitoring (Equifax, TransUnion, Experian); data
 *   removal from 525+ data brokers, people search sites and junk-mailers plus Google search
 *   results; antivirus, VPN and password manager; Instant Credit Lock; home and auto title
 *   monitoring; financial transaction alerts; 24/7 support; U.S.-based fraud remediation.
 *   14-day free trial, once per customer. 60-day money-back guarantee on annual plans bought
 *   on Aura's websites. No renewal price or limited-time wording; the "Save X%" labels are
 *   left out.
 * - lifelock.norton.com/products: plans are LifeLock Core, Advanced and Total. Individual
 *   $124.99, $199.99 and $349.99 a year (same first-year and renewal price) or $12.49, $19.99
 *   and $34.99 a month. Identity theft reimbursement up to $1.05M / $1.2M / $3M; stolen funds
 *   up to $25K / $100K / $1M; up to $1M for lawyers and experts on all plans; scam
 *   reimbursement $5K (Advanced) and $10K (Total). Credit monitoring: Core 2 bureaus, Advanced
 *   and Total 3 bureaus. Automatic Data Broker Removal on all three, scanning and requesting
 *   removals every 90 days. Credit & Payday Loan Lock. Activity alerts on 2 / 5 / unlimited
 *   accounts. 24/7 phone support (priority on Advanced and Total). No VPN or antivirus; device
 *   security comes in the separate Norton 360 with LifeLock bundles. 30-day free trial with a
 *   payment method; 60-day money-back guarantee on annual plans.
 * - us.norton.com/pricing (Effective December 2026): standard renewal prices. Core, Advanced and
 *   Total for 1 adult $124.99 / $199.99 / $349.99; 2 adults $224.99 / $359.99 / $629.99;
 *   2 adults + 10 minors $344.99 / $479.99 / $749.99. LifeLock Standard, Advantage and Ultimate
 *   Plus are no longer sold. Footer: Gen Digital Inc.; "Norton is part of Gen".
 * Left out: Norton 360 with LifeLock bundle prices (renewal changes later this month), the
 *   Core/Advanced/Total home title and 401(k) rows (listed differently in two places).
 * winnerName null; every row is a tie. dataPointCount 0. No shop link on the entities.
 */

const PUBLISHED = "2026-12-19T00:00:00Z";
const SOURCE_DATE = "2026-12-31";
const UPDATED = "2026-12-31T00:00:00Z";

const AURA = "aura";
const LIFELOCK = "lifelock";

const AURA_PRICING = "https://www.aura.com/pricing";
const LL_PRODUCTS = "https://lifelock.norton.com/products";
const NORTON_PRICING = "https://us.norton.com/pricing";
const AURA_FAQ = "https://www.aura.com/faq";
const AURA_TERMS = "https://www.aura.com/legal/service-terms";
const AURA_STATEMENT = "https://www.aura.com/press/release/statement-on-exposure-of-customer-information";
const FTC_LIFELOCK = "https://www.ftc.gov/news-events/news/press-releases/2015/12/lifelock-pay-100-million-consumers-settle-ftc-charges-it-violated-2010-order";

const SHORT_ANSWER = `Choose LifeLock if you want the lower entry price or a higher per-adult reimbursement limit: Core is $124.99 a year, and Total covers up to $3 million in identity theft reimbursement, including up to $1 million for stolen funds. Choose Aura if you want antivirus, a VPN, a password manager and data removal from 525+ sites in the same plan as 3-bureau credit monitoring and $1 million of insurance, at $12 a month billed annually for one adult.`;

const PRICE_TABLE = [
  "US prices as of December 2026, before tax.",
  "| Plan | Aura | LifeLock |",
  "| --- | --- | --- |",
  "| One adult, billed yearly | Individual: $12 a month | Core $124.99, Advanced $199.99, Total $349.99 a year |",
  "| One adult, billed monthly | Individual: $15 a month | Core $12.49, Advanced $19.99, Total $34.99 a month |",
  "| Price at renewal | Shown in your Aura account | Same yearly prices |",
  "| Two adults, billed yearly | Couple: $22 a month | Core $224.99, Advanced $359.99, Total $629.99 a year |",
  "| Family, billed yearly | Family: $32 a month, 5 adults and unlimited kids | 2 adults and up to 10 kids: Core $344.99, Advanced $479.99, Total $749.99 a year |",
  "| Insurance or reimbursement | $1 million per adult ($2 million Couple, $5 million Family) | Up to $1.05 million (Core), $1.2 million (Advanced) or $3 million (Total) |",
  "| Credit monitoring | 3 bureaus on every plan | 2 bureaus on Core, 3 on Advanced and Total |",
  "| Antivirus, VPN, password manager | Included. Antivirus is for Windows, Mac and Android | Not included. Sold in Norton 360 with LifeLock |",
  "| Free trial | 14 days | 30 days, payment method required |",
  "| Money-back guarantee | 60 days on annual plans | 60 days on annual plans |",
].join("\n");

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways.

- LifeLock Core lists at $124.99 a year for one adult. Aura Individual is $12 a month billed annually or $15 a month billed monthly.
- Aura Individual includes $1 million of identity theft insurance. LifeLock reimbursement limits run from up to $1.05 million on Core to up to $3 million on Total.
- Every Aura plan includes antivirus, a VPN and a password manager. LifeLock Core, Advanced and Total do not; Norton sells those in its Norton 360 with LifeLock bundles.
- Aura monitors all 3 credit bureaus on every plan. LifeLock Core monitors 2; Advanced and Total monitor 3.
- Both remove your details from data brokers. Aura covers 525+ sites; LifeLock scans and requests removals every 90 days.
- Prices are for the United States as of December 2026; check both pricing pages before you buy.

## Which one to choose

Choose LifeLock Core for the lowest yearly price, or LifeLock Total if a high per-adult reimbursement limit matters most, with up to $1 million for stolen funds. Choose Aura if you want device security and identity protection in one plan, or a family plan that covers 5 adults and unlimited kids.

${PRICE_TABLE}

## Price and billing

As of December 2026, Aura Individual is $12 a month billed annually or $15 billed monthly, for 1 adult and 10 devices. Couple is $22 a month billed annually or $29 billed monthly, for 2 adults and 20 devices. Family is $32 a month billed annually or $50 billed monthly, for 5 adults with unlimited kids and devices. Aura's terms say the renewal price is shown in your account dashboard, and that it gives at least 30 days' notice before a price change.

Aura also sells a Kids plan with parental controls, at $10 a month billed annually or $13 billed monthly. What follows is about its three plans for adults.

LifeLock now sells three plans: Core, Advanced and Total. For one adult they list at $124.99, $199.99 and $349.99 a year, or $12.49, $19.99 and $34.99 a month. For 2 adults they are $224.99, $359.99 and $629.99 a year, and for 2 adults with up to 10 kids $344.99, $479.99 and $749.99 a year. The same yearly prices apply at renewal. LifeLock Standard, Advantage and Ultimate Plus are no longer sold to new customers.

## Insurance and reimbursement

Aura backs every adult on a plan with a $1 million insurance policy for eligible losses and fees, so Couple carries $2 million and Family $5 million. American Bankers Insurance Company of Florida, an Assurant company, underwrites it.

LifeLock reimbursement is up to $1.05 million on Core, $1.2 million on Advanced and $3 million on Total. Within that, stolen funds are covered up to $25,000, $100,000 and $1 million. All LifeLock plans include up to $1 million for lawyers and experts. Advanced adds $5,000 of scam reimbursement and Total $10,000.

## Credit monitoring and alerts

Aura monitors Equifax, TransUnion and Experian on every plan. It also includes Instant Credit Lock, which locks your Experian credit file, financial transaction alerts, and home and auto title monitoring. LifeLock Core monitors 2 bureaus and Advanced and Total monitor 3. All three include a Credit and Payday Loan Lock and bank account takeover alerts. Credit, checking and savings activity alerts cover 2 accounts on Core, 5 on Advanced and unlimited accounts on Total.

## Data broker removal

Aura removes your details from 525+ data brokers, people-search sites and junk-mail lists, and from Google search results. LifeLock includes Automatic Data Broker Removal on Core, Advanced and Total: after setup it scans and requests removals every 90 days.

## Device security

Aura plans include antivirus, a VPN and a password manager. The antivirus is for Windows, Mac and Android; Aura does not list it for iPhone or iPad. LifeLock Core, Advanced and Total are identity plans only. Norton, which belongs to Gen Digital along with LifeLock, sells Norton 360 with LifeLock bundles that add device security.

## Support, trials and refunds

Aura offers a 14-day free trial, once per customer, and a 60-day money-back guarantee on annual plans bought on its websites. It includes 24/7 support and U.S.-based fraud remediation experts. LifeLock offers a 30-day free trial that needs a payment method and bills when the trial ends unless canceled, plus a 60-day money-back guarantee on annual plans. LifeLock includes 24/7 phone support, with priority support on Advanced and Total, and identity restoration specialists.

## What happened in the past

Aura said in March 2026 that someone used a phone phishing attack to get into an employee's account and reached about 900,000 records, mostly names and email addresses from a marketing tool of a company it bought in 2021. Names, emails, home addresses and phone numbers of fewer than 20,000 active and fewer than 15,000 former customers were among them. Aura later said that no database behind its app was reached. Aura says no Social Security numbers, passwords or financial information were compromised.

In December 2015, LifeLock agreed to pay $100 million to settle Federal Trade Commission charges that it broke a 2010 court order. The charges were about weak data security from 2012 to 2014 and misleading claims about its protection and alerts.

## More on privacy tools

If you mainly want your details removed from data brokers, see Aura vs Incogni and DeleteMe vs Incogni. For VPNs, see NordVPN vs Surfshark.`;

const FAQS = [
  {
    question: "Is Aura or LifeLock cheaper?",
    answer:
      "LifeLock Core is the lower entry price at $124.99 a year for one adult, or $12.49 a month. Aura Individual is $12 a month billed annually, about $144 a year, or $15 a month billed monthly, and it adds antivirus, a VPN and a password manager. Prices are for the United States as of December 2026.",
  },
  {
    question: "Which has more identity theft coverage?",
    answer:
      "Aura includes a $1 million insurance policy for each adult, so Couple carries $2 million and Family $5 million. LifeLock reimbursement is up to $1.05 million on Core, $1.2 million on Advanced and $3 million on Total, with stolen funds covered up to $25,000, $100,000 and $1 million.",
  },
  {
    question: "Does LifeLock include a VPN and antivirus?",
    answer:
      "Not in LifeLock Core, Advanced or Total. Norton sells Norton 360 with LifeLock bundles that add device security. Every Aura plan for adults includes antivirus, a VPN and a password manager. The antivirus is for Windows, Mac and Android; Aura does not list it for iPhone or iPad.",
  },
  {
    question: "Do Aura and LifeLock monitor all three credit bureaus?",
    answer:
      "Aura monitors Equifax, TransUnion and Experian on every plan. LifeLock Core monitors 2 bureaus; Advanced and Total monitor 3.",
  },
  {
    question: "Do Aura and LifeLock remove my data from data brokers?",
    answer:
      "Yes. Aura removes your details from 525+ data brokers, people-search sites and junk-mail lists, and from Google search results. LifeLock Core, Advanced and Total include Automatic Data Broker Removal, which scans and requests removals every 90 days.",
  },
  {
    question: "Do Aura and LifeLock have a free trial?",
    answer:
      "Aura offers a 14-day free trial, once per customer. LifeLock offers a 30-day free trial that needs a payment method and bills when the trial ends unless you cancel. Both give a 60-day money-back guarantee on annual plans.",
  },
  {
    question: "What happened to LifeLock Standard, Advantage and Ultimate Plus?",
    answer:
      "They are no longer sold to new customers. LifeLock's current plans are Core, Advanced and Total, at $124.99, $199.99 and $349.99 a year for one adult. Existing Standard, Advantage and Ultimate Plus subscriptions can still renew. Norton still uses the names Advantage and Ultimate Plus for its Norton 360 with LifeLock bundles.",
  },
];

const VERDICT = `Choose LifeLock if price or reimbursement limits matter most: Core is $124.99 a year, and Total covers up to $3 million, including up to $1 million for stolen funds. Choose Aura if you want antivirus, a VPN, a password manager, 3-bureau credit monitoring and data removal from 525+ sites in one plan.

Prices are for the United States as of December 2026; check both pricing pages before you buy.`;

const BUILT = buildEditorialComparison({
  slug: "aura-vs-lifelock",
  title: "Aura vs LifeLock",
  shortAnswer: SHORT_ANSWER,
  verdict: VERDICT,
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: AURA,
      slug: AURA,
      name: "Aura",
      shortDesc:
        "Identity theft protection with antivirus, VPN, password manager and data removal. Individual $12 a month billed annually, $1 million insurance.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: [
        "Antivirus, VPN and password manager on every plan",
        "3-bureau credit monitoring on every plan",
        "Data removal from 525+ data brokers and people-search sites",
        "Family plan covers 5 adults and unlimited kids",
      ],
      cons: [
        "Individual is $15 a month billed monthly, against $12.49 for LifeLock Core",
        "$1 million insurance per adult, against up to $3 million on LifeLock Total",
        "14-day free trial, against 30 days at LifeLock",
      ],
      bestFor: null,
    },
    {
      id: LIFELOCK,
      slug: LIFELOCK,
      name: "LifeLock",
      shortDesc:
        "Identity theft protection from Gen Digital, the owner of Norton. Core $124.99, Advanced $199.99 and Total $349.99 a year. 30-day trial.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: [
        "Core lists at $124.99 a year",
        "Total covers up to $3 million, including up to $1 million for stolen funds",
        "Up to $1 million for lawyers and experts on every plan",
        "30-day free trial",
      ],
      cons: [
        "No antivirus or VPN in Core, Advanced or Total",
        "Core monitors 2 credit bureaus, not 3",
        "Trial needs a payment method and bills when it ends",
      ],
      bestFor: null,
    },
  ],
  keyDifferences: [
    {
      label: "One adult",
      entityAValue: "$12 a month billed annually, or $15 billed monthly",
      entityBValue: "Core $124.99 a year, Advanced $199.99, Total $349.99",
      winner: "tie",
    },
    {
      label: "Coverage limit",
      entityAValue: "$1 million insurance per adult",
      entityBValue: "Up to $1.05 million (Core) to $3 million (Total)",
      winner: "tie",
    },
    {
      label: "Device security",
      entityAValue: "Antivirus, VPN and password manager included",
      entityBValue: "Not included. Sold as Norton 360 with LifeLock",
      winner: "tie",
    },
    {
      label: "Free trial",
      entityAValue: "14 days",
      entityBValue: "30 days, payment method required",
      winner: "tie",
    },
  ],
  attributes: [
    textAttr(
      "individual-price",
      "One-adult plan",
      "Pricing",
      AURA,
      LIFELOCK,
      "Individual: $12 a month billed annually, $15 billed monthly",
      "Core $124.99, Advanced $199.99, Total $349.99 a year",
    ),
    textAttr(
      "family-price",
      "Family plan",
      "Pricing",
      AURA,
      LIFELOCK,
      "Family: $32 a month billed annually, 5 adults and unlimited kids",
      "2 adults and up to 10 kids: $344.99 to $749.99 a year",
    ),
    textAttr(
      "insurance",
      "Insurance or reimbursement",
      "Protection",
      AURA,
      LIFELOCK,
      "$1 million per adult",
      "Up to $1.05 million on Core, $1.2 million on Advanced, $3 million on Total",
    ),
    textAttr(
      "credit",
      "Credit monitoring",
      "Protection",
      AURA,
      LIFELOCK,
      "3 bureaus on every plan, Instant Credit Lock at Experian",
      "2 bureaus on Core, 3 on Advanced and Total, Credit and Payday Loan Lock",
    ),
    textAttr(
      "data-removal",
      "Data broker removal",
      "Features",
      AURA,
      LIFELOCK,
      "525+ sites plus Google search results",
      "Scans and requests removals every 90 days",
    ),
    textAttr(
      "device-security",
      "Antivirus, VPN, password manager",
      "Features",
      AURA,
      LIFELOCK,
      "Included on every plan for adults; antivirus for Windows, Mac and Android",
      "Not included in Core, Advanced or Total",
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
      slug: "deleteme-vs-incogni",
      title: "DeleteMe vs Incogni",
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
      "As of December 2026, LifeLock Core lists at $124.99 a year and Aura Individual at $12 a month billed annually. Aura includes antivirus, a VPN and $1 million of insurance; LifeLock Total covers up to $3 million.",
  },
  citationStats: {
    sourceCount: 7,
    dataPointCount: 0,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: SOURCE_DATE,
    sources: [
      { name: "Aura: Choose your plan", url: AURA_PRICING },
      { name: "LifeLock by Norton: Identity theft protection plans", url: LL_PRODUCTS },
      { name: "Norton: Renewal price list", url: NORTON_PRICING },
      { name: "Aura: Frequently asked questions", url: AURA_FAQ },
      { name: "Aura: Service terms", url: AURA_TERMS },
      { name: "Aura: Statement on exposure of customer information", url: AURA_STATEMENT },
      { name: "Federal Trade Commission: LifeLock to pay $100 million", url: FTC_LIFELOCK },
    ],
  },
  resources: [
    {
      type: "external",
      label: "Aura pricing",
      url: AURA_PRICING,
      description:
        "Individual $12, Couple $22 and Family $32 a month billed annually; $15, $29 and $50 billed monthly. $1 million insurance per adult. 14-day trial. 60-day money-back guarantee on annual plans.",
    },
    {
      type: "external",
      label: "LifeLock plans",
      url: LL_PRODUCTS,
      description:
        "Core, Advanced and Total. Reimbursement up to $1.05 million, $1.2 million and $3 million. 30-day trial. 60-day money-back guarantee on annual plans.",
    },
    {
      type: "external",
      label: "Norton renewal prices",
      url: NORTON_PRICING,
      description:
        "Standard yearly prices for LifeLock Core, Advanced and Total for 1 adult, 2 adults, and 2 adults with up to 10 kids.",
    },
    {
      type: "external",
      label: "Aura FAQ",
      url: AURA_FAQ,
      description:
        "Antivirus for Windows, Mac and Android. VPN for Windows, Mac, Android and iPhone.",
    },
    {
      type: "external",
      label: "Aura service terms",
      url: AURA_TERMS,
      description:
        "Renewal at the price shown in your account dashboard, with 30 days' notice of a price change.",
    },
    {
      type: "external",
      label: "Aura statement, March 2026",
      url: AURA_STATEMENT,
      description:
        "What was reached in the March 2026 incident and what was not.",
    },
    {
      type: "external",
      label: "FTC press release, December 2015",
      url: FTC_LIFELOCK,
      description:
        "LifeLock pays $100 million to settle charges that it violated a 2010 court order.",
    },
  ],
  metaTitle: "Aura vs LifeLock",
});

BUILT.metadata.metaDescription =
  "Aura vs LifeLock in December 2026: prices, insurance limits, credit monitoring, data removal and device security. See which identity protection fits you.";

export const AURA_VS_LIFELOCK: EditorialComparison = BUILT;
