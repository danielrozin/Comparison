/**
 * Hand-written /alternatives pages, by the product slugs that belong to them.
 *
 * A product's stored slug can differ from its page's address: comparisons call
 * it "monday-com", the page is /alternatives/monday. Links built from the stored
 * slug led to a second, generated page about the same product.
 */
const HAND_BUILT_ALTERNATIVES: ReadonlyMap<string, string> = new Map([
  ["canva", "canva"],
  ["chatgpt", "chatgpt"],
  ["figma", "figma"],
  ["google-workspace", "google-workspace"],
  ["grammarly", "grammarly"],
  ["monday", "monday"],
  ["monday-com", "monday"],
  ["nordvpn", "nordvpn"],
  ["notion", "notion"],
  ["onenote", "onenote"],
  ["salesforce", "salesforce"],
  ["slack", "slack"],
  ["zoom", "zoom"],
]);

export function hasHandBuiltAlternatives(productSlug: string): boolean {
  return HAND_BUILT_ALTERNATIVES.has(productSlug);
}

/** Address of a product's alternatives page. */
export function alternativesPath(productSlug: string): string {
  return `/alternatives/${HAND_BUILT_ALTERNATIVES.get(productSlug) ?? productSlug}`;
}

/** The hand-written page's address when this slug only names a duplicate of it. */
export function duplicateOfHandBuiltAlternatives(productSlug: string): string | null {
  const page = HAND_BUILT_ALTERNATIVES.get(productSlug);
  return page && page !== productSlug ? `/alternatives/${page}` : null;
}
