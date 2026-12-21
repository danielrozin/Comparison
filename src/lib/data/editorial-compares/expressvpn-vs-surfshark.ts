import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Surfshark vs ExpressVPN, opened 21 December 2026 (VPN pages, batch 1).
 * Official sources, read 18-21 December 2026:
 * - surfshark.com/pricing: Starter $2.09/mo on the 24-month plan, $56.43 for the first
 *   27 months (+3 extra months), 30-day money-back guarantee.
 * - surfshark.com/servers: 4,500+ servers, 130+ locations, 100 countries.
 * - surfshark.com/free-trial: 7-day free trial on 12- and 24-month plans, payment details
 *   needed, up to 3 devices during the trial; unlimited devices on a paid plan.
 * - expressvpn.com/pricing: 2-year plans plus 4 months. Basic $2.99/mo, $83.72 for the first
 *   28 months, renews at $99.95 a year, 10 devices; Advanced $4.49/mo, 12 devices;
 *   Express Pro $7.49/mo, 14 devices. 30-day money-back guarantee for new users.
 * - expressvpn.com/vpn-server: 227 server locations in 126 countries (no server count).
 * - expressvpn.com/support/knowledge-hub/stream-content-with-vpn/: apps for Fire TV, Android
 *   TV, Apple TV and Chromecast with Google TV; router app on compatible Asus, Linksys and
 *   Netgear routers; MediaStreamer for devices without VPN apps ("not a VPN"); advises a
 *   server in your current country.
 * winnerName null. Surfshark is an affiliate partner (deal box); ExpressVPN is not.
 */

const PUBLISHED = "2026-12-21T00:00:00Z";

const SURFSHARK_PRICING = "https://surfshark.com/pricing";
const SURFSHARK_SERVERS = "https://surfshark.com/servers";
const SURFSHARK_TRIAL = "https://surfshark.com/free-trial";
const EXPRESS_PRICING = "https://www.expressvpn.com/pricing";
const EXPRESS_SERVERS = "https://www.expressvpn.com/vpn-server";
const EXPRESS_STREAMING = "https://www.expressvpn.com/support/knowledge-hub/stream-content-with-vpn/";

const SHORT_ANSWER =
  "Pick Surfshark for price and devices: its 2-year Starter plan is $2.09 a month ($56.43 for the first 27 months) and covers unlimited devices. Pick ExpressVPN if you want a VPN on your router or a way to stream on devices that can't run VPN apps: its Basic plan is $2.99 a month ($83.72 for the first 28 months) with 10 devices, plus a router app and MediaStreamer. Both have a 30-day money-back guarantee. Prices as of December 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Surfshark Starter costs $2.09 a month on 2 years, $56.43 for the first 27 months.
- ExpressVPN Basic costs $2.99 a month on 2 years plus 4 months, $83.72 for the first 28 months, then $99.95 a year.
- Surfshark allows unlimited devices. ExpressVPN allows 10 on Basic, 12 on Advanced and 14 on Express Pro.
- ExpressVPN has a router app for compatible Asus, Linksys and Netgear routers, and MediaStreamer for devices without VPN apps.
- Surfshark has a 7-day free trial on 12- and 24-month plans; ExpressVPN offers a 30-day money-back guarantee for new users.

## What each costs

| | Surfshark Starter | ExpressVPN Basic |
| --- | --- | --- |
| 2-year plan, per month | $2.09 | $2.99 |
| First payment | $56.43 for 27 months | $83.72 for 28 months |
| Devices at once | Unlimited | 10 |
| Free option | 7-day trial, payment details needed | None; 30-day money-back |

*Table: 2-year plan prices from each company, December 2026. Tax may apply.*

ExpressVPN's Advanced plan is $4.49 a month with 12 devices, and Express Pro is $7.49 a month with 14.

## Devices and network

Surfshark has no device limit on a paid plan. ExpressVPN's limit depends on the plan: 10, 12 or 14 devices.

ExpressVPN lists 227 server locations in 126 countries and doesn't publish a server count. Surfshark lists 4,500+ servers in 130+ locations across 100 countries.

## Streaming

Both have apps for Fire TV, Apple TV and Android TV. ExpressVPN also has a router app, so a smart TV or console behind the router is covered without its own app. For devices that can't run a VPN, ExpressVPN offers MediaStreamer, which it says is not a VPN and doesn't give a VPN's privacy. ExpressVPN advises connecting to a server in the country you are in.

## Who should pick which

- **Pick Surfshark if** you want the lowest 2-year price or have more than 10 devices.
- **Pick ExpressVPN if** you want a VPN on a compatible router, or need MediaStreamer for a device with no VPN app.

For Surfshark against the other big names, see [Surfshark vs NordVPN](/compare/nordvpn-vs-surfshark) and [Surfshark vs Proton VPN](/compare/protonvpn-vs-surfshark).`;

const BUILT = buildEditorialComparison({
  slug: "expressvpn-vs-surfshark",
  title: "Surfshark vs ExpressVPN",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Surfshark is the better value: $2.09 a month on 2 years with unlimited devices, against ExpressVPN Basic at $2.99 with 10. ExpressVPN is worth the extra if you want a VPN running on a compatible router, or MediaStreamer for a device that can't run VPN apps.\n\nPrices as of December 2026.",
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
        "Trial needs payment details and covers 3 devices",
        "No router app",
        "100 countries, against ExpressVPN's 126",
      ],
      bestFor: "Households with many devices on a budget",
    },
    {
      id: "expressvpn",
      slug: "expressvpn",
      name: "ExpressVPN",
      shortDesc: "VPN with 227 locations in 126 countries, a router app and MediaStreamer.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: [
        "Router app for Asus, Linksys and Netgear routers",
        "MediaStreamer for devices without VPN apps",
        "227 locations in 126 countries",
      ],
      cons: [
        "Basic costs $2.99 a month on 2 years",
        "10 devices on Basic",
        "Renews at $99.95 a year",
      ],
      bestFor: "Covering a whole home through the router",
    },
  ],
  keyDifferences: [
    { label: "2-year price", entityAValue: "$2.09 a month ($56.43 for 27 months)", entityBValue: "$2.99 a month ($83.72 for 28 months)", winner: "a" },
    { label: "Devices at once", entityAValue: "Unlimited", entityBValue: "10 on Basic, 12 on Advanced, 14 on Express Pro", winner: "a" },
    { label: "Router app", entityAValue: "No", entityBValue: "Yes, on compatible Asus, Linksys and Netgear routers", winner: "b" },
    { label: "Countries", entityAValue: "100", entityBValue: "126", winner: "b" },
  ],
  attributes: [
    textAttr("two-year-price", "2-year plan, per month", "Pricing", "surfshark", "expressvpn", "$2.09", "$2.99", "a"),
    textAttr("first-payment", "First payment", "Pricing", "surfshark", "expressvpn", "$56.43 for 27 months", "$83.72 for 28 months", "a"),
    textAttr("devices", "Devices at once", "Features", "surfshark", "expressvpn", "Unlimited", "10, 12 or 14 by plan", "a"),
    textAttr("network", "Network", "Network", "surfshark", "expressvpn", "4,500+ servers in 100 countries", "227 locations in 126 countries"),
    textAttr("free-option", "Free option", "Pricing", "surfshark", "expressvpn", "7-day trial", "None", "a"),
    textAttr("money-back", "Money-back guarantee", "Pricing", "surfshark", "expressvpn", "30 days", "30 days for new users"),
    textAttr("router", "Router app", "Features", "surfshark", "expressvpn", "No", "Asus, Linksys, Netgear", "b"),
  ],
  faqs: [
    {
      question: "Is Surfshark cheaper than ExpressVPN?",
      answer:
        "Yes. In December 2026, Surfshark Starter costs $2.09 a month on the 2-year plan ($56.43 for the first 27 months). ExpressVPN Basic costs $2.99 a month on 2 years plus 4 months ($83.72 for the first 28 months), then $99.95 a year.",
    },
    {
      question: "How many devices can I use with Surfshark and ExpressVPN?",
      answer:
        "Surfshark allows unlimited devices at once on a paid plan. ExpressVPN allows 10 on Basic, 12 on Advanced and 14 on Express Pro.",
    },
    {
      question: "Can I put ExpressVPN or Surfshark on my router?",
      answer:
        "ExpressVPN has a router app for compatible Asus, Linksys and Netgear routers, which covers every device on your network. Surfshark has apps for phones, computers and streaming devices.",
    },
    {
      question: "Does Surfshark or ExpressVPN have a free trial?",
      answer:
        "Surfshark offers a 7-day free trial on its 12- and 24-month plans, with a payment method on file and up to 3 devices. ExpressVPN offers a 30-day money-back guarantee for new users.",
    },
    {
      question: "Which VPN covers more countries?",
      answer:
        "ExpressVPN lists 227 server locations in 126 countries. Surfshark lists 4,500+ servers in 130+ locations across 100 countries.",
    },
  ],
  relatedComparisons: [
    { slug: "nordvpn-vs-surfshark", title: "Surfshark vs NordVPN", category: "software" },
    { slug: "protonvpn-vs-surfshark", title: "Surfshark vs Proton VPN", category: "software" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Surfshark for price and unlimited devices; ExpressVPN for a router app and MediaStreamer.",
    keyFact: "Surfshark is $2.09 a month on 2 years with unlimited devices; ExpressVPN Basic is $2.99 with 10.",
  },
  citationStats: {
    sourceCount: 6,
    dataPointCount: 20,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-21",
    sources: [
      { name: "Surfshark: Pricing", url: SURFSHARK_PRICING },
      { name: "Surfshark: Server locations", url: SURFSHARK_SERVERS },
      { name: "Surfshark: Free trial", url: SURFSHARK_TRIAL },
      { name: "ExpressVPN: Pricing", url: EXPRESS_PRICING },
      { name: "ExpressVPN: Server locations", url: EXPRESS_SERVERS },
      { name: "ExpressVPN: How to stream content", url: EXPRESS_STREAMING },
    ],
  },
  resources: [
    { type: "external", label: "Surfshark: Pricing", url: SURFSHARK_PRICING, description: "Starter $2.09 a month on 2 years, $56.43 for the first 27 months." },
    { type: "external", label: "Surfshark: Server locations", url: SURFSHARK_SERVERS, description: "4,500+ servers in 130+ locations across 100 countries." },
    { type: "external", label: "Surfshark: Free trial", url: SURFSHARK_TRIAL, description: "7 days on 12- and 24-month plans, up to 3 devices." },
    { type: "external", label: "ExpressVPN: Pricing", url: EXPRESS_PRICING, description: "Basic $2.99, Advanced $4.49, Express Pro $7.49 a month on 2 years plus 4 months." },
    { type: "external", label: "ExpressVPN: Server locations", url: EXPRESS_SERVERS, description: "227 server locations in 126 countries." },
    { type: "external", label: "ExpressVPN: How to stream content", url: EXPRESS_STREAMING, description: "Streaming apps, router app and MediaStreamer." },
  ],
  metaTitle: "Surfshark vs ExpressVPN: Price, Devices, Routers",
});

BUILT.metadata.metaDescription =
  "Surfshark vs ExpressVPN, December 2026: $2.09 vs $2.99 a month on 2 years, unlimited vs 10 devices, and ExpressVPN's router app compared.";

export const EXPRESSVPN_VS_SURFSHARK: EditorialComparison = BUILT;
