import { describe, expect, it } from "vitest";
import { hubCopyrightNotice, hubDateModified, newestChangeDate } from "../hub-dates";

describe("hub dates", () => {
  it("uses the newest real change, not today", () => {
    expect(
      newestChangeDate(["2026-11-29T00:16:22.203Z", new Date("2026-12-01T09:00:00Z"), null, undefined, "2026-06-22"]),
    ).toBe("2026-12-01");
  });

  it("ignores invalid dates and gives nothing when none is known", () => {
    expect(newestChangeDate(["not a date", null])).toBeUndefined();
    expect(newestChangeDate([])).toBeUndefined();
    expect(hubDateModified(undefined)).toEqual({});
    expect(hubDateModified("2026-12-01")).toEqual({ dateModified: "2026-12-01" });
  });

  it("ties the copyright year to the data, or leaves it out", () => {
    expect(hubCopyrightNotice("A Versus B", "2026-12-01")).toBe("© 2026 A Versus B. Licensed under CC BY 4.0.");
    expect(hubCopyrightNotice("A Versus B", undefined)).toBe("© A Versus B. Licensed under CC BY 4.0.");
  });
});
