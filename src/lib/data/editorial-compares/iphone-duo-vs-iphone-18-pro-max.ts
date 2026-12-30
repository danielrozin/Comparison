import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * iPhone Duo vs iPhone 18 Pro Max, opened 25 December 2026 (trending build 1).
 * Why now: "iphone duo" 823,000 searches a month (Semrush US); this pair is the most searched Duo
 * comparison inside Apple's own range (about 7,000 a month across its wordings, difficulty 20 to 30).
 * Sources, read 25 December 2026:
 * - apple.com/iphone-duo/specs and apple.com/iphone-18-pro/specs: sizes, cameras, Apple battery ratings.
 * - U.S. Apple Store: Duo $1,999, $2,199, $2,599, $3,199; 18 Pro Max $1,299, $1,499, $1,899, $2,499.
 * - support.apple.com/en-us/108937: Apple Pencil (USB-C) works with iPhone Duo on iOS 27.2, no other iPhone.
 * - Tom's Guide, 21 October 2026: 13:20 vs 17:31 web browsing over 5G at 150 nits, same-room test.
 * - Macworld, 14 December 2026: inner display reports, repair price.
 * winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-12-25T00:00:00Z";

const DUO = "iphone-duo";
const MAX = "iphone-18-pro-max";

const DUO_SPECS = "https://www.apple.com/iphone-duo/specs/";
const MAX_SPECS = "https://www.apple.com/iphone-18-pro/specs/";
const DUO_BUY = "https://www.apple.com/shop/buy-iphone/iphone-duo";
const MAX_BUY = "https://www.apple.com/shop/buy-iphone/iphone-18-pro";
const PENCIL = "https://support.apple.com/en-us/108937";
const TOMS_BATTERY =
  "https://www.tomsguide.com/phones/iphones/iphone-duo-battery-life-results-are-in-how-does-it-compare-to-other-foldables";
const MACWORLD =
  "https://www.macworld.com/article/2629813/iphone-duo-folding-design-guide-problems-price-specs.html";

const SHORT_ANSWER =
  "Most people should pick the iPhone 18 Pro Max: it costs $700 less, lasts longer on a charge and has a real telephoto camera and Face ID. Pick the iPhone Duo if you'll use the big screen every day, because it opens to 7.6 inches, runs two apps side by side and works with Apple Pencil (USB-C). Both have the same A20 Pro chip. With 256GB, the Pro Max is $1,299 and the Duo is $1,999, as of December 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- The Duo costs $700 more at every storage size.
- They weigh almost the same: 254 g for the Duo, 249 g for the Pro Max.
- In the same web browsing test, the Pro Max ran 17 hours 31 minutes and the Duo 13 hours 20 minutes.
- The Pro Max has a 4x telephoto camera. The Duo has no telephoto lens.
- Only the Duo unfolds, runs two apps side by side and takes an Apple Pencil.

## How they differ

You're choosing between a better camera phone and a small tablet that fits in a pocket. The chip is the same, so speed won't decide it.

The Pro Max wins on the things most people notice daily: battery, zoom, Face ID and price. The Duo earns its extra $700 only if you'll open it often, to read, watch, sketch or keep two apps on screen.

## Size, screen and battery

| | iPhone Duo | iPhone 18 Pro Max |
| --- | --- | --- |
| Screen | 7.6 inches open, 5.4 inches closed | 6.9 inches |
| Weight | 254 g | 249 g |
| Thickness | 11.3 mm closed, 5.2 mm open | 8.75 mm |
| Width in the hand | 84.1 mm closed | 78.0 mm |
| Web browsing test | 13 h 20 min | 17 h 31 min |
| Apple's typical use rating | Up to 24 hours | Up to 30 hours |
| Charge in 30 minutes, tested | 66% | 77% |
| Unlock | Touch ID in the side button | Face ID |

*Table: Apple specs, plus Tom's Guide battery and charging tests from October 2026. The Duo was tested on its inner screen.*

## Cameras

| | iPhone Duo | iPhone 18 Pro Max |
| --- | --- | --- |
| Main | 48MP, f/1.6 | 48MP, variable f/1.48 to f/4.0 |
| Ultra wide | 48MP | 48MP |
| Telephoto | None; 2x from the main camera | 48MP 4x, plus an 8x setting |
| Longest digital zoom | 10x | 40x |
| Front | 12MP outside, plus one hidden under the inner screen | 18MP |

*Table: Apple specs, December 2026.*

For concerts, sport or wildlife, the Pro Max is the clear pick. The Duo does add one trick: the person you're photographing can see themselves on the outer screen.

## What each costs

| Storage | iPhone Duo | iPhone 18 Pro Max |
| --- | --- | --- |
| 256GB | $1,999 | $1,299 |
| 512GB | $2,199 | $1,499 |
| 1TB | $2,599 | $1,899 |
| 2TB | $3,199 | $2,499 |

*Table: U.S. Apple Store prices, December 2026, before tax and trade-in.*

Budget for repairs too. Fixing the Duo's inner screen costs $999 without AppleCare+ and $99 with it, Macworld reports. Apple said on October 26, 2026 that a small number of Duos had cracks or bright lines on that screen, and told those owners to contact AppleCare.

## Who should pick which

- **Pick iPhone 18 Pro Max if** you want the longest battery life, the best zoom, or to spend less.
- **Pick iPhone Duo if** you'll use a 7.6-inch screen daily, or want to write on it with Apple Pencil.
- **Pick iPhone 18 Pro if** you like the Pro Max camera but want a smaller phone.

See also [iPhone Duo vs Galaxy Z Fold8](/compare/iphone-duo-vs-galaxy-z-fold-8), [iPhone 18 Pro vs iPhone 18 Pro Max](/compare/iphone-18-pro-vs-iphone-18-pro-max) and [what iPhone Duo does](/blog/iphone-duo-features).`;

const BUILT = buildEditorialComparison({
  slug: "iphone-duo-vs-iphone-18-pro-max",
  title: "iPhone Duo vs iPhone 18 Pro Max",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "iPhone 18 Pro Max is the better fit for most people: longer battery life, a 4x telephoto camera, Face ID and a $1,299 starting price. iPhone Duo is worth its $1,999 only if you'll use the 7.6-inch screen, two apps at once or Apple Pencil most days.\n\nPrices as of December 2026.",
  category: "technology",
  publishedAt: PUBLISHED,
  updatedAt: PUBLISHED,
  entities: [
    {
      id: DUO,
      slug: DUO,
      name: "iPhone Duo",
      shortDesc: "Apple's first foldable iPhone: 7.6-inch inner screen, A20 Pro, Touch ID, from $1,999.",
      imageUrl: null,
      entityType: "product",
      position: 0,
      pros: [
        "Opens to a 7.6-inch screen",
        "Two apps side by side",
        "Works with Apple Pencil (USB-C) on iOS 27.2",
      ],
      cons: [
        "$700 more at every storage size",
        "No telephoto lens and no Face ID",
        "Inner screen repair is $999 without AppleCare+",
      ],
      bestFor: "People who'll use a tablet-size screen every day",
    },
    {
      id: MAX,
      slug: MAX,
      name: "iPhone 18 Pro Max",
      shortDesc: "Apple's largest regular iPhone: 6.9-inch screen, A20 Pro, 4x telephoto camera, from $1,299.",
      imageUrl: null,
      entityType: "product",
      position: 1,
      pros: [
        "17 h 31 min in Tom's Guide's web test",
        "48MP 4x telephoto camera with an 8x setting",
        "Starts at $1,299",
      ],
      cons: [
        "6.9-inch screen doesn't unfold",
        "No Apple Pencil support",
        "249 g, so no lighter in practice",
      ],
      bestFor: "Most people, and anyone who cares about zoom or battery life",
    },
  ],
  keyDifferences: [
    { label: "Starting price", entityAValue: "$1,999", entityBValue: "$1,299", winner: "tie" },
    { label: "Screen", entityAValue: "7.6 inches open, 5.4 closed", entityBValue: "6.9 inches", winner: "tie" },
    { label: "Web browsing test", entityAValue: "13 h 20 min", entityBValue: "17 h 31 min", winner: "tie" },
    { label: "Telephoto", entityAValue: "None", entityBValue: "48MP 4x", winner: "tie" },
    { label: "Unlock", entityAValue: "Touch ID", entityBValue: "Face ID", winner: "tie" },
  ],
  attributes: [
    textAttr("screen", "Screen", "Display", DUO, MAX, "7.6-inch inner and 5.4-inch outer OLED, up to 120Hz", "6.9-inch OLED, up to 120Hz"),
    textAttr("weight", "Weight", "Design", DUO, MAX, "254 g", "249 g"),
    textAttr("thickness", "Thickness", "Design", DUO, MAX, "11.3 mm closed, 5.2 mm open", "8.75 mm"),
    textAttr("ip", "Water and dust", "Design", DUO, MAX, "IP68", "IP68"),
    textAttr("chip", "Chip", "Performance", DUO, MAX, "A20 Pro", "A20 Pro"),
    textAttr("rear", "Rear cameras", "Camera", DUO, MAX, "48MP main, 48MP ultra wide", "48MP main, 48MP ultra wide, 48MP 4x telephoto"),
    textAttr("typical", "Typical use, Apple rating", "Battery", DUO, MAX, "Up to 24 hours", "Up to 30 hours"),
    textAttr("web", "Web browsing test", "Battery", DUO, MAX, "13 h 20 min", "17 h 31 min"),
    textAttr("pencil", "Apple Pencil", "Features", DUO, MAX, "Apple Pencil (USB-C), iOS 27.2", "Not supported"),
    textAttr("unlock", "Unlock", "Features", DUO, MAX, "Touch ID in the side button", "Face ID"),
    textAttr("storage", "Storage", "Performance", DUO, MAX, "256GB to 2TB", "256GB to 2TB"),
    textAttr("price", "256GB price", "Price", DUO, MAX, "$1,999", "$1,299"),
  ],
  faqs: [
    {
      question: "Is the iPhone Duo worth it over the iPhone 18 Pro Max?",
      answer:
        "Only if you'll use the bigger screen most days. The iPhone 18 Pro Max costs $700 less, lasts longer and has a telephoto camera, and both phones use the same A20 Pro chip.",
    },
    {
      question: "Which has better battery life, iPhone Duo or iPhone 18 Pro Max?",
      answer:
        "iPhone 18 Pro Max. It ran 17 hours 31 minutes in Tom's Guide's October 2026 web browsing test, and iPhone Duo ran 13 hours 20 minutes on its inner screen.",
    },
    {
      question: "Is the iPhone Duo bigger than the iPhone 18 Pro Max?",
      answer:
        "Open, yes: its inner screen is 7.6 inches against 6.9. Closed, it's shorter but wider and thicker, at 84.1 mm wide and 11.3 mm thick. The two weigh almost the same.",
    },
    {
      question: "Does the iPhone Duo have a better camera than the iPhone 18 Pro Max?",
      answer:
        "No. The iPhone 18 Pro Max adds a 48MP 4x telephoto and a main camera with a variable aperture. iPhone Duo has a main and an ultra wide camera only.",
    },
    {
      question: "Does Apple Pencil work with the iPhone 18 Pro Max?",
      answer:
        "No. iPhone Duo is the only iPhone Apple lists for Apple Pencil, with the Apple Pencil (USB-C) model and iOS 27.2.",
    },
  ],
  relatedComparisons: [
    { slug: "iphone-duo-vs-galaxy-z-fold-8", title: "iPhone Duo vs Galaxy Z Fold8", category: "technology" },
    { slug: "iphone-18-pro-vs-iphone-18-pro-max", title: "iPhone 18 Pro vs iPhone 18 Pro Max", category: "technology" },
    { slug: "iphone-17-pro-max-vs-iphone-18-pro-max", title: "iPhone 17 Pro Max vs iPhone 18 Pro Max", category: "technology" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "iPhone 18 Pro Max for battery, zoom and price; iPhone Duo for the 7.6-inch screen, two apps at once and Apple Pencil.",
    keyFact: "iPhone Duo: 7.6-inch inner screen, $1,999. iPhone 18 Pro Max: 6.9-inch screen, 4x telephoto, $1,299.",
  },
  citationStats: {
    sourceCount: 7,
    dataPointCount: 34,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-25",
    sources: [
      { name: "Apple: iPhone Duo tech specs", url: DUO_SPECS },
      { name: "Apple: iPhone 18 Pro and Pro Max tech specs", url: MAX_SPECS },
      { name: "Apple Store: iPhone Duo prices", url: DUO_BUY },
      { name: "Apple Store: iPhone 18 Pro and Pro Max prices", url: MAX_BUY },
      { name: "Apple Support: Apple Pencil compatibility", url: PENCIL },
      { name: "Tom's Guide: iPhone Duo battery tests", url: TOMS_BATTERY },
      { name: "Macworld: iPhone Duo guide", url: MACWORLD },
    ],
  },
  resources: [
    { type: "external", label: "Apple: iPhone Duo tech specs", url: DUO_SPECS, description: "7.6-inch and 5.4-inch screens, 254 g, Touch ID, two 48MP rear cameras." },
    { type: "external", label: "Apple: iPhone 18 Pro and Pro Max tech specs", url: MAX_SPECS, description: "6.9-inch screen, 249 g, Face ID, three 48MP rear cameras." },
    { type: "external", label: "Apple Store: iPhone Duo prices", url: DUO_BUY, description: "$1,999 for 256GB up to $3,199 for 2TB, U.S., December 2026." },
    { type: "external", label: "Apple Store: iPhone 18 Pro and Pro Max prices", url: MAX_BUY, description: "Pro Max $1,299 for 256GB up to $2,499 for 2TB, U.S., December 2026." },
    { type: "external", label: "Apple Support: Apple Pencil compatibility", url: PENCIL, description: "Apple Pencil (USB-C) works with iPhone Duo on iOS 27.2." },
    { type: "external", label: "Tom's Guide: iPhone Duo battery tests", url: TOMS_BATTERY, description: "Web browsing over 5G at 150 nits, and charge after 15 and 30 minutes, October 2026." },
    { type: "external", label: "Macworld: iPhone Duo guide", url: MACWORLD, description: "Inner screen reports, Apple's response and repair prices, December 14, 2026." },
  ],
  metaTitle: "iPhone Duo vs iPhone 18 Pro Max Compared",
});

BUILT.metadata.metaDescription =
  "iPhone Duo vs iPhone 18 Pro Max in December 2026: $1,999 vs $1,299, 7.6-inch folding screen vs 4x telephoto, and 13 h 20 min vs 17 h 31 min in a web test.";

export const IPHONE_DUO_VS_IPHONE_18_PRO_MAX: EditorialComparison = BUILT;
