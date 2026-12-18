"use client";

import { useEffect, useRef, useState } from "react";
import {
  trackVerdictFeedbackImpression,
  trackVerdictFeedbackVote,
  trackVerdictFeedbackReasonSubmit,
} from "@/lib/utils/analytics";

interface VerdictFeedbackWidgetProps {
  comparisonSlug: string;
}

type Vote = "up" | "down";
type Status = "idle" | "voting" | "voted" | "submitting" | "done";

const ANON_KEY = "verdict_feedback_anon_id";
const VOTED_KEY_PREFIX = "verdict_voted_";
const TOAST_MS = 3000;

function getAnonId(): string {
  if (typeof window === "undefined") return "";
  try {
    const existing = window.localStorage.getItem(ANON_KEY);
    if (existing) return existing;
    const id =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `anon-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    window.localStorage.setItem(ANON_KEY, id);
    return id;
  } catch {
    return "";
  }
}

function getStoredVote(slug: string): Vote | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(`${VOTED_KEY_PREFIX}${slug}`);
    if (stored === "up" || stored === "down") return stored;
  } catch {
    /* ignore */
  }
  return null;
}

function setStoredVote(slug: string, vote: Vote) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(`${VOTED_KEY_PREFIX}${slug}`, vote);
  } catch {
    /* ignore */
  }
}

export function VerdictFeedbackWidget({ comparisonSlug }: VerdictFeedbackWidgetProps) {
  const [vote, setVote] = useState<Vote | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [showReasonForm, setShowReasonForm] = useState(false);
  const [reason, setReason] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const impressionFiredRef = useRef(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const existing = getStoredVote(comparisonSlug);
    if (existing) {
      setVote(existing);
      setStatus("done");
    }
    if (!impressionFiredRef.current) {
      impressionFiredRef.current = true;
      trackVerdictFeedbackImpression(comparisonSlug);
    }
  }, [comparisonSlug]);

  const showToast = () => {
    setToastVisible(true);
    window.setTimeout(() => setToastVisible(false), TOAST_MS);
  };

  const submitVote = async (selected: Vote, withReason?: string) => {
    const payload = {
      comparisonSlug,
      vote: selected,
      reason: withReason?.trim() || undefined,
      anonId: getAnonId(),
    };
    try {
      await fetch("/api/verdict-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {
      // Silent fail — UX still gets the optimistic ack.
    }
  };

  const handleVote = async (selected: Vote) => {
    if (status !== "idle" && status !== "voting") return;
    setVote(selected);
    setStatus("voting");
    setStoredVote(comparisonSlug, selected);
    trackVerdictFeedbackVote(comparisonSlug, selected);
    await submitVote(selected);
    setShowReasonForm(true);
    setStatus("voted");
  };

  const handleSubmitReason = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vote || status === "submitting") return;
    setStatus("submitting");
    if (reason.trim()) {
      await submitVote(vote, reason);
      trackVerdictFeedbackReasonSubmit(comparisonSlug, vote);
    }
    setShowReasonForm(false);
    setStatus("done");
    showToast();
  };

  const handleDismiss = () => {
    setShowReasonForm(false);
    setStatus("done");
    showToast();
  };

  const renderVoteButtons = (selected: Vote | null) => {
    const baseBtn =
      "inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-bold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 active:scale-95";
    const upActive = selected === "up";
    const downActive = selected === "down";
    const isLocked = status === "done";

    return (
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
        <button
          type="button"
          onClick={() => handleVote("up")}
          disabled={isLocked && !upActive}
          aria-pressed={upActive}
          className={`${baseBtn} ${
            upActive
              ? "bg-emerald-50 border-emerald-300 text-emerald-800 shadow-sm"
              : "bg-white border-border text-text hover:bg-surface-alt hover:border-primary-300 disabled:opacity-40 disabled:cursor-not-allowed"
          }`}
        >
          <span aria-hidden="true" className="text-base">👍</span>
          <span>Helpful</span>
        </button>
        <button
          type="button"
          onClick={() => handleVote("down")}
          disabled={isLocked && !downActive}
          aria-pressed={downActive}
          className={`${baseBtn} ${
            downActive
              ? "bg-rose-50 border-rose-300 text-rose-800 shadow-sm"
              : "bg-white border-border text-text hover:bg-surface-alt hover:border-primary-300 disabled:opacity-40 disabled:cursor-not-allowed"
          }`}
        >
          <span aria-hidden="true" className="text-base">👎</span>
          <span>Not quite</span>
        </button>
      </div>
    );
  };

  return (
    // Light theme: this widget was built for the dark verdict card, then moved
    // onto the white page (ROO-264), which left its white text invisible.
    <div
      ref={containerRef}
      data-verdict-feedback
      className="rounded-xl border border-border bg-white shadow-sm overflow-hidden"
    >
      {/* Gradient accent top stripe */}
      <div className="h-0.5 bg-gradient-to-r from-amber-400 via-amber-300 to-transparent" />

      {/* Micro-header strip */}
      <div className="flex items-center gap-2 px-4 py-2 border-b border-border bg-surface-alt">
        <svg className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
        </svg>
        <span className="text-xs font-bold text-text-secondary uppercase tracking-wider">Community feedback</span>
      </div>

      <div className="px-4 py-3 sm:px-5 sm:py-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="text-sm sm:text-base font-semibold text-text">
            Was this verdict helpful?
          </p>
          {status === "done" && vote && (
            <p className="text-xs text-text-secondary mt-0.5">
              You voted{" "}
              <span role="img" aria-label={vote === "up" ? "thumbs up" : "thumbs down"}>{vote === "up" ? "👍" : "👎"}</span>{" "}
              on this verdict.{" "}
              <button
                type="button"
                onClick={() => {
                  setStatus("idle");
                  setShowReasonForm(false);
                }}
                className="underline underline-offset-2 hover:text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded"
              >
                Change vote
              </button>
            </p>
          )}
        </div>
        {renderVoteButtons(vote)}
      </div>

      {showReasonForm && vote && (
        <form onSubmit={handleSubmitReason} className="mt-4 space-y-2">
          <label htmlFor={`verdict-reason-${comparisonSlug}`} className="block text-xs text-text-secondary">
            What was off? (optional)
          </label>
          <textarea
            id={`verdict-reason-${comparisonSlug}`}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={3}
            maxLength={1000}
            placeholder={
              vote === "down"
                ? "Tell us what we got wrong…"
                : "Anything else you'd like us to know?"
            }
            className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm text-text placeholder-text-secondary/60 focus:border-primary-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 resize-none"
          />
          <div className="flex items-center gap-2">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            >
              {status === "submitting" ? "Sending…" : "Send"}
            </button>
            <button
              type="button"
              onClick={handleDismiss}
              className="rounded-lg px-3 py-2 text-sm font-medium text-text-secondary hover:text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            >
              Skip
            </button>
          </div>
        </form>
      )}

      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none mt-3 transition-opacity duration-300 motion-reduce:transition-none ${
          toastVisible ? "opacity-100" : "opacity-0 h-0 overflow-hidden mt-0"
        }`}
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1.5 text-xs font-medium text-emerald-800">
          <span aria-hidden="true">✓</span>
          Thanks — we&apos;ll use this to improve our verdicts.
        </span>
      </div>
      </div>
    </div>
  );
}
