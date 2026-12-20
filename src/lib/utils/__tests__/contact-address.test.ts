/**
 * DAN-2603 regression guard.
 *
 * Every legal template used to hardcode `contact@comparison.com`, a domain a
 * third party owns and parks, and nine `/best` guides pointed at
 * `corrections@aversusb.net`, which has no MX record. Both were stale
 * find-and-replace artifacts, and both meant the site advertised contact routes
 * that could never reach us.
 *
 * These addresses are not the kind of thing a typecheck or a render test
 * catches, so the source tree is asserted directly: any reintroduction fails CI
 * rather than shipping another undeliverable mailbox.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { CONTACT_EMAIL } from "../constants";

const SRC = join(process.cwd(), "src");

/** Domains that must never appear in an address the site publishes. */
const FORBIDDEN = [
  // Owned and parked by a third party — never ours.
  "comparison.com",
  // Ours: only hello@aversusb.net (the founder-chosen inbox, Dec 19 2026) may
  // be published. Any other @aversusb.net mailbox (corrections@, ops@) has no
  // inbox behind it.
  "@aversusb.net",
  // A founder's other company — not a contact route for this site.
  "adgpt.com",
];

/** Addresses on a forbidden domain that are allowed anyway. */
const ALLOWED = ["hello@aversusb.net"];

function withoutAllowed(line: string): string {
  return ALLOWED.reduce((acc, a) => acc.split(a).join(""), line);
}

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      return name === "__tests__" || name === "node_modules" ? [] : sourceFiles(full);
    }
    return /\.tsx?$/.test(name) ? [full] : [];
  });
}

describe("published contact address", () => {
  it("defaults to the site inbox", () => {
    if (!process.env.NEXT_PUBLIC_CONTACT_EMAIL) {
      expect(CONTACT_EMAIL).toBe("hello@aversusb.net");
    }
  });

  it("never lists the AdGPT address in the public llms files", () => {
    for (const file of ["public/llms.txt", "public/llms-full.txt", "public/.well-known/llms.txt"]) {
      expect(readFileSync(join(process.cwd(), file), "utf8")).not.toContain("adgpt.com");
    }
  });

  it("resolves to a single lowercase address with no whitespace", () => {
    expect(CONTACT_EMAIL).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    expect(CONTACT_EMAIL).toBe(CONTACT_EMAIL.toLowerCase());
  });

  it.each(FORBIDDEN)("is never %s anywhere in src/", (needle) => {
    const offenders = sourceFiles(SRC)
      .filter((file) => {
        const body = readFileSync(file, "utf8");
        // Comments explaining the ban are fine; only live strings matter, so
        // strip the lines that are purely commentary before searching.
        return body
          .split("\n")
          .filter((line) => !/^\s*(\/\/|\*|\/\*)/.test(line))
          .some((line) => withoutAllowed(line).includes(needle));
      })
      .map((file) => file.replace(`${process.cwd()}/`, ""));

    expect(offenders).toEqual([]);
  });
});
