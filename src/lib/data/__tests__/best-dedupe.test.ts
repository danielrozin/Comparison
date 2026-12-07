import { describe, expect, it } from "vitest";
import { BEST_CONSOLIDATIONS, BEST_REDIRECTS, isRedirectedBestSlug } from "@/lib/redirects/best-redirects";
import { BEST_CONFIG } from "@/lib/data/best-entries";
import { softenTestingClaims } from "@/lib/data/best-claims";

describe("best-page consolidation", () => {
  it("never points at a redirected slug and keeps static survivors live", () => {
    for (const to of Object.values(BEST_CONSOLIDATIONS)) expect(isRedirectedBestSlug(to)).toBe(false);
    for (const slug of Object.keys(BEST_CONFIG)) expect(isRedirectedBestSlug(slug)).toBe(false);
    expect(BEST_REDIRECTS.every((r) => r.permanent)).toBe(true);
  });
});

describe("testing-claim rewrite", () => {
  it("turns unearned testing claims into comparison language", () => {
    expect(softenTestingClaims("We tested 15 flagship phones.")).toBe("We compared 15 flagship phones.");
    expect(softenTestingClaims("Best VPN 2026: Top 5 Ranked & Tested")).toBe("Best VPN 2026: Top 5 Ranked & Compared");
    expect(softenTestingClaims("trackers tested for step accuracy")).toBe("trackers compared on step accuracy");
    expect(softenTestingClaims("court-tested no-log policy")).toBe("court-tested no-log policy");
  });
});
