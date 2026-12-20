"use client";

import { useState, useCallback } from "react";

export function VerdictShareStrip({
  title,
  winnerName,
  url,
}: {
  title: string;
  winnerName?: string | null;
  /** The page's own address. Passed from the server so the X and LinkedIn
   *  links in the HTML are complete before any script runs. */
  url?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(url || window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // clipboard unavailable — silently ignore
    }
  }, [url]);

  const shareText = winnerName
    ? `🏆 ${winnerName} wins — see the full "${title}" comparison:`
    : `${title} — side-by-side comparison:`;

  const pageUrl = url || (typeof window !== "undefined" ? window.location.href : "");
  const tweetHref = `https://x.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(pageUrl)}`;
  const linkedInHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`;

  return (
    <div className="mt-5 pt-4 border-t border-white/10">
      <p className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-2.5 text-center">
        Share this verdict
      </p>
      <div className="flex items-center justify-center gap-2 flex-wrap">
        {/* Copy link */}
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Link copied!" : "Copy link"}
          className={`inline-flex items-center gap-2 min-h-11 sm:min-h-0 px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-1 ${
            copied
              ? "bg-emerald-500/20 border-emerald-400/40 text-emerald-300"
              : "bg-white/8 border-white/15 text-white/60 hover:bg-white/15 hover:text-white hover:border-white/30"
          }`}
        >
          {copied ? (
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
          )}
          {copied ? "Copied!" : "Copy link"}
        </button>

        {/* X / Twitter */}
        <a
          href={tweetHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on X (Twitter)"
          className="inline-flex items-center gap-2 min-h-11 sm:min-h-0 px-4 py-2 rounded-full text-xs font-semibold border bg-white/8 border-white/15 text-white/60 hover:bg-white/15 hover:text-white hover:border-white/30 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-1"
        >
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.713 5.895L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
          </svg>
          Post on X
        </a>

        {/* LinkedIn */}
        <a
          href={linkedInHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on LinkedIn"
          className="inline-flex items-center gap-2 min-h-11 sm:min-h-0 px-4 py-2 rounded-full text-xs font-semibold border bg-white/8 border-white/15 text-white/60 hover:bg-white/15 hover:text-white hover:border-white/30 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-1"
        >
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
          Share on LinkedIn
        </a>
      </div>
    </div>
  );
}
