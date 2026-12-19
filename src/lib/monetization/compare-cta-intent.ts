/**
 * Dec 2026 UX plan fix 6: match the call to action to what the reader came for.
 *
 * In the 30 days to Dec 18, the two Pro lines on every compare page
 * (`under-verdict-pro`, `verdict-trial`) got 0 clicks from real visitors,
 * while "compare next" links and the change alert got the clicks we had.
 * A Pro membership (custom comparisons, alerts) fits readers deciding on
 * software or a business tool, not someone settling LeBron vs Jordan or
 * checking a blender price.
 *
 * - `try`: software and business pages. Pro lines stay; shop buttons too.
 * - `shop`: other pages with a real shop or official link. Shop buttons only.
 * - `info`: nothing to buy. Compare-next links and the email alert only.
 *
 * Client-safe (no server imports).
 */
import type { ComparisonEntityData } from "@/types";

export type CompareCtaIntent = "try" | "shop" | "info";

/** Categories where readers are choosing a tool for work. */
export const WORK_CATEGORIES: ReadonlySet<string> = new Set([
  "software",
  "technology",
  "companies",
  "finance",
  "vpn-security",
  "hosting-domains",
  "ai",
  "ai-tools",
  "ai-models",
  "business",
]);

function hasShopLink(entity: ComparisonEntityData | undefined): boolean {
  const link = entity?.affiliateLinks?.[0];
  return !!link?.url && link.partner !== "generic";
}

export function compareCtaIntent(
  entities: readonly ComparisonEntityData[],
  category: string | null | undefined,
): CompareCtaIntent {
  const slug = (category ?? "").trim().toLowerCase().replace(/\s+/g, "-");
  if (WORK_CATEGORIES.has(slug)) return "try";
  return entities.some(hasShopLink) ? "shop" : "info";
}

/** Pro lines show only where a membership fits the reader. */
export function showsProLines(intent: CompareCtaIntent): boolean {
  return intent === "try";
}
