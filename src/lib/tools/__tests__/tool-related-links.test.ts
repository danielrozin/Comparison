import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// Dec 2026: the loan payoff, days between dates and ROI pages showed a
// "Related Comparisons" box with nothing in it once their targets were
// retired, and the database tool pages linked stored /compare slugs that
// no longer exist.
const read = (p: string) => readFileSync(join(process.cwd(), p), "utf8");

describe("tool pages' related links", () => {
  it.each([
    "src/app/tools/days-between-dates/page.tsx",
    "src/app/tools/loan-payoff-calculator/page.tsx",
    "src/app/tools/roi-calculator/page.tsx",
    "src/app/tools/age-calculator/page.tsx",
  ])("%s hides the box when no link is left", (path) => {
    const src = read(path);
    expect(src).toContain("filterLiveInternalLinks(");
    expect(src).toMatch(/relatedLinks\.length > 0 && \(\s*<aside/);
  });

  it("database tool pages only link live comparisons", () => {
    const src = read("src/app/tools/[slug]/page.tsx");
    expect(src).toContain("filterLiveInternalLinks(");
    expect(src).not.toMatch(/relatedComparisonSlugs\.map\(\(s\) => \{/);
    expect(src).toMatch(/relatedLinks\.length > 0 && \(\s*<aside/);
  });
});

describe("/tools index", () => {
  // Dec 2026: it listed only the database guides, each under "Use tool",
  // and none of the real calculators.
  const src = read("src/app/tools/page.tsx");

  it.each(["age-calculator", "days-between-dates", "loan-payoff-calculator", "roi-calculator"])(
    "lists the %s calculator",
    (slug) => {
      expect(src).toContain(`slug: "${slug}"`);
    },
  );

  it("labels guides as guides, not tools", () => {
    expect(src).toContain('"Read guide"');
    // The old card label stood alone on its own line in the JSX.
    expect(src).not.toMatch(/^\s*Use tool\s*$/m);
  });
});
