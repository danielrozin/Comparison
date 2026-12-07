import { describe, expect, it } from "vitest";
import { AFFILIATE_PROGRAMS, findTrackedProgram, TRACKED_PARTNERS } from "@/lib/affiliate/programs";
import { applyAffiliateCompareRule } from "@/lib/affiliate/buyable-compare";
import type { ComparisonEntityData } from "@/types";

describe("affiliate program registry", () => {
  it("has unique ids and https tracking links", () => {
    const ids = AFFILIATE_PROGRAMS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const p of AFFILIATE_PROGRAMS) if (p.trackingUrl) expect(p.trackingUrl).toMatch(/^https:\/\//);
  });

  it("matches tracked brands by entity name only", () => {
    expect(findTrackedProgram("Wix")?.id).toBe("wix");
    expect(findTrackedProgram("Wix.com")?.id).toBe("wix");
    expect(findTrackedProgram("InVideo AI")?.id).toBe("invideo");
    expect(findTrackedProgram("Wixel")).toBeNull();
    expect(findTrackedProgram("WordPress")).toBeNull();
  });

  it("keeps tracked links on non-shop compares and drops untracked ones", () => {
    const entities = [
      { name: "Wix", affiliateLinks: [{ url: "https://wix.pxf.io/x", partner: "impact", label: "Get Wix" }] },
      { name: "WordPress", affiliateLinks: [{ url: "https://wordpress.org", partner: "brand", label: "Get WordPress" }] },
    ] as unknown as ComparisonEntityData[];
    const out = applyAffiliateCompareRule(entities, { buyable: false, reason: "category-not-buyable" });
    expect(out[0].affiliateLinks).toHaveLength(1);
    expect(TRACKED_PARTNERS.has(out[0].affiliateLinks![0].partner)).toBe(true);
    expect(out[1].affiliateLinks).toHaveLength(0);
  });
});
