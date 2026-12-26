import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * iPhone Duo vs Galaxy Z Fold8, opened 25 December 2026 (trending build 1).
 * Why now: "iphone duo" 823,000 searches a month (Semrush US) and two spikes on Google Trends in the past
 * 7 days (20K+ and 5K+, read 25 December 2026).
 * Sources, read 25 December 2026:
 * - apple.com/iphone-duo/specs and the U.S. Apple Store: sizes, cameras, battery ratings, $1,999 to $3,199.
 * - news.samsung.com Fold8 launch specs (22 July 2026); samsung.com/us: $1,899.99, $2,099.99, $2,499.99,
 *   IP48, no S Pen, up to three apps, up to 7 OS upgrades and security updates.
 * - support.apple.com/en-us/108937: Apple Pencil (USB-C) works with iPhone Duo on iOS 27.2.
 * - Tom's Guide, 21 and 26 October 2026: 13:20 vs 10:06 web browsing over 5G at 150 nits, same-room test (earlier Fold8 review run 12:19);
 *   charge after 30 minutes 66% vs 70%.
 * - TechRadar, 26 October 2026: crease impressions. Macworld, 14 December 2026: inner display reports, repair price.
 * winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-12-25T00:00:00Z";

const DUO = "iphone-duo";
const FOLD = "galaxy-z-fold-8";

const DUO_SPECS = "https://www.apple.com/iphone-duo/specs/";
const DUO_BUY = "https://www.apple.com/shop/buy-iphone/iphone-duo";
const PENCIL = "https://support.apple.com/en-us/108937";
const FOLD_NEWS =
  "https://news.samsung.com/global/samsung-galaxy-z-fold8-ultra-fold8-and-flip8foldables-perfected-for-every-way-of-living";
const FOLD_US = "https://www.samsung.com/us/smartphones/galaxy-z-fold8/";
const FOLD_BUY =
  "https://www.samsung.com/us/smartphones/galaxy-z-fold8/buy/galaxy-z-fold8-512gb-unlocked-sku-sm-f971uzkexaa/";
const TOMS_BATTERY =
  "https://www.tomsguide.com/phones/iphones/iphone-duo-battery-life-results-are-in-how-does-it-compare-to-other-foldables";
const TECHRADAR =
  "https://www.techradar.com/phones/samsung-galaxy-phones/apple-iphone-duo-vs-samsung-galaxy-z-fold-8-ive-tested-both-passport-style-foldables-and-i-still-cant-tell-you-which-i-prefer-but-thats-a-good-thing";
const MACWORLD =
  "https://www.macworld.com/article/2629813/iphone-duo-folding-design-guide-problems-price-specs.html";

const SHORT_ANSWER =
  "Pick the iPhone Duo if you use an iPhone, want the longer battery life or want to write on the screen: it ran 13 hours 20 minutes against 10 hours 6 minutes in Tom's Guide's side-by-side web test, works with Apple Pencil (USB-C) and is rated IP68. Pick the Galaxy Z Fold8 if you use Android or want the lighter, thinner phone: it weighs 201 g against 254 g, runs three apps at once and starts at $1,899.99, about $100 less. Prices as of December 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Both fold like a book, open to a 7.6-inch screen and close to a small one: 5.4 inches on the iPhone Duo, 5.5 inches on the Galaxy Z Fold8.
- The Fold8 is 53 g lighter and thinner both open (4.5 mm vs 5.2 mm) and closed (9.7 mm vs 11.3 mm).
- The iPhone Duo lasted over three hours longer when Tom's Guide ran both phones side by side.
- iPhone Duo is IP68, which covers fine dust. Galaxy Z Fold8 is IP48, which doesn't.
- Neither has a telephoto lens. For that, look at the larger Galaxy Z Fold8 Ultra or a regular Pro phone.

## How they differ

These two are closer in shape than any earlier pair of foldables: short and wide when shut, like a passport. The first question is still the software. Moving from iPhone to Android, or back, costs more time than any spec here is worth, so most people should start with the phone that runs what they already use.

After that it comes down to weight against stamina. The Fold8 is the easier one to carry. The Duo lasts longer and is better protected against dust.

## Size, screen and battery

| | iPhone Duo | Galaxy Z Fold8 |
| --- | --- | --- |
| Inner screen | 7.6 inches | 7.6 inches |
| Outer screen | 5.4 inches | 5.5 inches |
| Weight | 254 g | 201 g |
| Closed | 84.1 x 117.8 x 11.3 mm | 81.9 x 123.9 x 9.7 mm |
| Open | 164.6 x 117.8 x 5.2 mm | 161.4 x 123.9 x 4.5 mm |
| Water and dust | IP68 | IP48 |
| Web browsing test | 13 h 20 min | 10 h 6 min |
| Charge in 30 minutes, tested | 66% | 70% |
| Wireless charging | 25W, magnetic | 20W |

*Table: Apple and Samsung specs, plus Tom's Guide battery and charging tests from October 2026.*

Treat the battery gap as a range. Tom's Guide's earlier review run had the Fold8 at 12 hours 19 minutes, which would put it one hour behind the Duo rather than three.

TechRadar found the Duo's crease harder to see, thanks to its matte nano-texture screen, though a fingertip still feels it. On the Fold8 the crease mostly shows under direct light.

## Cameras and pens

Both have two rear cameras, a main and an ultra wide: 48MP each on the Duo, 50MP each on the Fold8. The Duo hides its inner camera under the screen. The Fold8 has 10MP cameras inside and out.

The Duo works with Apple Pencil (USB-C) from iOS 27.2. Samsung says the Galaxy Z Fold8 does not support the S Pen.

## What each costs

| Storage | iPhone Duo | Galaxy Z Fold8 |
| --- | --- | --- |
| 256GB | $1,999 | $1,899.99 |
| 512GB | $2,199 | $2,099.99 |
| 1TB | $2,599 | $2,499.99 |
| 2TB | $3,199 | Not offered |

*Table: U.S. unlocked prices, December 2026, before tax and trade-in.*

## Before you buy a Duo

Some owners reported cracks and bright lines on the inner screen. Apple said on October 26, 2026 that a small number of phones were affected and told those owners to contact AppleCare, Macworld reports. An inner screen repair costs $999 without AppleCare+ and $99 with it, so price the cover in.

## Who should pick which

- **Pick iPhone Duo if** you're on iPhone, want longer battery life, or want to draw and take notes.
- **Pick Galaxy Z Fold8 if** you're on Android, want the lighter phone, or run three apps side by side.
- **Pick neither if** you zoom in on far subjects a lot.

See also [iPhone Duo vs iPhone 18 Pro Max](/compare/iphone-duo-vs-iphone-18-pro-max), [Galaxy Z Fold 7 vs Galaxy S26 Ultra](/compare/galaxy-z-fold-7-vs-samsung-galaxy-s26-ultra) and [what iPhone Duo does](/blog/iphone-duo-features).`;

const BUILT = buildEditorialComparison({
  slug: "iphone-duo-vs-galaxy-z-fold-8",
  title: "iPhone Duo vs Galaxy Z Fold8",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "iPhone Duo suits iPhone owners and anyone who wants longer battery life, fine dust protection or Apple Pencil support, from $1,999. Galaxy Z Fold8 suits Android owners and anyone who wants the lighter, thinner phone or three apps at once, from $1,899.99.\n\nNeither has a telephoto camera. Prices as of December 2026.",
  category: "technology",
  publishedAt: PUBLISHED,
  updatedAt: PUBLISHED,
  entities: [
    {
      id: DUO,
      slug: DUO,
      name: "iPhone Duo",
      shortDesc: "Apple's first foldable iPhone: 7.6-inch inner screen, A20 Pro, 254 g, from $1,999.",
      imageUrl: null,
      entityType: "product",
      position: 0,
      pros: [
        "13 h 20 min in Tom's Guide's web test",
        "IP68 water and dust rating",
        "Works with Apple Pencil (USB-C) on iOS 27.2",
      ],
      cons: [
        "254 g, 53 g heavier than the Fold8",
        "Starts at $1,999",
        "Inner screen repair is $999 without AppleCare+",
      ],
      bestFor: "iPhone owners who want a foldable with long battery life",
    },
    {
      id: FOLD,
      slug: FOLD,
      name: "Galaxy Z Fold8",
      shortDesc: "Samsung's passport-style foldable: 7.6-inch inner screen, Snapdragon 8 Elite Gen 5, 201 g, from $1,899.99.",
      imageUrl: null,
      entityType: "product",
      position: 1,
      pros: [
        "201 g and 4.5 mm thin when open",
        "Three apps at once",
        "Up to 7 OS upgrades and security updates",
      ],
      cons: [
        "10 h 6 min in Tom's Guide's web test",
        "IP48, so no fine dust protection",
        "No S Pen support",
      ],
      bestFor: "Android owners who want the lighter foldable",
    },
  ],
  keyDifferences: [
    { label: "Weight", entityAValue: "254 g", entityBValue: "201 g", winner: "tie" },
    { label: "Web browsing test", entityAValue: "13 h 20 min", entityBValue: "10 h 6 min", winner: "tie" },
    { label: "Water and dust", entityAValue: "IP68", entityBValue: "IP48", winner: "tie" },
    { label: "Pen", entityAValue: "Apple Pencil (USB-C)", entityBValue: "No S Pen support", winner: "tie" },
    { label: "256GB price", entityAValue: "$1,999", entityBValue: "$1,899.99", winner: "tie" },
  ],
  attributes: [
    textAttr("inner", "Inner screen", "Display", DUO, FOLD, "7.6-inch OLED, 1878 x 2670, up to 120Hz", "7.6-inch AMOLED, 1848 x 2448, up to 120Hz"),
    textAttr("outer", "Outer screen", "Display", DUO, FOLD, "5.4-inch OLED, 1398 x 2034", "5.5-inch AMOLED, 1248 x 1972"),
    textAttr("weight", "Weight", "Design", DUO, FOLD, "254 g", "201 g"),
    textAttr("closed", "Size closed", "Design", DUO, FOLD, "84.1 x 117.8 x 11.3 mm", "81.9 x 123.9 x 9.7 mm"),
    textAttr("open", "Size open", "Design", DUO, FOLD, "164.6 x 117.8 x 5.2 mm", "161.4 x 123.9 x 4.5 mm"),
    textAttr("ip", "Water and dust", "Design", DUO, FOLD, "IP68", "IP48"),
    textAttr("chip", "Chip", "Performance", DUO, FOLD, "A20 Pro", "Snapdragon 8 Elite Gen 5 for Galaxy"),
    textAttr("rear", "Rear cameras", "Camera", DUO, FOLD, "48MP main, 48MP ultra wide", "50MP main, 50MP ultra wide"),
    textAttr("pen", "Pen", "Features", DUO, FOLD, "Apple Pencil (USB-C), iOS 27.2", "Not supported"),
    textAttr("apps", "Apps side by side", "Features", DUO, FOLD, "Two", "Three"),
    textAttr("charge", "Fastest wired charging", "Battery", DUO, FOLD, "60W", "45W"),
    textAttr("price", "Starting price", "Price", DUO, FOLD, "$1,999 for 256GB", "$1,899.99 for 256GB"),
  ],
  faqs: [
    {
      question: "Is the iPhone Duo better than the Galaxy Z Fold8?",
      answer:
        "It depends mostly on the phone you use now. The iPhone Duo lasts longer on a charge, resists dust and takes an Apple Pencil. The Galaxy Z Fold8 is lighter, thinner, runs three apps at once and costs about $100 less.",
    },
    {
      question: "Which has better battery life, iPhone Duo or Galaxy Z Fold8?",
      answer:
        "iPhone Duo. In Tom's Guide's October 2026 test of web browsing over 5G on the inner screen, it ran 13 hours 20 minutes and the Galaxy Z Fold8 ran 10 hours 6 minutes. An earlier run had the Fold8 at 12 hours 19 minutes, so the gap can be smaller.",
    },
    {
      question: "How much do the iPhone Duo and Galaxy Z Fold8 cost?",
      answer:
        "With 256GB, iPhone Duo is $1,999 and Galaxy Z Fold8 is $1,899.99, unlocked in the U.S. in December 2026. At 512GB and 1TB the gap stays at about $100.",
    },
    {
      question: "Does the Galaxy Z Fold8 work with the S Pen?",
      answer:
        "No. Samsung says Galaxy Z Fold8 doesn't support the S Pen. iPhone Duo works with Apple Pencil (USB-C) once it runs iOS 27.2.",
    },
    {
      question: "Can you see the crease on the iPhone Duo?",
      answer:
        "It's harder to see than on the Galaxy Z Fold8, TechRadar found, because of the matte nano-texture screen. You can still feel it with a fingertip.",
    },
  ],
  relatedComparisons: [
    { slug: "iphone-duo-vs-iphone-18-pro-max", title: "iPhone Duo vs iPhone 18 Pro Max", category: "technology" },
    { slug: "galaxy-z-fold-7-vs-samsung-galaxy-s26-ultra", title: "Galaxy Z Fold 7 vs Galaxy S26 Ultra", category: "technology" },
    { slug: "galaxy-z-flip-8-vs-galaxy-s26-ultra", title: "Galaxy Z Flip 8 vs Galaxy S26 Ultra", category: "technology" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "iPhone Duo for battery life, dust protection and Apple Pencil; Galaxy Z Fold8 for weight, three apps at once and price.",
    keyFact: "iPhone Duo: 254 g, IP68, from $1,999. Galaxy Z Fold8: 201 g, IP48, from $1,899.99.",
  },
  citationStats: {
    sourceCount: 9,
    dataPointCount: 32,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-25",
    sources: [
      { name: "Apple: iPhone Duo tech specs", url: DUO_SPECS },
      { name: "Apple Store: iPhone Duo prices", url: DUO_BUY },
      { name: "Apple Support: Apple Pencil compatibility", url: PENCIL },
      { name: "Samsung Newsroom: Galaxy Z Fold8 specs", url: FOLD_NEWS },
      { name: "Samsung: Galaxy Z Fold8", url: FOLD_US },
      { name: "Samsung: Galaxy Z Fold8 prices", url: FOLD_BUY },
      { name: "Tom's Guide: iPhone Duo battery tests", url: TOMS_BATTERY },
      { name: "TechRadar: iPhone Duo and Galaxy Z Fold8 side by side", url: TECHRADAR },
      { name: "Macworld: iPhone Duo guide", url: MACWORLD },
    ],
  },
  resources: [
    { type: "external", label: "Apple: iPhone Duo tech specs", url: DUO_SPECS, description: "7.6-inch and 5.4-inch screens, 254 g, IP68, A20 Pro, two 48MP rear cameras." },
    { type: "external", label: "Apple Store: iPhone Duo prices", url: DUO_BUY, description: "$1,999 for 256GB up to $3,199 for 2TB, U.S., December 2026." },
    { type: "external", label: "Apple Support: Apple Pencil compatibility", url: PENCIL, description: "Apple Pencil (USB-C) works with iPhone Duo on iOS 27.2." },
    { type: "external", label: "Samsung Newsroom: Galaxy Z Fold8 specs", url: FOLD_NEWS, description: "7.6-inch and 5.5-inch screens, 201 g, IP48, two 50MP rear cameras, 45W charging." },
    { type: "external", label: "Samsung: Galaxy Z Fold8", url: FOLD_US, description: "No S Pen support, up to three apps at once, up to 7 OS upgrades and security updates." },
    { type: "external", label: "Samsung: Galaxy Z Fold8 prices", url: FOLD_BUY, description: "$1,899.99, $2,099.99 and $2,499.99 unlocked in the U.S., December 2026." },
    { type: "external", label: "Tom's Guide: iPhone Duo battery tests", url: TOMS_BATTERY, description: "Web browsing over 5G at 150 nits, and charge after 15 and 30 minutes, October 2026." },
    { type: "external", label: "TechRadar: iPhone Duo and Galaxy Z Fold8 side by side", url: TECHRADAR, description: "Crease, cameras and charging, October 26, 2026." },
    { type: "external", label: "Macworld: iPhone Duo guide", url: MACWORLD, description: "Inner screen reports, Apple's response and repair prices, December 14, 2026." },
  ],
  metaTitle: "iPhone Duo vs Galaxy Z Fold8 Compared",
});

BUILT.metadata.metaDescription =
  "iPhone Duo vs Galaxy Z Fold8 in December 2026: 254 g vs 201 g, 13 h 20 min vs 10 h 6 min in a web test, IP68 vs IP48, and $1,999 vs $1,899.99.";

export const IPHONE_DUO_VS_GALAXY_Z_FOLD_8: EditorialComparison = BUILT;
