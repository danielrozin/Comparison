/**
 * Pro custom-compare gate (ROO-49).
 *
 * A custom comparison is part of the Pro line on /pricing ("plus 2 custom
 * comparisons per month"). The instant build (under a minute) is the
 * on-demand generator; this queue is the hand-researched request, which
 * still promises publication within 24 hours below.
 * Community suggestions on /requests stay free. This path is the fast lane.
 *
 * Access is the Postgres `pro_members` row (`lookupMember`). `active` is
 * true only for Stripe status active or trialing. Cancel sets status to
 * canceled, so a canceled member is denied here with no extra revoke step.
 * The monthly quota is `pro_custom_compare_usage` (one row per member per
 * month). Redis is not required.
 *
 * There is no login yet. The buyer proves membership by submitting the email
 * they paid with — the same key the webhook writes.
 */

import { getPrisma } from "@/lib/db/prisma";
import { sendNotificationEmail } from "@/lib/services/email";
import { getRedis } from "@/lib/services/redis";
import { lookupMember, normalizeMemberEmail, type MemberRecord } from "@/lib/monetization/members";
import { isUniqueConstraintError } from "@/lib/monetization/prisma-errors";
import { SITE_URL } from "@/lib/utils/constants";

/** Matches the Pro feature line in `plans.ts`. Business includes everything in Pro. */
export const CUSTOM_COMPARE_MONTHLY_LIMIT = 2;

export const CUSTOM_COMPARE_UPGRADE_PATH = "/pricing?src=custom-compare";
export const CUSTOM_COMPARE_LOG_KEY = "monetization:custom-compares";

export interface CustomCompareInput {
  entityA: string;
  entityB: string;
  email: string;
  note?: string;
}

export type CustomCompareResult =
  | {
      ok: true;
      status: 200;
      alreadyQueued: boolean;
      remaining: number;
      limit: number;
      message: string;
    }
  | {
      ok: false;
      status: 400 | 403 | 429 | 503;
      code: "invalid" | "upgrade_required" | "monthly_limit" | "unavailable";
      error: string;
      upgradeUrl?: string;
      billingUrl?: string;
      limit?: number;
      remaining?: number;
    };

function cleanEntity(raw: string): string | null {
  const value = raw.trim().replace(/\s+/g, " ");
  if (value.length < 1 || value.length > 200) return null;
  return value;
}

/** Stable pair id so "B vs A" and "A vs B" share one monthly credit. */
export function customComparePairKey(entityA: string, entityB: string): string {
  const [a, b] = [entityA, entityB].map((value) => value.trim().toLowerCase()).sort();
  return `${a}::${b}`;
}

export function customCompareMonthKey(email: string, now = new Date()): string {
  return `monetization:custom-compare:${email}:${now.toISOString().slice(0, 7)}`;
}

type QuotaOutcome = { kind: "added" | "already" | "limit"; used: number };

/**
 * Append one matchup only when the month is still under the limit and the
 * pair is new. Postgres takes a row lock for this UPDATE, so two requests
 * cannot both pass the count check. The unique (email, month) constraint
 * covers the first insert of the month.
 *
 * Value order is part of the query: pair, email, month, limit, pair.
 */
async function conditionalAppendPair(
  email: string,
  month: string,
  pair: string
): Promise<number> {
  const prisma = getPrisma();
  if (!prisma) throw new Error("membership database unavailable");
  const updated = await prisma.$executeRaw`
    UPDATE "pro_custom_compare_usage"
    SET "pair_keys" = array_append("pair_keys", ${pair}),
        "updated_at" = CURRENT_TIMESTAMP
    WHERE "email" = ${email}
      AND "month" = ${month}
      AND cardinality("pair_keys") < ${CUSTOM_COMPARE_MONTHLY_LIMIT}
      AND NOT (${pair} = ANY("pair_keys"))
  `;
  return Number(updated);
}

async function reserveCustomComparePair(
  email: string,
  month: string,
  pair: string
): Promise<QuotaOutcome> {
  const prisma = getPrisma();
  if (!prisma) throw new Error("membership database unavailable");

  for (let attempt = 0; attempt < 2; attempt++) {
    const updated = await conditionalAppendPair(email, month, pair);
    if (updated === 1) {
      const row = await prisma.proCustomCompareUsage.findUnique({
        where: { email_month: { email, month } },
      });
      return { kind: "added", used: row?.pairKeys.length ?? 1 };
    }

    const existing = await prisma.proCustomCompareUsage.findUnique({
      where: { email_month: { email, month } },
    });
    if (!existing) {
      try {
        await prisma.proCustomCompareUsage.create({
          data: { email, month, pairKeys: [pair] },
        });
        return { kind: "added", used: 1 };
      } catch (err) {
        if (!isUniqueConstraintError(err) || attempt === 1) throw err;
        continue;
      }
    }
    if (existing.pairKeys.includes(pair)) {
      return { kind: "already", used: existing.pairKeys.length };
    }
    if (existing.pairKeys.length >= CUSTOM_COMPARE_MONTHLY_LIMIT) {
      return { kind: "limit", used: existing.pairKeys.length };
    }
  }

  const latest = await prisma.proCustomCompareUsage.findUnique({
    where: { email_month: { email, month } },
  });
  return { kind: "limit", used: latest?.pairKeys.length ?? CUSTOM_COMPARE_MONTHLY_LIMIT };
}

function upgradeDenied(member: MemberRecord | null): CustomCompareResult {
  const lapsed = member && !member.active;
  return {
    ok: false,
    status: 403,
    code: "upgrade_required",
    error: lapsed
      ? "Your membership is not active, so this request was not submitted. Renew on pricing, or open Manage billing if you only need to update a card."
      : "Custom comparisons are a Pro feature, so this request was not submitted. Nothing was queued.",
    upgradeUrl: CUSTOM_COMPARE_UPGRADE_PATH,
    billingUrl: "/account/billing",
  };
}

export async function submitCustomCompare(
  input: CustomCompareInput,
  now = new Date()
): Promise<CustomCompareResult> {
  const entityA = cleanEntity(input.entityA ?? "");
  const entityB = cleanEntity(input.entityB ?? "");
  if (!entityA || !entityB) {
    return { ok: false, status: 400, code: "invalid", error: "Enter both sides of the comparison (1–200 characters each)." };
  }
  if (entityA.toLowerCase() === entityB.toLowerCase()) {
    return { ok: false, status: 400, code: "invalid", error: "Those are the same thing. Pick two different sides." };
  }
  const email = normalizeMemberEmail(input.email);
  if (!email) {
    return {
      ok: false,
      status: 400,
      code: "invalid",
      error: "Enter the email you used at checkout so we can check your membership.",
    };
  }

  const lookup = await lookupMember(email);
  if (!lookup.available) {
    return {
      ok: false,
      status: 503,
      code: "unavailable",
      error: "We could not check membership just now. Nothing was submitted. Please try again in a minute.",
    };
  }
  if (!lookup.member?.active) {
    return upgradeDenied(lookup.member);
  }

  const prisma = getPrisma();
  if (!prisma) {
    return {
      ok: false,
      status: 503,
      code: "unavailable",
      error: "We could not check membership just now. Nothing was submitted. Please try again in a minute.",
    };
  }

  const month = now.toISOString().slice(0, 7);
  const pair = customComparePairKey(entityA, entityB);
  let quota: { kind: "added" | "already" | "limit"; used: number };
  try {
    quota = await reserveCustomComparePair(email, month, pair);
  } catch (err) {
    console.error("[custom-compare] quota write failed:", err);
    return {
      ok: false,
      status: 503,
      code: "unavailable",
      error: "We could not check membership just now. Nothing was submitted. Please try again in a minute.",
    };
  }

  if (quota.kind === "limit") {
    return {
      ok: false,
      status: 429,
      code: "monthly_limit",
      error: `Pro includes ${CUSTOM_COMPARE_MONTHLY_LIMIT} custom comparisons per month. You have used both for this month. The counter resets next month.`,
      limit: CUSTOM_COMPARE_MONTHLY_LIMIT,
      remaining: 0,
    };
  }

  const remaining = Math.max(0, CUSTOM_COMPARE_MONTHLY_LIMIT - quota.used);
  if (quota.kind === "already") {
    return {
      ok: true,
      status: 200,
      alreadyQueued: true,
      remaining,
      limit: CUSTOM_COMPARE_MONTHLY_LIMIT,
      message: "That matchup is already in your queue for this month. We will still publish it within 24 hours.",
    };
  }

  const record = {
    email,
    plan: lookup.member.plan,
    entityA,
    entityB,
    note: (input.note ?? "").trim().slice(0, 500),
    at: now.toISOString(),
  };
  const redis = getRedis();
  if (redis) {
    try {
      await redis.lpush(CUSTOM_COMPARE_LOG_KEY, JSON.stringify(record));
    } catch (err) {
      console.error("[custom-compare] redis log failed:", err);
    }
  }

  try {
    await sendNotificationEmail({
      subject: `Custom compare: ${entityA} vs ${entityB} — ${email}`,
      type: "custom-compare",
      message: [
        `${email} (${lookup.member.plan || "member"}) requested a custom comparison.`,
        `${entityA} vs ${entityB}`,
        record.note ? `Note: ${record.note}` : null,
        `Remaining this month: ${remaining} of ${CUSTOM_COMPARE_MONTHLY_LIMIT}.`,
        "Publish the full side-by-side within 24 hours.",
      ]
        .filter((line): line is string => Boolean(line))
        .join("\n"),
      senderEmail: email,
      pageUrl: `${SITE_URL}/custom-compare`,
    });
  } catch (err) {
    console.error("[custom-compare] founder alert failed:", err);
  }

  try {
    const prisma = getPrisma();
    if (prisma) {
      const [normA, normB] = [entityA, entityB].sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()));
      await prisma.comparisonRequest.upsert({
        where: { entityA_entityB: { entityA: normA, entityB: normB } },
        create: {
          entityA: normA,
          entityB: normB,
          reason: `Pro custom compare (${lookup.member.plan || "member"}). ${record.note}`.trim(),
          sessionId: `pro:${email}`.slice(0, 200),
          email,
          voteCount: 1,
          status: "approved",
        },
        update: {
          email,
          status: "approved",
          reason: `Pro custom compare (${lookup.member.plan || "member"}). ${record.note}`.trim(),
        },
      });
    }
  } catch (err) {
    // The quota row is already saved and founders were emailed. A miss on
    // the public request table should not look like a failed submit.
    console.error("[custom-compare] request row failed:", err);
  }

  return {
    ok: true,
    status: 200,
    alreadyQueued: false,
    remaining,
    limit: CUSTOM_COMPARE_MONTHLY_LIMIT,
    message: `Request received. We will publish ${entityA} vs ${entityB} within 24 hours. ${remaining} custom comparison${remaining === 1 ? "" : "s"} left this month.`,
  };
}
