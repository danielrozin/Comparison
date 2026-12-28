import { describe, expect, it } from "vitest";
import { applyCompareContentOverride, COMPARE_CONTENT_OVERRIDES } from "@/lib/data/compare-content-overrides";

const SLUG = "playstation-plus-vs-steam";

describe("PlayStation Plus vs Steam facts (Dec 28, 2026)", () => {
  const o = COMPARE_CONTENT_OVERRIDES[SLUG];

  it("states one PS Plus price and one Steam library size everywhere it writes them", () => {
    const corrected = JSON.stringify({ ...o, retiredClaims: undefined, sources: undefined, prosCons: undefined });
    expect(corrected).not.toMatch(/\$11\.99|(?<!\d)50,000\+|130,000\+|about 400/);
    for (const field of [o.metaDescription, o.quickAnswerKeyFact, o.entityText?.Steam?.shortDesc]) {
      expect(field).toContain("150,000+");
    }
    expect(o.metaDescription).toContain("$10.99 a month or $79.99 a year");
    expect(o.metaDescription!.length).toBeLessThanOrEqual(160);
    expect(o.metaTitle).not.toMatch(/2025/);
    expect(o.attributes?.["playstation-exclusive-aaa-franchises"]?.["PlayStation Plus"]?.valueText).not.toMatch(/50\+/);
  });

  it("cites Sony and SteamDB for the figures", () => {
    const urls = (o.sources ?? []).map((s) => s.url);
    expect(urls).toContain("https://www.playstation.com/en-us/ps-plus/");
    expect(urls).toContain("https://steamdb.info/stats/releases/");
    expect(urls.join(" ")).not.toMatch(/platprices|steampageanalyzer|thecontrollerpeople/);
    expect(o.checkedOn).toBe("2026-12-28");
  });

  it("puts the corrected title and description on the page's metadata", () => {
    const stored = {
      entities: [],
      keyDifferences: [],
      attributes: [],
      faqs: [],
      metadata: { metaTitle: "Steam vs PlayStation Plus 2025: Pricing, Library, Exclusives", metaDescription: "old" },
    } as unknown as Parameters<typeof applyCompareContentOverride>[1];
    const out = applyCompareContentOverride(SLUG, stored) as unknown as { metadata: { metaTitle: string; metaDescription: string } };
    expect(out.metadata.metaTitle).toBe("Steam vs PlayStation Plus: Price, Library & Exclusives");
    expect(out.metadata.metaDescription).toBe(o.metaDescription);
  });
});
