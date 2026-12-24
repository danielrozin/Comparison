import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { COMPARE_CONTENT_OVERRIDES } from "@/lib/data/compare-content-overrides";

// Dec 24, 2026: four top landing pages still stated old figures in places the
// January 2027 round didn't reach (stored meta descriptions and analysis text).
describe("Dec 24, 2026 fixes", () => {
  it("replaces the stale meta descriptions on UFC vs Boxing and NFL vs NBA revenue", () => {
    const ufc = COMPARE_CONTENT_OVERRIDES["ufc-vs-boxing"].metaDescription ?? "";
    expect(ufc).toContain("$1.5 billion in 2025");
    expect(ufc).not.toMatch(/7\.4B|340%/);
    const nfl = COMPARE_CONTENT_OVERRIDES["nfl-vs-nba-revenue"].metaDescription ?? "";
    expect(nfl).toContain("$23.5B");
    expect(nfl).not.toMatch(/18\.6B|10\.3B|115M/);
    expect(ufc.length).toBeLessThanOrEqual(200);
    expect(nfl.length).toBeLessThanOrEqual(200);
  });

  it("updates the NFL vs NBA revenue page title", () => {
    const src = readFileSync(path.resolve(process.cwd(), "src/pages/compare/[slug].tsx"), "utf8");
    expect(src).toContain("NFL vs NBA Revenue: $23.5B vs $13.7B Explained");
    expect(src).not.toContain("$18.6B vs $10.3B Explained");
  });

  it("fixes Tyson's record and Ali's third title in the analysis, keeping the Nov round", () => {
    const o = COMPARE_CONTENT_OVERRIDES["mike-tyson-vs-muhammad-ali"];
    const passages = JSON.stringify(o.expertAnalysisReplacements);
    expect(passages).toContain("50\u20137 with 2 no contests");
    expect(passages).toContain("Leon Spinks in their 1978 rematch");
    // Earlier round still applied.
    expect(o.keyDifferences?.["Professional Win Rate"]?.entityAValue).toBe("50 wins from 59 fights (84.7%)");
  });

  it("brings Paramount+ vs Peacock analysis prices in line with the table", () => {
    const o = COMPARE_CONTENT_OVERRIDES["paramount-vs-peacock"];
    const passages = Object.values(o.expertAnalysisReplacements ?? {}).join(" ");
    expect(passages).toContain("Essential ($8.99/month");
    expect(passages).toContain("Premium ($12.99/month");
    expect(passages).toContain("Premium Plus ($19.99/month");
    expect(passages).not.toMatch(/\$7\.99|WWE/);
    expect(o.attributes?.["yoy-growth-rate"]?.["Paramount+"]?.valueText).toContain("79.1M");
    expect(o.dropAttributeSlugs).toContain("global-subscriber-base");
    expect(o.sources?.some((s) => s.claim.includes("77.9M"))).toBe(false);
  });
});
