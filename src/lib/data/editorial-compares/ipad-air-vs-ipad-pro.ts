import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * iPad Air vs iPad Pro, refresh of the live page on 26 December 2026 (daily build 7).
 * The repo copy replaces the DB row, which named the iPad Air's chip as both M4 and M2 and the iPad Pro's
 * as both M5 and M4, and gave the Pro's starting price as both $999 and $1,099 (Apple's is $1,199 now).
 * Demand: "ipad air vs ipad pro" 8,100 and "ipad pro vs ipad air" 6,600 US searches a month, KD 28-36
 * (Semrush, December 2026).
 * Original publish date kept from the live page's metadata; only updatedAt moves.
 * Sources, read 24-26 December 2026:
 * - apple.com/shop/buy-ipad: iPad Pro from $1,199, iPad Air from $749, iPad from $449, iPad mini from $699.
 * - apple.com/shop/buy-ipad/ipad-air: 128GB $749, 256GB $849 (Wi-Fi), cellular $150 more.
 * - apple.com/shop/buy-ipad/ipad-pro: base 256GB, 12GB memory, M5, $1,199; 1TB and 2TB have 16GB.
 * - apple.com/ipad-air/specs: M4 (8-core CPU, 9-core GPU, 12GB), 11- and 13-inch Liquid Retina, 500 and
 *   600 nits, Touch ID, Apple Pencil Pro, USB-C at 10Gb/s, Wi-Fi 7, C1X 5G, 464 g and 616 g.
 * - apple.com/ipad-pro/specs: M5, Ultra Retina XDR tandem OLED, ProMotion 10-120Hz, 1000 nits SDR,
 *   1600 nits peak HDR, nano-texture on 1TB and 2TB, Face ID, LiDAR, Thunderbolt / USB 4 at 40Gb/s,
 *   5.3 mm and 5.1 mm thick, 444 g and 579 g; 11-inch 256GB is $1,199 (lease footnote, apple.com/ipad-air).
 * - apple.com/ipad-air: Apple's own Air vs Pro tiles (ProMotion and TrueDepth on Pro; ProRes video).
 * winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-04-25T12:49:37.422Z";
const UPDATED = "2026-12-26T00:00:00Z";

const BUY_IPAD = "https://www.apple.com/shop/buy-ipad";
const BUY_AIR = "https://www.apple.com/shop/buy-ipad/ipad-air";
const BUY_PRO = "https://www.apple.com/shop/buy-ipad/ipad-pro";
const AIR_SPECS = "https://www.apple.com/ipad-air/specs/";
const PRO_SPECS = "https://www.apple.com/ipad-pro/specs/";
const AIR_PAGE = "https://www.apple.com/ipad-air/";
const APPLE_AI = "https://support.apple.com/en-us/121115";

const SHORT_ANSWER =
  "Get the iPad Air unless you'll use the iPad Pro's OLED screen, 120Hz ProMotion or Thunderbolt port every day. The Air with M4 starts at $749 and handles drawing, school and office work. The Pro with M5 starts at $1,199 with 256GB, so with the same storage it costs $350 more than an Air at $849. Prices are Apple's US prices as of December 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- iPad Air: M4 chip, 12GB memory, 11- or 13-inch Liquid Retina screen, from $749 with 128GB.
- iPad Pro: M5 chip, 12GB memory (16GB on 1TB and 2TB), Ultra Retina XDR OLED with ProMotion, from $1,199 with 256GB.
- Both support Apple Pencil Pro, Apple Intelligence, Wi-Fi 7 and 5G with Apple's C1X modem.
- The Pro adds Face ID, a LiDAR Scanner, Thunderbolt at 40Gb/s and an optional nano-texture screen on 1TB and 2TB.
- The Pro is lighter: 444 g for the 11-inch, against 464 g for the 11-inch Air.

## What each costs

| | iPad Air (M4) | iPad Pro (M5) |
| --- | --- | --- |
| Starting price | $749, 128GB | $1,199, 256GB |
| 256GB, Wi-Fi | $849 | $1,199 |
| Cellular | $150 more | $200 more |
| Sizes | 11 and 13 inch | 11 and 13 inch |

*Table: Apple US prices, December 2026, for the 11-inch models. The 13-inch models cost more.*

## The screen is the real difference

The Air's Liquid Retina screen reaches 500 nits on the 11-inch and 600 nits on the 13-inch. The Pro's Ultra Retina XDR is a tandem OLED with 1000 nits for everyday use, 1600 nits peak for HDR and ProMotion, which runs from 10Hz to 120Hz. Scrolling and drawing look smoother on the Pro, and HDR video looks much better.

If you mainly read, browse, take notes or watch on the couch, the Air's screen is enough.

## What else the Pro adds

- **Face ID** instead of the Air's Touch ID in the top button.
- **Thunderbolt / USB 4** at up to 40Gb/s, for fast external drives and displays. The Air's USB-C runs at 10Gb/s.
- **LiDAR Scanner** and ProRes video for pro photo and video work.
- **More memory on big configurations**: 16GB on the 1TB and 2TB models.
- **Thinner and lighter**: 5.3 mm and 444 g for the 11-inch Pro.

## Who should buy which

- **Pick the iPad Air if** you want an M-series iPad for school, notes, drawing or work, at the lowest price.
- **Pick the iPad Pro if** you edit photos or video, watch a lot of HDR, or connect fast drives and displays.

See also [iPad vs iPad Air](/compare/ipad-vs-ipad-air), [iPad Air vs iPad mini](/compare/ipad-air-vs-ipad-mini) and [MacBook Air vs iPad Air](/compare/macbook-air-vs-ipad-air).`;

const BUILT = buildEditorialComparison({
  slug: "ipad-air-vs-ipad-pro",
  title: "iPad Air vs iPad Pro",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "The iPad Air is the better buy for most people: its M4 chip handles school, notes, drawing and office work, from $749. The iPad Pro is worth $1,199 and up if you'll use its OLED ProMotion screen, Thunderbolt port and Face ID for photo, video or HDR work.\n\nPrices are Apple's US prices as of December 2026.",
  category: "technology",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: "ipad-air",
      slug: "ipad-air",
      name: "iPad Air",
      shortDesc: "Apple iPad Air with M4, 11 or 13 inch; from $749 with 128GB (December 2026).",
      imageUrl: null,
      entityType: "product",
      position: 0,
      pros: [
        "M4 chip with 12GB memory",
        "$350 less than the Pro at 256GB",
        "Apple Pencil Pro and Apple Intelligence",
      ],
      cons: [
        "No ProMotion or OLED",
        "USB-C at 10Gb/s, not Thunderbolt",
        "Touch ID, not Face ID",
      ],
      bestFor: "School, notes, drawing and everyday work",
    },
    {
      id: "ipad-pro",
      slug: "ipad-pro",
      name: "iPad Pro",
      shortDesc: "Apple iPad Pro with M5, 11 or 13 inch OLED; from $1,199 with 256GB (December 2026).",
      imageUrl: null,
      entityType: "product",
      position: 1,
      pros: [
        "Tandem OLED with ProMotion, up to 1600 nits HDR",
        "Thunderbolt / USB 4 at 40Gb/s",
        "Face ID and LiDAR Scanner",
      ],
      cons: [
        "From $1,199",
        "Nano-texture glass only on 1TB and 2TB",
        "More than most people need",
      ],
      bestFor: "Photo and video work, HDR and fast accessories",
    },
  ],
  keyDifferences: [
    { label: "Starting price", entityAValue: "$749, 128GB", entityBValue: "$1,199, 256GB", winner: "tie" },
    { label: "Chip", entityAValue: "M4", entityBValue: "M5", winner: "tie" },
    { label: "Screen", entityAValue: "Liquid Retina", entityBValue: "Tandem OLED with ProMotion", winner: "tie" },
    { label: "Port", entityAValue: "USB-C, 10Gb/s", entityBValue: "Thunderbolt / USB 4, 40Gb/s", winner: "tie" },
  ],
  attributes: [
    textAttr("price", "Starting price (US)", "Pricing", "ipad-air", "ipad-pro", "$749, 128GB", "$1,199, 256GB"),
    textAttr("chip", "Chip and memory", "Performance", "ipad-air", "ipad-pro", "M4, 12GB", "M5, 12GB (16GB on 1TB and 2TB)"),
    textAttr("screen", "Screen", "Display", "ipad-air", "ipad-pro", "Liquid Retina, 500 or 600 nits", "Ultra Retina XDR OLED, 1000 nits, 1600 nits HDR peak"),
    textAttr("refresh", "ProMotion", "Display", "ipad-air", "ipad-pro", "No", "10Hz to 120Hz"),
    textAttr("unlock", "Unlock", "Security", "ipad-air", "ipad-pro", "Touch ID", "Face ID"),
    textAttr("port", "Port", "Connectivity", "ipad-air", "ipad-pro", "USB-C, 10Gb/s", "Thunderbolt / USB 4, 40Gb/s"),
    textAttr("weight", "Weight, 11-inch Wi-Fi", "Design", "ipad-air", "ipad-pro", "464 g", "444 g"),
  ],
  faqs: [
    {
      question: "How much do the iPad Air and iPad Pro cost?",
      answer:
        "Apple's US prices start at $749 for the iPad Air with 128GB and $1,199 for the iPad Pro with 256GB. A 256GB iPad Air is $849. Prices as of December 2026.",
    },
    {
      question: "Which chips do the iPad Air and iPad Pro use?",
      answer:
        "The current iPad Air uses the M4 with an 8-core CPU, 9-core GPU and 12GB of memory. The iPad Pro uses the M5 with 12GB, or 16GB on the 1TB and 2TB models.",
    },
    {
      question: "Is the iPad Pro screen worth it?",
      answer:
        "It is if you watch HDR video, edit photos or draw a lot. The Pro's tandem OLED reaches 1600 nits for HDR and runs ProMotion up to 120Hz. For reading, notes and browsing, the Air's Liquid Retina screen is enough.",
    },
    {
      question: "Do both work with Apple Pencil Pro?",
      answer:
        "Yes. The iPad Air and iPad Pro both support Apple Pencil Pro and Apple Pencil (USB-C), with hover.",
    },
    {
      question: "Do the iPad Air and iPad Pro support Apple Intelligence?",
      answer:
        "Yes. Apple Intelligence runs on iPad models with M1 or later, which includes the M4 iPad Air and the M5 iPad Pro.",
    },
  ],
  relatedComparisons: [
    { slug: "ipad-vs-ipad-air", title: "iPad vs iPad Air", category: "technology" },
    { slug: "ipad-air-vs-ipad-mini", title: "iPad Air vs iPad mini", category: "technology" },
    { slug: "macbook-air-vs-ipad-air", title: "MacBook Air vs iPad Air", category: "technology" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "The iPad Air for most people; the iPad Pro for OLED ProMotion, Thunderbolt and pro photo or video work.",
    keyFact: "iPad Air with M4 from $749 (128GB); iPad Pro with M5 from $1,199 (256GB).",
  },
  citationStats: {
    sourceCount: 7,
    dataPointCount: 30,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-26",
    sources: [
      { name: "Apple: Buy iPad", url: BUY_IPAD },
      { name: "Apple: Buy iPad Air", url: BUY_AIR },
      { name: "Apple: Buy iPad Pro", url: BUY_PRO },
      { name: "Apple: iPad Air tech specs", url: AIR_SPECS },
      { name: "Apple: iPad Pro tech specs", url: PRO_SPECS },
      { name: "Apple: iPad Air", url: AIR_PAGE },
      { name: "Apple Support: Get started with Apple Intelligence", url: APPLE_AI },
    ],
  },
  resources: [
    { type: "external", label: "Apple: Buy iPad", url: BUY_IPAD, description: "Starting prices: iPad Pro $1,199, iPad Air $749, iPad $449." },
    { type: "external", label: "Apple: Buy iPad Air", url: BUY_AIR, description: "128GB $749, 256GB $849; cellular $150 more." },
    { type: "external", label: "Apple: Buy iPad Pro", url: BUY_PRO, description: "256GB with 12GB memory from $1,199; 16GB memory on 1TB and 2TB." },
    { type: "external", label: "Apple: iPad Air tech specs", url: AIR_SPECS, description: "M4, Liquid Retina, Touch ID, USB-C at 10Gb/s, Wi-Fi 7, C1X 5G, weights." },
    { type: "external", label: "Apple: iPad Pro tech specs", url: PRO_SPECS, description: "M5, tandem OLED with ProMotion, Face ID, LiDAR, Thunderbolt at 40Gb/s, weights." },
    { type: "external", label: "Apple: iPad Air", url: AIR_PAGE, description: "Apple's iPad Air and iPad Pro side by side; Apple Intelligence." },
    { type: "external", label: "Apple Support: Get started with Apple Intelligence", url: APPLE_AI, description: "Apple Intelligence runs on iPad mini (A17 Pro and A20 Pro) and iPad models with M1 or later." },
  ],
  metaTitle: "iPad Air vs iPad Pro: Is the Pro Worth It?",
});

BUILT.metadata.metaDescription =
  "iPad Air (M4) vs iPad Pro (M5) at Apple's December 2026 prices: $749 vs $1,199. Screen, ProMotion, ports, Face ID and which one most people should buy.";

export const IPAD_AIR_VS_IPAD_PRO: EditorialComparison = BUILT;
