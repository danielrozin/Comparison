"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { trackConnectorAction } from "@/lib/utils/analytics";

/** Copies the connector address or a command. If the browser refuses, it selects nothing and says so. */
export function CopyButton({
  value,
  label,
  assistant,
  className = "",
}: {
  value: string;
  label: string;
  /** Which block the button sits in, for counting. */
  assistant: string;
  className?: string;
}) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  async function copy() {
    let next: "copied" | "failed" = "copied";
    try {
      await navigator.clipboard.writeText(value);
      trackConnectorAction("connector_address_copied", { assistant });
    } catch {
      next = "failed";
    }
    setState(next);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 4000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex min-h-11 items-center justify-center rounded-lg border border-border bg-white px-4 text-sm font-semibold text-text hover:border-primary-300 hover:bg-primary-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${className}`}
    >
      <span aria-live="polite">
        {state === "copied" ? "Copied" : state === "failed" ? "Select and copy it by hand" : label}
      </span>
    </button>
  );
}

/** A link out to an assistant, counted by assistant and by what it opens. */
export function AssistantLink({
  href,
  assistant,
  kind,
  children,
}: {
  href: string;
  assistant: string;
  kind: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackConnectorAction("connector_link_clicked", { assistant, kind })}
      className="inline-flex min-h-11 items-center justify-center rounded-lg bg-primary-600 px-4 text-sm font-semibold text-white hover:bg-primary-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
