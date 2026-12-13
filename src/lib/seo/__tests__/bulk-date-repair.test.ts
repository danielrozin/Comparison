import { describe, expect, it } from "vitest";
import { findBulkWindows, realLastModified } from "../bulk-date-repair";

const d = (s: string) => new Date(s);

describe("bulk date repair", () => {
  it("flags a minute with many stamps as a bulk window, not a normal edit", () => {
    const stamps = [
      ...Array.from({ length: 30 }, (_, i) => d(`2026-12-01T09:00:0${i % 9}.000Z`)),
      d("2026-11-25T16:16:58.624Z"),
    ];
    expect([...findBulkWindows(stamps)]).toEqual(["2026-12-01T09:00"]);
  });

  it("uses the newest real event before the bulk stamp", () => {
    expect(
      realLastModified({
        updatedAt: d("2026-12-01T09:00:07.376Z"),
        createdAt: d("2026-05-28T07:04:04.952Z"),
        publishedAt: d("2026-08-30T13:53:23.847Z"),
        reviewedAt: null,
        lastRefreshedAt: d("2026-10-03T00:00:00.000Z"),
        lastContentLogAt: d("2026-09-01T00:00:00.000Z"),
      })?.toISOString(),
    ).toBe("2026-10-03T00:00:00.000Z");
  });

  it("ignores events at or after the bulk stamp and returns null when nothing is left", () => {
    expect(
      realLastModified({
        updatedAt: d("2026-12-01T09:00:07.000Z"),
        createdAt: d("2026-12-01T09:00:01.000Z"),
        publishedAt: d("2026-12-02T00:00:00.000Z"),
        reviewedAt: null,
        lastRefreshedAt: null,
        lastContentLogAt: null,
      }),
    ).toBeNull();
  });
});
