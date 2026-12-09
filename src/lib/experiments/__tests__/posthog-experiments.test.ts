import { describe, expect, it, vi } from "vitest";

vi.mock("posthog-js", () => ({
  default: {
    getFeatureFlag: vi.fn(),
    register: vi.fn(),
    onFeatureFlags: vi.fn(),
    capture: vi.fn(),
  },
}));

import posthog from "posthog-js";
import { GROWTH_EXPERIMENTS, normalizeVariant, readExperimentVariant } from "@/lib/experiments/posthog-experiments";
import { inCooldown, isExitCapturePath } from "@/components/engagement/ExitCaptureExperiment";

describe("growth experiment helpers", () => {
  it("treats missing, false or loading flags as control (null)", () => {
    expect(normalizeVariant(undefined)).toBeNull();
    expect(normalizeVariant(null)).toBeNull();
    expect(normalizeVariant(false)).toBeNull();
    expect(normalizeVariant(true)).toBe("test");
    expect(normalizeVariant("hidden")).toBe("hidden");
  });

  it("registers the arm as a super property when a variant is assigned", () => {
    vi.mocked(posthog.getFeatureFlag).mockReturnValueOnce("test");
    expect(readExperimentVariant("exp-exit-capture")).toBe("test");
    expect(posthog.register).toHaveBeenCalledWith({ "exp_exp-exit-capture": "test" });
  });

  it("stays on control when PostHog throws", () => {
    vi.mocked(posthog.getFeatureFlag).mockImplementationOnce(() => {
      throw new Error("not initialised");
    });
    expect(readExperimentVariant("exp-exit-capture")).toBeNull();
  });

  it("keeps flag keys unique and baselines first", () => {
    const flags = Object.values(GROWTH_EXPERIMENTS).map((e) => e.flag);
    expect(new Set(flags).size).toBe(flags.length);
    for (const e of Object.values(GROWTH_EXPERIMENTS)) expect(e.variants[0]).toBe("control");
  });
});

describe("exit capture targeting", () => {
  it("only runs on single compare and blog pages", () => {
    expect(isExitCapturePath("/compare/lyft-vs-uber")).toBe(true);
    expect(isExitCapturePath("/blog/cash-app-fees")).toBe(true);
    expect(isExitCapturePath("/blog")).toBe(false);
    expect(isExitCapturePath("/pricing")).toBe(false);
    expect(isExitCapturePath("/")).toBe(false);
    expect(isExitCapturePath(null)).toBe(false);
  });

  it("waits 14 days between triggers", () => {
    const now = Date.UTC(2026, 11, 9);
    expect(inCooldown(null, now)).toBe(false);
    expect(inCooldown(String(now - 13 * 86400000), now)).toBe(true);
    expect(inCooldown(String(now - 15 * 86400000), now)).toBe(false);
    expect(inCooldown("garbage", now)).toBe(false);
  });
});
