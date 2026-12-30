/**
 * ROO-269: repo override for
 * /blog/macbook-pro-weight-2025-2026-complete-specs-comparison-guide.
 * Weights and dimensions read in October 2026 from Apple's MacBook Pro and
 * MacBook Air tech specs pages; launch prices from Apple Newsroom
 * (October 2025 and March 2026).
 * Corrected: 14-inch M5 Max is 1.62 kg (was 1.63), 16-inch is 2.14 kg (M5 Pro)
 * and 2.15 kg (M5 Max) (was 2.13), MacBook Air 13-inch is 1.23 kg (was 1.22
 * and 1.24) and 15-inch 1.51 kg (was 1.50); 14-inch depth and width corrected.
 * Removed because no official source supports them: CPU/GPU core counts per
 * configuration, "real-world" carry tests, accessory weights, and forecasts.
 * Dec 14 2026: added the MacBook Pro with PROLED XDR (announced October 28,
 * 2026; Apple support specs 148301 and 148302 and Apple Newsroom), which is
 * now the lightest MacBook Pro. Existing weights rechecked on Apple's specs
 * pages (125405, 126318, 126319): unchanged.
 * Dec 28 2026: the standard 14-inch now ships with M6 (Apple Newsroom, October
 * 27, 2026, from $1,999; tech specs 148300: 3.4 lb, 1.55 kg, same case). Apple's
 * Liquid Retina XDR specs page lists M6, M5 Pro and M5 Max only, so the base M5
 * is kept only as the previous model.
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const MACBOOK_PRO_WEIGHT_BLOG_SLUG = "macbook-pro-weight-2025-2026-complete-specs-comparison-guide";

const PUBLISHED_AT = "2026-05-01T06:53:19.352Z";
const UPDATED_AT = "2026-12-28T00:00:00Z";

const PRO_BUY_URL = "https://www.apple.com/shop/buy-mac/macbook-pro";
const AIR_BUY_URL = "https://www.apple.com/shop/buy-mac/macbook-air";

const CONTENT = `**Updated Dec 2026.** A 14-inch MacBook Pro weighs 3.0 to 3.6 pounds (1.38 to 1.62 kg) and a 16-inch 4.0 to 4.7 pounds (1.82 to 2.15 kg). The new MacBook Pro with PROLED XDR display, on sale since November 2026, is the lightest: 3.0 pounds (1.38 kg) for the 14-inch and 4.0 pounds (1.82 kg) for the 16-inch with M5 Pro. The standard 14-inch weighs 3.4 pounds (1.55 kg) with M6, 3.5 pounds (1.60 kg) with M5 Pro and 3.6 pounds (1.62 kg) with M5 Max; the standard 16-inch weighs 4.7 pounds (2.14 kg with M5 Pro, 2.15 kg with M5 Max). Apple notes that weight varies by configuration and manufacturing process.

| Model | Weight | Height × width × depth |
| --- | --- | --- |
| MacBook Pro 14-inch PROLED XDR (M5 Pro) | 3.0 lb (1.38 kg) | 0.59 × 12.24 × 8.52 in (1.50 × 31.08 × 21.63 cm) |
| MacBook Pro 14-inch PROLED XDR (M5 Max) | 3.1 lb (1.40 kg) | 0.59 × 12.24 × 8.52 in |
| MacBook Pro 16-inch PROLED XDR (M5 Pro) | 4.0 lb (1.82 kg) | 0.63 × 14.0 × 9.62 in (1.60 × 35.55 × 24.42 cm) |
| MacBook Pro 16-inch PROLED XDR (M5 Max) | 4.1 lb (1.84 kg) | 0.63 × 14.0 × 9.62 in |
| MacBook Pro 14-inch (M6) | 3.4 lb (1.55 kg) | 0.61 × 12.31 × 8.71 in (1.55 × 31.26 × 22.12 cm) |
| MacBook Pro 14-inch (M5 Pro) | 3.5 lb (1.60 kg) | 0.61 × 12.31 × 8.71 in |
| MacBook Pro 14-inch (M5 Max) | 3.6 lb (1.62 kg) | 0.61 × 12.31 × 8.71 in |
| MacBook Pro 16-inch (M5 Pro) | 4.7 lb (2.14 kg) | 0.66 × 14.01 × 9.77 in (1.68 × 35.57 × 24.81 cm) |
| MacBook Pro 16-inch (M5 Max) | 4.7 lb (2.15 kg) | 0.66 × 14.01 × 9.77 in |
| MacBook Air 13-inch (M5) | 2.7 lb (1.23 kg) | 0.44 × 11.97 × 8.46 in (1.13 × 30.41 × 21.5 cm) |
| MacBook Air 15-inch (M5) | 3.3 lb (1.51 kg) | 0.45 × 13.40 × 9.35 in (1.15 × 34.04 × 23.76 cm) |

*Table: current MacBook Pro and MacBook Air weight and dimensions by size and chip, from Apple's tech specs pages, December 2026. The previous 14-inch with M5 (October 2025), no longer on Apple's store, weighed the same 3.4 pounds (1.55 kg) in the same case.*

Torn between sizes? [Compare the 14-inch vs 16-inch MacBook Pro](/compare/macbook-pro-14-vs-macbook-pro-16) side by side.

## How much does the 14-inch MacBook Pro weigh?

Between 3.0 and 3.6 pounds (1.38 to 1.62 kg), depending on the model and chip. The 14-inch MacBook Pro with PROLED XDR weighs 3.0 pounds (1.38 kg) with M5 Pro and 3.1 pounds (1.40 kg) with M5 Max, in a 0.59-inch case. The standard 14-inch weighs 3.4 pounds with M6, 3.5 with M5 Pro and 3.6 with M5 Max, all in the same 0.61-inch case, 12.31 inches wide and 8.71 inches deep.

## How much does the 16-inch MacBook Pro weigh?

4.0 to 4.7 pounds. The 16-inch MacBook Pro with PROLED XDR weighs 4.0 pounds (1.82 kg) with M5 Pro and 4.1 pounds (1.84 kg) with M5 Max, 0.63 inch thick. The standard 16-inch weighs 4.7 pounds with either chip (2.14 kg with M5 Pro, 2.15 kg with M5 Max) and is 0.66 inch thick, 14.01 inches wide and 9.77 inches deep. There is no 16-inch model with the base M6 chip.

## MacBook Pro vs MacBook Air: how much weight do you save?

The 13-inch MacBook Air with M5 weighs 2.7 pounds (1.23 kg), 0.3 pound less than the lightest MacBook Pro (the 14-inch with PROLED XDR) and 0.7 pound less than the standard 14-inch with M6. The 15-inch Air weighs 3.3 pounds (1.51 kg): lighter than any standard 14-inch Pro, but heavier than the 14-inch with PROLED XDR. For a full side-by-side, see [MacBook Air vs MacBook Pro](/compare/macbook-air-vs-macbook-pro).

## What do the current models cost?

| Model | Launch price (MSRP) |
| --- | --- |
| MacBook Pro 14-inch PROLED XDR (M5 Pro) | $2,899, per Apple Newsroom, October 2026 |
| MacBook Pro 16-inch PROLED XDR (M5 Pro) | $3,399, per Apple Newsroom, October 2026 |
| MacBook Pro 14-inch PROLED XDR (M5 Max) | $4,499, per Apple Newsroom, October 2026 |
| MacBook Pro 16-inch PROLED XDR (M5 Max) | $4,799, per Apple Newsroom, October 2026 |
| MacBook Pro 14-inch (M6) | $1,999, per Apple Newsroom, October 2026 |
| MacBook Pro 14-inch (M5 Pro) | $2,199, per Apple Newsroom, March 2026 |
| MacBook Pro 16-inch (M5 Pro) | $2,699, per Apple Newsroom, March 2026 |
| MacBook Pro 14-inch (M5 Max) | $3,599, per Apple Newsroom, March 2026 |
| MacBook Pro 16-inch (M5 Max) | $3,899, per Apple Newsroom, March 2026 |
| MacBook Air 13-inch (M5) | $1,099, per Apple Newsroom, March 2026 |
| MacBook Air 15-inch (M5) | $1,299, per Apple Newsroom, March 2026 |

US starting prices. The previous 14-inch with M5 started at $1,599 (Apple Newsroom, October 2025), then $1,699 from March 2026; Apple's store no longer lists it. [See vendor page for current price](${PRO_BUY_URL}) (MacBook Pro) or [MacBook Air](${AIR_BUY_URL}).

## Which size should you carry?

| If you... | Choose |
| --- | --- |
| Carry your laptop every day and want the lightest Pro | 14-inch MacBook Pro with PROLED XDR (3.0 lb) |
| Carry your laptop every day on a lower budget | Standard 14-inch MacBook Pro with M6 (3.4 lb, from $1,999) |
| Want the bigger screen | 16-inch MacBook Pro (4.0 lb with PROLED XDR, 4.7 lb standard) |
| Want the lightest Mac laptop | 13-inch MacBook Air (2.7 lb) |
| Want a big screen at low weight | 15-inch MacBook Air (3.3 lb) |

## FAQ

### How much does the MacBook Pro 14-inch weigh?

The 14-inch MacBook Pro with PROLED XDR weighs 3.0 pounds (1.38 kg) with M5 Pro and 3.1 pounds (1.40 kg) with M5 Max. The standard 14-inch weighs 3.4 pounds (1.55 kg) with M6, 3.5 pounds (1.60 kg) with M5 Pro and 3.6 pounds (1.62 kg) with M5 Max.

### How much does the MacBook Pro 16-inch weigh?

The 16-inch MacBook Pro with PROLED XDR weighs 4.0 pounds (1.82 kg) with M5 Pro and 4.1 pounds (1.84 kg) with M5 Max. The standard 16-inch weighs 4.7 pounds: 2.14 kg with M5 Pro and 2.15 kg with M5 Max.

### What is the lightest MacBook Pro?

The 14-inch MacBook Pro with PROLED XDR and M5 Pro, at 3.0 pounds (1.38 kg). Among standard models, the 14-inch with M6 is lightest at 3.4 pounds (1.55 kg). The 13-inch MacBook Air with M5 is lighter than any MacBook Pro at 2.7 pounds (1.23 kg).

### Do the M5 Pro and M5 Max versions weigh the same?

Nearly. M5 Max adds about 0.02 kg on every model: 1.62 vs 1.60 kg on the standard 14-inch, 1.40 vs 1.38 kg on the 14-inch with PROLED XDR, 2.15 vs 2.14 kg on the standard 16-inch and 1.84 vs 1.82 kg on the 16-inch with PROLED XDR.

### How thick is the MacBook Pro?

The standard 14-inch MacBook Pro is 0.61 inch (1.55 cm) thick and the 16-inch 0.66 inch (1.68 cm). The PROLED XDR models are thinner: 0.59 inch (1.50 cm) for the 14-inch and 0.63 inch (1.60 cm) for the 16-inch.

## Compare further

- [MacBook Pro 14-inch vs 16-inch](/compare/macbook-pro-14-vs-macbook-pro-16)
- [MacBook Air vs MacBook Pro](/compare/macbook-air-vs-macbook-pro)

## Sources

- [Apple: MacBook Pro tech specs](https://www.apple.com/macbook-pro/specs/)
- [Apple: MacBook Air tech specs](https://www.apple.com/macbook-air/specs/)
- [Apple Newsroom: Apple introduces the new 14-inch MacBook Pro with M6 (October 2026)](https://www.apple.com/newsroom/2026/10/apple-introduces-the-new-14-inch-macbook-pro-with-m6/)
- [Apple: MacBook Pro (14-inch, M6) tech specs](https://support.apple.com/148300)
- [Apple Newsroom: Apple unveils new 14-inch MacBook Pro powered by the M5 chip (October 2025)](https://www.apple.com/newsroom/2025/10/apple-unveils-new-14-inch-macbook-pro-powered-by-the-m5-chip/)
- [Apple Newsroom: Apple introduces MacBook Pro with all-new M5 Pro and M5 Max (March 2026)](https://www.apple.com/newsroom/2026/03/apple-introduces-macbook-pro-with-all-new-m5-pro-and-m5-max/)
- [Apple: MacBook Pro (14-inch PROLED XDR) tech specs](https://support.apple.com/148301)
- [Apple: MacBook Pro (16-inch PROLED XDR) tech specs](https://support.apple.com/148302)
- [Apple Newsroom: Apple unveils MacBook Pro with PROLED XDR display (October 2026)](https://www.apple.com/newsroom/2026/10/apple-unveils-groundbreaking-macbook-pro-with-proled-xdr-display/)
- [Apple Newsroom: Apple introduces the new MacBook Air with M5 (March 2026)](https://www.apple.com/newsroom/2026/03/apple-introduces-the-new-macbook-air-with-m5/)
`;

export const MACBOOK_PRO_WEIGHT_FAQS = [
  {
    question: "How much does the MacBook Pro 14-inch weigh?",
    answer:
      "The 14-inch MacBook Pro with PROLED XDR weighs 3.0 pounds (1.38 kg) with M5 Pro and 3.1 pounds (1.40 kg) with M5 Max. The standard 14-inch weighs 3.4 pounds (1.55 kg) with M6, 3.5 pounds (1.60 kg) with M5 Pro and 3.6 pounds (1.62 kg) with M5 Max.",
  },
  {
    question: "How much does the MacBook Pro 16-inch weigh?",
    answer: "The 16-inch MacBook Pro with PROLED XDR weighs 4.0 pounds (1.82 kg) with M5 Pro and 4.1 pounds (1.84 kg) with M5 Max. The standard 16-inch weighs 4.7 pounds: 2.14 kg with M5 Pro and 2.15 kg with M5 Max.",
  },
  {
    question: "What is the lightest MacBook Pro?",
    answer:
      "The 14-inch MacBook Pro with PROLED XDR and M5 Pro, at 3.0 pounds (1.38 kg). Among standard models, the 14-inch with M6 is lightest at 3.4 pounds (1.55 kg). The 13-inch MacBook Air with M5 is lighter than any MacBook Pro at 2.7 pounds (1.23 kg).",
  },
  {
    question: "Do the M5 Pro and M5 Max versions weigh the same?",
    answer:
      "Nearly. M5 Max adds about 0.02 kg on every model: 1.62 vs 1.60 kg on the standard 14-inch, 1.40 vs 1.38 kg on the 14-inch with PROLED XDR, 2.15 vs 2.14 kg on the standard 16-inch and 1.84 vs 1.82 kg on the 16-inch with PROLED XDR.",
  },
  {
    question: "How thick is the MacBook Pro?",
    answer: "The standard 14-inch MacBook Pro is 0.61 inch (1.55 cm) thick and the 16-inch 0.66 inch (1.68 cm). The PROLED XDR models are thinner: 0.59 inch (1.50 cm) for the 14-inch and 0.63 inch (1.60 cm) for the 16-inch.",
  },
];

export const MACBOOK_PRO_WEIGHT_ARTICLE: BlogArticle = {
  id: "blog-macbook-pro-weight-2025-2026",
  slug: MACBOOK_PRO_WEIGHT_BLOG_SLUG,
  title: "MacBook Pro Weight 2026: 14-inch vs 16-inch, Every Model",
  excerpt:
    "A 14-inch MacBook Pro weighs 3.0 to 3.6 lb (1.38 to 1.62 kg) and a 16-inch 4.0 to 4.7 lb (1.82 to 2.15 kg); the new PROLED XDR models are the lightest.",
  content: CONTENT,
  category: "technology",
  tags: ["MacBook Pro", "MacBook Pro weight", "MacBook Air", "laptop weight", "apple", "M6", "M5"],
  metaTitle: "MacBook Pro Weight 2026: 14 vs 16-inch, M6, M5 Pro and PROLED",
  metaDescription:
    "14-inch MacBook Pro: 3.0 to 3.6 lb (1.38 to 1.62 kg). 16-inch: 4.0 to 4.7 lb (1.82 to 2.15 kg). Weight by chip from Apple's specs, plus MacBook Air.",
  relatedComparisonSlugs: ["macbook-pro-14-vs-macbook-pro-16", "macbook-air-vs-macbook-pro"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: UPDATED_AT,
  viewCount: 0,
};
