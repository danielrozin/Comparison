import { describe, expect, it } from "vitest";
import type { ComparisonEntityData } from "@/types";
import { compareCtaIntent, showsProLines } from "../compare-cta-intent";

const entity = (partner?: string) =>
  ({ name: "X", affiliateLinks: partner ? [{ url: "https://example.com", partner }] : undefined }) as unknown as ComparisonEntityData;

describe("compareCtaIntent", () => {
  it("treats software and business categories as try pages", () => {
    expect(compareCtaIntent([entity(), entity()], "Software")).toBe("try");
    expect(compareCtaIntent([entity("brand"), entity()], "vpn-security")).toBe("try");
  });

  it("treats other pages with a real link as shop pages", () => {
    expect(compareCtaIntent([entity("amazon"), entity()], "gaming")).toBe("shop");
  });

  it("treats pages with nothing to buy as info pages", () => {
    expect(compareCtaIntent([entity("generic"), entity()], "sports")).toBe("info");
    expect(compareCtaIntent([entity(), entity()], null)).toBe("info");
  });

  it("shows Pro lines only on try pages", () => {
    expect(showsProLines("try")).toBe(true);
    expect(showsProLines("shop")).toBe(false);
    expect(showsProLines("info")).toBe(false);
  });
});
