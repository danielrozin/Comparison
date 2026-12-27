/**
 * Every worked figure printed on /tools/age-calculator must come out of the
 * calculator itself. The old page said ~1,388 weeks and ~836,870,400 seconds
 * for the same 9,688 days.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { calculateAge, parseIsoDate, toIsoDate } from "../age";

const page = readFileSync(join(process.cwd(), "src/app/tools/age-calculator/page.tsx"), "utf8");
const flat = page.replace(/\s+/g, " ");
const d = (s: string) => parseIsoDate(s)!;

describe("age calculator page figures", () => {
  it("units table matches Jan 1, 2000 to Jul 11, 2026", () => {
    const r = calculateAge(d("2000-01-01"), d("2026-07-11"))!;
    expect(page).toContain(`"${r.years} years, ${r.months} months, ${r.days} days"`);
    expect(page).toContain(`["Months", "${r.totalMonths}"]`);
    expect(page).toContain(`["Weeks", "${r.totalWeeks.toLocaleString("en-US")}"]`);
    expect(r.weekRemainderDays).toBe(0);
    expect(page).toContain(`["Days", "${r.totalDays.toLocaleString("en-US")}"]`);
    expect(page).toContain(`["Hours", "${(r.totalDays * 24).toLocaleString("en-US")}"]`);
    expect(page).toContain(`["Seconds", "${(r.totalDays * 86_400).toLocaleString("en-US")}"]`);
  });

  it("worked example and next birthday example match", () => {
    const a = calculateAge(d("1991-09-04"), d("2026-07-11"))!;
    expect([a.years, a.months, a.days]).toEqual([34, 10, 7]);
    expect(flat).toContain("34 years, 10 months and 7 days");

    const b = calculateAge(d("1985-04-22"), d("2026-07-11"))!;
    expect(toIsoDate(b.nextBirthday)).toBe("2027-04-22");
    expect(b.nextAge).toBe(42);
    expect(b.daysToNextBirthday).toBe(285);
    expect(flat).toContain("turn 42, 285 days away");
  });

  it("sends nobody to another site's calculator", () => {
    expect(page).not.toMatch(/timeanddate|wolframalpha|calculator\.net/);
  });
});
