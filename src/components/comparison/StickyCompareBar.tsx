"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { scrollPillIntoView } from "@/lib/utils/scroll-pill-into-view";

interface StickyCompareBarProps {
  entityA: string;
  entityB: string;
  sections: { id: string; label: string }[];
  winner?: "a" | "b";
}

export function StickyCompareBar({ entityA, entityB, sections, winner }: StickyCompareBarProps) {
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [entered, setEntered] = useState(false);
  const [copied, setCopied] = useState(false);
  // Edge fades: the tab row scrolls sideways on phones, but nothing showed it,
  // so the last tab looked cut off ("Pro" instead of "Pros & Cons").
  const [fadeLeft, setFadeLeft] = useState(false);
  const [fadeRight, setFadeRight] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore — clipboard API may be unavailable */
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const shouldShow = window.scrollY > 420;
      setVisible(shouldShow);
      if (shouldShow && !entered) setEntered(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [entered]);

  // globals.css reserves 80px of scroll padding for the 64px header. While this
  // bar is showing it adds another 44px on top, so every in-page jump (the TOC,
  // this bar's own links) landed with the heading hidden underneath it.
  useEffect(() => {
    const root = document.documentElement;
    if (!visible) {
      root.style.removeProperty("scroll-padding-top");
      return;
    }
    root.style.scrollPaddingTop = "124px";
    return () => {
      root.style.removeProperty("scroll-padding-top");
    };
  }, [visible]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0 }
    );
    for (const s of sections) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [sections]);

  // Auto-scroll active section link into view in the horizontal nav.
  // Horizontal only — scrollIntoView here used to drag the whole page upward.
  useEffect(() => {
    if (!activeId) return;
    scrollPillIntoView(navRef.current, linkRefs.current.get(activeId));
  }, [activeId]);

  useEffect(() => {
    const el = navRef.current;
    if (!el) return;
    const update = () => {
      setFadeLeft(el.scrollLeft > 4);
      setFadeRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [entered, sections]);

  if (!entered) return null;

  return (
    <nav
      aria-label="Comparison quick navigation"
      className={`fixed top-16 left-0 right-0 z-40 bg-white border-b border-border shadow-sm transition-all duration-300 ${
        visible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 h-11 flex items-center gap-3 overflow-hidden">
        {/* Entity A vs B compact — hidden below sm. At 390px the two names plus
            the VS badge took ~300px of the bar, leaving a 61px window for the
            section links, which made the jump nav unusable. The names are
            already in the hero and the page title, so the nav wins the space. */}
        <div className="hidden sm:flex items-center gap-2 flex-shrink-0 min-w-0 mr-2">
          <span className="flex items-center gap-1">
            <span
              className={`font-bold text-[13px] truncate max-w-[100px] sm:max-w-[160px] ${winner === "a" ? "text-amber-600" : "text-primary-700"}`}
              title={entityA}
            >
              {entityA}
            </span>
            {winner === "a" && (
              <svg className="w-3 h-3 text-amber-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-label="Winner" role="img">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            )}
          </span>
          <div
            className="w-6 h-6 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center flex-shrink-0 shadow-sm"
            aria-hidden="true"
          >
            <span className="text-xs font-black text-white leading-none">VS</span>
          </div>
          <span className="flex items-center gap-1">
            {winner === "b" && (
              <svg className="w-3 h-3 text-amber-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-label="Winner" role="img">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            )}
            <span
              className={`font-bold text-[13px] truncate max-w-[100px] sm:max-w-[160px] ${winner === "b" ? "text-amber-600" : "text-accent-700"}`}
              title={entityB}
            >
              {entityB}
            </span>
          </span>
        </div>

        {/* Divider */}
        <div className="hidden sm:block w-px h-5 bg-border flex-shrink-0" aria-hidden="true" />

        {/* Section jump links */}
        <div className="relative flex-1 min-w-0">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-white to-transparent z-10 transition-opacity duration-150 ${fadeLeft ? "opacity-100" : "opacity-0"}`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-white via-white/80 to-transparent z-10 transition-opacity duration-150 ${fadeRight ? "opacity-100" : "opacity-0"}`}
        />
        <div
          ref={navRef}
          role="group"
          aria-label="Jump to section"
          className="flex items-center gap-0.5 overflow-x-auto scrollbar-hide"
        >
          {sections.map((s) => {
            const isActive = activeId === s.id;
            return (
              <a
                key={s.id}
                ref={(el) => {
                  if (el) linkRefs.current.set(s.id, el);
                  else linkRefs.current.delete(s.id);
                }}
                href={`#${s.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`flex-shrink-0 inline-flex items-center min-h-9 px-3 py-1 rounded-full text-xs font-medium transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-primary-500 focus-visible:outline-offset-2 ${
                  isActive
                    ? "bg-primary-100 text-primary-700 font-semibold"
                    : "text-text-secondary hover:text-text hover:bg-surface-alt"
                }`}
              >
                {s.label}
              </a>
            );
          })}
        </div>
        </div>

        {/* Copy link */}
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Link copied!" : "Copy link to this comparison"}
          title={copied ? "Copied!" : "Copy link"}
          className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-150 ml-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
            copied
              ? "bg-emerald-100 text-emerald-600"
              : "text-text-secondary hover:text-primary-600 hover:bg-primary-50"
          }`}
        >
          {copied ? (
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          )}
        </button>
        <span role="status" aria-live="polite" className="sr-only">
          {copied ? "Copied to clipboard" : ""}
        </span>
      </div>
    </nav>
  );
}
