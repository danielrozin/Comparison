import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { isoDay, TEMPLATE_CONTENT_YEAR } from "@/lib/seo/content-dates";

// Pages whose titles, descriptions or schema dates used to come from the clock.
// Google's Dec 10, 2026 rater guidelines rate fake dates Low or Lowest, so a
// year or "modified" date here must never move by itself (see content-dates.ts).
const FILES = [
  "src/app/entity/[slug]/page.tsx",
  "src/app/alternatives/[slug]/page.tsx",
  "src/app/reviews/[slug]/page.tsx",
  "src/app/guides/[slug]/page.tsx",
  "src/app/guides/page.tsx",
  "src/app/hub/[slug]/page.tsx",
  "src/lib/seo/hub-schemas.ts",
  "src/app/best/[slug]/page.tsx",
  "src/app/llm-comparisons/page.tsx",
  "src/app/studies/page.tsx",
  "src/pages/compare/[slug].tsx",
  "src/app/about/page.tsx",
  "src/app/contact/page.tsx",
  "src/app/terms/page.tsx",
  "src/app/privacy/page.tsx",
  "src/app/disclaimer/page.tsx",
  "src/app/acceptable-use/page.tsx",
  "src/app/cookie-policy/page.tsx",
  "src/app/partnerships/page.tsx",
  "src/app/requests/page.tsx",
  "src/app/embed/page.tsx",
  "src/app/developers/page.tsx",
  "src/app/who-is-this-for/page.tsx",
  "src/app/tools/page.tsx",
  "src/app/tools/roi-calculator/page.tsx",
  "src/app/tools/loan-payoff-calculator/page.tsx",
  "src/app/tools/days-between-dates/page.tsx",
  "src/app/tools/age-calculator/page.tsx",
];

const read = (f: string) => readFileSync(path.resolve(process.cwd(), f), "utf8");

describe("no clock-based years or modified dates", () => {
  it.each(FILES)("%s takes no year from the clock except the copyright line", (f) => {
    const bad = read(f)
      .split("\n")
      .filter((l) => l.includes("new Date().getFullYear()") && !/copyright/i.test(l));
    expect(bad).toEqual([]);
  });

  it.each(FILES)("%s sets no schema or meta date from the clock", (f) => {
    const bad = read(f)
      .split("\n")
      .filter((l) => /new Date\(\)\.toISOString\(\)/.test(l));
    expect(bad).toEqual([]);
  });

  it("entity profile schema has no clock date", () => {
    const src = read("src/lib/seo/schema.ts");
    const fn = src.slice(src.indexOf("export function profilePageSchema"));
    const body = fn.slice(0, fn.indexOf("\n}\n") + 2);
    const clockLines = body.split("\n").filter((l) => /new Date\(\)/.test(l) && !/copyright/i.test(l));
    expect(clockLines).toEqual([]);
  });

  it("isoDay keeps stored dates and drops missing or invalid ones", () => {
    expect(isoDay("2026-12-01T10:00:00Z")).toBe("2026-12-01");
    expect(isoDay(new Date("2026-07-11T00:00:00Z"))).toBe("2026-07-11");
    expect(isoDay(null)).toBeUndefined();
    expect(isoDay("not a date")).toBeUndefined();
  });

  it("template year is fixed until a PR rechecks the templated pages", () => {
    expect(TEMPLATE_CONTENT_YEAR).toBe(2026);
  });
});
