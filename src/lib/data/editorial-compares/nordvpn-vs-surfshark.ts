import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Surfshark vs NordVPN, rebuilt 21 December 2026 (VPN pages, batch 1). Replaces the
 * stored page and its December fact fixes (server counts, 2-year prices, device limit).
 * Official sources, read 18-21 December 2026:
 * - surfshark.com/pricing: Starter $2.09/mo on the 24-month plan, $56.43 for the first
 *   27 months (+3 extra months), 30-day money-back guarantee.
 * - surfshark.com/servers: 4,500+ servers, 130+ locations, 100 countries.
 * - surfshark.com/free-trial: 7-day free trial on 12- and 24-month plans, payment details
 *   needed, up to 3 devices during the trial; unlimited devices on a paid plan.
 * - nordvpn.com/pricing: Basic $2.99/mo on 2 years, $80.73 for the first 27 months;
 *   1-year Basic $4.99/mo, $74.85 for the first 15 months; monthly Basic $14.99;
 *   Basic renews at $139.08 a year; 30-day money-back guarantee.
 * - nordvpn.com/servers: 6,823 servers covering 150 countries.
 * - nordvpn.com/streaming: 10 devices; SmartPlay; apps for Fire TV, Apple TV, Google TV;
 *   "Disney+, Hulu, or Netflix may limit VPN connections".
 * winnerName null. Both brands are affiliate partners (deal box under the verdict).
 */

const PUBLISHED = "2026-12-21T00:00:00Z";

const SURFSHARK_PRICING = "https://surfshark.com/pricing";
const SURFSHARK_SERVERS = "https://surfshark.com/servers";
const SURFSHARK_TRIAL = "https://surfshark.com/free-trial";
const NORD_PRICING = "https://nordvpn.com/pricing/";
const NORD_SERVERS = "https://nordvpn.com/servers/";
const NORD_STREAMING = "https://nordvpn.com/streaming/";

const SHORT_ANSWER =
  "Pick Surfshark for the lower price and unlimited devices: its 2-year Starter plan is $2.09 a month ($56.43 for the first 27 months). Pick NordVPN for the bigger network: 6,823 servers in 150 countries, against Surfshark's 4,500+ in 100, with Basic at $2.99 a month on 2 years ($80.73 for 27 months) and 10 devices. Both have a 30-day money-back guarantee, and Surfshark also has a 7-day free trial. Prices as of December 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Surfshark Starter costs $2.09 a month on 2 years, $56.43 for the first 27 months.
- NordVPN Basic costs $2.99 a month on 2 years, $80.73 for the first 27 months, then $139.08 a year.
- Surfshark allows unlimited devices at once. NordVPN allows 10.
- NordVPN lists 6,823 servers in 150 countries. Surfshark lists 4,500+ servers in 100 countries.
- Surfshark has a 7-day free trial on 12- and 24-month plans. Both have a 30-day money-back guarantee.

## What each costs

| | Surfshark Starter | NordVPN Basic |
| --- | --- | --- |
| 2-year plan, per month | $2.09 | $2.99 |
| First payment, 2-year plan | $56.43 for 27 months | $80.73 for 27 months |
| 1-year plan, per month | Not listed | $4.99 ($74.85 for 15 months) |
| Month to month | Not listed | $14.99 |
| Devices at once | Unlimited | 10 |

*Table: plan prices from each company, December 2026. Tax may apply.*

On the 2-year plan, Surfshark costs about $24 less for the same 27 months. NordVPN Basic renews at $139.08 a year after the first term.

## Devices and network

Surfshark has no device limit on a paid plan, which suits a family with many phones, laptops and TVs. NordVPN covers 10 devices at once on every plan.

NordVPN has the larger network: 6,823 servers covering 150 countries. Surfshark lists 4,500+ servers in 130+ locations across 100 countries. If you need a server in a smaller country, check both lists first.

## Streaming

Both have apps for Fire TV, Apple TV and Android or Google TV, and both name Netflix, Disney+ and Hulu among the services people use them with. NordVPN adds SmartPlay for streaming while you travel. Both companies say streaming services may limit or detect VPN connections, so results vary by service and server.

## Free trial and refunds

Surfshark offers a 7-day free trial on its 12- and 24-month plans. You add a payment method, you can use up to 3 devices during the trial, and you are not charged if you cancel within the 7 days. NordVPN has no free trial in its pricing; both offer a 30-day money-back guarantee.

## Who should pick which

- **Pick Surfshark if** you want the lowest 2-year price, more than 10 devices, or a free trial before you pay.
- **Pick NordVPN if** you want the largest choice of servers and countries, and 10 devices are enough.

See also [Surfshark vs Proton VPN](/compare/protonvpn-vs-surfshark), [Surfshark vs ExpressVPN](/compare/expressvpn-vs-surfshark) and [Mullvad vs NordVPN](/compare/mullvad-vs-nordvpn).`;

const BUILT = buildEditorialComparison({
  slug: "nordvpn-vs-surfshark",
  title: "Surfshark vs NordVPN",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Surfshark is the better value: $2.09 a month on 2 years with unlimited devices and a 7-day free trial. NordVPN is the better pick if the size of the network matters most, with 6,823 servers in 150 countries and 10 devices for $2.99 a month on 2 years.\n\nPrices as of December 2026.",
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: PUBLISHED,
  entities: [
    {
      id: "surfshark",
      slug: "surfshark",
      name: "Surfshark",
      shortDesc: "VPN with unlimited devices, from $2.09 a month on the 2-year Starter plan.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: [
        "Lower 2-year price: $2.09 a month",
        "Unlimited devices at once",
        "7-day free trial on 12- and 24-month plans",
      ],
      cons: [
        "Smaller network: 4,500+ servers in 100 countries",
        "Trial needs payment details and covers 3 devices",
        "Only 2-year prices listed up front",
      ],
      bestFor: "Households with many devices on a budget",
    },
    {
      id: "nordvpn",
      slug: "nordvpn",
      name: "NordVPN",
      shortDesc: "VPN with 6,823 servers in 150 countries, from $2.99 a month on 2 years.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: [
        "Larger network: 6,823 servers in 150 countries",
        "SmartPlay for streaming while you travel",
        "1-year and monthly plans listed",
      ],
      cons: [
        "10-device limit",
        "Costs more: $2.99 a month on 2 years",
        "Basic renews at $139.08 a year",
      ],
      bestFor: "The widest choice of servers and countries",
    },
  ],
  keyDifferences: [
    { label: "2-year price", entityAValue: "$2.09 a month ($56.43 for 27 months)", entityBValue: "$2.99 a month ($80.73 for 27 months)", winner: "a" },
    { label: "Devices at once", entityAValue: "Unlimited", entityBValue: "10", winner: "a" },
    { label: "Network", entityAValue: "4,500+ servers in 100 countries", entityBValue: "6,823 servers in 150 countries", winner: "b" },
    { label: "Free trial", entityAValue: "7 days on 12- and 24-month plans", entityBValue: "None; 30-day money-back", winner: "a" },
  ],
  attributes: [
    textAttr("two-year-price", "2-year plan, per month", "Pricing", "surfshark", "nordvpn", "$2.09", "$2.99", "a"),
    textAttr("first-payment", "First payment, 2-year plan", "Pricing", "surfshark", "nordvpn", "$56.43 for 27 months", "$80.73 for 27 months", "a"),
    textAttr("devices", "Devices at once", "Features", "surfshark", "nordvpn", "Unlimited", "10", "a"),
    textAttr("servers", "Servers", "Network", "surfshark", "nordvpn", "4,500+ in 100 countries", "6,823 in 150 countries", "b"),
    textAttr("free-trial", "Free trial", "Pricing", "surfshark", "nordvpn", "7 days, up to 3 devices", "None", "a"),
    textAttr("money-back", "Money-back guarantee", "Pricing", "surfshark", "nordvpn", "30 days", "30 days"),
    textAttr("renewal", "Renewal after first term", "Pricing", "surfshark", "nordvpn", "Not listed up front", "Basic $139.08 a year"),
  ],
  faqs: [
    {
      question: "Is Surfshark cheaper than NordVPN?",
      answer:
        "Yes. In December 2026, Surfshark Starter costs $2.09 a month on the 2-year plan ($56.43 for the first 27 months), and NordVPN Basic costs $2.99 a month ($80.73 for the first 27 months). NordVPN Basic then renews at $139.08 a year.",
    },
    {
      question: "How many devices can I use with Surfshark and NordVPN?",
      answer:
        "Surfshark allows unlimited devices at once on a paid plan. NordVPN allows 10 devices at once on every plan.",
    },
    {
      question: "Which has more servers, Surfshark or NordVPN?",
      answer:
        "NordVPN lists 6,823 servers covering 150 countries. Surfshark lists 4,500+ servers in 130+ locations across 100 countries.",
    },
    {
      question: "Does Surfshark or NordVPN have a free trial?",
      answer:
        "Surfshark offers a 7-day free trial on its 12- and 24-month plans, with a payment method on file and up to 3 devices. NordVPN has no free trial in its pricing; both offer a 30-day money-back guarantee.",
    },
    {
      question: "Do Surfshark and NordVPN work with Netflix?",
      answer:
        "Both name Netflix, Disney+ and Hulu among the services people use them with, and both have apps for Fire TV and Apple TV. Both companies also say streaming services may limit or detect VPN connections, so results can vary by service and server.",
    },
  ],
  relatedComparisons: [
    { slug: "protonvpn-vs-surfshark", title: "Surfshark vs Proton VPN", category: "software" },
    { slug: "expressvpn-vs-surfshark", title: "Surfshark vs ExpressVPN", category: "software" },
    { slug: "mullvad-vs-nordvpn", title: "Mullvad VPN vs NordVPN", category: "software" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Surfshark for price, unlimited devices and a free trial; NordVPN for the larger network.",
    keyFact: "Surfshark is $2.09 a month on 2 years with unlimited devices; NordVPN Basic is $2.99 with 10.",
  },
  citationStats: {
    sourceCount: 6,
    dataPointCount: 22,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-21",
    sources: [
      { name: "Surfshark: Pricing", url: SURFSHARK_PRICING },
      { name: "Surfshark: Server locations", url: SURFSHARK_SERVERS },
      { name: "Surfshark: Free trial", url: SURFSHARK_TRIAL },
      { name: "NordVPN: Pricing", url: NORD_PRICING },
      { name: "NordVPN: Servers", url: NORD_SERVERS },
      { name: "NordVPN: VPN for streaming", url: NORD_STREAMING },
    ],
  },
  resources: [
    { type: "external", label: "Surfshark: Pricing", url: SURFSHARK_PRICING, description: "Starter $2.09 a month on 2 years, $56.43 for the first 27 months." },
    { type: "external", label: "Surfshark: Server locations", url: SURFSHARK_SERVERS, description: "4,500+ servers in 130+ locations across 100 countries." },
    { type: "external", label: "Surfshark: Free trial", url: SURFSHARK_TRIAL, description: "7 days on 12- and 24-month plans, up to 3 devices." },
    { type: "external", label: "NordVPN: Pricing", url: NORD_PRICING, description: "Basic $2.99 a month on 2 years, $4.99 on 1 year, $14.99 monthly." },
    { type: "external", label: "NordVPN: Servers", url: NORD_SERVERS, description: "6,823 servers covering 150 countries." },
    { type: "external", label: "NordVPN: VPN for streaming", url: NORD_STREAMING, description: "10 devices, SmartPlay and streaming device apps." },
  ],
  metaTitle: "Surfshark vs NordVPN: Price, Devices, Servers",
});

BUILT.metadata.metaDescription =
  "Surfshark vs NordVPN, December 2026: $2.09 vs $2.99 a month on 2 years, unlimited vs 10 devices, and 4,500+ vs 6,823 servers compared.";

export const NORDVPN_VS_SURFSHARK: EditorialComparison = BUILT;
