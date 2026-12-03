import { describe, expect, it } from "vitest";
import {
  STREAMING_SERVICES,
  BUNDLES,
  studyFigures,
  annualSaving,
} from "@/lib/data/streaming-prices-dec-2026";
import { COMPARE_CONTENT_OVERRIDES } from "@/lib/data/compare-content-overrides";

describe("streaming price study", () => {
  it("only uses source URLs that back a checked claim in the fact-fix data", () => {
    const checked = new Set(
      Object.values(COMPARE_CONTENT_OVERRIDES).flatMap((o) => (o.sources ?? []).map((s) => s.url)),
    );
    for (const s of STREAMING_SERVICES) expect(checked.has(s.source.url)).toBe(true);
    for (const b of BUNDLES) expect(checked.has(b.source.url)).toBe(true);
  });

  it("derives the headline figures from the rows", () => {
    const f = studyFigures();
    expect(f.cheapestMonthly).toBe(50.45); // 8.99 + 12.49 + 10.99 + 8.99 + 8.99
    expect(f.topMonthly).toBe(105.45); // 26.99 + 21.49 + 22.99 + 13.99 + 19.99
    expect(f.tiedAtLowest.map((t) => t.name)).toEqual(["Netflix", "Paramount+", "Peacock"]);
    expect(f.priciest.name).toBe("Netflix");
    expect(f.bundleSavingMonthly).toBe(1.49); // 12.49 + 10.99 − 21.99
    expect(f.smartYearly).toBe(569.63);
    expect(f.smartSavingYearly).toBe(35.77);
  });

  it("computes annual-plan savings", () => {
    expect(annualSaving({ name: "x", monthly: 8.99, annual: 89.99 })).toEqual({ dollars: 17.89, pct: 17 });
    expect(annualSaving({ name: "x", monthly: 8.99 })).toBeNull();
  });
});
