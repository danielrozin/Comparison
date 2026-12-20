import { describe, expect, it } from "vitest";
import { isReliableRank, RELIABLE_RANK_LIMIT } from "@/lib/dataforseo/rank-reliability";

describe("isReliableRank", () => {
  it("trusts positions 1 to 30", () => {
    expect(RELIABLE_RANK_LIMIT).toBe(30);
    expect(isReliableRank(1)).toBe(true);
    expect(isReliableRank(30)).toBe(true);
  });

  it("flags positions past 30 and missing ranks", () => {
    expect(isReliableRank(31)).toBe(false);
    expect(isReliableRank(87)).toBe(false);
    expect(isReliableRank(0)).toBe(false);
    expect(isReliableRank(null)).toBe(false);
    expect(isReliableRank(undefined)).toBe(false);
  });
});
