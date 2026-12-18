"use client";

import { useState, useEffect } from "react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Phones: show only while the reader scrolls back up (the same moment the
    // bottom nav slides in). Shown all the time, the 44px button sat on top of
    // card text and the Related Comparisons cards while reading down the page.
    const desktop = window.matchMedia("(min-width: 768px)");
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;
      if (y <= 400) {
        setVisible(false);
        return;
      }
      if (desktop.matches) {
        setVisible(true);
        return;
      }
      if (delta < -2) setVisible(true);
      else if (delta > 2) setVisible(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
      }}
      aria-label="Back to top"
      // fab-slot-1 — see globals.css. Shares the bottom-right column with the
      // feedback FAB (slot 2); both clear the 56px mobile bottom nav.
      className="fixed fab-slot-1 right-4 md:right-6 z-40 group w-11 h-11 bg-gradient-to-br from-primary-500 to-accent-600 rounded-full shadow-lg shadow-primary-500/30 flex items-center justify-center text-white hover:shadow-xl hover:shadow-primary-500/40 hover:scale-110 active:scale-95 transition-all duration-200 animate-fade-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-600"
    >
      <div className="absolute inset-0 rounded-full ring-2 ring-primary-400/30 ring-offset-1 ring-offset-white group-hover:ring-primary-400/60 transition-all duration-200" />
      <svg className="w-4 h-4 relative" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 15l7-7 7 7" />
      </svg>
    </button>
  );
}
