import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Surfshark vs Proton VPN, opened 21 December 2026 (VPN pages, batch 1).
 * Official sources, read 18-21 December 2026:
 * - surfshark.com/pricing: Starter $2.09/mo on the 24-month plan, $56.43 for the first
 *   27 months (+3 extra months), 30-day money-back guarantee. VAT may apply.
 * - surfshark.com/servers: 4,500+ servers, 130+ locations, 100 countries.
 * - surfshark.com/free-trial: 7-day free trial on 12- and 24-month plans, payment details
 *   needed, up to 3 devices during the trial; unlimited devices on a paid plan.
 * - surfshark.com/vpn-for-streaming: names Netflix, Prime Video, Disney+, BBC iPlayer,
 *   HBO Max, Hulu and others; "results may vary depending on the platform".
 * - protonvpn.com/pricing: VPN Plus $3.49/mo on 2 years, $83.76 for the first 24 months,
 *   10 devices, 30-day money-back; Free plan 1 device, 10 countries, medium speed.
 * - protonvpn.com/vpn-servers: 20,000+ servers in 149 countries.
 * - protonvpn.com/support/streaming-guide: streaming on all paid plans, not Free.
 * winnerName null. Surfshark is an affiliate partner (deal box); Proton VPN is not.
 */

const PUBLISHED = "2026-12-21T00:00:00Z";
const UPDATED = "2026-12-31T00:00:00Z";

const SURFSHARK_PRICING = "https://surfshark.com/pricing";
const SURFSHARK_SERVERS = "https://surfshark.com/servers";
const SURFSHARK_TRIAL = "https://surfshark.com/free-trial";
const SURFSHARK_STREAMING = "https://surfshark.com/vpn-for-streaming";
const PROTON_PRICING = "https://protonvpn.com/pricing";
const PROTON_SERVERS = "https://protonvpn.com/vpn-servers";
const PROTON_STREAMING = "https://protonvpn.com/support/streaming-guide";
const PROTON_PLANS = "https://protonvpn.com/support/proton-vpn-plans";
const PROTON_AUDIT = "https://protonvpn.com/blog/no-logs-audit";
const SURFSHARK_ABOUT = "https://surfshark.com/about-us";
const SURFSHARK_INCIDENT = "https://surfshark.com/blog/security-update-september-2026-incident-report";
const SURFSHARK_AUDIT = "https://surfshark.com/media/kpmg-audit-report-2026.pdf";

const SHORT_ANSWER =
  "Pick Surfshark for the lowest paid price and unlimited devices: its 2-year Starter plan is $2.09 a month ($56.43 for the first 27 months), and one account covers every device in your home. Pick Proton VPN if you want a free plan or a bigger network: Proton Free costs nothing on 1 device, and VPN Plus is $3.49 a month on 2 years with 20,000+ servers in 149 countries and 10 devices. Both have a 30-day money-back guarantee. Prices as of December 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Surfshark Starter costs $2.09 a month on the 2-year plan, $56.43 for the first 27 months. Proton VPN Plus costs $3.49 a month on 2 years, $83.76 for the first 24 months, then $83.88 a year.
- Surfshark allows unlimited devices at once. Proton VPN Plus allows 10.
- Proton VPN has a free plan: 1 device, a random country out of 10, medium speed, no streaming. Surfshark has a 7-day free trial instead, which needs payment details and covers up to 3 devices.
- Proton VPN lists 20,000+ servers in 149 countries. Surfshark lists 4,500+ servers in 100 countries.
- Both offer a 30-day money-back guarantee on paid plans.

## What each costs

| | Surfshark Starter | Proton VPN Plus |
| --- | --- | --- |
| 2-year plan, per month | $2.09 | $3.49 |
| First payment | $56.43 for 27 months | $83.76 for 24 months |
| Free option | 7-day trial, payment details needed | Free plan, 1 device |
| Money-back guarantee | 30 days | 30 days |

*Table: 2-year plan prices from each company, December 2026. VAT or sales tax may apply.*

Over the first two years, Surfshark costs about $27 less, and its first term runs 3 months longer. Proton VPN Plus then renews at $83.88 a year. Surfshark says a renewal price applies to its plans too, but we found no figure for it on its pricing pages, so look for it at checkout.

## Devices and network

Surfshark has no device limit on a paid plan, so a family can cover phones, laptops and TVs on one account. Proton VPN Plus covers 10 devices at once, enough for most households.

Proton VPN lists 20,000+ servers in 149 countries. Surfshark lists 4,500+ servers in 130+ locations across 100 countries. If you need a specific country, check both server lists before you buy.

## Streaming

Both list Netflix, Disney+, Prime Video, BBC iPlayer and Hulu among the services they support. Proton VPN supports streaming on paid plans only, so the free plan won't help with video. Surfshark notes that streaming services may try to detect VPN traffic and results vary by platform. Proton VPN lists which countries each service works from: Hulu from the US only, BBC iPlayer from the UK only.

## Owners, incidents and audits

Nord Security, which owns NordVPN, and Surfshark merged in 2022. Both say the brands run separately. In September 2026, Surfshark said someone had got into an internal test server that was left open to the internet by mistake. They reached parts of its software, internal settings and some build credentials. Surfshark says no user data was affected. KPMG gave a clean opinion on how Surfshark's no-logs controls were designed and put in place as of October 30, 2026, but didn't test how they work over time.

Securitum reviewed Proton VPN's no-logs policy in 2026 for the fifth year in a row, and Proton publishes the full reports.

## Who should pick which

- **Pick Surfshark if** you want the lowest 2-year price or need more than 10 devices on one account.
- **Pick Proton VPN Free if** you want a VPN for browsing on 1 device and don't stream.
- **Pick Proton VPN Plus if** you want the larger server network and 10 devices are enough.

For Surfshark against the other big names, see [Surfshark vs NordVPN](/compare/nordvpn-vs-surfshark) and [Surfshark vs ExpressVPN](/compare/expressvpn-vs-surfshark).`;

const BUILT = buildEditorialComparison({
  slug: "protonvpn-vs-surfshark",
  title: "Surfshark vs Proton VPN",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Surfshark is the better buy for most households: it costs $2.09 a month on 2 years and covers unlimited devices. Proton VPN is the better pick if you want a free plan for 1 device, or the larger network of 20,000+ servers in 149 countries on VPN Plus at $3.49 a month.\n\nPrices as of December 2026.",
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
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
        "Lowest 2-year price: $2.09 a month",
        "Unlimited devices at once",
        "7-day free trial on 12- and 24-month plans",
      ],
      cons: [
        "No free plan; the trial needs payment details",
        "Smaller network: 4,500+ servers in 100 countries",
        "No clear figure for the renewal price",
      ],
      bestFor: "Households with many devices on a budget",
    },
    {
      id: "protonvpn",
      slug: "protonvpn",
      name: "Proton VPN",
      shortDesc: "VPN with a free plan and 20,000+ servers in 149 countries on VPN Plus.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: [
        "Free plan for 1 device",
        "20,000+ servers in 149 countries",
        "No-logs policy reviewed every year, with full reports published",
      ],
      cons: [
        "VPN Plus costs more: $3.49 a month on 2 years",
        "Free plan picks the country for you, with no streaming",
        "10-device limit",
      ],
      bestFor: "A free VPN, or more countries than Surfshark",
    },
  ],
  keyDifferences: [
    { label: "2-year price", entityAValue: "$2.09 a month ($56.43 for 27 months)", entityBValue: "$3.49 a month ($83.76 for 24 months)", winner: "a" },
    { label: "Devices at once", entityAValue: "Unlimited", entityBValue: "10 on VPN Plus, 1 on Free", winner: "a" },
    { label: "Free option", entityAValue: "7-day trial, payment details needed", entityBValue: "Free plan, 1 device", winner: "b" },
    { label: "Network", entityAValue: "4,500+ servers in 100 countries", entityBValue: "20,000+ servers in 149 countries", winner: "b" },
  ],
  attributes: [
    textAttr("two-year-price", "2-year plan, per month", "Pricing", "surfshark", "protonvpn", "$2.09", "$3.49", "a"),
    textAttr("first-payment", "First payment", "Pricing", "surfshark", "protonvpn", "$56.43 for 27 months", "$83.76 for 24 months", "a"),
    textAttr("free-option", "Free option", "Pricing", "surfshark", "protonvpn", "7-day trial on 12- and 24-month plans", "Free plan: 1 device, 10 countries", "b"),
    textAttr("devices", "Devices at once", "Features", "surfshark", "protonvpn", "Unlimited", "10", "a"),
    textAttr("servers", "Servers", "Network", "surfshark", "protonvpn", "100 countries, 4,500+ servers", "149 countries, 20,000+ servers", "b"),
    textAttr("money-back", "Money-back guarantee", "Pricing", "surfshark", "protonvpn", "30 days", "30 days"),
    textAttr("streaming", "Streaming", "Features", "surfshark", "protonvpn", "All paid plans", "Paid plans only, not Free"),
  ],
  faqs: [
    {
      question: "Is Surfshark cheaper than Proton VPN?",
      answer:
        "Yes. In December 2026, Surfshark Starter costs $2.09 a month on the 2-year plan ($56.43 for the first 27 months), and Proton VPN Plus costs $3.49 a month on 2 years ($83.76 for the first 24 months, then $83.88 a year). Proton VPN also has a free plan for 1 device.",
    },
    {
      question: "How many devices can I use with Surfshark and Proton VPN?",
      answer:
        "Surfshark allows unlimited devices at once on a paid plan, and up to 3 during its free trial. Proton VPN Plus allows 10 devices at once, and Proton Free allows 1.",
    },
    {
      question: "Does Proton VPN's free plan work for Netflix?",
      answer:
        "No. Proton VPN supports streaming on its paid plans only. The free plan covers 1 device at medium speed and picks a random country out of 10 for you.",
    },
    {
      question: "Does Surfshark have a free trial?",
      answer:
        "Yes. Surfshark offers a 7-day free trial on its 12- and 24-month plans. You need to add a payment method, the trial covers up to 3 devices, and the plan renews as paid unless you cancel within the 7 days.",
    },
    {
      question: "Which has more servers, Surfshark or Proton VPN?",
      answer:
        "Proton VPN lists 20,000+ servers in 149 countries. Surfshark lists 4,500+ servers in 130+ locations across 100 countries.",
    },
  ],
  relatedComparisons: [
    { slug: "nordvpn-vs-surfshark", title: "Surfshark vs NordVPN", category: "software" },
    { slug: "expressvpn-vs-surfshark", title: "Surfshark vs ExpressVPN", category: "software" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Surfshark for price and unlimited devices; Proton VPN for a free plan or the larger network.",
    keyFact: "Surfshark is $2.09 a month on 2 years with unlimited devices; Proton VPN Plus is $3.49 with 10 devices.",
  },
  citationStats: {
    sourceCount: 12,
    dataPointCount: 22,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-31",
    sources: [
      { name: "Surfshark: Pricing", url: SURFSHARK_PRICING },
      { name: "Surfshark: Server locations", url: SURFSHARK_SERVERS },
      { name: "Surfshark: Free trial", url: SURFSHARK_TRIAL },
      { name: "Surfshark: VPN for streaming", url: SURFSHARK_STREAMING },
      { name: "Proton VPN: Pricing", url: PROTON_PRICING },
      { name: "Proton VPN: Servers", url: PROTON_SERVERS },
      { name: "Proton VPN: Streaming guide", url: PROTON_STREAMING },
      { name: "Proton VPN Support: Plans explained", url: PROTON_PLANS },
      { name: "Proton VPN: No-logs audits", url: PROTON_AUDIT },
      { name: "Surfshark: About us", url: SURFSHARK_ABOUT },
      { name: "Surfshark: September 2026 incident report", url: SURFSHARK_INCIDENT },
      { name: "KPMG report on Surfshark, November 2026", url: SURFSHARK_AUDIT },
    ],
  },
  resources: [
    { type: "external", label: "Surfshark: Pricing", url: SURFSHARK_PRICING, description: "Starter $2.09 a month on 2 years, $56.43 for the first 27 months." },
    { type: "external", label: "Surfshark: Server locations", url: SURFSHARK_SERVERS, description: "4,500+ servers in 130+ locations across 100 countries." },
    { type: "external", label: "Surfshark: Free trial", url: SURFSHARK_TRIAL, description: "7 days on 12- and 24-month plans, up to 3 devices." },
    { type: "external", label: "Surfshark: VPN for streaming", url: SURFSHARK_STREAMING, description: "Streaming services Surfshark lists, and its note that results vary." },
    { type: "external", label: "Proton VPN: Pricing", url: PROTON_PRICING, description: "VPN Plus $3.49 a month on 2 years; Free plan for 1 device." },
    { type: "external", label: "Proton VPN: Servers", url: PROTON_SERVERS, description: "20,000+ servers in 149 countries." },
    { type: "external", label: "Proton VPN: Streaming guide", url: PROTON_STREAMING, description: "Streaming on paid plans, with the countries each service works from." },
    { type: "external", label: "Proton VPN Support: Plans explained", url: PROTON_PLANS, description: "What Free and VPN Plus include." },
    { type: "external", label: "Proton VPN: No-logs audits", url: PROTON_AUDIT, description: "Yearly reviews by Securitum, 2022 to 2026." },
    { type: "external", label: "Surfshark: About us", url: SURFSHARK_ABOUT, description: "The 2022 merger with Nord Security." },
    { type: "external", label: "Surfshark: September 2026 incident report", url: SURFSHARK_INCIDENT, description: "An internal test server; no user data affected, says Surfshark." },
    { type: "external", label: "KPMG report on Surfshark, November 2026", url: SURFSHARK_AUDIT, description: "No-logs controls as of October 30, 2026." },
  ],
  metaTitle: "Surfshark vs Proton VPN: Price and Free Plan",
});

BUILT.metadata.metaDescription =
  "Surfshark vs Proton VPN, December 2026: $2.09 vs $3.49 a month on 2 years, unlimited vs 10 devices, and Proton's free plan compared.";

export const PROTONVPN_VS_SURFSHARK: EditorialComparison = BUILT;
