/**
 * Products with a page at /reviews/{slug}. Kept apart from the reviews so a
 * client component can ask "is there a review?" without loading their text.
 * The tests hold this list and index.ts to the same products.
 */
export const REVIEWED_PRODUCTS = [
  "monday-com",
  "clickup",
  "notion",
  "trello",
  "wix",
  "squarespace",
  "shopify",
  "hostinger",
  "figma",
  "slack",
  "microsoft-teams",
  "cursor",
] as const;

export function hasProductReview(slug: string): boolean {
  return (REVIEWED_PRODUCTS as readonly string[]).includes(slug);
}
