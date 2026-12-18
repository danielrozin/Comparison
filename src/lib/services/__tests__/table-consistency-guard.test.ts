import { describe, expect, it } from "vitest";
import {
  findTableContradictions,
  normalizeMetricLabel,
} from "@/lib/services/table-consistency-guard";
import { applyCompareContentOverride } from "@/lib/data/compare-content-overrides";
import type { ComparisonPageData } from "@/types";

const entities = [
  { id: "a", name: "PlayStation 5" },
  { id: "b", name: "Xbox Series X" },
];

describe("normalizeMetricLabel", () => {
  it("ignores case, year brackets and punctuation", () => {
    expect(normalizeMetricLabel("Exclusive Games Available (2026)")).toBe("exclusive games available");
    expect(normalizeMetricLabel("exclusive games available")).toBe("exclusive games available");
  });
});

describe("findTableContradictions", () => {
  it("flags a key difference whose figure disagrees with the same-named row", () => {
    const hits = findTableContradictions({
      entities,
      keyDifferences: [
        { label: "Exclusive Games Available", entityAValue: "25+ major exclusives", entityBValue: "15+ major exclusives" },
      ],
      attributes: [
        {
          name: "Exclusive Games Available (2026)",
          values: [
            { entityId: "a", valueText: "40+ exclusives" },
            { entityId: "b", valueText: "25+ exclusives" },
          ],
        },
      ],
    });
    expect(hits.map((h) => h.entity)).toEqual(["PlayStation 5", "Xbox Series X"]);
  });

  it("passes figures that agree within rounding and skips ranges", () => {
    const hits = findTableContradictions({
      entities,
      keyDifferences: [
        { label: "GPU", entityAValue: "10.3 TFLOPS", entityBValue: "12 TFLOPS" },
        { label: "AAA Titles", entityAValue: "6-8 titles", entityBValue: "3-4 titles" },
      ],
      attributes: [
        { name: "GPU", values: [{ entityId: "a", valueText: "10.28 TFLOPS" }, { entityId: "b", valueText: "12 TFLOPS" }] },
        { name: "AAA titles", values: [{ entityId: "a", valueText: "26" }, { entityId: "b", valueText: "18" }] },
      ],
    });
    expect(hits).toEqual([]);
  });
});

describe("ps5-vs-xbox-series-x override", () => {
  it("drops the unsourced exclusive and Game Pass rows from both tables", () => {
    const page = {
      slug: "ps5-vs-xbox-series-x",
      entities: [
        { id: "a", name: "PlayStation 5", pros: [], cons: [] },
        { id: "b", name: "Xbox Series X", pros: [], cons: ["Fewer exclusive games compared to PlayStation (15+ vs 25+)"] },
      ],
      keyDifferences: [
        { label: "GPU", entityAValue: "10.3 TFLOPS", entityBValue: "12 TFLOPS", winner: "b" },
        { label: "Exclusive Games Available", entityAValue: "25+", entityBValue: "15+", winner: "a" },
        { label: "Game Pass Monthly Cost", entityAValue: "$11.99/month", entityBValue: "$9.99/month", winner: "b" },
      ],
      attributes: [
        { slug: "gpu", name: "GPU", values: [] },
        { slug: "exclusives", name: "Exclusive Games Available (2026)", values: [] },
        { slug: "aaa", name: "AAA Exclusive Releases (2024-2026)", values: [] },
      ],
      faqs: [],
    } as unknown as ComparisonPageData;

    const out = applyCompareContentOverride("ps5-vs-xbox-series-x", page);
    expect(out.keyDifferences.map((d) => d.label)).toEqual(["GPU"]);
    expect(out.attributes.map((a) => a.name)).toEqual(["GPU"]);
    expect(out.entities[1].cons).toEqual(["Fewer console exclusives than PlayStation"]);
  });
});
