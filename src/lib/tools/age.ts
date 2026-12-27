/**
 * Age between two calendar dates, worked on whole dates only (no time zones).
 *
 * Years and months count forward from the birth date. A monthly anniversary
 * that falls past the end of a month (born on the 31st) lands on that month's
 * last day. A February 29 birthday in a common year falls on February 28 or
 * March 1, whichever the caller asks for.
 */

export type LeapDayRule = "feb28" | "mar1";

export interface CalendarDate {
  year: number;
  /** 1-12 */
  month: number;
  day: number;
}

export interface AgeResult {
  years: number;
  months: number;
  days: number;
  totalMonths: number;
  totalDays: number;
  totalWeeks: number;
  weekRemainderDays: number;
  /** Next birthday strictly after `on`, or `on` itself when it is the birthday. */
  nextBirthday: CalendarDate;
  daysToNextBirthday: number;
  /** Age turned on the next birthday. */
  nextAge: number;
  isBirthday: boolean;
  bornWeekday: number;
}

const MS_PER_DAY = 86_400_000;

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

/** Days since 1970-01-01 for a calendar date (proleptic Gregorian, UTC). */
export function dayNumber(d: CalendarDate): number {
  const t = new Date(0);
  t.setUTCFullYear(d.year, d.month - 1, d.day);
  t.setUTCHours(0, 0, 0, 0);
  return Math.round(t.getTime() / MS_PER_DAY);
}

export function compareDates(a: CalendarDate, b: CalendarDate): number {
  return dayNumber(a) - dayNumber(b);
}

export function isValidDate(d: CalendarDate): boolean {
  return (
    Number.isInteger(d.year) && Number.isInteger(d.month) && Number.isInteger(d.day) &&
    d.year >= 1 && d.year <= 9999 && d.month >= 1 && d.month <= 12 &&
    d.day >= 1 && d.day <= daysInMonth(d.year, d.month)
  );
}

/** "2026-12-27" → date, or null when it isn't a real date. */
export function parseIsoDate(value: string): CalendarDate | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!m) return null;
  const d = { year: Number(m[1]), month: Number(m[2]), day: Number(m[3]) };
  return isValidDate(d) ? d : null;
}

export function toIsoDate(d: CalendarDate): string {
  return `${String(d.year).padStart(4, "0")}-${String(d.month).padStart(2, "0")}-${String(d.day).padStart(2, "0")}`;
}

/** Birth date moved forward by whole months, clamped to the month's last day. */
function addMonthsClamped(birth: CalendarDate, months: number): CalendarDate {
  const index = birth.month - 1 + months;
  const year = birth.year + Math.floor(index / 12);
  const month = (((index % 12) + 12) % 12) + 1;
  return { year, month, day: Math.min(birth.day, daysInMonth(year, month)) };
}

/** The birthday in `year`, with the leap-day rule for February 29. */
export function birthdayInYear(birth: CalendarDate, year: number, rule: LeapDayRule): CalendarDate {
  if (birth.month === 2 && birth.day === 29 && !isLeapYear(year)) {
    return rule === "mar1" ? { year, month: 3, day: 1 } : { year, month: 2, day: 28 };
  }
  return { year, month: birth.month, day: birth.day };
}

export function calculateAge(
  birth: CalendarDate,
  on: CalendarDate,
  rule: LeapDayRule = "feb28",
): AgeResult | null {
  if (!isValidDate(birth) || !isValidDate(on)) return null;
  if (compareDates(on, birth) < 0) return null;

  // Whole years: the last birthday on or before `on`.
  let years = on.year - birth.year;
  if (compareDates(birthdayInYear(birth, birth.year + years, rule), on) > 0) years -= 1;
  const lastBirthday = years === 0 ? birth : birthdayInYear(birth, birth.year + years, rule);

  // Whole months after that birthday (0-11), counted from the birth date.
  let months = 0;
  while (months < 11 && compareDates(addMonthsClamped(birth, years * 12 + months + 1), on) <= 0) {
    months += 1;
  }
  const anchor = months === 0 ? lastBirthday : addMonthsClamped(birth, years * 12 + months);
  const days = compareDates(on, anchor);

  const totalDays = compareDates(on, birth);

  let next = birthdayInYear(birth, on.year, rule);
  const isBirthday = compareDates(next, on) === 0 && on.year > birth.year;
  if (compareDates(next, on) < 0 || (compareDates(next, on) === 0 && !isBirthday)) {
    next = birthdayInYear(birth, on.year + 1, rule);
  }

  return {
    years,
    months,
    days,
    totalMonths: years * 12 + months,
    totalDays,
    totalWeeks: Math.floor(totalDays / 7),
    weekRemainderDays: totalDays % 7,
    nextBirthday: next,
    daysToNextBirthday: compareDates(next, on),
    nextAge: next.year - birth.year,
    isBirthday,
    bornWeekday: new Date(dayNumber(birth) * MS_PER_DAY).getUTCDay(),
  };
}
