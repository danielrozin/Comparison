"use client";

import { useState, useEffect, useRef } from "react";
import { scrollPillIntoView } from "@/lib/utils/scroll-pill-into-view";

interface Section {
  id: string;
  label: string;
  icon: React.ReactNode;
  color: string;
}

function TLDRIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
    </svg>
  );
}

function KeyDiffIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  );
}

function TableIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 14h18M10 3v18" />
    </svg>
  );
}

function ProsConsIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function VerdictIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function FAQIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function UxIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 5h16a1 1 0 011 1v9a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1zm5 14h6m-3-3v3" />
    </svg>
  );
}

function VideoIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
    </svg>
  );
}

const SECTION_CONFIGS: Array<{ id: string; label: string; icon: React.ReactNode; color: string }> = [
  { id: "short-answer", label: "TL;DR", icon: <TLDRIcon />, color: "text-blue-600 bg-blue-50 border-blue-200 hover:bg-blue-100" },
  { id: "video", label: "Video", icon: <VideoIcon />, color: "text-red-600 bg-red-50 border-red-200 hover:bg-red-100" },
  { id: "key-differences", label: "Key Differences", icon: <KeyDiffIcon />, color: "text-indigo-600 bg-indigo-50 border-indigo-200 hover:bg-indigo-100" },
  { id: "user-experience", label: "User experience", icon: <UxIcon />, color: "text-slate-700 bg-slate-50 border-slate-200 hover:bg-slate-100" },
  { id: "comparison-table", label: "Attributes", icon: <TableIcon />, color: "text-blue-600 bg-blue-50 border-blue-200 hover:bg-blue-100" },
  { id: "pros-cons", label: "Pros & Cons", icon: <ProsConsIcon />, color: "text-emerald-600 bg-emerald-50 border-emerald-200 hover:bg-emerald-100" },
  { id: "verdict", label: "Verdict", icon: <VerdictIcon />, color: "text-amber-600 bg-amber-50 border-amber-200 hover:bg-amber-100" },
  { id: "faq", label: "FAQ", icon: <FAQIcon />, color: "text-violet-600 bg-violet-50 border-violet-200 hover:bg-violet-100" },
];

export function QuickSectionNav({ winnerName }: { winnerName?: string }) {
  const [visible, setVisible] = useState<Section[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [scrolledLeft, setScrolledLeft] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());

  useEffect(() => {
    const found: Section[] = [];
    for (const cfg of SECTION_CONFIGS) {
      if (document.getElementById(cfg.id)) {
        found.push(cfg);
      }
    }
    setVisible(found);
  }, []);

  useEffect(() => {
    if (visible.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-80px 0px -55% 0px", threshold: 0 }
    );
    for (const s of visible) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [visible]);

  // Auto-scroll active pill into view in the horizontal nav.
  // Horizontal only — scrollIntoView here used to drag the whole page upward.
  useEffect(() => {
    if (!activeId) return;
    scrollPillIntoView(scrollContainerRef.current, pillRefs.current.get(activeId));
  }, [activeId]);

  // Track horizontal scroll position to show/hide left-edge fade
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const onScroll = () => setScrolledLeft(el.scrollLeft > 8);
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [visible]);

  if (visible.length < 2) return null;

  return (
    <nav
      aria-label="Jump to section"
      className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4"
    >
      <div className="relative">
      {/* Left-edge fade — appears after horizontal scroll to signal hidden pills to the left */}
      <div className={`pointer-events-none absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-white to-transparent z-10 transition-opacity duration-200 ${scrolledLeft ? "opacity-100" : "opacity-0"}`} aria-hidden="true" />
      {/* Right-edge fade — signals more pills off-screen on mobile */}
      {visible.length > 3 && (
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-white to-transparent z-10" aria-hidden="true" />
      )}
      <div ref={scrollContainerRef} className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1">
        <span className="flex-shrink-0 text-xs font-bold text-text-secondary uppercase tracking-wider mr-1 whitespace-nowrap">
          Jump to:
        </span>
        {winnerName && (
          <>
            <span
              className="flex-shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-400/15 text-amber-700 border border-amber-300/50 whitespace-nowrap"
            >
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {/^tie\b/i.test(winnerName.trim()) ? "It's a tie" : `${winnerName} wins`}
            </span>
            <div className="w-px h-4 bg-border flex-shrink-0" aria-hidden="true" />
          </>
        )}
        {visible.map((section) => {
          const isActive = activeId === section.id;
          return (
            <a
              key={section.id}
              ref={(el) => {
                if (el) pillRefs.current.set(section.id, el);
                else pillRefs.current.delete(section.id);
              }}
              href={`#${section.id}`}
              aria-current={isActive ? "location" : undefined}
              className={`flex-shrink-0 inline-flex items-center gap-1.5 min-h-11 sm:min-h-0 px-3.5 sm:px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-primary-500 focus-visible:outline-offset-2 ${
                isActive
                  ? "bg-primary-600 text-white border-primary-600 shadow-sm shadow-primary-300"
                  : section.color
              }`}
            >
              {section.icon}
              {section.label}
            </a>
          );
        })}
      </div>
      </div>
    </nav>
  );
}
