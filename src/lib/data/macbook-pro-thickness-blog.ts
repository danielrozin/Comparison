/**
 * Repo override for /blog/macbook-pro-thickness-2024-2026-how-the-latest-models-compare.
 * The database version said every 14-inch and 16-inch MacBook Pro from 2024 to
 * 2026 is 0.61 inch thick. Apple's tech specs say the 16-inch is 0.66 inch and
 * the PROLED XDR models are thinner. Read Dec 28, 2026 on Apple's tech specs
 * pages: 121552, 121553, 121554 (2024), 148300 (14-inch M6) and the current
 * Liquid Retina XDR specs page (M6, M5 Pro, M5 Max). The 14-inch M5 (2025),
 * PROLED XDR (148301, 148302) and MacBook Air figures are the ones the weight
 * post (macbook-pro-weight-blog.ts) checked on Apple's pages on Dec 14.
 * Dropped because no source supports them: the 50 to 400 g weight range,
 * the thermal and design-philosophy claims, rival laptop thicknesses and the
 * port and battery lists. Seven older posts redirect to this address
 * (blog-redirects.ts), so the slug stays.
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const MACBOOK_PRO_THICKNESS_BLOG_SLUG = "macbook-pro-thickness-2024-2026-how-the-latest-models-compare";

const PUBLISHED_AT = "2026-05-08T06:06:51.052Z";
const UPDATED_AT = "2026-12-28T00:00:00Z";

const CONTENT = `**Updated Dec 2026.** A 14-inch MacBook Pro is 0.61 inch (1.55 cm) thick and a 16-inch 0.66 inch (1.68 cm), and both sizes have kept those figures since 2024. The MacBook Pro with PROLED XDR display, on sale since November 2026, is thinner: 0.59 inch (1.50 cm) for the 14-inch and 0.63 inch (1.60 cm) for the 16-inch. Within each model, the chip does not change the thickness.

| Model | Thickness | Width × depth |
| --- | --- | --- |
| 14-inch MacBook Pro with PROLED XDR (M5 Pro or M5 Max, 2026) | 0.59 in (1.50 cm) | 12.24 × 8.52 in |
| 14-inch MacBook Pro (M6, 2026) | 0.61 in (1.55 cm) | 12.31 × 8.71 in |
| 14-inch MacBook Pro (M5 Pro or M5 Max, 2026) | 0.61 in (1.55 cm) | 12.31 × 8.71 in |
| 14-inch MacBook Pro (M5, 2025) | 0.61 in (1.55 cm) | 12.31 × 8.71 in |
| 14-inch MacBook Pro (M4, M4 Pro or M4 Max, 2024) | 0.61 in (1.55 cm) | 12.31 × 8.71 in |
| 16-inch MacBook Pro with PROLED XDR (M5 Pro or M5 Max, 2026) | 0.63 in (1.60 cm) | 14.0 × 9.62 in |
| 16-inch MacBook Pro (M5 Pro or M5 Max, 2026) | 0.66 in (1.68 cm) | 14.01 × 9.77 in |
| 16-inch MacBook Pro (M4 Pro or M4 Max, 2024) | 0.66 in (1.68 cm) | 14.01 × 9.77 in |

*Table: MacBook Pro thickness by model, from Apple's tech specs pages, December 2026. There was no 16-inch model with a base M4, M5 or M6 chip.*

## Is the 16-inch MacBook Pro thicker than the 14-inch?

Yes, by 0.05 inch (1.3 mm) on the standard models: 0.66 inch against 0.61 inch. With PROLED XDR, the 16-inch is 0.63 inch and the 14-inch 0.59 inch, so the gap is 0.04 inch (1 mm).

## Did the MacBook Pro get thinner from 2024 to 2026?

Not the standard models: the 14-inch has stayed at 0.61 inch and the 16-inch at 0.66 inch through the M4, M5 and M6 chips. The first thinner MacBook Pro is the PROLED XDR model announced in October 2026.

## How much do they weigh?

A standard 14-inch weighs 3.4 to 3.6 pounds (1.55 to 1.62 kg) and a standard 16-inch 4.7 pounds (2.14 to 2.15 kg). The PROLED XDR models weigh 3.0 to 3.1 pounds (14-inch) and 4.0 to 4.1 pounds (16-inch). Weight by chip is in our [MacBook Pro weight guide](/blog/macbook-pro-weight-2025-2026-complete-specs-comparison-guide).

## MacBook Pro vs MacBook Air thickness

The 13-inch MacBook Air with M5 is 0.44 inch (1.13 cm) thick and the 15-inch 0.45 inch (1.15 cm), so even the thinnest MacBook Pro is about 0.15 inch thicker. See [MacBook Air vs MacBook Pro](/compare/macbook-air-vs-macbook-pro) for the full comparison.

## FAQ

### How thick is the 14-inch MacBook Pro?

0.61 inch (1.55 cm) for every standard 14-inch model since 2024, with M4, M5 or M6 chips. The 14-inch MacBook Pro with PROLED XDR is 0.59 inch (1.50 cm).

### How thick is the 16-inch MacBook Pro?

0.66 inch (1.68 cm) for the standard 16-inch with M4 Pro, M4 Max, M5 Pro or M5 Max. The 16-inch MacBook Pro with PROLED XDR is 0.63 inch (1.60 cm).

### What is the thinnest MacBook Pro?

The 14-inch MacBook Pro with PROLED XDR, at 0.59 inch (1.50 cm).

## Compare further

- [MacBook Pro 14-inch vs 16-inch](/compare/macbook-pro-14-vs-macbook-pro-16)
- [MacBook Air vs MacBook Pro](/compare/macbook-air-vs-macbook-pro)

## Sources

- [Apple: MacBook Pro tech specs](https://www.apple.com/macbook-pro/specs/)
- [Apple: MacBook Pro (14-inch, M6) tech specs](https://support.apple.com/148300)
- [Apple: MacBook Pro (14-inch PROLED XDR) tech specs](https://support.apple.com/148301)
- [Apple: MacBook Pro (16-inch PROLED XDR) tech specs](https://support.apple.com/148302)
- [Apple: MacBook Pro (14-inch, M4, 2024) tech specs](https://support.apple.com/121552)
- [Apple: MacBook Pro (14-inch, M4 Pro or M4 Max, 2024) tech specs](https://support.apple.com/121553)
- [Apple: MacBook Pro (16-inch, 2024) tech specs](https://support.apple.com/121554)
- [Apple: MacBook Air tech specs](https://www.apple.com/macbook-air/specs/)
`;

export const MACBOOK_PRO_THICKNESS_FAQS = [
  {
    question: "How thick is the 14-inch MacBook Pro?",
    answer:
      "0.61 inch (1.55 cm) for every standard 14-inch model since 2024, with M4, M5 or M6 chips. The 14-inch MacBook Pro with PROLED XDR is 0.59 inch (1.50 cm).",
  },
  {
    question: "How thick is the 16-inch MacBook Pro?",
    answer:
      "0.66 inch (1.68 cm) for the standard 16-inch with M4 Pro, M4 Max, M5 Pro or M5 Max. The 16-inch MacBook Pro with PROLED XDR is 0.63 inch (1.60 cm).",
  },
  {
    question: "What is the thinnest MacBook Pro?",
    answer: "The 14-inch MacBook Pro with PROLED XDR, at 0.59 inch (1.50 cm).",
  },
];

export const MACBOOK_PRO_THICKNESS_ARTICLE: BlogArticle = {
  id: "blog-macbook-pro-thickness-2024-2026",
  slug: MACBOOK_PRO_THICKNESS_BLOG_SLUG,
  title: "MacBook Pro Thickness 2024-2026: 14-inch vs 16-inch by Model",
  excerpt:
    "A 14-inch MacBook Pro is 0.61 in (1.55 cm) thick and a 16-inch 0.66 in (1.68 cm); the PROLED XDR models are thinner at 0.59 and 0.63 in.",
  content: CONTENT,
  category: "technology",
  tags: ["MacBook Pro", "MacBook Pro thickness", "MacBook Pro dimensions", "apple", "M6", "M5"],
  metaTitle: "MacBook Pro Thickness 2024-2026: 14 vs 16-inch by Model",
  metaDescription:
    "14-inch MacBook Pro: 0.61 in (1.55 cm). 16-inch: 0.66 in (1.68 cm). PROLED XDR: 0.59 and 0.63 in. Thickness by model and year from Apple's specs.",
  relatedComparisonSlugs: ["macbook-pro-14-vs-macbook-pro-16", "macbook-air-vs-macbook-pro"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: UPDATED_AT,
  viewCount: 0,
};
