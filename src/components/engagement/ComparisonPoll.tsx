"use client";

import { useState, useEffect, useCallback } from "react";
import { trackComparisonVote, trackPollEmailCapture } from "@/lib/utils/analytics";

interface PollEntity {
  name: string;
  imageUrl: string | null;
  position: number;
}

interface ComparisonPollProps {
  comparisonId: string;
  comparisonSlug: string;
  entities: PollEntity[];
}

const COOKIE_NAME = "poll_session_id";
const VOTED_KEY_PREFIX = "poll_voted_";
const POLL_EMAIL_SUBSCRIBED_KEY = "poll_email_subscribed";

function getSessionId(): string {
  if (typeof document === "undefined") return "";
  const match = document.cookie.match(new RegExp(`(?:^|; )${COOKIE_NAME}=([^;]*)`));
  if (match) return decodeURIComponent(match[1]);
  const id = crypto.randomUUID();
  document.cookie = `${COOKIE_NAME}=${id}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`;
  return id;
}

function getVotedChoice(comparisonId: string): string | null {
  if (typeof localStorage === "undefined") return null;
  return localStorage.getItem(`${VOTED_KEY_PREFIX}${comparisonId}`);
}

function setVotedChoice(comparisonId: string, choice: string) {
  if (typeof localStorage !== "undefined") {
    localStorage.setItem(`${VOTED_KEY_PREFIX}${comparisonId}`, choice);
  }
}

export function ComparisonPoll({ comparisonId, comparisonSlug, entities }: ComparisonPollProps) {
  const [voted, setVoted] = useState<string | null>(null);
  const [votes, setVotes] = useState<Record<string, number>>({});
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [emailCaptureEmail, setEmailCaptureEmail] = useState("");
  const [emailCaptureStatus, setEmailCaptureStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [alreadySubscribed, setAlreadySubscribed] = useState(false);

  const entityA = entities.find((e) => e.position === 0) || entities[0];
  const entityB = entities.find((e) => e.position === 1) || entities[1];

  useEffect(() => {
    setMounted(true);
    if (typeof localStorage !== "undefined" && localStorage.getItem(POLL_EMAIL_SUBSCRIBED_KEY)) {
      setAlreadySubscribed(true);
    }
    const existingVote = getVotedChoice(comparisonId);
    if (existingVote) {
      setVoted(existingVote);
      // Fetch current results
      fetch(`/api/comparisons/poll?comparisonId=${encodeURIComponent(comparisonId)}`)
        .then((r) => r.json())
        .then((data) => {
          if (data.votes) {
            setVotes(data.votes);
            setTotal(data.total);
          }
        })
        .catch(() => {});
    }
  }, [comparisonId]);

  const handleVote = useCallback(
    async (entityName: string) => {
      if (voted || loading) return;
      setLoading(true);

      try {
        const sessionId = getSessionId();
        const res = await fetch("/api/comparisons/poll", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ comparisonId, entityChoice: entityName, sessionId }),
        });

        if (res.status === 409) {
          // Already voted — fetch results
          setVotedChoice(comparisonId, entityName);
          setVoted(entityName);
          const resultsRes = await fetch(`/api/comparisons/poll?comparisonId=${encodeURIComponent(comparisonId)}`);
          const data = await resultsRes.json();
          if (data.votes) {
            setVotes(data.votes);
            setTotal(data.total);
          }
          return;
        }

        const data = await res.json();
        if (data.success) {
          setVotedChoice(comparisonId, entityName);
          setVoted(entityName);
          setVotes(data.votes);
          setTotal(data.total);
          trackComparisonVote(entityA.name, entityB.name, entityName);
        }
      } catch {
        // Silent fail — non-critical engagement feature
      } finally {
        setLoading(false);
      }
    },
    [comparisonId, voted, loading, entityA.name, entityB.name]
  );

  const handleEmailCapture = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!emailCaptureEmail.trim()) return;
      setEmailCaptureStatus("loading");
      try {
        const res = await fetch("/api/newsletter", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: emailCaptureEmail.trim(),
            source: "poll_capture",
            referrerSlug: comparisonSlug,
          }),
        });
        if (res.ok) {
          setEmailCaptureStatus("success");
          setEmailCaptureEmail("");
          if (typeof localStorage !== "undefined") {
            localStorage.setItem(POLL_EMAIL_SUBSCRIBED_KEY, "1");
          }
          trackPollEmailCapture(comparisonSlug);
        } else {
          setEmailCaptureStatus("error");
        }
      } catch {
        setEmailCaptureStatus("error");
      }
    },
    [emailCaptureEmail, comparisonSlug]
  );

  if (!entityA || !entityB) return null;
  if (!mounted) {
    // SSR placeholder to avoid hydration mismatch
    return (
      <section aria-label="Community poll" aria-busy="true" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="bg-white border border-border rounded-xl p-5 sm:p-6 animate-pulse">
          <div className="h-6 bg-surface-alt rounded w-48 mx-auto mb-4" />
          <div className="grid grid-cols-2 gap-4">
            <div className="h-24 bg-surface-alt rounded-lg" />
            <div className="h-24 bg-surface-alt rounded-lg" />
          </div>
        </div>
      </section>
    );
  }

  const votesA = votes[entityA.name] || 0;
  const votesB = votes[entityB.name] || 0;
  const pctA = total > 0 ? Math.round((votesA / total) * 100) : 50;
  const pctB = total > 0 ? 100 - pctA : 50;

  return (
    <section aria-labelledby="poll-heading" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div className="relative bg-white border border-border rounded-xl overflow-hidden">
        <div className="h-0.5 bg-gradient-to-r from-primary-400 via-accent-500 to-primary-400" />
        <div className="p-5 sm:p-6">
        <div className="flex items-center justify-center gap-2.5 mb-4">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center flex-shrink-0 shadow-sm">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <h3 id="poll-heading" className="text-sm font-bold text-text-secondary uppercase tracking-wider">
            Which do you prefer?
          </h3>
        </div>

        {!voted ? (
          // Side by side on phones too: stacked, the two vote cards took a
          // full screen of height for one tap.
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <VoteButton
              entity={entityA}
              onClick={() => handleVote(entityA.name)}
              loading={loading}
              colorClass="primary"
            />
            <VoteButton
              entity={entityB}
              onClick={() => handleVote(entityB.name)}
              loading={loading}
              colorClass="accent"
            />
          </div>
        ) : (
          <div role="status" aria-live="polite" aria-atomic="true" className="space-y-4">
            <div className="space-y-3">
              <ResultBar
                name={entityA.name}
                pct={pctA}
                count={votesA}
                isChosen={voted === entityA.name}
                colorClass="bg-primary"
              />
              <ResultBar
                name={entityB.name}
                pct={pctB}
                count={votesB}
                isChosen={voted === entityB.name}
                colorClass="bg-accent"
              />
            </div>
            <p className="text-center text-xs text-text-secondary">
              {total.toLocaleString()} vote{total !== 1 ? "s" : ""} total
            </p>

            {!alreadySubscribed && emailCaptureStatus !== "success" && (
              <div className="mt-4 pt-4 border-t border-border/50">
                <p className="text-xs font-medium text-text-secondary text-center mb-2">
                  Get weekly poll results and new comparisons
                </p>
                <form onSubmit={handleEmailCapture} className="flex gap-2 max-w-sm mx-auto">
                  <label htmlFor="poll-email-capture" className="sr-only">Email address</label>
                  <input
                    id="poll-email-capture"
                    autoComplete="email"
                    enterKeyHint="go"
                    type="email"
                    value={emailCaptureEmail}
                    onChange={(e) => { setEmailCaptureEmail(e.target.value); setEmailCaptureStatus("idle"); }}
                    placeholder="you@example.com"
                    required
                    aria-describedby={emailCaptureStatus === "error" ? "poll-email-error" : undefined}
                    aria-invalid={emailCaptureStatus === "error" ? "true" : undefined}
                    className="flex-1 px-3 py-1.5 border border-border rounded-lg text-sm focus:outline-none focus-visible:border-primary-500 focus-visible:ring-2 focus-visible:ring-primary-500"
                  />
                  <button
                    type="submit"
                    disabled={emailCaptureStatus === "loading"}
                    className="px-3 py-1.5 min-h-[44px] bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700 text-white text-xs font-semibold rounded-lg transition-all duration-150 disabled:opacity-50 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                  >
                    {emailCaptureStatus === "loading" ? "..." : "Subscribe"}
                  </button>
                </form>
                {emailCaptureStatus === "error" && (
                  <p id="poll-email-error" role="alert" className="text-red-600 text-xs mt-1 text-center">Something went wrong. Try again.</p>
                )}
              </div>
            )}

            {emailCaptureStatus === "success" && (
              <div className="mt-4 pt-4 border-t border-border/50 text-center">
                <p className="text-sm font-medium text-green-600">
                  You&apos;re subscribed! We&apos;ll send you weekly results.
                </p>
              </div>
            )}
          </div>
        )}
        </div>
      </div>
    </section>
  );
}

function VoteButton({
  entity,
  onClick,
  loading,
  colorClass,
}: {
  entity: PollEntity;
  onClick: () => void;
  loading: boolean;
  colorClass: "primary" | "accent";
}) {
  const bgHover = colorClass === "primary" ? "hover:border-primary hover:bg-primary-50" : "hover:border-accent hover:bg-purple-50";
  const textColor = colorClass === "primary" ? "text-primary-700" : "text-purple-700";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      aria-label={`Vote for ${entity.name}`}
      className={`group relative flex flex-col items-center justify-center gap-2 p-4 sm:p-5 min-w-0 border-2 border-border rounded-xl transition-all duration-200 cursor-pointer hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 ${bgHover} disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100`}
    >
      {entity.imageUrl ? (
        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-surface-alt">
          <img src={entity.imageUrl} alt={entity.name} width={48} height={48} className="w-full h-full object-contain bg-white p-0.5" loading="lazy" decoding="async" />
        </div>
      ) : (
        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold text-white shadow-sm ${
          colorClass === "primary" ? "bg-gradient-to-br from-primary-400 to-primary-600" : "bg-gradient-to-br from-accent-400 to-accent-600"
        }`}>
          {entity.name.charAt(0).toUpperCase()}
        </div>
      )}
      <span className={`font-semibold text-sm text-center break-words min-w-0 max-w-full ${textColor}`}>{entity.name}</span>
    </button>
  );
}

function ResultBar({
  name,
  pct,
  count,
  isChosen,
  colorClass,
}: {
  name: string;
  pct: number;
  count: number;
  isChosen: boolean;
  colorClass: string;
}) {
  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-1">
        <span className={`text-sm font-medium ${isChosen ? "text-text" : "text-text-secondary"}`}>
          {name}
          {isChosen && (
            <span className="ml-1.5 inline-flex items-center text-xs text-green-600">
              <svg className="w-3 h-3 mr-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Your vote
            </span>
          )}
        </span>
        <span className="text-sm font-semibold text-text">{pct}%</span>
      </div>
      <div
        role="meter"
        aria-label={`${name} vote share`}
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuetext={`${pct}% (${count.toLocaleString()} votes)`}
        className="h-3 bg-surface-alt rounded-full overflow-hidden"
      >
        <div
          className={`h-full rounded-full ${colorClass} transition-all duration-700 ease-out`}
          style={{
            width: `${pct}%`,
            animation: "barGrow 0.7s ease-out",
          }}
        />
      </div>
      <p className="text-xs text-text-secondary mt-0.5">{count.toLocaleString()} vote{count !== 1 ? "s" : ""}</p>
    </div>
  );
}
