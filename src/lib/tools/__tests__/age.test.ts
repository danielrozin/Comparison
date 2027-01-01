import { describe, it, expect } from "vitest";
import { calculateAge, parseIsoDate, toIsoDate, type CalendarDate } from "../age";

const d = (iso: string): CalendarDate => {
  const parsed = parseIsoDate(iso);
  if (!parsed) throw new Error(`bad date ${iso}`);
  return parsed;
};

function ymd(birth: string, on: string, rule: "feb28" | "mar1" = "feb28") {
  const r = calculateAge(d(birth), d(on), rule);
  if (!r) throw new Error("no result");
  return [r.years, r.months, r.days];
}

describe("calculateAge", () => {
  it("counts whole years, months and days", () => {
    expect(ymd("1990-03-15", "2026-07-11")).toEqual([36, 3, 26]);
    // The page's old worked example: Sep 4, 1991 to Jul 11, 2026.
    expect(ymd("1991-09-04", "2026-07-11")).toEqual([34, 10, 7]);
  });

  it("is a year short the day before a birthday and exact on it", () => {
    expect(ymd("2000-06-15", "2026-06-14")).toEqual([25, 11, 30]);
    expect(ymd("2000-06-15", "2026-06-15")).toEqual([26, 0, 0]);
  });

  it("never shows negative days around short months", () => {
    expect(ymd("2027-01-31", "2027-03-01")).toEqual([0, 1, 1]);
    expect(ymd("2024-01-31", "2024-03-01")).toEqual([0, 1, 1]);
    expect(ymd("2026-01-30", "2026-03-01")).toEqual([0, 1, 1]);
    expect(ymd("2026-01-31", "2026-02-28")).toEqual([0, 1, 0]);
    for (const [b, o] of [["1999-08-31", "2026-02-01"], ["2000-03-31", "2026-04-30"], ["1985-05-31", "2026-06-01"]]) {
      const [y, m, day] = ymd(b, o);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(m).toBeGreaterThanOrEqual(0);
      expect(m).toBeLessThanOrEqual(11);
      expect(day).toBeGreaterThanOrEqual(0);
    }
  });

  it("handles a February 29 birthday with either rule", () => {
    expect(ymd("2000-02-29", "2001-02-28", "feb28")).toEqual([1, 0, 0]);
    expect(ymd("2000-02-29", "2001-02-28", "mar1")).toEqual([0, 11, 30]);
    expect(ymd("2000-02-29", "2001-03-01", "mar1")).toEqual([1, 0, 0]);
    expect(ymd("2000-02-29", "2004-02-29", "mar1")).toEqual([4, 0, 0]);
    expect(ymd("2000-02-29", "2004-02-28", "feb28")).toEqual([3, 11, 30]);
  });

  it("counts total days across leap years", () => {
    const r = calculateAge(d("2000-01-01"), d("2026-07-11"))!;
    expect(r.totalDays).toBe(9688);
    expect(r.totalWeeks).toBe(1384);
    expect(r.weekRemainderDays).toBe(0);
    expect(r.totalMonths).toBe(318);
    expect(r.totalDays * 86_400).toBe(837_043_200);
    // 1900 is not a leap year, 2000 is.
    expect(calculateAge(d("1900-02-28"), d("1900-03-01"))!.totalDays).toBe(1);
    expect(calculateAge(d("2000-02-28"), d("2000-03-01"))!.totalDays).toBe(2);
  });

  it("finds the next birthday", () => {
    const r = calculateAge(d("1985-04-22"), d("2026-07-11"))!;
    expect(toIsoDate(r.nextBirthday)).toBe("2027-04-22");
    expect(r.daysToNextBirthday).toBe(285);
    expect(r.nextAge).toBe(42);

    const today = calculateAge(d("1985-07-11"), d("2026-07-11"))!;
    expect(today.isBirthday).toBe(true);
    expect(today.daysToNextBirthday).toBe(0);
    expect(today.nextAge).toBe(41);

    const leap = calculateAge(d("2000-02-29"), d("2026-12-27"), "mar1")!;
    expect(toIsoDate(leap.nextBirthday)).toBe("2027-03-01");
    expect(toIsoDate(calculateAge(d("2000-02-29"), d("2026-12-27"), "feb28")!.nextBirthday)).toBe("2027-02-28");
    expect(toIsoDate(calculateAge(d("2000-02-29"), d("2027-03-02"))!.nextBirthday)).toBe("2028-02-29");
  });

  it("treats the birth date itself as age zero, next birthday a year later", () => {
    const r = calculateAge(d("2026-12-27"), d("2026-12-27"))!;
    expect([r.years, r.months, r.days, r.totalDays]).toEqual([0, 0, 0, 0]);
    expect(r.isBirthday).toBe(false);
    expect(toIsoDate(r.nextBirthday)).toBe("2027-12-27");
  });

  it("refuses a birth date after the target date and impossible dates", () => {
    expect(calculateAge(d("2027-01-01"), d("2026-12-27"))).toBeNull();
    expect(parseIsoDate("2026-02-30")).toBeNull();
    expect(parseIsoDate("2025-02-29")).toBeNull();
    expect(parseIsoDate("")).toBeNull();
    expect(parseIsoDate("abc")).toBeNull();
  });

  it("knows the weekday of birth", () => {
    // Jan 1, 2000 was a Saturday; Jul 20, 1969 a Sunday.
    expect(calculateAge(d("2000-01-01"), d("2026-01-01"))!.bornWeekday).toBe(6);
    expect(calculateAge(d("1969-07-20"), d("2026-01-01"))!.bornWeekday).toBe(0);
  });

  it("works for very old dates", () => {
    const r = calculateAge(d("0001-01-01"), d("2026-12-27"))!;
    expect(r.years).toBe(2025);
  });
});
