// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const mocks = vi.hoisted(() => ({
  opportunities: [] as unknown[],
  generateComparison: vi.fn(),
  generateBlogArticle: vi.fn(),
  saveComparison: vi.fn(),
  sendNotificationEmail: vi.fn(),
}));

vi.mock("@sentry/nextjs", () => ({ captureCheckIn: vi.fn(() => "check-in") }));
vi.mock("@/lib/services/gsc-service", () => ({
  analyzeGSCOpportunities: async () => mocks.opportunities,
  analyzeGSCTechnicalIssues: async () => [],
}));
vi.mock("@/lib/services/ai-comparison-generator", () => ({ generateComparison: mocks.generateComparison }));
vi.mock("@/lib/services/blog-generator", () => ({ generateBlogArticle: mocks.generateBlogArticle }));
vi.mock("@/lib/services/comparison-service", () => ({ saveComparison: mocks.saveComparison }));
vi.mock("@/lib/services/email", () => ({ sendNotificationEmail: mocks.sendNotificationEmail }));

import { GET, maxDuration } from "../route";

const START = new Date("2026-12-26T08:00:00Z");

async function run() {
  const response = await GET(
    new NextRequest("http://localhost/api/cron/gsc-pipeline", {
      headers: { authorization: "Bearer cron-secret" },
    }),
  );
  return { body: await response.json(), seconds: (Date.now() - START.getTime()) / 1000 };
}

/** Each call moves the clock, like the real search and model calls do. */
function takes(seconds: number, result: unknown) {
  return async () => {
    vi.setSystemTime(Date.now() + seconds * 1000);
    return result;
  };
}

describe("GET /api/cron/gsc-pipeline", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(START);
    vi.stubEnv("CRON_SECRET", "cron-secret");
    vi.stubEnv("GENERATION_FREEZE", "false");
    mocks.opportunities = [
      ...Array.from({ length: 12 }, (_, i) => ({
        type: "comparison",
        query: `a${i} vs b${i}`,
        entityA: `a${i}`,
        entityB: `b${i}`,
        hasExistingPage: false,
        impressions: 10,
      })),
      ...Array.from({ length: 12 }, (_, i) => ({
        type: "blog",
        query: `topic ${i}`,
        hasExistingPage: false,
        impressions: 10,
      })),
    ];
    mocks.generateBlogArticle.mockImplementation(takes(25, { slug: "x" }));
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
    vi.clearAllMocks();
  });

  it("stops after the first refusal from the AI provider and still reports", async () => {
    mocks.generateComparison.mockImplementation(
      takes(17, { success: false, comparison: null, error: "401 invalid x-api-key", errorStage: "anthropic" }),
    );
    const { body, seconds } = await run();
    expect(mocks.generateComparison).toHaveBeenCalledTimes(1);
    expect(seconds).toBeLessThan(maxDuration);
    expect(body.report.errors.join("\n")).toContain("401 invalid x-api-key");
    expect(body.report.errors.join("\n")).toContain("9 comparison(s) not tried");
    expect(mocks.sendNotificationEmail).toHaveBeenCalledTimes(1);
    expect(mocks.sendNotificationEmail.mock.calls[0][0].message).toContain("401 invalid x-api-key");
  });

  it.each([45, 107])("finishes in time when one comparison takes %i seconds", async (each) => {
    mocks.generateComparison.mockImplementation(takes(each, { success: true, comparison: { slug: "a-vs-b" } }));
    const { body, seconds } = await run();
    expect(seconds).toBeLessThan(maxDuration);
    expect(body.report.comparisonsCreated.length).toBeGreaterThan(0);
    expect(body.report.errors.join("\n")).toContain("left for the next run");
    expect(mocks.sendNotificationEmail).toHaveBeenCalledTimes(1);
  });

  it("does not write blog posts that nothing saves", async () => {
    mocks.generateComparison.mockImplementation(takes(1, { success: true, comparison: { slug: "a-vs-b" } }));
    const { body } = await run();
    expect(mocks.generateBlogArticle).not.toHaveBeenCalled();
    expect(body.report.blogOpportunities).toBe(12);
    expect(mocks.saveComparison).toHaveBeenCalledTimes(10);
  });
});
