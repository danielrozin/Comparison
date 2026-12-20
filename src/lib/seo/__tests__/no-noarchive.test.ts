import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// From Feb 1, 2027, Bing splits AI controls into separate grounding and
// training settings, and noarchive keeps pages out of Bing's AI answers.
// Checked Dec 20, 2026: the site sends no noarchive in robots meta tags or
// X-Robots-Tag headers. This keeps it that way.
const ROOT = process.cwd();
const SELF = "no-noarchive.test.ts";

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === "node_modules" ? [] : files(path);
    return /\.(ts|tsx|js|mjs|json)$/.test(name) && name !== SELF ? [path] : [];
  });
}

describe("robots directives", () => {
  it("never send noarchive in a meta tag or header", () => {
    const candidates = [
      ...files(join(ROOT, "src")),
      ...["next.config.js", "next.config.mjs", "next.config.ts", "vercel.json"]
        .map((name) => join(ROOT, name))
        .filter((path) => existsSync(path)),
    ];
    const hits = candidates.filter((path) => /noarchive/i.test(readFileSync(path, "utf8")));
    expect(hits).toEqual([]);
  });
});
