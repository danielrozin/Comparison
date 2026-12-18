/**
 * Generation may start only from a real browser after the page loads.
 * Crawlers that fetch a missing /compare URL, and headless clients, never
 * reach the model. Vercel BotID is the production check; the user-agent
 * list is the backstop when BotID is unavailable outside production.
 *
 * One exception: verified AI agents that browse on behalf of a person
 * (ChatGPT's agent, which Vercel verifies by its request signature) may
 * build a comparison, under the same per-visitor limits as everyone else.
 */

import type { NextRequest } from "next/server";
import { isKnownCrawlerUserAgent } from "@/lib/generation/crawler-ua";

export { isKnownCrawlerUserAgent };

/** Verified bot names (Vercel's directory) allowed to start a build. */
export const ALLOWED_GENERATION_AGENTS: ReadonlySet<string> = new Set(["chatgpt-operator"]);

type BotIdResult = {
  isBot?: boolean;
  isHuman?: boolean;
  isVerifiedBot?: boolean;
  verifiedBotName?: string;
};

export type GenerationBotCheck =
  | { ok: true; verifiedAgent?: string }
  | { ok: false; reason: string };

/** Decide from a BotID result. Exported for tests. */
export function evaluateBotIdResult(result: BotIdResult): GenerationBotCheck {
  if (
    result.isVerifiedBot === true &&
    typeof result.verifiedBotName === "string" &&
    ALLOWED_GENERATION_AGENTS.has(result.verifiedBotName)
  ) {
    return { ok: true, verifiedAgent: result.verifiedBotName };
  }
  if (result.isBot || result.isVerifiedBot || !result.isHuman) {
    return { ok: false, reason: "botid" };
  }
  return { ok: true };
}

export async function assertBrowserGenerationRequest(
  request: NextRequest,
): Promise<GenerationBotCheck> {
  const userAgent = request.headers.get("user-agent");
  if (isKnownCrawlerUserAgent(userAgent)) {
    return { ok: false, reason: "bot_ua" };
  }
  // Set only by the on-demand page's client script. A bare HTTP client that
  // copies a browser user agent still fails this.
  if (request.headers.get("x-generation-client") !== "browser") {
    return { ok: false, reason: "not_browser" };
  }

  try {
    const { checkBotId } = await import("botid/server");
    const verification = await checkBotId();
    return evaluateBotIdResult(verification);
  } catch (error) {
    if (process.env.NODE_ENV === "production") {
      console.error("[botid] check failed; refusing generation", error);
      return { ok: false, reason: "botid_unavailable" };
    }
    return { ok: true };
  }
}
