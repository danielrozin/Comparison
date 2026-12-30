import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * iPad vs iPad Air, opened 26 December 2026 (daily build 7).
 * Demand: "ipad vs ipad air" about 9,900 US searches a month, KD 27 (Semrush, December 2026);
 * "ipad" 20K+ on Google Trends over Christmas.
 * Sources, read 24-26 December 2026:
 * - apple.com/shop/buy-ipad: iPad from $449, iPad Air from $749.
 * - apple.com/shop/buy-ipad/ipad: 128GB $449, 256GB $549, 512GB $749 (Wi-Fi); cellular $150 more.
 * - apple.com/shop/buy-ipad/ipad-air: 128GB $749, 256GB $849 (Wi-Fi).
 * - apple.com/ipad-11/specs: A16 (5-core CPU, 4-core GPU), 11-inch Liquid Retina, 500 nits, Touch ID,
 *   Apple Pencil (USB-C) and 1st generation, USB-C at USB 2 speed (480Mb/s), Wi-Fi 6, 477 g, four colors.
 * - apple.com/ipad-air/specs: M4 (8-core CPU, 9-core GPU, 12GB), P3, antireflective coating, Apple
 *   Pencil Pro, USB-C at 10Gb/s, Wi-Fi 7, C1X 5G, 464 g; 13-inch option.
 * - apple.com/ipad/compare: iPad sRGB, Air P3; Magic Keyboard Folio vs Magic Keyboard for iPad Air.
 * - support.apple.com/en-us/121115: Apple Intelligence needs iPad mini (A17 Pro or A20 Pro) or M1 or
 *   later, so not the A16 iPad.
 * winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-12-26T00:00:00Z";

const BUY_IPAD = "https://www.apple.com/shop/buy-ipad";
const BUY_BASE = "https://www.apple.com/shop/buy-ipad/ipad";
const BUY_AIR = "https://www.apple.com/shop/buy-ipad/ipad-air";
const BASE_SPECS = "https://www.apple.com/ipad-11/specs/";
const AIR_SPECS = "https://www.apple.com/ipad-air/specs/";
const COMPARE = "https://www.apple.com/ipad/compare/";
const APPLE_AI = "https://support.apple.com/en-us/121115";

const SHORT_ANSWER =
  "Get the iPad at $449 for watching, browsing, homework and simple notes. Get the iPad Air at $749 if you want Apple Intelligence, Apple Pencil Pro or an M4 chip that will stay fast for years: the A16 iPad doesn't run Apple Intelligence. The Air also has a 13-inch size, Wi-Fi 7 and much faster USB-C. Prices are Apple's US prices as of December 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- iPad: A16 chip, 11-inch screen, from $449 with 128GB.
- iPad Air: M4 chip with 12GB memory, 11- or 13-inch screen, from $749 with 128GB.
- Apple Intelligence needs an M1 or later chip on a full-size iPad, so it runs on the Air and not on the A16 iPad.
- The Air works with Apple Pencil Pro. The iPad works with Apple Pencil (USB-C) and the first-generation Pencil.
- Both have Touch ID in the top button, a 12MP back camera and a 12MP Center Stage front camera.

## What each costs

| | iPad (A16) | iPad Air (M4) |
| --- | --- | --- |
| 128GB, Wi-Fi | $449 | $749 |
| 256GB, Wi-Fi | $549 | $849 |
| Cellular | $150 more | $150 more |
| Screen sizes | 11 inch | 11 and 13 inch |

*Table: Apple US prices, December 2026, for the 11-inch models.*

## What the extra $300 buys

- **Apple Intelligence**: writing tools, Image Playground and the other Apple Intelligence features run on the Air, not on the A16 iPad.
- **M4 chip**: an 8-core CPU, 9-core GPU and 12GB of memory, against the iPad's 5-core CPU and 4-core GPU.
- **Better screen**: P3 wide color and an antireflective coating. The iPad's screen covers sRGB.
- **Apple Pencil Pro** and Pencil hover.
- **Faster ports and wireless**: USB-C at 10Gb/s and Wi-Fi 7, against USB 2 speed (480Mb/s) and Wi-Fi 6 on the iPad.
- **A 13-inch size** and 5G with Apple's C1X modem on cellular models.

## Who should buy which

- **Pick the iPad if** it's for videos, reading, games, school apps or a child's first tablet, and you want to spend the least.
- **Pick the iPad Air if** you want Apple Intelligence, draw with a Pencil, use it with a keyboard for work, or plan to keep it for many years.

See also [iPad Air vs iPad Pro](/compare/ipad-air-vs-ipad-pro), [iPad Air vs iPad mini](/compare/ipad-air-vs-ipad-mini) and [Kindle vs iPad](/compare/kindle-vs-ipad).`;

const BUILT = buildEditorialComparison({
  slug: "ipad-vs-ipad-air",
  title: "iPad vs iPad Air",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "The iPad is the better buy for watching, browsing and schoolwork at $449. The iPad Air is worth $300 more if you want Apple Intelligence, Apple Pencil Pro, a 13-inch size or an M4 chip that will last.\n\nPrices are Apple's US prices as of December 2026.",
  category: "technology",
  publishedAt: PUBLISHED,
  updatedAt: PUBLISHED,
  entities: [
    {
      id: "ipad",
      slug: "ipad",
      name: "iPad",
      shortDesc: "Apple iPad with A16, 11-inch; from $449 with 128GB (December 2026).",
      imageUrl: null,
      entityType: "product",
      position: 0,
      pros: [
        "$300 less than the iPad Air",
        "Same 12MP cameras and Touch ID",
        "Four colors, including yellow and pink",
      ],
      cons: [
        "No Apple Intelligence",
        "No Apple Pencil Pro",
        "USB-C at USB 2 speed",
      ],
      bestFor: "Watching, browsing and schoolwork for the least money",
    },
    {
      id: "ipad-air",
      slug: "ipad-air",
      name: "iPad Air",
      shortDesc: "Apple iPad Air with M4, 11 or 13 inch; from $749 with 128GB (December 2026).",
      imageUrl: null,
      entityType: "product",
      position: 1,
      pros: [
        "Runs Apple Intelligence",
        "M4 chip with 12GB memory",
        "Apple Pencil Pro, Wi-Fi 7 and a 13-inch option",
      ],
      cons: [
        "$300 more than the iPad",
        "No ProMotion",
        "Keyboard costs extra",
      ],
      bestFor: "Apple Intelligence, drawing and years of use",
    },
  ],
  keyDifferences: [
    { label: "Starting price", entityAValue: "$449", entityBValue: "$749", winner: "tie" },
    { label: "Chip", entityAValue: "A16", entityBValue: "M4", winner: "tie" },
    { label: "Apple Intelligence", entityAValue: "No", entityBValue: "Yes", winner: "tie" },
    { label: "Apple Pencil", entityAValue: "USB-C and 1st generation", entityBValue: "Pencil Pro and USB-C", winner: "tie" },
  ],
  attributes: [
    textAttr("price", "Starting price (US)", "Pricing", "ipad", "ipad-air", "$449, 128GB", "$749, 128GB"),
    textAttr("chip", "Chip", "Performance", "ipad", "ipad-air", "A16, 5-core CPU, 4-core GPU", "M4, 8-core CPU, 9-core GPU, 12GB"),
    textAttr("ai", "Apple Intelligence", "Software", "ipad", "ipad-air", "No", "Yes"),
    textAttr("screen", "Screen", "Display", "ipad", "ipad-air", "11-inch, sRGB, 500 nits", "11- or 13-inch, P3, antireflective"),
    textAttr("usb", "USB-C speed", "Connectivity", "ipad", "ipad-air", "USB 2, 480Mb/s", "USB 3, 10Gb/s"),
    textAttr("wifi", "Wi-Fi", "Connectivity", "ipad", "ipad-air", "Wi-Fi 6", "Wi-Fi 7"),
  ],
  faqs: [
    {
      question: "How much do the iPad and iPad Air cost?",
      answer:
        "Apple's US prices start at $449 for the iPad and $749 for the iPad Air, both with 128GB. With 256GB they're $549 and $849. Prices as of December 2026.",
    },
    {
      question: "Does the iPad (A16) have Apple Intelligence?",
      answer:
        "No. Apple Intelligence needs an iPad with M1 or later, or the A17 Pro or A20 Pro iPad mini. The iPad Air with M4 runs it, and the A16 iPad doesn't.",
    },
    {
      question: "Can I use Apple Pencil Pro with the regular iPad?",
      answer:
        "No. The iPad works with Apple Pencil (USB-C) and the first-generation Apple Pencil, which needs an adapter. The iPad Air works with Apple Pencil Pro and Apple Pencil (USB-C).",
    },
    {
      question: "Is the iPad Air worth $300 more than the iPad?",
      answer:
        "It is if you want Apple Intelligence, draw with Apple Pencil Pro or will keep the tablet for many years, because the M4 has far more headroom. For video, reading and school apps, the iPad does the job.",
    },
    {
      question: "Is the iPad Air bigger than the iPad?",
      answer:
        "Both come in an 11-inch size, and the 11-inch Air weighs 464 g to the iPad's 477 g. Only the Air also comes in a 13-inch size.",
    },
  ],
  relatedComparisons: [
    { slug: "ipad-air-vs-ipad-pro", title: "iPad Air vs iPad Pro", category: "technology" },
    { slug: "ipad-air-vs-ipad-mini", title: "iPad Air vs iPad mini", category: "technology" },
    { slug: "kindle-vs-ipad", title: "Kindle vs iPad", category: "technology" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "The iPad for watching, browsing and schoolwork; the iPad Air for Apple Intelligence, Pencil Pro and long use.",
    keyFact: "iPad (A16) from $449, no Apple Intelligence; iPad Air (M4) from $749 with Apple Intelligence.",
  },
  citationStats: {
    sourceCount: 7,
    dataPointCount: 26,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-26",
    sources: [
      { name: "Apple: Buy iPad", url: BUY_IPAD },
      { name: "Apple: Buy iPad (A16)", url: BUY_BASE },
      { name: "Apple: Buy iPad Air", url: BUY_AIR },
      { name: "Apple: iPad tech specs", url: BASE_SPECS },
      { name: "Apple: iPad Air tech specs", url: AIR_SPECS },
      { name: "Apple: Compare iPad models", url: COMPARE },
      { name: "Apple Support: Get started with Apple Intelligence", url: APPLE_AI },
    ],
  },
  resources: [
    { type: "external", label: "Apple: Buy iPad", url: BUY_IPAD, description: "Starting prices: iPad $449, iPad Air $749." },
    { type: "external", label: "Apple: Buy iPad (A16)", url: BUY_BASE, description: "128GB $449, 256GB $549, 512GB $749; cellular $150 more." },
    { type: "external", label: "Apple: Buy iPad Air", url: BUY_AIR, description: "128GB $749, 256GB $849; cellular $150 more." },
    { type: "external", label: "Apple: iPad tech specs", url: BASE_SPECS, description: "A16, 11-inch Liquid Retina, Touch ID, USB 2 speed, Wi-Fi 6, Apple Pencil (USB-C)." },
    { type: "external", label: "Apple: iPad Air tech specs", url: AIR_SPECS, description: "M4 with 12GB, P3 and antireflective screen, USB-C at 10Gb/s, Wi-Fi 7, Apple Pencil Pro." },
    { type: "external", label: "Apple: Compare iPad models", url: COMPARE, description: "Screen color range and keyboards for each iPad." },
    { type: "external", label: "Apple Support: Get started with Apple Intelligence", url: APPLE_AI, description: "Apple Intelligence runs on iPad mini (A17 Pro and A20 Pro) and iPad models with M1 or later." },
  ],
  metaTitle: "iPad vs iPad Air: Which One Should You Buy?",
});

BUILT.metadata.metaDescription =
  "iPad vs iPad Air at Apple's December 2026 prices: $449 vs $749. Apple Intelligence, A16 vs M4, Apple Pencil Pro, screen and ports, and who should pay more.";

export const IPAD_VS_IPAD_AIR: EditorialComparison = BUILT;
