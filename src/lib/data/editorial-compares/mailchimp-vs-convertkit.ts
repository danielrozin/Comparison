import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Mailchimp vs Kit (formerly ConvertKit), 21 December 2026 (newsletter platforms, daily build 2); prices read again 31 December 2026.
 * Keeps the existing survivor slug mailchimp-vs-convertkit (convertkit-vs-mailchimp already
 * consolidates here); this pack replaces the old database page.
 * Official sources, read 21 December 2026:
 * - kit.com/plans: Free up to 10,000 subscribers, 1 user, no visual automations or sequences,
 *   custom domain yes, Kit branding stays; Creator $39/mo or $390 billed annually ($33/mo) at 1,000
 *   subscribers, 2 users, unlimited automations and sequences, removes branding; Pro $79/mo or
 *   $790 a year ($66/mo), unlimited users. No sending limits on any plan. Paid newsletters and digital
 *   products on every plan at 3.5% + 30c, inclusive of card processing. 14-day trial on paid plans.
 * - mailchimp.com/pricing and /pricing/compare: Free up to 250 contacts, max 500 sends a month or
 *   250 a day, 1 seat, no automation flows. Essentials $13/mo and Standard $20/mo "for 12 months"
 *   (introductory), Premium $350/mo; sends 10x / 12x / 15x contacts; seats 3 / 5 / unlimited;
 *   Essentials up to 4 flow steps, Standard up to 200 flows; 14-day trial on Essentials and
 *   Standard. A "Then, starts at" price for the time after 12 months is on the cards, but our reader can't see the figure.
 * winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-12-21T00:00:00Z";

const KIT_PLANS = "https://kit.com/plans";
const MAILCHIMP_PRICING = "https://mailchimp.com/pricing/";
const MAILCHIMP_COMPARE = "https://mailchimp.com/pricing/compare/";

const SHORT_ANSWER =
  "Pick Kit if you run a newsletter or sell digital products: its free plan covers up to 10,000 subscribers with no sending limit, and paid newsletters and product sales work on every plan for 3.5% + 30 cents per sale. Pick Mailchimp if you are a small business that wants a familiar email tool with more seats: Essentials is listed from $13 a month and Standard from $20 a month at 500 contacts, for the first 12 months, but its free plan stops at 250 contacts and 500 sends a month. Prices as of December 2026.";

const PLAN_TABLE = [
  "| | Mailchimp | Kit |",
  "| --- | --- | --- |",
  "| Free plan | Up to 250 contacts, 500 sends a month (250 a day), 1 seat | Up to 10,000 subscribers, no sending limit, 1 user |",
  "| Entry paid plan | Essentials: from $13 a month at 500 contacts for the first 12 months, 3 seats | Creator: $39 a month or $390 a year at 1,000 subscribers, 2 users |",
  "| Next plan | Standard: from $20 a month at 500 contacts for the first 12 months, 5 seats | Pro: $79 a month or $790 a year at 1,000 subscribers, unlimited users |",
  "| Top plan | Premium: from $350 a month, unlimited seats | Pro is the top listed plan |",
  "| Monthly sends | 10x, 12x or 15x your contacts by plan | No sending limits |",
  "| Free trial | 14 days on Essentials and Standard | 14 days on Creator and Pro |",
  "",
  "*Table: US list prices, December 2026. Mailchimp's listed prices are for the first 12 months and rise with contacts. Its plan cards also give the price that follows.*",
].join("\n");

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Kit's free plan covers up to 10,000 subscribers; Mailchimp's free plan covers up to 250 contacts and 500 sends a month.
- Kit puts no sending limit on any plan. Mailchimp's paid plans allow 10, 12 or 15 times your contact count in sends each month.
- Kit sells paid newsletters and digital products on every plan, including Free, for 3.5% + 30 cents per sale with card processing included.
- Kit Creator is $39 a month, or $390 a year, at 1,000 subscribers. Mailchimp lists Essentials from $13 and Standard from $20 a month at 500 contacts, for the first 12 months.
- Mailchimp gives more seats on its entry paid plan (3 on Essentials against 2 on Kit Creator).

## Plans side by side

${PLAN_TABLE}

## Free plans

The free plans are the biggest difference. Kit Free lets you email up to 10,000 subscribers with no cap on sends, run a paid newsletter, sell digital products and connect your own domain. It leaves out visual automations and email sequences, and Kit branding stays on.

Mailchimp Free stops at 250 contacts and 500 sends a month (250 a day), with 1 seat and no automation flows. It suits testing email, not running a growing newsletter.

## Automations

Kit Creator and Pro include unlimited visual automations and email sequences. Mailchimp Essentials allows automation flows of up to 4 steps; Standard allows up to 200 flows with multiple starting and branching points.

## Selling and fees

Kit charges 3.5% + 30 cents per paid newsletter or product sale, with card processing included, on every plan. Mailchimp is built around marketing email for a business that sells elsewhere.

## Who should pick which

- **Pick Kit Free if** you are building a newsletter and want room for up to 10,000 readers before you pay.
- **Pick Kit Creator if** you need automated welcome sequences or want to remove Kit branding, at $39 a month or $390 a year at 1,000 subscribers.
- **Pick Mailchimp if** you are a small business that wants up to 3 or 5 team seats and sends a set number of campaigns to a modest list.

If your newsletter will charge readers, compare the 0% options in [beehiiv vs Substack](/compare/beehiiv-vs-substack) and [Ghost vs Substack](/compare/ghost-vs-substack). For all four side by side, read [what a newsletter platform costs at your size](/blog/newsletter-platform-costs-beehiiv-substack-ghost-kit).`;

const BUILT = buildEditorialComparison({
  slug: "mailchimp-vs-convertkit",
  title: "Mailchimp vs Kit (ConvertKit)",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Kit is the better pick for newsletters and creators: its free plan covers up to 10,000 subscribers with no sending limit and lets you charge for a newsletter. Mailchimp suits small businesses that want more team seats on a modest list, with Essentials listed from $13 a month for the first 12 months.\n\nPrices as of December 2026.",
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: "2026-12-31T00:00:00Z",
  entities: [
    {
      id: "mailchimp",
      slug: "mailchimp",
      name: "Mailchimp",
      shortDesc: "Email marketing for small businesses; free up to 250 contacts, paid plans listed from $13 a month for the first 12 months.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: [
        "3 seats on Essentials, 5 on Standard",
        "Up to 200 automation flows on Standard",
        "14-day trial on Essentials and Standard",
      ],
      cons: [
        "Free plan stops at 250 contacts and 500 sends a month",
        "Listed prices are for the first 12 months",
        "Sends capped at 10x to 15x contacts",
      ],
      bestFor: "Small businesses with a modest list and a team",
    },
    {
      id: "kit",
      slug: "convertkit",
      name: "Kit (formerly ConvertKit)",
      shortDesc: "Email platform for creators; free up to 10,000 subscribers, Creator from $39 a month, or $390 a year, at 1,000 subscribers.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: [
        "Free plan up to 10,000 subscribers",
        "No sending limits on any plan",
        "Paid newsletters and digital products on every plan",
      ],
      cons: [
        "No automations or sequences on Free",
        "3.5% + 30 cents per sale",
        "2 users on Creator",
      ],
      bestFor: "Newsletter writers and creators",
    },
  ],
  keyDifferences: [
    { label: "Free plan", entityAValue: "250 contacts, 500 sends a month", entityBValue: "10,000 subscribers, no sending limit", winner: "tie" },
    { label: "Entry paid plan", entityAValue: "Essentials from $13 a month at 500 contacts, for the first 12 months", entityBValue: "Creator $39 a month or $390 a year at 1,000 subscribers", winner: "tie" },
    { label: "Paid newsletter", entityAValue: "Not part of Mailchimp's plans", entityBValue: "Every plan, 3.5% + 30 cents per sale", winner: "tie" },
    { label: "Seats on entry paid plan", entityAValue: "3", entityBValue: "2", winner: "tie" },
  ],
  attributes: [
    textAttr("free", "Free plan", "Pricing", "mailchimp", "kit", "Up to 250 contacts, 500 sends a month, 1 seat", "Up to 10,000 subscribers, no sending limit, 1 user"),
    textAttr("entry", "Entry paid plan", "Pricing", "mailchimp", "kit", "Essentials from $13 a month (500 contacts, first 12 months)", "Creator $39 a month or $390 a year (1,000 subscribers)"),
    textAttr("next", "Next plan", "Pricing", "mailchimp", "kit", "Standard from $20 a month (500 contacts, first 12 months)", "Pro $79 a month or $790 a year (1,000 subscribers)"),
    textAttr("sends", "Monthly sends", "Limits", "mailchimp", "kit", "10x / 12x / 15x contacts", "No sending limits"),
    textAttr("seats", "Seats", "Limits", "mailchimp", "kit", "1 / 3 / 5 / unlimited", "1 / 2 / unlimited"),
    textAttr("automations", "Automations", "Features", "mailchimp", "kit", "None on Free; up to 4 flow steps on Essentials; 200 flows on Standard", "None on Free; unlimited on Creator and Pro"),
  ],
  faqs: [
    {
      question: "Is Kit better than Mailchimp for newsletters?",
      answer:
        "For most newsletters, yes. Kit's free plan covers up to 10,000 subscribers with no sending limit and lets you run a paid newsletter, while Mailchimp's free plan stops at 250 contacts and 500 sends a month, as of December 2026.",
    },
    {
      question: "How many subscribers does Kit's free plan allow?",
      answer:
        "Up to 10,000 subscribers, with no sending limits. The free plan has 1 user and leaves out visual automations and email sequences.",
    },
    {
      question: "What are Mailchimp's free plan limits?",
      answer:
        "Up to 250 contacts and a maximum of 500 sends a month or 250 a day, with 1 seat and no automation flows.",
    },
    {
      question: "How much does Kit cost?",
      answer:
        "At 1,000 subscribers, Kit Creator is $39 a month or $390 a year and Pro is $79 a month or $790 a year. Both rise with subscriber count and include a 14-day free trial. The Free plan is $0 up to 10,000 subscribers.",
    },
    {
      question: "How much does Mailchimp cost?",
      answer:
        "Mailchimp lists Essentials from $13 a month, Standard from $20 and Premium from $350, with the Essentials and Standard prices at 500 contacts for the first 12 months. Prices rise with contact count, and a separate price applies after the first year.",
    },
    {
      question: "Is ConvertKit the same as Kit?",
      answer:
        "Yes. ConvertKit now goes by Kit, at kit.com. Its plans are Free, Creator and Pro.",
    },
  ],
  relatedComparisons: [
    { slug: "beehiiv-vs-substack", title: "beehiiv vs Substack", category: "software" },
    { slug: "ghost-vs-substack", title: "Ghost vs Substack", category: "software" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Kit for newsletters and creators; Mailchimp for small businesses that want more seats on a modest list.",
    keyFact: "Kit is free up to 10,000 subscribers; Mailchimp's free plan stops at 250 contacts and 500 sends a month.",
  },
  citationStats: {
    sourceCount: 3,
    dataPointCount: 24,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-31",
    sources: [
      { name: "Kit: Pricing and plans", url: KIT_PLANS },
      { name: "Mailchimp: Pricing", url: MAILCHIMP_PRICING },
      { name: "Mailchimp: Compare plans", url: MAILCHIMP_COMPARE },
    ],
  },
  resources: [
    { type: "external", label: "Kit: Pricing and plans", url: KIT_PLANS, description: "Free up to 10,000 subscribers; Creator $39 and Pro $79 a month at 1,000 subscribers, or $390 and $790 a year; no sending limits; 3.5% + 30c on sales." },
    { type: "external", label: "Mailchimp: Pricing", url: MAILCHIMP_PRICING, description: "Free up to 250 contacts; Essentials $13 and Standard $20 a month for 12 months; Premium $350." },
    { type: "external", label: "Mailchimp: Compare plans", url: MAILCHIMP_COMPARE, description: "Sends 10x / 12x / 15x contacts; seats 3 / 5 / unlimited; free plan 500 sends a month." },
  ],
  metaTitle: "Mailchimp vs Kit (ConvertKit): Free Plans",
});

BUILT.metadata.metaDescription =
  "Mailchimp vs Kit (ConvertKit) in December 2026: free plans of 250 vs 10,000 subscribers, paid plan prices, sending limits and paid newsletters.";

export const MAILCHIMP_VS_CONVERTKIT: EditorialComparison = BUILT;
