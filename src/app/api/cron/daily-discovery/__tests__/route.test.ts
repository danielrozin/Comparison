// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const mocks = vi.hoisted(() => ({
  upsert: vi.fn(),
  sendNotificationEmail: vi.fn(),
  running: { fetch: 0, maxFetch: 0, upsert: 0, maxUpsert: 0 },
}));

vi.mock("@sentry/nextjs", () => ({ captureCheckIn: vi.fn(() => "check-in") }));
vi.mock("@/lib/services/email", () => ({ sendNotificationEmail: mocks.sendNotificationEmail }));
vi.mock("@/lib/services/pipeline-service", () => ({ mergeOpportunities: vi.fn() }));
vi.mock("@/lib/services/redis", () => ({ getRedis: () => null }));
vi.mock("@/lib/db/prisma", () => ({
  getPrisma: () => ({ keywordOpportunity: { upsert: mocks.upsert } }),
}));

import { GET } from "../route";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe("GET /api/cron/daily-discovery", () => {
  beforeEach(() => {
    Object.assign(mocks.running, { fetch: 0, maxFetch: 0, upsert: 0, maxUpsert: 0 });
    vi.stubEnv("CRON_SECRET", "cron-secret");
    vi.stubEnv("DATAFORSEO_LOGIN", "login");
    vi.stubEnv("DATAFORSEO_PASSWORD", "password");
    vi.stubGlobal("fetch", async (_url: string, init: RequestInit) => {
      const seed = JSON.parse(String(init.body))[0].keyword as string;
      const { running } = mocks;
      running.maxFetch = Math.max(running.maxFetch, ++running.fetch);
      await wait(5);
      running.fetch--;
      if (seed === "comparison") return new Response("busy", { status: 500 });
      // Two rows per seed, and one that every seed returns.
      const items = [`${seed} vs one`, `${seed} vs two`, "shared vs keyword"].map((keyword) => ({
        keyword,
        keyword_info: { search_volume: 900, cpc: 1 },
        keyword_properties: { keyword_difficulty: 10 },
      }));
      return Response.json({ tasks: [{ result: [{ items }] }] });
    });
    mocks.upsert.mockImplementation(async () => {
      const { running } = mocks;
      running.maxUpsert = Math.max(running.maxUpsert, ++running.upsert);
      await wait(1);
      running.upsert--;
      return { createdAt: new Date(1), updatedAt: new Date(2) };
    });
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("asks and stores several at a time, and loses nothing", async () => {
    const response = await GET(
      new NextRequest("http://localhost/api/cron/daily-discovery", {
        headers: { authorization: "Bearer cron-secret" },
      }),
    );
    const body = await response.json();

    // 35 seeds, one of which failed: 34 pairs of keywords plus the shared one.
    expect(body.seedsQueried).toBe(34);
    expect(body.errors).toEqual(['Seed "comparison": HTTP 500']);
    expect(body.totalKeywords).toBe(69);
    expect(body.savedToDb).toEqual({ created: 0, updated: 69 });
    const stored = mocks.upsert.mock.calls.map(([args]) => args.where.keyword);
    expect(new Set(stored).size).toBe(69);

    expect(mocks.running.maxFetch).toBeGreaterThan(1);
    expect(mocks.running.maxFetch).toBeLessThanOrEqual(30);
    expect(mocks.running.maxUpsert).toBeGreaterThan(1);
    // The database pool holds 10 connections.
    expect(mocks.running.maxUpsert).toBeLessThan(10);
    expect(mocks.sendNotificationEmail).toHaveBeenCalledTimes(1);
  });
});
