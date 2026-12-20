import { describe, expect, it } from "vitest";
import { visibleCompareHeading } from "@/components/comparison/ComparisonHero";

describe("visibleCompareHeading", () => {
  it("drops the generator's ' | Comparison' suffix", () => {
    expect(visibleCompareHeading("Mac vs Windows: Complete Comparison (2026) | Comparison")).toBe(
      "Mac vs Windows: Complete Comparison (2026)",
    );
  });

  it("drops the site name suffix", () => {
    expect(visibleCompareHeading("Surfshark vs NordVPN | A Versus B")).toBe("Surfshark vs NordVPN");
  });

  it("leaves other headings alone", () => {
    expect(visibleCompareHeading("Surfshark vs NordVPN 2026: Speed, Price & Features")).toBe(
      "Surfshark vs NordVPN 2026: Speed, Price & Features",
    );
  });
});
