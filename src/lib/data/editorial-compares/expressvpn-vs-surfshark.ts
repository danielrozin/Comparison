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
 * - expressvpn.com/vpn-server: 246 server locations in 145 countries (no server count).
 * - expressvpn.com/support/knowledge-hub/stream-content-with-vpn/: apps for Fire TV, Android
 *   TV, Apple TV and Chromecast with Google TV; router app on compatible Asus, Linksys and
 *   Netgear routers; MediaStreamer for devices without VPN apps ("not a VPN"); advises a
 *   server in your current country.
 * - expressvpn.com/support/knowledge-hub/router-faq/, updated 16 September 2026: the router app "no longer
 *   receives security updates based on our published timelines"; Aircove no longer sold; Fortify by GL.iNet.
 * - expressvpn.com/features/vpn-trial: 3-day free trial on iOS and Android when signing up through the app.
 * winnerName null. Surfshark is an affiliate partner (deal box); ExpressVPN is not.
 */

const PUBLISHED = "2026-12-21T00:00:00Z";
const UPDATED = "2026-12-31T00:00:00Z";

const SURFSHARK_PRICING = "https://surfshark.com/pricing";
const SURFSHARK_SERVERS = "https://surfshark.com/servers";
const SURFSHARK_TRIAL = "https://surfshark.com/free-trial";
const EXPRESS_PRICING = "https://www.expressvpn.com/pricing";
const EXPRESS_SERVERS = "https://www.expressvpn.com/vpn-server";
const EXPRESS_STREAMING = "https://www.expressvpn.com/support/knowledge-hub/stream-content-with-vpn/";
const EXPRESS_ROUTER = "https://www.expressvpn.com/support/knowledge-hub/router-faq/";
const EXPRESS_TRIAL = "https://www.expressvpn.com/features/vpn-trial";
const EXPRESS_COMPANY = "https://www.expressvpn.com/llm-info";
const EXPRESS_DNS = "https://www.expressvpn.com/blog/windows-app-dns-requests/";
const EXPRESS_RDP = "https://www.expressvpn.com/news-pr/expressvpn-rdp-leak-fixed";
const SURFSHARK_ROUTER = "https://support.surfshark.com/hc/en-us/articles/360003106093-How-to-set-up-Surfshark-VPN-on-an-AsusWRT-router";
const SURFSHARK_ABOUT = "https://surfshark.com/about-us";
const SURFSHARK_INCIDENT = "https://surfshark.com/blog/security-update-september-2026-incident-report";
const SURFSHARK_AUDIT = "https://surfshark.com/media/kpmg-audit-report-2026.pdf";

const SHORT_ANSWER =
  "Pick Surfshark for price and devices: its 2-year Starter plan is $2.09 a month ($56.43 for the first 27 months) and covers unlimited devices. Pick ExpressVPN if you want more countries, 145 against 100, or a way to stream on devices that can't run VPN apps: its Basic plan is $2.99 a month ($83.72 for the first 28 months) with 10 devices, plus MediaStreamer. Both have a 30-day money-back guarantee. Prices as of December 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Surfshark Starter costs $2.09 a month on 2 years, $56.43 for the first 27 months.
- ExpressVPN Basic costs $2.99 a month on 2 years plus 4 months, $83.72 for the first 28 months, then $99.95 a year.
- Surfshark allows unlimited devices. ExpressVPN allows 10 on Basic, 12 on Advanced and 14 on Express Pro.
- ExpressVPN has MediaStreamer for devices without VPN apps. Its app for Asus, Linksys and Netgear routers no longer gets regular security updates.
- Surfshark has a 7-day free trial on 12- and 24-month plans. ExpressVPN has a 3-day trial if you sign up in its iPhone or Android app. Both offer a 30-day money-back guarantee on their websites.

## What each costs

| | Surfshark Starter | ExpressVPN Basic |
| --- | --- | --- |
| 2-year plan, per month | $2.09 | $2.99 |
| First payment | $56.43 for 27 months | $83.72 for 28 months |
| Devices at once | Unlimited | 10 |
| Free option | 7-day trial, payment details needed | 3-day trial in the iPhone or Android app |

*Table: 2-year plan prices from each company, December 2026. Tax may apply.*

ExpressVPN's Advanced plan is $4.49 a month with 12 devices, Express Pro is $7.49 with 14, and VIP is $8.49, also with 14. After the first term, Basic renews at $99.95 a year. Surfshark says a renewal price applies to its plans too, but we found no figure for it on its pricing pages, so look for it at checkout.

## Devices and network

Surfshark has no device limit on a paid plan. ExpressVPN's limit depends on the plan: 10 on Basic, 12 on Advanced, and 14 on Express Pro and VIP.

ExpressVPN lists 246 server locations in 145 countries and doesn't publish a server count. Surfshark lists 4,500+ servers in 130+ locations across 100 countries.

## Streaming

Both have apps for Fire TV, Apple TV and Android TV. For devices that can't run a VPN, ExpressVPN offers MediaStreamer, which it says is not a VPN and doesn't give a VPN's privacy. ExpressVPN advises connecting to a server in the country you are in.

## On your router

A VPN on the router also covers devices without an app of their own. ExpressVPN's app for some Asus, Linksys and Netgear routers can still be installed, but ExpressVPN says it no longer gets security updates on its usual schedule. Its own Aircove routers are no longer sold. ExpressVPN now points to Fortify, a router from GL.iNet with ExpressVPN built in. Surfshark has no router app that we could find. It publishes guides for setting it up by hand, for example on Asus routers.

## Owners, incidents and audits

Nord Security, which owns NordVPN, and Surfshark merged in 2022. Both say the brands run separately. In September 2026, Surfshark said someone had got into an internal test server that was left open to the internet by mistake. They reached parts of its software, internal settings and some build credentials. Surfshark says no user data was affected. KPMG gave a clean opinion on how Surfshark's no-logs controls were designed and put in place as of October 30, 2026, but didn't test how they work over time.

ExpressVPN belongs to Kape Technologies, a group of privacy and security brands. KPMG finished its third audit of ExpressVPN's no-logs policy in June 2025. In April 2024, ExpressVPN said it had fixed a fault in version 12 of its Windows app. With one split tunneling setting on, some lookups of website names went to another company's server, usually the user's internet provider. ExpressVPN believes fewer than 1% of that app's users were affected. In April 2025 it fixed another fault in the Windows app, which could send remote desktop traffic outside the VPN and reveal the user's real IP address. ExpressVPN says browsing activity and encryption were not affected.

## Who should pick which

- **Pick Surfshark if** you want the lowest 2-year price or have more than 10 devices.
- **Pick ExpressVPN if** you need a country Surfshark doesn't cover, want a router with the VPN built in, or need MediaStreamer for a device with no VPN app.

For Surfshark against the other big names, see [Surfshark vs NordVPN](/compare/nordvpn-vs-surfshark) and [Surfshark vs Proton VPN](/compare/protonvpn-vs-surfshark).`;

const BUILT = buildEditorialComparison({
  slug: "expressvpn-vs-surfshark",
  title: "Surfshark vs ExpressVPN",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Surfshark is the better value: $2.09 a month on 2 years with unlimited devices, against ExpressVPN Basic at $2.99 with 10. ExpressVPN is worth the extra if you need one of its 145 countries, against Surfshark's 100, or MediaStreamer for a device that can't run VPN apps.\n\nPrices as of December 2026.",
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
        "Lower 2-year price: $2.09 a month",
        "Unlimited devices at once",
        "7-day free trial on 12- and 24-month plans",
      ],
      cons: [
        "Trial needs payment details and covers 3 devices",
        "Router setup is by hand",
      "No clear figure for the renewal price",
        "100 countries, against ExpressVPN's 145",
      ],
      bestFor: "Households with many devices on a budget",
    },
    {
      id: "expressvpn",
      slug: "expressvpn",
      name: "ExpressVPN",
      shortDesc: "VPN with 246 locations in 145 countries, and MediaStreamer for devices without VPN apps.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: [
        "Works with Fortify, a router with ExpressVPN built in",
        "MediaStreamer for devices without VPN apps",
        "246 locations in 145 countries",
      ],
      cons: [
        "Basic costs $2.99 a month on 2 years",
        "Router app no longer gets regular security updates",
        "Renews at $99.95 a year",
      ],
      bestFor: "More countries, and devices that can't run a VPN app",
    },
  ],
  keyDifferences: [
    { label: "2-year price", entityAValue: "$2.09 a month ($56.43 for 27 months)", entityBValue: "$2.99 a month ($83.72 for 28 months)", winner: "a" },
    { label: "Devices at once", entityAValue: "Unlimited", entityBValue: "10 on Basic, 12 on Advanced, 14 on Express Pro", winner: "a" },
    { label: "On a router", entityAValue: "Set up by hand, with Surfshark's guides", entityBValue: "Router with ExpressVPN built in (Fortify); the older router app no longer gets regular security updates", winner: "tie" },
    { label: "Countries", entityAValue: "100", entityBValue: "145", winner: "b" },
  ],
  attributes: [
    textAttr("two-year-price", "2-year plan, per month", "Pricing", "surfshark", "expressvpn", "$2.09", "$2.99", "a"),
    textAttr("first-payment", "First payment", "Pricing", "surfshark", "expressvpn", "$56.43 for 27 months", "$83.72 for 28 months", "a"),
    textAttr("devices", "Devices at once", "Features", "surfshark", "expressvpn", "Unlimited", "10, 12 or 14 by plan", "a"),
    textAttr("network", "Network", "Network", "surfshark", "expressvpn", "4,500+ servers in 100 countries", "246 locations in 145 countries"),
    textAttr("free-option", "Free option", "Pricing", "surfshark", "expressvpn", "7-day trial", "3-day trial in the phone apps", "a"),
    textAttr("money-back", "Money-back guarantee", "Pricing", "surfshark", "expressvpn", "30 days", "30 days for new users"),
    textAttr("router", "On a router", "Features", "surfshark", "expressvpn", "Set up by hand", "Router with it built in, sold by GL.iNet"),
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
        "Yes, both. ExpressVPN works with Fortify, a router from GL.iNet that has it built in. Its older app for some Asus, Linksys and Netgear routers can still be installed, but no longer gets regular security updates. Surfshark has guides for setting it up by hand, for example on Asus routers.",
    },
    {
      question: "Does Surfshark or ExpressVPN have a free trial?",
      answer:
        "Surfshark offers a 7-day free trial on its 12- and 24-month plans, with a payment method on file and up to 3 devices. ExpressVPN offers 3 days free if you sign up in its iPhone or Android app, with a payment method in the App Store or Google Play. On its website it offers new users a 30-day money-back guarantee instead.",
    },
    {
      question: "Which VPN covers more countries?",
      answer:
        "ExpressVPN lists 246 server locations in 145 countries. Surfshark lists 4,500+ servers in 130+ locations across 100 countries.",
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
    winnerReason: "Surfshark for price and unlimited devices; ExpressVPN for more countries and MediaStreamer.",
    keyFact: "Surfshark is $2.09 a month on 2 years with unlimited devices; ExpressVPN Basic is $2.99 with 10.",
  },
  citationStats: {
    sourceCount: 15,
    dataPointCount: 20,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-31",
    sources: [
      { name: "Surfshark: Pricing", url: SURFSHARK_PRICING },
      { name: "Surfshark: Server locations", url: SURFSHARK_SERVERS },
      { name: "Surfshark: Free trial", url: SURFSHARK_TRIAL },
      { name: "ExpressVPN: Pricing", url: EXPRESS_PRICING },
      { name: "ExpressVPN: Server locations", url: EXPRESS_SERVERS },
      { name: "ExpressVPN: How to stream content", url: EXPRESS_STREAMING },
      { name: "ExpressVPN: Router questions", url: EXPRESS_ROUTER },
      { name: "ExpressVPN: VPN trial", url: EXPRESS_TRIAL },
      { name: "ExpressVPN: Company facts", url: EXPRESS_COMPANY },
      { name: "ExpressVPN: DNS requests in the Windows app", url: EXPRESS_DNS },
      { name: "ExpressVPN: Remote desktop leak fixed", url: EXPRESS_RDP },
      { name: "Surfshark Support: Set up on an Asus router", url: SURFSHARK_ROUTER },
      { name: "Surfshark: About us", url: SURFSHARK_ABOUT },
      { name: "Surfshark: September 2026 incident report", url: SURFSHARK_INCIDENT },
      { name: "KPMG report on Surfshark, November 2026", url: SURFSHARK_AUDIT },
    ],
  },
  resources: [
    { type: "external", label: "Surfshark: Pricing", url: SURFSHARK_PRICING, description: "Starter $2.09 a month on 2 years, $56.43 for the first 27 months." },
    { type: "external", label: "Surfshark: Server locations", url: SURFSHARK_SERVERS, description: "4,500+ servers in 130+ locations across 100 countries." },
    { type: "external", label: "Surfshark: Free trial", url: SURFSHARK_TRIAL, description: "7 days on 12- and 24-month plans, up to 3 devices." },
    { type: "external", label: "ExpressVPN: Pricing", url: EXPRESS_PRICING, description: "Basic $2.99, Advanced $4.49, Express Pro $7.49 a month on 2 years plus 4 months." },
    { type: "external", label: "ExpressVPN: Server locations", url: EXPRESS_SERVERS, description: "246 server locations in 145 countries." },
    { type: "external", label: "ExpressVPN: How to stream content", url: EXPRESS_STREAMING, description: "Streaming apps and MediaStreamer." },
    { type: "external", label: "ExpressVPN: Router questions", url: EXPRESS_ROUTER, description: "Security updates for the router app, Aircove and Fortify." },
    { type: "external", label: "ExpressVPN: VPN trial", url: EXPRESS_TRIAL, description: "3 days free in the iPhone and Android apps." },
    { type: "external", label: "ExpressVPN: Company facts", url: EXPRESS_COMPANY, description: "Owner and audits." },
    { type: "external", label: "ExpressVPN: DNS requests in the Windows app", url: EXPRESS_DNS, description: "Which lookups left the VPN, for whom, and the fix." },
    { type: "external", label: "ExpressVPN: Remote desktop leak fixed", url: EXPRESS_RDP, description: "The 2025 fault in the Windows app and its fix." },
    { type: "external", label: "Surfshark Support: Set up on an Asus router", url: SURFSHARK_ROUTER, description: "Setup by hand." },
    { type: "external", label: "Surfshark: About us", url: SURFSHARK_ABOUT, description: "The 2022 merger with Nord Security." },
    { type: "external", label: "Surfshark: September 2026 incident report", url: SURFSHARK_INCIDENT, description: "An internal test server; no user data affected, says Surfshark." },
    { type: "external", label: "KPMG report on Surfshark, November 2026", url: SURFSHARK_AUDIT, description: "No-logs controls as of October 30, 2026." },
  ],
  metaTitle: "Surfshark vs ExpressVPN: Price and Devices",
});

BUILT.metadata.metaDescription =
  "Surfshark vs ExpressVPN, December 2026: $2.09 vs $2.99 a month on 2 years, unlimited vs 10 devices, 100 vs 145 countries, trials and routers.";

export const EXPRESSVPN_VS_SURFSHARK: EditorialComparison = BUILT;
