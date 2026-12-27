"use client";

import { useEffect, useState } from "react";
import { calculateAge, parseIsoDate, toIsoDate, type CalendarDate, type LeapDayRule } from "@/lib/tools/age";

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function localToday(): string {
  const t = new Date();
  return toIsoDate({ year: t.getFullYear(), month: t.getMonth() + 1, day: t.getDate() });
}

function weekdayOf(d: CalendarDate): string {
  const t = new Date(0);
  t.setUTCFullYear(d.year, d.month - 1, d.day);
  return WEEKDAYS[t.getUTCDay()];
}

function longDate(d: CalendarDate): string {
  return `${MONTHS[d.month - 1]} ${d.day}, ${d.year}`;
}

function plural(n: number, word: string): string {
  return `${n.toLocaleString("en-US")} ${word}${n === 1 ? "" : "s"}`;
}

type Outcome =
  | { kind: "empty" }
  | { kind: "error"; message: string }
  | { kind: "ok"; result: NonNullable<ReturnType<typeof calculateAge>> };

function getOutcome(
  birth: string,
  birthDate: CalendarDate | null,
  targetDate: CalendarDate | null,
  rule: LeapDayRule,
): Outcome {
  if (!birth) return { kind: "empty" };
  if (!birthDate) return { kind: "error", message: "Enter a real date of birth." };
  if (!targetDate) return { kind: "error", message: "Enter a real date to count to." };
  const result = calculateAge(birthDate, targetDate, rule);
  if (!result) return { kind: "error", message: "The date of birth is after the date you're counting to." };
  return { kind: "ok", result };
}

const inputClass =
  "w-full min-h-11 px-3 py-2.5 border border-border rounded-lg bg-white text-text focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none";

export function AgeCalculator() {
  const [birth, setBirth] = useState("");
  const [onDate, setOnDate] = useState("");
  const [rule, setRule] = useState<LeapDayRule>("feb28");

  // Today comes from the visitor's own clock, after the page loads, so the
  // server never bakes a date into the HTML.
  useEffect(() => {
    setOnDate((current) => current || localToday());
  }, []);

  const birthDate = parseIsoDate(birth);
  const targetDate = parseIsoDate(onDate);
  const isLeapling = birthDate?.month === 2 && birthDate.day === 29;

  const outcome = getOutcome(birth, birthDate, targetDate, rule);

  return (
    <div className="space-y-6">
      <form
        className="bg-white border border-border rounded-xl p-5 sm:p-6 shadow-sm"
        onSubmit={(e) => e.preventDefault()}
        aria-label="Age calculator"
      >
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-semibold text-text mb-1.5" htmlFor="age-birth">
              Date of birth
            </label>
            <input
              id="age-birth"
              type="date"
              value={birth}
              min="0001-01-01"
              max="9999-12-31"
              onChange={(e) => setBirth(e.target.value)}
              className={inputClass}
              data-testid="age-birth"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-text mb-1.5" htmlFor="age-on">
              Age on this date
            </label>
            <input
              id="age-on"
              type="date"
              value={onDate}
              min="0001-01-01"
              max="9999-12-31"
              onChange={(e) => setOnDate(e.target.value)}
              className={inputClass}
              data-testid="age-on"
            />
            <button
              type="button"
              onClick={() => setOnDate(localToday())}
              className="mt-2 inline-flex items-center min-h-11 sm:min-h-0 text-sm font-medium text-primary-600 hover:text-primary-700 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            >
              Use today
            </button>
          </div>
        </div>

        {isLeapling && (
          <fieldset className="mt-5 rounded-lg border border-border p-4">
            <legend className="px-1 text-sm font-semibold text-text">Born on February 29</legend>
            <p className="text-sm text-text-secondary mb-3">
              In years without a February 29, count the birthday on:
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {(
                [
                  ["feb28", "February 28"],
                  ["mar1", "March 1"],
                ] as const
              ).map(([value, label]) => (
                <label key={value} className="inline-flex items-center gap-2 min-h-11 text-sm text-text">
                  <input
                    type="radio"
                    name="leap-rule"
                    value={value}
                    checked={rule === value}
                    onChange={() => setRule(value)}
                    className="h-4 w-4 accent-primary-600"
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
        )}
      </form>

      <div aria-live="polite" data-testid="age-result">
        {outcome.kind === "empty" && (
          <p className="text-sm text-text-secondary">Enter a date of birth to see the age.</p>
        )}
        {outcome.kind === "error" && (
          <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-2" role="alert">
            {outcome.message}
          </p>
        )}
        {outcome.kind === "ok" && (
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-violet-700 to-purple-700 text-white rounded-xl p-6 text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-violet-200 mb-1">Age</p>
              <p className="text-3xl sm:text-5xl font-extrabold tabular-nums">
                {plural(outcome.result.years, "year")}
              </p>
              <p className="text-violet-100 mt-2 text-lg">
                {plural(outcome.result.months, "month")}, {plural(outcome.result.days, "day")}
              </p>
              {outcome.result.isBirthday && (
                <p className="mt-3 text-base font-semibold">It&apos;s a birthday on this date.</p>
              )}
            </div>

            <dl className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                ["Total months", outcome.result.totalMonths.toLocaleString("en-US"), null],
                [
                  "Total weeks",
                  outcome.result.totalWeeks.toLocaleString("en-US"),
                  outcome.result.weekRemainderDays ? `+ ${plural(outcome.result.weekRemainderDays, "day")}` : null,
                ],
                ["Total days", outcome.result.totalDays.toLocaleString("en-US"), null],
                ["Born on a", WEEKDAYS[outcome.result.bornWeekday], null],
              ].map(([label, value, sub]) => (
                <div key={label as string} className="bg-white border border-border rounded-xl p-4 min-w-0">
                  <dt className="text-xs font-semibold text-text-secondary uppercase tracking-wide">{label}</dt>
                  <dd className="text-xl sm:text-2xl font-bold text-text mt-1 tabular-nums break-words">{value}</dd>
                  {sub && <dd className="text-xs text-text-secondary mt-0.5">{sub}</dd>}
                </div>
              ))}
            </dl>

            <div className="bg-white border border-border rounded-xl p-5">
              <h3 className="font-semibold text-text mb-1">Next birthday</h3>
              <p className="text-text-secondary" data-testid="age-next-birthday">
                {weekdayOf(outcome.result.nextBirthday)}, {longDate(outcome.result.nextBirthday)}: turns{" "}
                {outcome.result.nextAge}
                {outcome.result.daysToNextBirthday === 0
                  ? ", on this date."
                  : `, in ${plural(outcome.result.daysToNextBirthday, "day")}.`}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
