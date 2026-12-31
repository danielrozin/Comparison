import { describe, expect, it } from "vitest";
import { applyCompareContentOverride, compareFactCheckDate } from "@/lib/data/compare-content-overrides";
import { toLivePage } from "@/lib/comparison/live-page";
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

  it.each(entries)("%s shows only the rows it checked, under its own sources", (slug, fix) => {
    const names = [
      ...new Set([fix.entityText, fix.prosCons, ...Object.values(fix.attributes ?? {})].flatMap((byName) => Object.keys(byName ?? {}))),
    ];
    const attributes = [...(fix.keepAttributeSlugs ?? []), "an-older-row-behind-the-25-row-limit"].map((row) => ({
      id: row,
      slug: row,
      name: row,
      unit: "count",
      category: null,
      dataType: "text",
      higherIsBetter: null,
      // Only the first product has a stored value, as on many of these pages.
      values: [{ entityId: "0", valueText: "old", valueNumber: null, valueBoolean: null }],
    }));
    const page = {
      shortAnswer: "",
      verdict: "",
      keyDifferences: [],
      attributes,
      entities: names.map((name, id) => ({ id: String(id), name, pros: [], cons: [] })),
      faqs: [],
      quickAnswer: { tldr: "", keyFact: "", winnerName: "Depends on use case", winnerReason: "" },
    } as unknown as ComparisonPageData;
    const out = applyCompareContentOverride(slug, page);

    expect(fix.keepAttributeSlugs?.length).toBeGreaterThan(0);
    expect(out.attributes.map((row) => row.slug)).toEqual(fix.keepAttributeSlugs);
    for (const row of Object.keys(fix.attributes ?? {})) expect(fix.keepAttributeSlugs).toContain(row);
    for (const row of out.attributes) {
      const patched = names.filter((name) => fix.attributes?.[row.slug]?.[name]);
      for (const name of patched) {
        const value = row.values.find((v) => v.entityId === String(names.indexOf(name)));
        expect(value?.valueText, `${row.slug}: ${name}`).toBe(fix.attributes?.[row.slug][name].valueText);
      }
      if (fix.attributeUnits && row.slug in fix.attributeUnits) expect(row.unit).toBe(fix.attributeUnits[row.slug]);
    }
    if (fix.quickAnswerWinnerName === null) expect(out.quickAnswer?.winnerName).toBeNull();
    // Without a stored quick answer the verdict card would crown whoever wins more rows.
    if (fix.quickAnswerWinnerName === null) {
      const unanswered: ComparisonPageData = { ...page, quickAnswer: undefined };
      expect(applyCompareContentOverride(slug, unanswered).quickAnswer?.winnerName).toBeNull();
    }
    expect(out.citationStats?.lastResearched).toBe(fix.checkedOn);
    expect(out.citationStats?.sourceCount).toBe(new Set(fix.sources?.map((source) => source.url)).size);
  });

  it("keeps the price row when the corrections run on a page that already has them", () => {
    const values = ["0", "1"].map((entityId) => ({ entityId, valueText: "old", valueNumber: null, valueBoolean: null }));
    const stored = {
      slug: "cursor-vs-copilot",
      title: "Cursor vs GitHub Copilot",
      shortAnswer: "",
      verdict: "",
      keyDifferences: [{ label: "Pricing", entityAValue: "old", entityBValue: "old", winner: "a" }],
      attributes: [
        { id: "1", slug: "pricing", name: "Pricing", unit: null, category: null, dataType: "text", higherIsBetter: null, values },
      ],
      // A stored name the correction doesn't know, so the table rebuilds the row from the key difference.
      entities: ["Cursor", "Copilot"].map((name, id) => ({ id: String(id), name, slug: name, pros: [], cons: [] })),
      faqs: [],
    } as unknown as ComparisonPageData;
    const once = toLivePage(stored);
    expect(once.attributes.map((row) => row.name)).toEqual(["Pricing"]);
    expect(toLivePage(once).attributes).toEqual(once.attributes);
  });
});
