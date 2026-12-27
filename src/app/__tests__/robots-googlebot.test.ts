import { describe, it, expect } from "vitest";

import robots from "../robots";

function asList(value: string | string[] | undefined): string[] {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

function group(agent: string) {
  const { rules } = robots();
  const list = Array.isArray(rules) ? rules : [rules];
  const found = list.filter((rule) => asList(rule.userAgent).includes(agent));
  expect(found).toHaveLength(1);
  return found[0];
}

/** Google's rule: the longest matching path wins, and Allow wins a tie. */
function isAllowed(path: string, agent: string): boolean {
  const { allow, disallow } = group(agent);
  const longest = (rules: string[]) =>
    rules.reduce((best, rule) => {
      const pattern = rule.replace(/[.+^${}()|[\]\\?]/g, "\\$&").replace(/\*/g, ".*");
      return new RegExp(`^${pattern}`).test(path) ? Math.max(best, rule.length) : best;
    }, -1);
  return longest(asList(allow)) >= longest(asList(disallow));
}

describe("robots.txt Googlebot group", () => {
  it("repeats every rule the * group disallows", () => {
    expect(asList(group("Googlebot").disallow)).toEqual(asList(group("*").disallow));
  });

  it.each([
    "/api/v1/comparisons",
    "/api/v1/entities/slack",
    "/api/comparisons/slack-vs-teams",
    "/api/answer/slack-vs-teams",
    "/api/sitemap?type=blog",
    "/admin/",
    "/compare/slack-vs-teams?utm_source=x",
  ])("keeps Googlebot off %s", (path) => {
    expect(isAllowed(path, "Googlebot")).toBe(false);
  });

  it.each([
    "/",
    "/compare/slack-vs-teams",
    "/blog?page=2",
    "/category/technology?page=3",
    "/api/og?title=Slack",
    "/_next/static/chunks/app.js",
    "/_next/image?url=%2Fhero.png&w=640&q=75",
  ])("lets Googlebot fetch %s", (path) => {
    expect(isAllowed(path, "Googlebot")).toBe(true);
  });

  it("leaves the JSON API open to other crawlers and AI bots", () => {
    expect(isAllowed("/api/v1/comparisons", "*")).toBe(true);
    expect(isAllowed("/api/answer/slack-vs-teams", "GPTBot")).toBe(true);
    expect(isAllowed("/api/v1/comparisons", "Google-Extended")).toBe(true);
  });
});
