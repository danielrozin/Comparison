// Public fact-check log (Dec 2026). Google's generative AI guidance asks sites to
// "keep important information accurate and up to date" and to show sourcing
// (developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality).
// The hand-checked corrections already carried `sources` as documentation only;
// this module exposes them so pages can render "Sources checked" and /corrections
// can list every correction we made.

import { COMPARE_CONTENT_OVERRIDES, NOV_2026_CHECK_DATE } from "@/lib/data/compare-content-overrides";
import { BLOG_FANOUT } from "@/lib/data/blog-fanout-qa";
import { findRepoBlogOverride, listRepoBlogOverrideSlugs } from "@/lib/data/nba-season-preview-blog";
import type { FactCheckCredit } from "@/lib/data/compare-content-overrides";

export interface FactCheckSource {
  claim: string;
  url: string;
}

export interface FactCheckEntry {
  kind: "compare" | "blog";
  slug: string;
  path: string;
  title: string;
  checkedOn: string; // ISO date
  sources: FactCheckSource[];
  credit?: FactCheckCredit;
}

export { NOV_2026_CHECK_DATE };

// Page H1s at the time of the check, so the log reads as page names, not slugs.
const TITLES: Record<string, string> = {
  "compare/asana-vs-clickup": "Asana vs ClickUp",
  "compare/clickup-vs-notion": "ClickUp vs Notion",
  "compare/clickup-vs-trello": "ClickUp vs Trello",
  "compare/prestashop-vs-woocommerce": "PrestaShop vs WooCommerce",
  "compare/shopify-vs-wordpress": "Shopify vs WordPress",
  "compare/wordpress-vs-wix": "WordPress vs Wix",
  "compare/nfl-vs-nba-viewership": "NFL vs NBA: Revenue, Viewers & Comparison",
  "compare/nfl-vs-nba-revenue": "NFL vs NBA: Revenue, Games & Viewership",
  "compare/ufc-vs-boxing": "UFC vs Boxing: Revenue, Injuries & Viewership",
  "compare/mike-tyson-vs-muhammad-ali": "Mike Tyson vs Muhammad Ali",
  "compare/disney-plus-vs-paramount-plus": "Disney Plus vs Paramount Plus",
  "compare/paramount-vs-peacock": "Paramount+ vs Peacock",
  "compare/netflix-vs-peacock-comparison-2026": "Peacock vs Netflix",
  "compare/disney-vs-hbo-max": "Disney+ vs HBO Max",
  "compare/youtube-music-vs-soundcloud": "SoundCloud vs YouTube Music",
  "compare/playstation-plus-vs-steam": "Steam vs PlayStation Plus",
  "compare/mcafee-vs-norton": "Norton 360 vs McAfee Total Protection",
  "compare/amazon-vs-best-buy": "Best Buy vs Amazon",
  "compare/hbo-max-vs-hulu": "Hulu vs HBO Max",
  "compare/disney-vs-netflix": "Disney+ vs Netflix",
  "compare/pandora-vs-spotify": "Pandora vs Spotify",
  "compare/steam-vs-xbox-game-pass": "Steam vs Xbox Game Pass",
  "compare/apple-tv-4k-vs-roku-ultra": "Apple TV 4K vs Roku Ultra",
  "compare/ipad-pro-vs-macbook-air": "iPad Pro vs MacBook Air",
  "compare/mercedes-vs-lexus": "Mercedes-Benz vs Lexus",
  "compare/burger-king-vs-mcdonald-s": "McDonald's vs Burger King",
  "compare/nike-vs-reebok": "Nike vs Reebok",
  "compare/kohls-vs-target": "Kohl's vs Target",
  "compare/patagonia-vs-rei": "REI vs Patagonia",
  "blog/home-depot-credit-card": "Home Depot Credit Card: Benefits, APR, and Is It Worth It?",
  "blog/marcus-goldman-sachs-hysa-rate-2026": "Marcus by Goldman Sachs HYSA Rate 2026",
  "blog/does-wells-fargo-have-zelle-in-2026-guide": "Does Wells Fargo Have Zelle?",
  "blog/does-amex-have-zelle-in-2026-alternatives-explained": "Does AmEx Have Zelle?",
  "blog/is-chase-owned-by-capital-one-the-relationship-explained": "Does Chase Own Capital One?",
  "blog/does-walmart-cash-checks": "Does Walmart Cash Checks?",
  "blog/does-best-buy-price-match-amazon": "Does Best Buy Price Match Amazon?",
  "blog/does-home-depot-take-apple-pay": "Does Home Depot Take Apple Pay?",
  "blog/best-food-delivery-apps-2026-a-complete-comparison": "Best Food Delivery Apps 2026",
  "blog/ai-chatbots-compared-chatgpt-vs-claude-vs-gemini": "AI Chatbots Compared: ChatGPT vs Claude vs Gemini",
  "blog/golden-corral-menu": "Golden Corral Menu: Prices, Hours & Buffet",
  "blog/how-to-ask-for-a-raise": "How to Ask for a Raise",
};

function titleFor(kind: "compare" | "blog", slug: string): string {
  return (
    TITLES[`${kind}/${slug}`] ??
    slug
      .split("-")
      .map((w) => (w === "vs" ? "vs" : w.charAt(0).toUpperCase() + w.slice(1)))
      .join(" ")
  );
}

function cleanSources(sources: FactCheckSource[] | undefined): FactCheckSource[] {
  if (!sources) return [];
  const seen = new Set<string>();
  return sources.filter((s) => {
    if (!/^https?:\/\//.test(s.url)) return false;
    const key = `${s.claim}|${s.url}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function getFactCheck(kind: "compare" | "blog", slug: string): FactCheckEntry | null {
  const override = kind === "compare" ? COMPARE_CONTENT_OVERRIDES[slug] : undefined;
  const raw = kind === "compare" ? override?.sources : BLOG_FANOUT[slug]?.sources;
  const sources = cleanSources(raw);
  if (sources.length === 0) return null;
  return {
    kind,
    slug,
    path: `/${kind}/${slug}`,
    title: titleFor(kind, slug),
    checkedOn: override?.checkedOn ?? NOV_2026_CHECK_DATE,
    sources,
    ...(override?.credit ? { credit: override.credit } : {}),
  };
}

/**
 * A repo rewrite (findRepoBlogOverride) replaces the whole post and lists its own
 * "## Sources". The log shows that newer check instead of the older fan-out fix.
 */
export function repoRewriteFactCheck(slug: string): FactCheckEntry | null {
  const article = findRepoBlogOverride(slug);
  if (!article) return null;
  const at = article.content.search(/^## Sources\s*$/m);
  if (at < 0) return null;
  const block = article.content.slice(at).split(/\n## (?!Sources)/)[0];
  const sources = cleanSources(
    [...block.matchAll(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g)].map((m) => ({ claim: m[1], url: m[2] })),
  );
  if (sources.length === 0) return null;
  const checked = String(article.updatedAt ?? article.publishedAt ?? NOV_2026_CHECK_DATE).slice(0, 10);
  return {
    kind: "blog",
    slug,
    path: `/blog/${slug}`,
    title: article.title,
    checkedOn: checked,
    sources,
  };
}

/** Every page with a sourced correction, compare pages first, then blog posts. */
export function listFactChecks(): FactCheckEntry[] {
  const compare = Object.keys(COMPARE_CONTENT_OVERRIDES)
    .map((slug) => getFactCheck("compare", slug))
    .filter((e): e is FactCheckEntry => e !== null);
  const blogSlugs = new Set([...Object.keys(BLOG_FANOUT), ...listRepoBlogOverrideSlugs()]);
  const blog = [...blogSlugs]
    .map((slug) => repoRewriteFactCheck(slug) ?? getFactCheck("blog", slug))
    .filter((e): e is FactCheckEntry => e !== null);
  // Newest checks first.
  return [...compare, ...blog].sort((a, b) => b.checkedOn.localeCompare(a.checkedOn));
}

/** "nytimes.com" from a URL, for compact source labels. */
export function sourceDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function formatCheckDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
