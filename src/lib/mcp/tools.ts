// Tool definitions and runners for the A Versus B MCP connector.
//
// Rules for everything these tools return:
//   - read-only, from published pages only
//   - no partner placements, sponsored content or affiliate links
//   - short answers (about 300 words at most); the depth stays on the page,
//     and every answer links to it with connector UTMs
//
// The data layer is injected (McpDataSource) so this module has no database
// or framework imports and can be unit tested on its own.

import { trackedUrl, type McpClient } from "./links";

export type ComparisonSummary = {
  slug: string;
  title: string;
  shortAnswer: string | null;
  verdict: string | null;
  category: string | null;
  winnerName: string | null;
  keyDifferences: Array<{ label: string; a: string; b: string; winner?: "a" | "b" | "tie" }>;
  entities: Array<{ name: string; slug: string; bestFor: string | null }>;
  updatedAt: string | null;
};

export type SearchHit = { slug: string; title: string; category: string | null };

export type AlternativeHit = {
  name: string;
  slug: string;
  comparisonSlug: string;
  comparisonTitle: string;
};

export type BestPageSummary = {
  slug: string;
  title: string;
  description: string | null;
  updatedAt: string | null;
  items: Array<{ position: number; name: string; anchor: string }>;
};

export interface McpDataSource {
  /** The page `/compare/{slug}` opens, redirects included. Null when it is a 404. */
  getComparison(slug: string): Promise<ComparisonSummary | null>;
  /** The page about two things by their ordinary names, else pages that cover one of them. */
  findComparison(itemA: string, itemB: string, closestLimit: number): Promise<{ slug: string | null; closest: SearchHit[] }>;
  /** Live pages only. */
  searchComparisons(query: string, limit: number): Promise<SearchHit[]>;
  /** `pageSlug` is null when `/alternatives/{slug}` has no page for this item. */
  getAlternatives(item: string): Promise<{ pageSlug: string | null; alternatives: AlternativeHit[] }>;
  /** Published best-of pages, slug and title only. */
  listBestPages(): Promise<SearchHit[]>;
  getBestPage(slug: string): Promise<BestPageSummary | null>;
}

export type ToolContext = {
  data: McpDataSource;
  client: McpClient;
  siteUrl: string;
};

export type ToolOutcome = {
  text: string;
  structured: Record<string, unknown>;
  /** For tracking only: the page the answer points at. Null when nothing was found, so no user wording is recorded. */
  slug: string | null;
  found: boolean;
  isError?: boolean;
};

type JsonSchema = Record<string, unknown>;

export type ToolDefinition = {
  name: string;
  title: string;
  description: string;
  inputSchema: JsonSchema;
  annotations: {
    title: string;
    readOnlyHint: true;
    destructiveHint: false;
    idempotentHint: true;
    openWorldHint: false;
  };
};

function annotations(title: string): ToolDefinition["annotations"] {
  return { title, readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
}

// Google's Connected Apps rules: a description says what its own tool does, never
// names another tool and never tells the assistant what to do next. The examples
// have to return an answer, because reviewers try them.
export const TOOL_DEFINITIONS: ToolDefinition[] = [
  {
    name: "compare",
    title: "Compare two things",
    description:
      "Look up A Versus B's editorial comparison of two products, services, places or other things (for example HBO Max vs Netflix). Returns the short answer, the verdict, the main differences and a link to the full comparison page. If there is no page for that pair, returns the closest comparisons that exist.",
    inputSchema: {
      type: "object",
      properties: {
        item_a: { type: "string", description: "First thing to compare, e.g. \"iPhone 16\"", minLength: 1, maxLength: 100 },
        item_b: { type: "string", description: "Second thing to compare, e.g. \"Galaxy S25\"", minLength: 1, maxLength: 100 },
      },
      required: ["item_a", "item_b"],
      additionalProperties: false,
    },
    annotations: annotations("Compare two things"),
  },
  {
    name: "get_verdict",
    title: "Get a comparison's verdict",
    description:
      "Get the verdict and short answer of one A Versus B comparison page, from the page's aversusb.net URL or its slug, the last part of that URL (for example \"hbo-max-vs-netflix\").",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", description: "Comparison slug or aversusb.net/compare URL", minLength: 1, maxLength: 200 },
      },
      required: ["slug"],
      additionalProperties: false,
    },
    annotations: annotations("Get a comparison's verdict"),
  },
  {
    name: "list_alternatives",
    title: "List alternatives",
    description:
      "List the alternatives to a product or service that A Versus B has compared it against (for example alternatives to Notion), each with a link to its comparison page.",
    inputSchema: {
      type: "object",
      properties: {
        item: { type: "string", description: "Product or service name, e.g. \"Notion\"", minLength: 1, maxLength: 100 },
        limit: { type: "integer", description: "How many alternatives to return (1 to 10, default 5)", minimum: 1, maximum: 10 },
      },
      required: ["item"],
      additionalProperties: false,
    },
    annotations: annotations("List alternatives"),
  },
  {
    name: "best_in_category",
    title: "Best picks in a category",
    description:
      "Get A Versus B's ranked best-of list for a topic (for example \"password managers\" or \"cloud platforms\"), with a link to the full guide. If there is no guide for the topic, returns related comparisons.",
    inputSchema: {
      type: "object",
      properties: {
        topic: { type: "string", description: "Topic or category, e.g. \"password managers\"", minLength: 1, maxLength: 100 },
      },
      required: ["topic"],
      additionalProperties: false,
    },
    annotations: annotations("Best picks in a category"),
  },
  {
    name: "search_comparisons",
    title: "Search comparisons",
    description:
      "Search A Versus B's comparison pages by keyword (for example \"iPhone\" or \"VPN\"). Returns page titles, slugs and links.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Search words", minLength: 1, maxLength: 200 },
        limit: { type: "integer", description: "How many results to return (1 to 10, default 5)", minimum: 1, maximum: 10 },
      },
      required: ["query"],
      additionalProperties: false,
    },
    annotations: annotations("Search comparisons"),
  },
];

export const TOOL_NAMES = new Set(TOOL_DEFINITIONS.map((t) => t.name));

/** Thrown for bad tool arguments; the server maps it to JSON-RPC -32602. */
export class ToolArgumentError extends Error {}

// ---------------------------------------------------------------------------
// Helpers

export function slugifyName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Cut text to at most `max` words, ending with an ellipsis when cut. */
export function truncateWords(text: string | null | undefined, max: number): string {
  if (!text) return "";
  const clean = text.replace(/[#*_`>]+/g, "").replace(/\s+/g, " ").trim();
  const words = clean.split(" ");
  if (words.length <= max) return clean;
  return `${words.slice(0, max).join(" ")}…`;
}

/** Accept "chatgpt-vs-claude", "/compare/chatgpt-vs-claude" or a full URL. */
export function normalizeComparisonSlug(input: string): string {
  let s = input.trim();
  try {
    if (/^https?:\/\//i.test(s)) s = new URL(s).pathname;
  } catch {
    // fall through with the raw input
  }
  s = s.replace(/^\/+|\/+$/g, "").replace(/^compare\//, "");
  s = s.split(/[?#]/)[0];
  return s.toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "");
}

function requireString(args: Record<string, unknown>, key: string, max: number): string {
  const value = args[key];
  if (typeof value !== "string" || !value.trim()) {
    throw new ToolArgumentError(`"${key}" is required and must be a non-empty string`);
  }
  if (value.length > max) throw new ToolArgumentError(`"${key}" must be ${max} characters or fewer`);
  return value.trim();
}

function optionalLimit(args: Record<string, unknown>, fallback: number): number {
  const value = args.limit;
  if (value === undefined || value === null) return fallback;
  if (typeof value !== "number" || !Number.isInteger(value) || value < 1 || value > 10) {
    throw new ToolArgumentError(`"limit" must be a whole number from 1 to 10`);
  }
  return value;
}

function compareUrl(ctx: ToolContext, slug: string, tool: string): string {
  return trackedUrl(`${ctx.siteUrl}/compare/${slug}`, ctx.client, tool);
}

function searchHitLines(ctx: ToolContext, hits: SearchHit[], tool: string): string[] {
  return hits.map((h) => `- ${h.title}: ${compareUrl(ctx, h.slug, tool)}`);
}

function comparisonStructured(c: ComparisonSummary, tool: string, url: string) {
  return {
    found: true,
    slug: c.slug,
    title: c.title,
    url,
    shortAnswer: c.shortAnswer,
    winner: c.winnerName,
    category: c.category,
    items: c.entities.slice(0, 2).map((e) => e.name),
    keyDifferences: c.keyDifferences.slice(0, 5).map((d) => ({
      label: d.label,
      a: d.a,
      b: d.b,
      ...(d.winner ? { winner: d.winner === "a" ? c.entities[0]?.name : d.winner === "b" ? c.entities[1]?.name : "tie" } : {}),
    })),
    updatedAt: c.updatedAt,
    source: "A Versus B",
    tool,
  };
}

function comparisonText(c: ComparisonSummary, url: string, verdictWords: number): string {
  const lines: string[] = [`${c.title} (A Versus B)`];
  if (c.shortAnswer) lines.push("", `Short answer: ${truncateWords(c.shortAnswer, 80)}`);
  if (c.verdict) lines.push("", `Verdict: ${truncateWords(c.verdict, verdictWords)}`);
  const diffs = c.keyDifferences.slice(0, 5);
  if (diffs.length) {
    const [a, b] = [c.entities[0]?.name ?? "A", c.entities[1]?.name ?? "B"];
    lines.push("", "Key differences:");
    for (const d of diffs) {
      lines.push(`- ${d.label}: ${a} ${truncateWords(d.a, 15)}; ${b} ${truncateWords(d.b, 15)}`);
    }
  }
  if (c.updatedAt) lines.push("", `Last updated: ${c.updatedAt.slice(0, 10)}`);
  lines.push("", `Full comparison with every attribute, pros and cons: ${url}`);
  return lines.join("\n");
}

// ---------------------------------------------------------------------------
// Runners

async function runCompare(ctx: ToolContext, args: Record<string, unknown>): Promise<ToolOutcome> {
  const a = requireString(args, "item_a", 100);
  const b = requireString(args, "item_b", 100);
  const aSlug = slugifyName(a);
  const bSlug = slugifyName(b);
  if (!aSlug || !bSlug) throw new ToolArgumentError("Both items need at least one letter or number");

  const answer = (c: ComparisonSummary): ToolOutcome => {
    const url = compareUrl(ctx, c.slug, "compare");
    return {
      text: comparisonText(c, url, 120),
      structured: comparisonStructured(c, "compare", url),
      slug: c.slug,
      found: true,
    };
  };

  for (const slug of [`${aSlug}-vs-${bSlug}`, `${bSlug}-vs-${aSlug}`]) {
    const c = await ctx.data.getComparison(slug);
    if (c) return answer(c);
  }

  // "Hulu Live TV" is youtube-tv-vs-hulu-live: match by name before giving up.
  const byName = await ctx.data.findComparison(a, b, 5);
  if (byName.slug) {
    const c = await ctx.data.getComparison(byName.slug);
    if (c) return answer(c);
  }

  const matches = await ctx.data.searchComparisons(`${a} vs ${b}`, 5);
  const hits = matches.length ? matches : byName.closest;
  const lines = [`A Versus B has no comparison page for ${a} vs ${b} yet.`];
  if (hits.length) lines.push("", "Closest comparisons:", ...searchHitLines(ctx, hits, "compare"));
  return {
    text: lines.join("\n"),
    structured: {
      found: false,
      query: `${a} vs ${b}`,
      suggestions: hits.map((h) => ({ title: h.title, slug: h.slug, url: compareUrl(ctx, h.slug, "compare") })),
    },
    slug: null,
    found: false,
  };
}

async function runGetVerdict(ctx: ToolContext, args: Record<string, unknown>): Promise<ToolOutcome> {
  const slug = normalizeComparisonSlug(requireString(args, "slug", 200));
  if (!slug) throw new ToolArgumentError(`"slug" must contain a comparison slug`);
  const c = await ctx.data.getComparison(slug);
  if (!c) {
    let hits = await ctx.data.searchComparisons(slug.replace(/-/g, " "), 5);
    const sides = slug.split("-vs-").map((side) => side.replace(/-/g, " "));
    if (!hits.length && sides.length === 2 && sides[0] && sides[1]) {
      hits = (await ctx.data.findComparison(sides[0], sides[1], 5)).closest;
    }
    const lines = [`No A Versus B comparison page has the slug "${slug}".`];
    if (hits.length) lines.push("", "Closest comparisons:", ...searchHitLines(ctx, hits, "get_verdict"));
    return {
      text: lines.join("\n"),
      structured: {
        found: false,
        slug,
        suggestions: hits.map((h) => ({ title: h.title, slug: h.slug, url: compareUrl(ctx, h.slug, "get_verdict") })),
      },
      slug: null,
      found: false,
    };
  }
  const url = compareUrl(ctx, c.slug, "get_verdict");
  return {
    text: comparisonText(c, url, 180),
    structured: comparisonStructured(c, "get_verdict", url),
    slug: c.slug,
    found: true,
  };
}

async function runListAlternatives(ctx: ToolContext, args: Record<string, unknown>): Promise<ToolOutcome> {
  const item = requireString(args, "item", 100);
  const limit = optionalLimit(args, 5);
  if (!slugifyName(item)) throw new ToolArgumentError(`"item" needs at least one letter or number`);
  const { pageSlug, alternatives } = await ctx.data.getAlternatives(item);
  const alts = alternatives.slice(0, limit);
  // Only linked when the page exists. The comparisons below it are always live.
  const pageUrl = pageSlug
    ? trackedUrl(`${ctx.siteUrl}/alternatives/${pageSlug}`, ctx.client, "list_alternatives")
    : null;

  if (!alts.length) {
    const hits = await ctx.data.searchComparisons(item, 5);
    const lines = [`A Versus B has no list of alternatives to ${item} yet.`];
    if (hits.length) lines.push("", "Comparisons that mention it:", ...searchHitLines(ctx, hits, "list_alternatives"));
    return {
      text: lines.join("\n"),
      structured: {
        found: false,
        item,
        suggestions: hits.map((h) => ({ title: h.title, slug: h.slug, url: compareUrl(ctx, h.slug, "list_alternatives") })),
      },
      slug: null,
      found: false,
    };
  }

  const rows = alts.map((alt) => ({
    name: alt.name,
    comparison: alt.comparisonTitle,
    url: compareUrl(ctx, alt.comparisonSlug, "list_alternatives"),
  }));
  const lines = [
    `Alternatives to ${item} that A Versus B has compared:`,
    ...rows.map((r) => `- ${r.name}: ${r.comparison}, ${r.url}`),
    ...(pageUrl ? ["", `All alternatives to ${item}: ${pageUrl}`] : []),
  ];
  return {
    text: lines.join("\n"),
    structured: { found: true, item, ...(pageUrl ? { url: pageUrl } : {}), alternatives: rows, source: "A Versus B" },
    slug: pageSlug ?? alts[0].comparisonSlug,
    found: true,
  };
}

function tokens(text: string): string[] {
  const stop = new Set(["best", "the", "for", "and", "of", "a", "an", "top", "in", "to", "vs"]);
  return slugifyName(text)
    .split("-")
    .filter((t) => t && !stop.has(t) && !/^\d{4}$/.test(t))
    .map((t) => (t.length > 3 && t.endsWith("s") ? t.slice(0, -1) : t));
}

/** Pick the best-of page whose slug and title share the most words with the topic. */
export function matchBestPage(topic: string, pages: SearchHit[]): SearchHit | null {
  const want = tokens(topic);
  if (!want.length) return null;
  let best: { page: SearchHit; score: number } | null = null;
  for (const page of pages) {
    const have = new Set([...tokens(page.slug), ...tokens(page.title)]);
    const hits = want.filter((t) => have.has(t)).length;
    if (!hits) continue;
    const score = hits / want.length;
    if (!best || score > best.score) best = { page, score };
  }
  return best && best.score >= 0.5 ? best.page : null;
}

async function runBestInCategory(ctx: ToolContext, args: Record<string, unknown>): Promise<ToolOutcome> {
  const topic = requireString(args, "topic", 100);
  const match = matchBestPage(topic, await ctx.data.listBestPages());
  const page = match ? await ctx.data.getBestPage(match.slug) : null;

  if (!page) {
    const hits = await ctx.data.searchComparisons(topic, 5);
    const lines = [`A Versus B has no best-of guide for ${topic} yet.`];
    if (hits.length) lines.push("", "Related comparisons:", ...searchHitLines(ctx, hits, "best_in_category"));
    return {
      text: lines.join("\n"),
      structured: {
        found: false,
        topic,
        suggestions: hits.map((h) => ({ title: h.title, slug: h.slug, url: compareUrl(ctx, h.slug, "best_in_category") })),
      },
      slug: null,
      found: false,
    };
  }

  const base = `${ctx.siteUrl}/best/${page.slug}`;
  const pageUrl = trackedUrl(base, ctx.client, "best_in_category");
  const items = [...page.items].sort((x, y) => x.position - y.position).slice(0, 10);
  const lines = [`${page.title} (A Versus B)`];
  if (page.description) lines.push("", truncateWords(page.description, 60));
  lines.push("", ...items.map((i) => `${i.position}. ${i.name}`));
  if (page.updatedAt) lines.push("", `Last updated: ${page.updatedAt.slice(0, 10)}`);
  lines.push("", `Full guide with why each pick ranks where it does: ${pageUrl}`);
  return {
    text: lines.join("\n"),
    structured: {
      found: true,
      slug: page.slug,
      title: page.title,
      url: pageUrl,
      items: items.map((i) => ({
        position: i.position,
        name: i.name,
        url: trackedUrl(`${base}#${i.anchor}`, ctx.client, "best_in_category"),
      })),
      updatedAt: page.updatedAt,
      source: "A Versus B",
    },
    slug: page.slug,
    found: true,
  };
}

async function runSearch(ctx: ToolContext, args: Record<string, unknown>): Promise<ToolOutcome> {
  const query = requireString(args, "query", 200);
  const limit = optionalLimit(args, 5);
  const hits = (await ctx.data.searchComparisons(query, limit)).slice(0, limit);
  const searchUrl = trackedUrl(
    `${ctx.siteUrl}/search?q=${encodeURIComponent(query)}`,
    ctx.client,
    "search_comparisons",
  );
  if (!hits.length) {
    return {
      text: `No A Versus B comparisons matched "${query}".`,
      structured: { found: false, query, results: [] },
      slug: null,
      found: false,
    };
  }
  const lines = [
    `A Versus B comparisons for "${query}":`,
    ...searchHitLines(ctx, hits, "search_comparisons"),
    "",
    `More results: ${searchUrl}`,
  ];
  return {
    text: lines.join("\n"),
    structured: {
      found: true,
      query,
      results: hits.map((h) => ({
        title: h.title,
        slug: h.slug,
        category: h.category,
        url: compareUrl(ctx, h.slug, "search_comparisons"),
      })),
      moreResults: searchUrl,
    },
    slug: hits[0]?.slug ?? null,
    found: true,
  };
}

const RUNNERS: Record<string, (ctx: ToolContext, args: Record<string, unknown>) => Promise<ToolOutcome>> = {
  compare: runCompare,
  get_verdict: runGetVerdict,
  list_alternatives: runListAlternatives,
  best_in_category: runBestInCategory,
  search_comparisons: runSearch,
};

export async function runTool(
  name: string,
  args: Record<string, unknown>,
  ctx: ToolContext,
): Promise<ToolOutcome> {
  const runner = RUNNERS[name];
  if (!runner) throw new ToolArgumentError(`Unknown tool: ${name}`);
  return runner(ctx, args);
}
