import { NextRequest, NextResponse } from "next/server";
import { siteDataSource } from "@/lib/mcp/data-source";
import { connectorDisagreements } from "@/lib/mcp/page-check";
import { runTool, type ToolContext } from "@/lib/mcp/tools";
import { getLiveCatalog } from "@/lib/services/live-catalog";
import { SITE_URL } from "@/lib/utils/constants";
import type { ComparisonPageData } from "@/types";

// GET /api/cron/connector-audit?check=compare|best|alternatives&offset=0&limit=100
//
// Checks connector answers against the public pages, one batch at a time:
//   compare       each live comparison: same facts as the page, page answers
//                 200, and a page is found by the names of its two sides.
//                 `otherPage` lists matchups where the names give a second
//                 live page about the same two things
//   best          each best-of guide: page answers 200 and holds every pick
//   alternatives  each compared item: the alternatives page linked answers 200
//
// Read-only and not on a schedule. Calls the tools directly, so nothing is
// counted in the connector's PostHog events. Needs CRON_SECRET in production;
// preview deployments are already behind Vercel sign-in.

export const dynamic = "force-dynamic";
export const maxDuration = 120;

const PARALLEL_FETCHES = 8;
const MAX_BATCH = 200;

const ctx: ToolContext = { data: siteDataSource, siteUrl: SITE_URL, client: "other" };

function allowed(request: NextRequest): boolean {
  if (process.env.VERCEL_ENV === "preview") return true;
  const secret = process.env.CRON_SECRET;
  return Boolean(secret) && request.headers.get("authorization") === `Bearer ${secret}`;
}

async function fetchPage(path: string, method: "GET" | "HEAD" = "GET") {
  const response = await fetch(`${SITE_URL}${path}`, {
    method,
    redirect: "manual",
    cache: "no-store",
    headers: { "User-Agent": "aversusb-connector-audit" },
  });
  return { status: response.status, html: method === "GET" ? await response.text() : "" };
}

/** The comparison the public page was rendered from. */
function pageComparison(html: string): ComparisonPageData | null {
  const json = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/)?.[1];
  if (!json) return null;
  try {
    return JSON.parse(json)?.props?.pageProps?.comparison ?? null;
  } catch {
    return null;
  }
}

async function checkCompare(slug: string, note: (text: string) => void): Promise<string[]> {
  const { status, html } = await fetchPage(`/compare/${slug}`);
  if (status !== 200) return [`page answers ${status}`];
  const page = pageComparison(html);
  if (!page) return ["page data could not be read"];
  const problems = await connectorDisagreements(page, siteDataSource, SITE_URL);
  if (page.entities.length === 2) {
    const [a, b] = page.entities.map((entity) => entity.name.slice(0, 100));
    const { structured } = await runTool("compare", { item_a: a, item_b: b }, ctx);
    if (structured.found !== true) problems.push(`not found by name (${a} vs ${b})`);
    else if (structured.slug !== slug) note(`${a} vs ${b}: ${String(structured.slug)}`);
  }
  return problems;
}

function decode(html: string): string {
  return html.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"');
}

async function checkBest(slug: string): Promise<string[]> {
  const page = await siteDataSource.getBestPage(slug);
  if (!page) return ["the connector does not find the guide"];
  const { status, html } = await fetchPage(`/best/${slug}`);
  if (status !== 200) return [`page answers ${status}`];
  const text = decode(html);
  return [page.title, ...page.items.map((item) => item.name)]
    .filter((name) => !text.includes(name))
    .map((name) => `not on the page: ${name}`);
}

async function checkAlternatives(item: string): Promise<string[]> {
  const { pageSlug, alternatives } = await siteDataSource.getAlternatives(item);
  if (alternatives.length === 0) return ["the connector lists no alternatives"];
  if (!pageSlug) return [];
  const { status } = await fetchPage(`/alternatives/${pageSlug}`, "HEAD");
  return status === 200 ? [] : [`/alternatives/${pageSlug} answers ${status}`];
}

export async function GET(request: NextRequest) {
  if (!allowed(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const params = request.nextUrl.searchParams;
  const check = params.get("check") ?? "compare";
  const offset = Math.max(0, Number(params.get("offset")) || 0);
  const limit = Math.min(MAX_BATCH, Math.max(1, Number(params.get("limit")) || 100));

  const catalog = await getLiveCatalog();
  const kinds: Record<string, { all: () => Promise<string[]>; run: (key: string, note: (text: string) => void) => Promise<string[]> }> = {
    compare: { all: async () => catalog.map((page) => page.slug), run: checkCompare },
    best: { all: async () => (await siteDataSource.listBestPages()).map((page) => page.slug), run: checkBest },
    alternatives: {
      all: async () => [
        ...new Set(catalog.filter((page) => page.entities.length === 2).flatMap((page) => page.entities.map((e) => e.name.slice(0, 100)))),
      ],
      run: checkAlternatives,
    },
  };
  const kind = kinds[check];
  if (!kind) return NextResponse.json({ error: "Unknown check" }, { status: 400 });

  const all = await kind.all();
  const batch = all.slice(offset, offset + limit);
  const problems: Record<string, string[]> = {};
  const otherPage: Record<string, string> = {};
  const queue = [...batch];
  await Promise.all(
    Array.from({ length: PARALLEL_FETCHES }, async () => {
      for (let key = queue.shift(); key !== undefined; key = queue.shift()) {
        const found = await kind.run(key, (text) => { otherPage[key] = text; }).catch((err: unknown) => [`check failed: ${String(err)}`]);
        if (found.length > 0) problems[key] = found;
      }
    }),
  );

  return NextResponse.json(
    { check, total: all.length, offset, checked: batch.length, withProblems: Object.keys(problems).length, problems, otherPage },
    { headers: { "Cache-Control": "no-store" } },
  );
}
