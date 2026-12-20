/**
 * Email service
 *
 * Primary transport: Resend. Resend delivers to ANY recipient, so it is the
 * correct transport for admin notifications, transactional, and outreach mail —
 * but ONLY from a domain that is VERIFIED on the Resend key. The production key
 * authorizes aversusb.net (set via RESEND_FROM_EMAIL), so all mail — including
 * admin notifications — sends from the aversusb.net sender. Sending from any
 * domain the key does not authorize returns a 403 and drops the mail (DAN-323).
 *
 * Fallback transport: Web3Forms. NOTE — Web3Forms' API ignores the `to` field and
 * always delivers to the access-key owner's mailbox, so it cannot fan-out to
 * multiple founders. It is only a best-effort fallback for ADMIN notifications
 * (never for external recipients).
 *
 * Historical bug (DAN-1204): admin notifications ran Web3Forms FIRST and returned
 * its `success` verbatim. Web3Forms accepts the submission (success:true) but the
 * mail lands in the key-owner's mailbox, never the founder's — so Resend was never
 * reached and the founder's inbox got ZERO form/feedback/newsletter notifications
 * for 120 days with no error ever raised. Resend is now the primary path and every
 * send is logged with the provider response.
 */

import { Resend } from "resend";
// Whitespace-hardened base URL (DAN-1033) — the env var has shipped with a
// trailing space; importing the normalized constant keeps embed snippets clean.
import { CONTACT_EMAIL, SITE_URL } from "@/lib/utils/constants";
import { buildMemberWelcomeEmail } from "@/lib/monetization/welcome-email";
import { resendFromAddress, resendNotificationFromAddress } from "@/lib/services/resend-from";
import {
  isResendRateLimitError,
  withResendRateLimitRetry,
} from "@/lib/services/resend-rate-limit";

/** Both founders receive admin alerts when ADMIN_NOTIFICATION_EMAIL is unset. */
export const DEFAULT_ADMIN_NOTIFICATION_EMAILS = [
  "daniarozin@gmail.com",
  "Shai.and1@gmail.com",
] as const;

/**
 * Parse ADMIN_NOTIFICATION_EMAIL as a comma/semicolon-separated list.
 * Empty / unset values fall back to both founders so purchase and cancel
 * alerts never silently go to a single inbox.
 */
export function parseAdminNotificationEmails(
  raw: string | undefined | null
): string[] {
  const parsed = (raw ?? "")
    .split(/[,;]/)
    .map((value) => value.trim())
    .filter((value) => value.length > 0);

  if (parsed.length === 0) {
    return [...DEFAULT_ADMIN_NOTIFICATION_EMAILS];
  }

  const seen = new Set<string>();
  const unique: string[] = [];
  for (const email of parsed) {
    const key = email.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(email);
  }
  return unique;
}

const NOTIFICATION_EMAILS = parseAdminNotificationEmails(
  process.env.ADMIN_NOTIFICATION_EMAIL
);
// Visitor form submissions (contact, feedback and partnerships, newsletter,
// comparison tracking, embed partners) go to the site inbox plus Daniel's
// Gmail — founder decision, Dec 19 2026. Other admin alerts and cron reports
// still go to NOTIFICATION_EMAILS.
export const FORM_NOTIFICATION_EMAILS: readonly string[] = Array.from(
  new Set([CONTACT_EMAIL, "daniarozin@gmail.com"])
);

// Outreach reply-to stays a single address (Resend replyTo / mail clients).
const NOTIFICATION_REPLY_TO = NOTIFICATION_EMAILS[0];
const WEB3FORMS_URL = "https://api.web3forms.com/submit";

function getWeb3FormsKey(): string {
  return process.env.WEB3FORMS_ACCESS_KEY?.trim() || "";
}

// Resend client (lazy-init)
let _resend: Resend | null = null;
function getResend(): Resend | null {
  if (!process.env.RESEND_API_KEY) return null;
  if (!_resend) _resend = new Resend(process.env.RESEND_API_KEY);
  return _resend;
}

// Admin/transactional notifications MUST send from a domain that is VERIFIED on
// the Resend key, or Resend rejects the send with a 403 ("domain is not
// verified") and the founder silently receives nothing (DAN-323). The production
// key authorizes aversusb.net, so notifications default to the same verified
// aversusb.net sender as the rest of the app. RESEND_NOTIFICATION_FROM is an
// optional override. Both are read on each send so a trailing newline in the
// env var is stripped (see resendFromAddress).

// ─── Outreach email (Resend only) ───────────────────────────────────

export async function sendOutreachEmail(opts: {
  to: string;
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
  tags?: { name: string; value: string }[];
}): Promise<{ success: boolean; id?: string; error?: string }> {
  const resend = getResend();
  if (!resend) {
    return { success: false, error: "RESEND_API_KEY not configured" };
  }

  try {
    const { data, error } = await resend.emails.send({
      from: resendFromAddress(),
      to: opts.to,
      subject: opts.subject,
      html: opts.html,
      text: opts.text,
      replyTo: opts.replyTo || NOTIFICATION_REPLY_TO,
      tags: opts.tags,
    });

    if (error) {
      console.error("Resend error:", error);
      return { success: false, error: error.message };
    }

    return { success: true, id: data?.id };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    console.error("Resend send failed:", msg);
    return { success: false, error: msg };
  }
}

/**
 * Paid-checkout welcome / receipt (ROO-49). Same Resend sender as the rest of
 * the product — no second mail stack. Fails honestly when RESEND_API_KEY is
 * unset so the webhook can say so in the founder alert.
 */
export async function sendMemberWelcomeEmail(opts: {
  to: string;
  planId: string;
  interval: string;
  amountMajor?: number | null;
  currency?: string | null;
}): Promise<{ success: boolean; method: string; error?: string }> {
  const built = buildMemberWelcomeEmail({
    planId: opts.planId,
    interval: opts.interval,
    amountMajor: opts.amountMajor,
    currency: opts.currency,
  });
  const result = await sendOutreachEmail({
    to: opts.to,
    subject: built.subject,
    html: built.html,
    text: built.text,
    tags: [{ name: "type", value: "member_welcome" }],
  });
  if (!result.success) {
    console.error(`[EMAIL][welcome][fail] -> ${opts.to} | ${result.error ?? "unknown"}`);
    return { success: false, method: "undelivered", error: result.error };
  }
  console.log(`[EMAIL][welcome][ok] -> ${opts.to} | id=${result.id ?? "?"}`);
  return { success: true, method: "resend" };
}

// ─── Batch outreach (up to 100 at a time) ───────────────────────────

export async function sendBatchOutreachEmails(
  emails: {
    to: string;
    subject: string;
    html: string;
    text?: string;
    replyTo?: string;
    tags?: { name: string; value: string }[];
  }[]
): Promise<{ success: boolean; sent: number; failed: number; errors: string[] }> {
  const resend = getResend();
  if (!resend) {
    return { success: false, sent: 0, failed: emails.length, errors: ["RESEND_API_KEY not configured"] };
  }

  const batch = emails.map((e) => ({
    from: resendFromAddress(),
    to: e.to,
    subject: e.subject,
    html: e.html,
    text: e.text,
    replyTo: e.replyTo || NOTIFICATION_REPLY_TO,
    tags: e.tags,
  }));

  try {
    const { data, error } = await resend.batch.send(batch);
    if (error) {
      return { success: false, sent: 0, failed: emails.length, errors: [error.message] };
    }
    return { success: true, sent: data?.data?.length || emails.length, failed: 0, errors: [] };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return { success: false, sent: 0, failed: emails.length, errors: [msg] };
  }
}

// ─── Internal notifications (Resend primary → Web3Forms fallback) ───

/**
 * Reply-To for admin notifications: the visitor's own address, so a founder who
 * hits Reply answers the lead instead of the no-reply sender. Only a single,
 * plain address is accepted; anything with whitespace, line breaks, commas,
 * angle brackets or a second @ is dropped, so a form field can never add
 * recipients or headers.
 */
export function notificationReplyTo(senderEmail?: string): string | undefined {
  if (!senderEmail) return undefined;
  const email = senderEmail.trim();
  if (email.length === 0 || email.length > 254) return undefined;
  if (!/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/.test(email)) {
    return undefined;
  }
  return email;
}

export async function sendNotificationEmail(opts: {
  subject: string;
  type: string;
  message: string;
  senderEmail?: string;
  pageUrl?: string;
  /** Who receives it; defaults to the admin list (ADMIN_NOTIFICATION_EMAIL). */
  recipients?: readonly string[];
}): Promise<{ success: boolean; method: string }> {
  const subject = `[A Versus B] ${opts.subject}`;
  const text = [
    `Type: ${opts.type}`,
    "",
    `Message: ${opts.message}`,
    "",
    `From: ${opts.senderEmail || "Anonymous"}`,
    `Page: ${opts.pageUrl || "N/A"}`,
    `Time: ${new Date().toISOString()}`,
  ].join("\n");
  const context = `notification:${opts.type}`;
  const replyTo = notificationReplyTo(opts.senderEmail);
  const recipients =
    opts.recipients && opts.recipients.length > 0 ? [...opts.recipients] : NOTIFICATION_EMAILS;

  // 1) Primary: Resend — reliably delivers to the admin mailbox. Sent from the
  //    VERIFIED notification domain (NOTIFICATION_FROM); using an unverified
  //    from-domain returns a 403 and drops the alert silently (DAN-323).
  //    Retry 429s before falling back: the weekly-digest cron can still be
  //    near Resend's 10 req/s ceiling when it sends this report (ROO-415).
  const resend = getResend();
  if (resend) {
    type ResendAttempt = {
      ok: boolean;
      rateLimited: boolean;
      id?: string;
      errorMessage?: string;
      thrown?: boolean;
    };

    const result = await withResendRateLimitRetry(
      async (): Promise<ResendAttempt> => {
        try {
          const { data, error } = await resend.emails.send({
            from: resendNotificationFromAddress(),
            to: recipients,
            subject,
            text,
            ...(replyTo ? { replyTo } : {}),
          });
          if (!error) {
            return { ok: true, rateLimited: false, id: data?.id ?? undefined };
          }
          return {
            ok: false,
            rateLimited: isResendRateLimitError(error.message),
            errorMessage: error.message,
          };
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          return {
            ok: false,
            rateLimited: isResendRateLimitError(msg),
            errorMessage: msg,
            thrown: true,
          };
        }
      },
      (attempt) => !attempt.ok && attempt.rateLimited
    );

    if (result.ok) {
      console.log(
        `[EMAIL][resend][ok] ${context} -> ${recipients.join(", ")} | id=${result.id ?? "?"}`
      );
      return { success: true, method: "resend" };
    }
    if (result.thrown) {
      console.error(`[EMAIL][resend][throw] ${context} |`, result.errorMessage);
    } else {
      console.error(
        `[EMAIL][resend][fail] ${context} -> ${recipients.join(", ")} | ${result.errorMessage}`
      );
    }
  }

  // 2) Fallback: Web3Forms — its API ignores `to` and always delivers to the
  //    access-key owner's mailbox only, so it cannot fan-out to every admin
  //    recipient. Best-effort fallback for admin alerts, not a multi-inbox path.
  if (getWeb3FormsKey()) {
    try {
      const res = await fetch(WEB3FORMS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: getWeb3FormsKey(),
          subject,
          from_name: "A Versus B Notifications",
          message: text,
          ...(replyTo ? { replyto: replyTo } : {}),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.success) {
        console.log(`[EMAIL][web3forms][ok] ${context} status=${res.status}`);
        return { success: true, method: "web3forms" };
      }
      console.error(
        `[EMAIL][web3forms][fail] ${context} status=${res.status} body=${JSON.stringify(data)}`
      );
    } catch (err) {
      console.error(`[EMAIL][web3forms][throw] ${context} |`, err);
    }
  }

  // 3) Last resort: log so the submission is recoverable from serverless logs.
  console.error(
    `[EMAIL][undelivered] ${context} -> ${recipients.join(", ")} | subject="${opts.subject}" message="${opts.message}" from=${opts.senderEmail || "Anonymous"} page=${opts.pageUrl || "N/A"}`
  );
  return { success: false, method: "undelivered" };
}

// ─── Partner key email ──────────────────────────────────────────────

export async function sendPartnerKeyEmail(opts: {
  partnerEmail: string;
  partnerName: string;
  partnerKey: string;
  tier: string;
}) {
  const siteUrl = SITE_URL;
  const embedSnippet = `<iframe src="${siteUrl}/embed/YOUR-COMPARISON-SLUG?partner=${opts.partnerKey}" width="100%" height="400" frameborder="0" style="border-radius: 12px; border: 1px solid #e2e8f0;"></iframe>`;
  const scriptSnippet = `<script src="${siteUrl}/api/v1/widget?slug=YOUR-COMPARISON-SLUG&partner=${opts.partnerKey}"></script>`;

  const messageLines = [
    `Hi ${opts.partnerName},`,
    "",
    "Welcome to the A Versus B embed partner program!",
    "",
    `Your partner key: ${opts.partnerKey}`,
    `Plan: ${opts.tier.charAt(0).toUpperCase() + opts.tier.slice(1)}`,
    "",
    "Keep this key safe — you'll need it for all embed codes.",
    "",
    "--- Embed Code Snippet ---",
    "",
    "Option 1 — iFrame (recommended):",
    embedSnippet,
    "",
    "Option 2 — Script tag:",
    scriptSnippet,
    "",
    "Replace YOUR-COMPARISON-SLUG with the comparison you want to embed (e.g. react-vs-angular).",
    "",
    "--- Quick Links ---",
    "",
    `Get started: ${siteUrl}/embed/register`,
    `API docs: ${siteUrl}/developers`,
    "",
    "— The A Versus B Team",
  ];

  // Prefer Resend for partner emails
  const resend = getResend();
  if (resend) {
    try {
      const { error } = await resend.emails.send({
        from: resendFromAddress(),
        to: opts.partnerEmail,
        subject: "[A Versus B] Your Embed Partner Key",
        text: messageLines.join("\n"),
      });
      if (!error) return { success: true, method: "resend" };
      console.error("Resend partner email failed:", error);
    } catch (err) {
      console.error("Resend partner email error:", err);
    }
  }

  // Fallback to Web3Forms
  if (getWeb3FormsKey()) {
    try {
      const res = await fetch(WEB3FORMS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: getWeb3FormsKey(),
          to: opts.partnerEmail,
          subject: "[A Versus B] Your Embed Partner Key",
          from_name: "A Versus B",
          message: messageLines.join("\n"),
        }),
      });
      const data = await res.json();
      return { success: data.success, method: "web3forms" };
    } catch (err) {
      console.error("Partner key email failed:", err);
    }
  }

  // No provider accepted — report honestly (do NOT claim success) so callers and
  // logs reflect that the partner never received their key.
  console.error(
    `[EMAIL][undelivered] partner_key:embed -> ${opts.partnerEmail} | key=${opts.partnerKey} tier=${opts.tier}`
  );

  return { success: false, method: "undelivered" };
}
