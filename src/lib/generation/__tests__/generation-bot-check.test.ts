import { describe, expect, it } from "vitest";
import { evaluateBotIdResult } from "@/lib/generation/generation-bot-check";

describe("evaluateBotIdResult", () => {
  it("lets a human through", () => {
    expect(evaluateBotIdResult({ isBot: false, isHuman: true, isVerifiedBot: false })).toEqual({ ok: true });
  });

  it("lets ChatGPT's verified agent through and names it", () => {
    expect(
      evaluateBotIdResult({
        isBot: true,
        isHuman: false,
        isVerifiedBot: true,
        verifiedBotName: "chatgpt-operator",
      }),
    ).toEqual({ ok: true, verifiedAgent: "chatgpt-operator" });
  });

  it("refuses other verified bots", () => {
    expect(
      evaluateBotIdResult({ isBot: true, isHuman: false, isVerifiedBot: true, verifiedBotName: "googlebot" }),
    ).toEqual({ ok: false, reason: "botid" });
  });

  it("refuses an unverified bot that claims the agent's name", () => {
    expect(
      evaluateBotIdResult({ isBot: true, isHuman: false, isVerifiedBot: false, verifiedBotName: "chatgpt-operator" }),
    ).toEqual({ ok: false, reason: "botid" });
  });

  it("refuses an unverified bot", () => {
    expect(evaluateBotIdResult({ isBot: true, isHuman: false, isVerifiedBot: false })).toEqual({
      ok: false,
      reason: "botid",
    });
  });
});
