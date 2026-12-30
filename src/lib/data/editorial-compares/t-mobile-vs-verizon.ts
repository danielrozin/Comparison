import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * T-Mobile vs Verizon, refreshed 30 December 2026 (trend log Dec 30 pick 1: Verizon raises older
 * unlimited plans from the January 7, 2027 bill cycle).
 * The DB row gave $35, $55-65, $60 and $70 for T-Mobile and $55, $65-70, $85-95 and $90 for Verizon,
 * named retired T-Mobile plans (Go5G Plus, Magenta), and carried unsourced coverage %, speed, J.D. Power,
 * subscriber, retail-store and roaming figures that contradicted each other. All of those are gone.
 * Original publish date kept. Category moved from "finance" to "technology", where its related pages are.
 * Sources (read Dec 29-30, 2026):
 * - verizon.com/support/legacy-plan-price-adjustments-faqs (copy of Dec 29): from the 1/7/27 bill cycle,
 *   +$1 a line on Get More, Play More, Beyond 1.0 and 2.0, 5G Beyond/Above and Above Unlimited (hotspot
 *   to 50 GB); +$5 a line on Get More 3.0/4.0, Play More 3.0/4.0 and One Unlimited for iPhone (hotspot to
 *   100 GB); current Unlimited and Simplicity plans and connected devices not affected.
 * - verizon.com/plans/unlimited/myplan (read live Dec 30, set to 4 lines): standard rates with AutoPay and
 *   paper-free billing (+$10 a line without): 1 line Welcome $65, Plus $80, Ultimate $95; 4+ lines $30 /
 *   $45 / $60 a line. The $25 / $40 / $55 tiles include a limited-time account credit ($20 a month for 4+
 *   new smartphone lines, for 36 months), so they are not used as prices here. Provider fees shown only
 *   after an address is entered; $40 activation fee; Plus 30 GB premium hotspot; Ultimate 200 GB premium hotspot data and data in 210+
 *   countries and destinations (15 GB high-speed); Mexico and Canada on all plans.
 * - t-mobile.com/plans (read live Dec 30, set to 4 lines): 4 lines Standard $115 (sale $100 when you
 *   transfer your numbers, "4 for $25/line"), More $180, Loaded $240 with AutoPay; $155 / $220 / $280
 *   without; 1 line Standard $65 before AutoPay; $5.49 a line Regulatory Programs & Telco Recovery Fee
 *   plus taxes and surcharges; up to $35 device connection charge a line.
 *   Four-line totals can't be compared fees included (Verizon's fees need an address), so no family winner.
 * - Earlier copy of Dec 30: More 60 GB hotspot and 5 GB in 215+ countries and
 *   destinations; Loaded 250 GB hotspot and 15 GB.
 * - T-Mobile newsroom, Oct 26, 2026: T-Mix Standard $55, More $75, Loaded $95 for one line with AutoPay,
 *   plus taxes and fees; on sale from November.
 * Coverage, speed and satisfaction figures are left out: no first-hand source read. winnerName null.
 */

const PUBLISHED = "2026-03-31T20:16:49.111Z";
const UPDATED = "2026-12-30T00:00:00Z";

const TMO = "t-mobile";
const VZ = "verizon";

const VZ_LEGACY = "https://www.verizon.com/support/legacy-plan-price-adjustments-faqs/";
const VZ_PLANS = "https://www.verizon.com/plans/unlimited/myplan/";
const TMO_PLANS = "https://www.t-mobile.com/plans/?tab=national";
const TMO_TMIX = "https://www.t-mobile.com/news/un-carrier/t-mobile-introduces-tmix";

const SHORT_ANSWER =
  "For one line, T-Mobile's cheapest unlimited plan with AutoPay is $55 against Verizon's $65, though T-Mobile adds a $5.49 fee on top. At the top end both are $95. For four lines the cheapest plans list at $115 (T-Mobile) and $120 (Verizon) a month with AutoPay, but both add per-line fees, so price your own lines at checkout. If you're on an older Verizon unlimited plan, your bill goes up $1 or $5 a line from the January 7, 2027 bill cycle.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- **One line, cheapest unlimited:** T-Mobile T-Mix Standard $55 with AutoPay, plus a $5.49 fee and taxes. Verizon Unlimited Welcome $65 with AutoPay, plus taxes and fees.
- **Top plans:** T-Mobile T-Mix Loaded and Verizon Unlimited Ultimate are both $95 for one line with AutoPay.
- **Four lines:** T-Mobile T-Mix Standard is $115 a month with AutoPay, plus $5.49 a line. Verizon Unlimited Welcome is $120 ($30 a line) with AutoPay and paper-free billing, plus fees Verizon shows once you enter an address. Both also advertise four lines at $25 a line on conditions: new lines at Verizon, numbers moved from another carrier at T-Mobile.
- **Older Verizon plans:** 11 older unlimited plans go up by $1 or $5 a line from the January 7, 2027 bill cycle. Current plans don't change.

## Monthly prices compared

| One line, with AutoPay | T-Mobile | Verizon |
| --- | --- | --- |
| Cheapest unlimited | $55 (T-Mix Standard) | $65 (Unlimited Welcome) |
| Middle plan | $75 (T-Mix More) | $80 (Unlimited Plus) |
| Top plan | $95 (T-Mix Loaded) | $95 (Unlimited Ultimate) |
| Without AutoPay | $10 more | $10 more |
| Fees on top | $5.49 a line, plus taxes | Taxes and fees |

*Table: each carrier's own plans page, read December 29-30, 2026. Verizon's prices also need paper-free billing.*

The $5.49 is T-Mobile's Regulatory Programs and Telco Recovery Fee, charged on every voice line. Verizon lists only "plus taxes and fees", so compare the full total on each carrier's checkout page before you switch.

## What changes for older Verizon plans on January 7, 2027

| Plans | Increase a line | Hotspot after the change |
| --- | --- | --- |
| Six older plans, including Get More, Play More and Beyond Unlimited 1.0 and 2.0 | $1 a month | 50 GB |
| Get More 3.0 and 4.0, Play More 3.0 and 4.0, One Unlimited for iPhone | $5 a month | 100 GB |

*Table: Verizon's price adjustment notice. Tablets, watches and other connected devices don't change, and neither do Verizon's current Unlimited and Simplicity plans.*

Every plan affected is listed in [Verizon's price increase on older plans](/blog/verizon-price-increase-older-plans).

You don't have to do anything to keep your plan. If the new price is more than a current plan for the same lines, you can switch in the My Verizon app.

## Travel and hotspot

- **T-Mobile:** T-Mix More includes 5 GB of data in 215+ countries and destinations and 60 GB of hotspot data; Loaded includes 15 GB abroad and 250 GB of hotspot.
- **Verizon:** Unlimited Ultimate includes data in 210+ countries and destinations (15 GB high-speed) and 200 GB of premium hotspot data. Every myPlan includes use in Mexico and Canada.

## Who should pick which

- **Pick T-Mobile if** you have one or two lines and want the lower entry price, or you travel abroad on a middle plan.
- **Pick Verizon if** you're already with Verizon and a current plan costs less than your older one after January 7.
- **Four lines:** the list prices are $5 apart before fees, so price your own lines at both carriers' checkouts.
- **Check coverage first:** both carriers publish coverage maps; enter the addresses where you spend most time before switching.

See also [Android vs iOS](/compare/android-vs-ios) and [iPhone 17 vs Samsung Galaxy S26](/compare/iphone-17-vs-samsung-s26).`;

const BUILT = buildEditorialComparison({
  slug: "t-mobile-vs-verizon",
  title: "T-Mobile vs Verizon",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "T-Mobile is cheaper for one line on its entry plan ($55 against $65 with AutoPay, before its $5.49 fee), and its middle plan includes data in 215+ countries. For four lines the cheapest plans list at $115 (T-Mobile) and $120 (Verizon) with AutoPay, before per-line fees, so price your own lines at checkout. At the top end both charge $95 for one line. If you're on an older Verizon unlimited plan, check whether a current plan costs less before your January 7, 2027 bill.\n\nPrices as listed by each carrier, December 2026, before taxes.",
  category: "technology",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: TMO,
      slug: TMO,
      name: "T-Mobile",
      shortDesc: "U.S. carrier selling T-Mix unlimited plans since November 2026.",
      imageUrl: null,
      entityType: "company",
      position: 0,
      pros: ["$55 entry unlimited plan for one line", "Middle plan includes data in 215+ countries", "250 GB hotspot on the top plan"],
      cons: ["$5.49 a line fee on top of the price", "Entry plan has no hotspot listed", "AutoPay needed for the lowest price"],
      bestFor: "One or two lines, and travel abroad on a middle plan",
    },
    {
      id: VZ,
      slug: VZ,
      name: "Verizon",
      shortDesc: "U.S. carrier selling myPlan unlimited plans; older plans go up from January 7, 2027.",
      imageUrl: null,
      entityType: "company",
      position: 1,
      pros: ["Each line on an account can have its own plan", "Mexico and Canada on every myPlan", "Current plans not affected by the January rise"],
      cons: ["$65 entry plan for one line", "Older unlimited plans rise $1 or $5 a line", "Data abroad only on Unlimited Ultimate"],
      bestFor: "Verizon customers moving off an older plan",
    },
  ],
  keyDifferences: [
    { label: "One line, cheapest unlimited", entityAValue: "$55 + $5.49 fee", entityBValue: "$65 + taxes and fees", winner: "a" },
    { label: "Four lines, cheapest plan with AutoPay", entityAValue: "$115 + $5.49 a line", entityBValue: "$120 + fees added at checkout", winner: "tie" },
    { label: "Top plan, one line", entityAValue: "$95 (T-Mix Loaded)", entityBValue: "$95 (Unlimited Ultimate)", winner: "tie" },
    { label: "Data abroad on the middle plan", entityAValue: "5 GB in 215+ countries", entityBValue: "Mexico and Canada only", winner: "a" },
  ],
  attributes: [
    textAttr("entry", "Cheapest unlimited, 1 line with AutoPay", "Price", TMO, VZ, "$55 (T-Mix Standard)", "$65 (Unlimited Welcome)", "a"),
    textAttr("middle", "Middle plan, 1 line with AutoPay", "Price", TMO, VZ, "$75 (T-Mix More)", "$80 (Unlimited Plus)", "a"),
    textAttr("top", "Top plan, 1 line with AutoPay", "Price", TMO, VZ, "$95 (T-Mix Loaded)", "$95 (Unlimited Ultimate)"),
    textAttr("fees", "Fees on top", "Price", TMO, VZ, "$5.49 a line, plus taxes", "Taxes and fees"),
    textAttr("hotspot", "Hotspot on the top plan", "Features", TMO, VZ, "250 GB", "200 GB premium"),
    textAttr("abroad", "Data abroad on the top plan", "Features", TMO, VZ, "15 GB in 215+ countries", "210+ countries, 15 GB high-speed"),
  ],
  faqs: [
    {
      question: "Is T-Mobile cheaper than Verizon?",
      answer:
        "For one line, yes: T-Mobile's cheapest unlimited plan is $55 with AutoPay against Verizon's $65, though T-Mobile adds a $5.49 fee. Both top plans are $95. For four lines, the cheapest plans list at $115 (T-Mobile) and $120 (Verizon) a month with AutoPay, but both add per-line fees, so price your own lines at checkout.",
    },
    {
      question: "Is Verizon raising prices in January 2027?",
      answer:
        "On 11 older unlimited plans, yes, from the January 7, 2027 bill cycle: $1 a line more on six plans including Get More, Play More and Beyond Unlimited, and $5 more on Get More 3.0 and 4.0, Play More 3.0 and 4.0 and One Unlimited for iPhone. Current Unlimited and Simplicity plans don't change.",
    },
    {
      question: "What do I get for Verizon's price increase?",
      answer:
        "More hotspot data. Plans going up $1 move to 50 GB of high-speed hotspot data, and plans going up $5 move to 100 GB.",
    },
    {
      question: "What are T-Mobile's new plans called?",
      answer:
        "T-Mix: Standard, More and Loaded, on sale since November 2026 at $55, $75 and $95 for one line with AutoPay, plus taxes and fees. A two-line Saver plan is also listed.",
    },
    {
      question: "Which carrier is better for international travel?",
      answer:
        "On middle plans, T-Mobile: T-Mix More includes 5 GB of data in 215+ countries and destinations. Verizon includes data abroad (210+ countries) on Unlimited Ultimate, and Mexico and Canada on every myPlan.",
    },
  ],
  relatedComparisons: [
    { slug: "android-vs-ios", title: "Android vs iOS", category: "technology" },
    { slug: "iphone-17-vs-samsung-s26", title: "iPhone 17 vs Samsung Galaxy S26", category: "technology" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "T-Mobile for one line on the cheapest plan; for four lines, price both at checkout.",
    keyFact: "One line with AutoPay: T-Mobile $55 + $5.49 fee, Verizon $65. Older Verizon plans +$1 or +$5 from Jan 7, 2027.",
  },
  citationStats: {
    sourceCount: 4,
    dataPointCount: 26,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-30",
    sources: [
      { name: "Verizon: price adjustments for older plans", url: VZ_LEGACY },
      { name: "Verizon: myPlan unlimited plans", url: VZ_PLANS },
      { name: "T-Mobile: plans", url: TMO_PLANS },
      { name: "T-Mobile: T-Mix announcement", url: TMO_TMIX },
    ],
  },
  resources: [
    { type: "external", label: "Verizon: price adjustments for older plans", url: VZ_LEGACY, description: "Which older plans rise by $1 or $5 a line from the January 7, 2027 bill cycle." },
    { type: "external", label: "Verizon: myPlan unlimited plans", url: VZ_PLANS, description: "Unlimited Welcome, Plus and Ultimate prices for 1 to 4+ lines with AutoPay, December 2026." },
    { type: "external", label: "T-Mobile: plans", url: TMO_PLANS, description: "T-Mix prices for 1 to 4 lines, AutoPay discount and fees." },
    { type: "external", label: "T-Mobile: T-Mix announcement", url: TMO_TMIX, description: "T-Mix plans and one-line prices with AutoPay, October 26, 2026." },
  ],
  metaTitle: "T-Mobile vs Verizon: Prices After Jan 7, 2027",
});

BUILT.metadata.metaDescription =
  "T-Mobile's cheapest unlimited plan is $55 for one line to Verizon's $65, and both top plans are $95. Older Verizon plans rise from January 7, 2027.";

export const T_MOBILE_VS_VERIZON: EditorialComparison = BUILT;
