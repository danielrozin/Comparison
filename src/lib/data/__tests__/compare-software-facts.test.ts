import { describe, expect, it } from "vitest";
import { applyCompareContentOverride, compareFactCheckDate } from "@/lib/data/compare-content-overrides";
import { SOFTWARE_FACTS } from "@/lib/data/compare-software-facts";
import type { ComparisonPageData } from "@/types";

/** What readers will see from a correction: its new text, without the old text it replaces or its sources. */
function newText(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(newText);
  if (value && typeof value === "object") return Object.values(value).flatMap(newText);
  return [];
}

describe("software facts corrected with the user experience section", () => {
  const entries = Object.entries(SOFTWARE_FACTS);

  it.each(entries)("%s names a checked page for its facts and its date", (slug, fix) => {
    expect(fix.checkedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(compareFactCheckDate(slug)).toBe(fix.checkedOn);
    expect(fix.sources?.length).toBeGreaterThan(0);
    for (const source of fix.sources ?? []) expect(source.url).toMatch(/^https:\/\//);
  });

  it.each(entries)("%s doesn't bring back a figure it retires", (_slug, fix) => {
    // Leave out the lists that name old text on purpose: rows dropped, claims retired, sources.
    const shown = Object.entries(fix).filter(([key]) => !/^(drop|retired|sources)/.test(key));
    const text = shown.flatMap(([, value]) => newText(value)).join("\n").toLowerCase();
    for (const claim of fix.retiredClaims ?? []) expect(text).not.toContain(claim.toLowerCase());
  });

  it("reaches the page: old Slack text is replaced", () => {
    const page = {
      shortAnswer: "stored short answer",
      verdict: "stored verdict",
      keyDifferences: [],
      attributes: [],
      entities: [],
      faqs: [],
    } as unknown as ComparisonPageData;
    const out = applyCompareContentOverride("slack-vs-microsoft-teams", page);
    expect(out.shortAnswer).toBe(SOFTWARE_FACTS["slack-vs-microsoft-teams"].shortAnswer);
    expect(out.shortAnswer).not.toBe(page.shortAnswer);
  });
});
