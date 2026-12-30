// Does a connector answer say what its page says?
//
// Used by the CI test (every corrected and in-repo page) and by
// /api/cron/connector-audit (every live page).

import type { ComparisonPageData } from "@/types";
import { runTool, truncateWords, type McpDataSource, type ToolContext } from "./tools";

type PageFacts = Pick<
  ComparisonPageData,
  "slug" | "title" | "shortAnswer" | "verdict" | "keyDifferences" | "entities" | "quickAnswer" | "metadata"
>;

function sameTime(a: unknown, b: unknown): boolean {
  if (!a || !b) return !a && !b;
  return new Date(String(a)).getTime() === new Date(String(b)).getTime();
}

/** Every fact the get_verdict answer states differently from the page. Empty when they agree. */
export async function connectorDisagreements(page: PageFacts, data: McpDataSource, siteUrl: string): Promise<string[]> {
  const ctx: ToolContext = { data, siteUrl, client: "other" };
  const { structured, text } = await runTool("get_verdict", { slug: page.slug }, ctx);
  if (structured.found !== true) return ["the connector does not find the page"];

  const problems: string[] = [];
  const check = (field: string, answer: unknown, onPage: unknown) => {
    if (JSON.stringify(answer ?? null) !== JSON.stringify(onPage ?? null)) {
      problems.push(`${field}: connector ${JSON.stringify(answer ?? null)}, page ${JSON.stringify(onPage ?? null)}`);
    }
  };

  const [a, b] = page.entities;
  check("slug", structured.slug, page.slug);
  check("title", structured.title, page.title);
  check("short answer", structured.shortAnswer, page.shortAnswer ?? page.quickAnswer?.tldr);
  check("winner", structured.winner, page.quickAnswer?.winnerName);
  check("items", structured.items, page.entities.slice(0, 2).map((entity) => entity.name));
  check(
    "key differences",
    structured.keyDifferences,
    page.keyDifferences.slice(0, 5).map((d) => ({
      label: d.label,
      a: d.entityAValue,
      b: d.entityBValue,
      ...(d.winner ? { winner: d.winner === "a" ? a?.name : d.winner === "b" ? b?.name : "tie" } : {}),
    })),
  );
  if (page.verdict && !text.includes(truncateWords(page.verdict, 180))) problems.push("verdict: not the page's verdict");
  const updated = page.metadata?.updatedAt ?? page.metadata?.publishedAt;
  if (!sameTime(structured.updatedAt, updated)) {
    problems.push(`last updated: connector ${String(structured.updatedAt)}, page ${String(updated)}`);
  }
  return problems;
}
