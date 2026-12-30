"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { UX_TOPICS, type UxDrawing, type UxProfile, type UxReview, type UxSource } from "@/lib/data/ux-reviews/types";
import { trackUxDemoPlay } from "@/lib/utils/analytics";

const LINK = "text-blue-700 underline underline-offset-2 hover:text-blue-900";

/**
 * "User experience" on software comparisons: both products side by side, then
 * what using them involves, each statement with its source. Content and rules:
 * src/lib/data/ux-reviews/.
 */
export function UxReviewSection({ review, slug }: { review: UxReview; slug: string }) {
  const [playing, setPlaying] = useState<string | null>(null);
  const [a, b] = review.products;
  const sources = numberSources(review);
  const playingProduct = review.products.find((p) => p.slug === playing);

  return (
    <section
      id="user-experience"
      aria-labelledby="user-experience-heading"
      className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 scroll-mt-28"
    >
      <h2 id="user-experience-heading" className="text-2xl font-display font-bold text-text">
        User experience: {a.name} vs {b.name}
      </h2>
      <p className="mt-2 text-base text-text leading-relaxed">{review.summary}</p>
      {review.reviewers && (
        <p className="mt-2 text-base text-text leading-relaxed">
          {review.reviewers.text} <SourceLink source={review.reviewers.source} />
        </p>
      )}

      {playingProduct?.media.kind === "drawing-video" && (
        <div
          ref={focusPlayer}
          tabIndex={-1}
          className="relative mt-5 w-full aspect-video scroll-mt-28 overflow-hidden rounded-xl bg-slate-900"
        >
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${playingProduct.media.youtubeId}?autoplay=1&rel=0`}
            title={playingProduct.media.videoTitle}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        </div>
      )}

      <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-6">
        {review.products.map((product) => (
          <ProductLook
            key={product.slug}
            product={product}
            onPlay={() => {
              if (playing === product.slug) return;
              setPlaying(product.slug);
              trackUxDemoPlay(slug, product.slug);
            }}
          />
        ))}
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-border">
        <table className="w-full table-fixed text-sm">
          <caption className="sr-only">
            What using {a.name} and {b.name} involves
          </caption>
          <thead>
            <tr className="border-b border-border">
              <th scope="col" className="w-1/2 px-3 py-3 text-left font-semibold text-text sm:px-4">
                {a.name}
              </th>
              <th scope="col" className="w-1/2 border-l border-border px-3 py-3 text-left font-semibold text-text sm:px-4">
                {b.name}
              </th>
            </tr>
          </thead>
          {UX_TOPICS.map(({ key, label }) => (
            <tbody key={key} className="border-b border-border last:border-b-0">
              <tr className="bg-surface-alt">
                <th scope="rowgroup" colSpan={2} className="px-3 py-2 text-left font-semibold text-text sm:px-4">
                  {label}
                </th>
              </tr>
              <tr>
                {review.products.map((product, i) => (
                  <td
                    key={product.slug}
                    className={`px-3 py-3 align-top leading-relaxed text-text sm:px-4 ${i === 1 ? "border-l border-border" : ""}`}
                  >
                    {product.notes[key].text}
                    {product.notes[key].sources.map((id) => {
                      const source = product.sources[id];
                      const n = sources.indexOf(source) + 1;
                      return (
                        <a
                          key={id}
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-1 inline-block px-1.5 py-1 text-xs text-blue-700 hover:underline"
                        >
                          [{n}]<span className="sr-only"> {source.name} (opens in new tab)</span>
                        </a>
                      );
                    })}
                  </td>
                ))}
              </tr>
            </tbody>
          ))}
        </table>
      </div>

      <div className="mt-4 text-sm text-text-secondary leading-relaxed">
        <p>
          Drafted with AI from each maker&apos;s own guides and help pages, as they stood on{" "}
          <time dateTime={review.checkedOn}>{formatDay(review.checkedOn)}</time>
          {review.reviewers && ", and from the user reviews linked above"}. We haven&apos;t tested either product
          ourselves.
        </p>
        <details className="mt-2">
          <summary className="cursor-pointer py-1 font-medium text-text">Sources ({sources.length})</summary>
          <ol className="mt-1 list-decimal space-y-1 pl-6">
            {sources.map((source) => (
              <li key={source.url}>
                <SourceLink source={source} />
              </li>
            ))}
          </ol>
        </details>
      </div>
    </section>
  );
}

function ProductLook({ product, onPlay }: { product: UxProfile; onPlay: () => void }) {
  const { media } = product;
  const [failed, setFailed] = useState(false);

  return (
    <figure className="min-w-0">
      <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-surface-alt">
        {media.kind === "image" ? (
          failed ? (
            <p className="flex h-full items-center justify-center p-3 text-center text-xs text-text-secondary">
              Picture not available right now
            </p>
          ) : (
            <a
              href={media.src}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-primary-500"
            >
              <Image
                src={media.src}
                alt={media.alt}
                fill
                sizes="(min-width: 1024px) 470px, 50vw"
                className="object-cover"
                onError={() => setFailed(true)}
              />
              <span className="sr-only"> (opens full size in new tab)</span>
            </a>
          )
        ) : (
          <>
            <LayoutDrawing drawing={media.drawing} label={media.alt} />
            <button
              type="button"
              onClick={onPlay}
              aria-label={`Play video: ${media.videoTitle}`}
              className="group absolute inset-0 h-full w-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-primary-500"
            >
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-900/80 group-hover:bg-slate-900 sm:h-14 sm:w-14">
                  <svg className="ml-0.5 h-6 w-6 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                  </svg>
                </span>
              </span>
            </button>
          </>
        )}
      </div>
      <figcaption>
        <p className="mt-3 text-base font-semibold text-text">{product.name}</p>
        <p className="mt-1 text-sm sm:text-base text-text leading-relaxed">{product.feel}</p>
        <p className="mt-2 text-xs text-text-secondary leading-relaxed">
          {media.caption} <SourceLink source={media.credit} />
        </p>
      </figcaption>
    </figure>
  );
}

const DRAWINGS: Record<UxDrawing, () => ReactNode> = {
  "columns-board": columnsBoard,
  "task-list": taskList,
  "sidebar-list": sidebarList,
  sheet: sheet,
  "page-and-table": pageAndTable,
  "chat-channels": () => chatWindow({ lists: ["Channels", "Messages"], foldedReplies: [1] }),
  "chat-apps": () => chatWindow({ edge: "apps", lists: ["Chats", "Channels"] }),
  "chat-threads": () => chatWindow({ lists: ["Favorites", "Channels"], foldedReplies: [0, 1, 2] }),
  "chat-voice": () => chatWindow({ edge: "servers", lists: ["Text", "Voice"] }),
  "video-call": videoCall,
};

/** Our own plain layouts. Generic on purpose: they copy no product's screen. */
function LayoutDrawing({ drawing, label }: { drawing: UxDrawing; label: string }) {
  return (
    <svg viewBox="0 0 320 180" role="img" aria-label={label} className="absolute inset-0 h-full w-full">
      {DRAWINGS[drawing]()}
    </svg>
  );
}

function columnsBoard() {
  const columns = [
    { title: "To do", cards: 3 },
    { title: "In progress", cards: 2 },
    { title: "Done", cards: 3 },
  ];
  return columns.map((column, c) => {
    const x = 14 + c * 99;
    return (
      <g key={column.title}>
        <rect x={x} y="14" width="94" height="152" rx="6" className="fill-slate-200" />
        <text x={x + 8} y="31" fontSize="11" fontWeight="600" className="fill-slate-700">
          {column.title}
        </text>
        {Array.from({ length: column.cards }, (_, i) => (
          <g key={i}>
            <rect x={x + 6} y={40 + i * 41} width="82" height="35" rx="4" className="fill-white" />
            <rect x={x + 12} y={47 + i * 41} width={i % 2 ? 48 : 62} height="5" rx="2.5" className="fill-slate-400" />
            <rect x={x + 12} y={59 + i * 41} width="24" height="8" rx="2" className="fill-slate-300" />
            <circle cx={x + 79} cy={64 + i * 41} r="5" className="fill-slate-400" />
          </g>
        ))}
      </g>
    );
  });
}

/** Rows of work under two headings, each row with a tick circle, an owner and a date. */
function taskList() {
  const groups = [
    { title: "This week", y: 14, widths: [118, 92, 134] },
    { title: "Later", y: 98, widths: [104, 126] },
  ];
  return (
    <>
      <rect x="14" y="8" width="292" height="164" rx="6" className="fill-white" />
      {groups.map((group) => (
        <g key={group.title}>
          <text x="26" y={group.y + 14} fontSize="11" fontWeight="600" className="fill-slate-700">
            {group.title}
          </text>
          {group.widths.map((width, i) => {
            const y = group.y + 32 + i * 20;
            return (
              <g key={i}>
                <circle cx="31" cy={y} r="4.5" strokeWidth="1.5" className="fill-white stroke-slate-400" />
                <rect x="44" y={y - 2.5} width={width} height="5" rx="2.5" className="fill-slate-400" />
                <circle cx="226" cy={y} r="5" className="fill-slate-300" />
                <rect x="250" y={y - 4} width="42" height="8" rx="2" className="fill-slate-200" />
                <line x1="26" x2="294" y1={y + 10} y2={y + 10} className="stroke-slate-200" />
              </g>
            );
          })}
        </g>
      ))}
    </>
  );
}

/** A sidebar of Spaces and Lists, with view tabs above a list of tasks. */
function sidebarList() {
  const sidebar = [
    { indent: 0, width: 44 },
    { indent: 12, width: 40 },
    { indent: 12, width: 34 },
    { indent: 0, width: 50 },
    { indent: 12, width: 30 },
    { indent: 12, width: 42 },
    { indent: 0, width: 38 },
  ];
  return (
    <>
      <rect x="14" y="8" width="292" height="164" rx="6" className="fill-white" />
      <path d="M20 8 H104 V172 H20 A6 6 0 0 1 14 166 V14 A6 6 0 0 1 20 8 Z" className="fill-slate-200" />
      <text x="24" y="27" fontSize="11" fontWeight="600" className="fill-slate-700">
        Spaces
      </text>
      {sidebar.map((row, i) => (
        <g key={i}>
          <rect x={24 + row.indent} y={38 + i * 18} width="8" height="8" rx="2" className="fill-slate-400" />
          <rect x={36 + row.indent} y={39.5 + i * 18} width={row.width - 6} height="5" rx="2.5" className="fill-slate-300" />
        </g>
      ))}
      {["List", "Board", "Docs"].map((tab, i) => (
        <text key={tab} x={116 + i * 42} y="27" fontSize="11" fontWeight="600" className={i === 0 ? "fill-slate-700" : "fill-slate-500"}>
          {tab}
        </text>
      ))}
      <line x1="104" x2="306" y1="36" y2="36" className="stroke-slate-200" />
      <line x1="116" x2="136" y1="36" y2="36" strokeWidth="2" className="stroke-slate-700" />
      {[92, 74, 104, 66, 96, 82, 58].map((width, i) => {
        const y = 48 + i * 18;
        return (
          <g key={i}>
            <circle cx="121" cy={y} r="4" strokeWidth="1.5" className="fill-white stroke-slate-400" />
            <rect x="132" y={y - 2.5} width={width} height="5" rx="2.5" className="fill-slate-400" />
            <circle cx="253" cy={y} r="4.5" className="fill-slate-300" />
            <rect x="266" y={y - 4} width="30" height="8" rx="2" className="fill-slate-200" />
            <line x1="116" x2="296" y1={y + 9} y2={y + 9} className="stroke-slate-200" />
          </g>
        );
      })}
    </>
  );
}

/** A grid of numbered rows and named columns. */
function sheet() {
  const columns = [
    { title: "Task", x: 34, width: 106 },
    { title: "Owner", x: 140, width: 52 },
    { title: "Start", x: 192, width: 54 },
    { title: "Status", x: 246, width: 60 },
  ];
  return (
    <>
      <rect x="14" y="14" width="292" height="152" className="fill-white" />
      <rect x="14" y="14" width="292" height="22" className="fill-slate-200" />
      {columns.map((column) => (
        <g key={column.title}>
          <line x1={column.x} x2={column.x} y1="14" y2="166" className="stroke-slate-300" />
          <text x={column.x + 6} y="29" fontSize="11" fontWeight="600" className="fill-slate-700">
            {column.title}
          </text>
        </g>
      ))}
      {[1, 2, 3, 4, 5, 6].map((row) => {
        const y = 14 + row * 21.7;
        return (
          <g key={row}>
            <line x1="14" x2="306" y1={y + 21.7} y2={y + 21.7} className="stroke-slate-300" />
            <text x="24" y={y + 15} fontSize="9" textAnchor="middle" className="fill-slate-500">
              {row}
            </text>
            {columns.map((column, c) => (
              <rect
                key={column.title}
                x={column.x + (c === 0 && row % 3 !== 1 ? 14 : 6)}
                y={y + 9}
                width={column.width - 20 - ((row * 7 + c * 5) % 12)}
                height="5"
                rx="2.5"
                className={c === 0 ? "fill-slate-400" : "fill-slate-300"}
              />
            ))}
          </g>
        );
      })}
    </>
  );
}

/** A document with a heading and text, and a small table inside it. */
function pageAndTable() {
  return (
    <>
      <rect x="14" y="8" width="292" height="164" rx="6" className="fill-white" />
      <text x="34" y="34" fontSize="15" fontWeight="700" className="fill-slate-700">
        Team plan
      </text>
      {[238, 206].map((width, i) => (
        <rect key={width} x="34" y={46 + i * 12} width={width} height="5" rx="2.5" className="fill-slate-300" />
      ))}
      <rect x="34" y="78" width="252" height="80" strokeWidth="1" className="fill-white stroke-slate-300" />
      <rect x="34" y="78" width="252" height="20" className="fill-slate-200" />
      {[
        { title: "Name", x: 34 },
        { title: "Date", x: 186 },
        { title: "Status", x: 234 },
      ].map((column) => (
        <g key={column.title}>
          <line x1={column.x} x2={column.x} y1="78" y2="158" className="stroke-slate-300" />
          <text x={column.x + 6} y="92" fontSize="11" fontWeight="600" className="fill-slate-700">
            {column.title}
          </text>
          {[0, 1, 2].map((row) => (
            <g key={row}>
              <line x1="34" x2="286" y1={98 + row * 20} y2={98 + row * 20} className="stroke-slate-300" />
              <rect
                x={column.x + 6}
                y={106 + row * 20}
                width={column.x === 34 ? 88 - row * 14 : 34}
                height="5"
                rx="2.5"
                className="fill-slate-400"
              />
            </g>
          ))}
        </g>
      ))}
    </>
  );
}

/**
 * A chat app: lists on the left, a conversation on the right. `edge` adds a
 * narrow strip of apps or servers, `foldedReplies` marks the messages that have
 * their replies tucked under them.
 */
function chatWindow({
  edge,
  lists,
  foldedReplies = [],
}: {
  edge?: "apps" | "servers";
  lists: string[];
  foldedReplies?: number[];
}) {
  const left = edge ? 42 : 14;
  return (
    <>
      <rect x="14" y="8" width="292" height="164" rx="6" className="fill-white" />
      <rect x="14" y="8" width={left + 78} height="164" rx="6" className="fill-slate-200" />
      <rect x={left + 82} y="8" width="10" height="164" className="fill-white" />
      {edge && <rect x="14" y="8" width="28" height="164" rx="6" className="fill-slate-300" />}
      {edge === "servers" &&
        [0, 1, 2, 3].map((i) => <circle key={i} cx="28" cy={27 + i * 26} r="9" className={i === 0 ? "fill-slate-700" : "fill-slate-400"} />)}
      {edge === "apps" && (
        <>
          {/* A speech bubble, a calendar page and a phone handset */}
          <path d="M20 20 h16 v11 h-9 l-4 5 v-5 h-3 Z" className="fill-slate-700" />
          <rect x="20" y="52" width="16" height="14" rx="2" className="fill-slate-400" />
          <rect x="22" y="57" width="12" height="7" className="fill-slate-300" />
          <path d="M21 84 l4 -3 4 5 -2 3 q2 4 6 5 l3 -2 4 4 -3 4 Q23 99 21 84 Z" className="fill-slate-400" />
        </>
      )}
      {lists.map((title, l) => (
        <g key={title}>
          <text x={left + 10} y={27 + l * 76} fontSize="11" fontWeight="600" className="fill-slate-700">
            {title}
          </text>
          {[46, 34, 52].map((width, i) => (
            <g key={i}>
              <rect x={left + 10} y={36 + l * 76 + i * 16} width="7" height="7" rx="2" className="fill-slate-400" />
              <rect x={left + 21} y={37 + l * 76 + i * 16} width={width} height="5" rx="2.5" className="fill-slate-300" />
            </g>
          ))}
        </g>
      ))}
      {[0.62, 0.8, 0.5].map((share, i) => {
        const x = left + 94;
        const room = 296 - x - 20;
        const y = 24 + i * 43;
        return (
          <g key={i}>
            <circle cx={x + 7} cy={y + 5} r="7" className="fill-slate-300" />
            <rect x={x + 20} y={y - 1} width="34" height="5" rx="2.5" className="fill-slate-400" />
            <rect x={x + 20} y={y + 8} width={room * share} height="5" rx="2.5" className="fill-slate-300" />
            {foldedReplies.includes(i) && (
              <>
                <circle cx={x + 24} cy={y + 22} r="4" className="fill-slate-400" />
                <circle cx={x + 32} cy={y + 22} r="4" className="fill-slate-300" />
                <text x={x + 41} y={y + 25.5} fontSize="9" fontWeight="600" className="fill-slate-600">
                  {i + 2} replies
                </text>
              </>
            )}
          </g>
        );
      })}
      <rect x={left + 94} y="148" width={296 - left - 94} height="16" rx="4" strokeWidth="1" className="fill-white stroke-slate-300" />
    </>
  );
}

/** Four people in a grid, with a bar of round buttons below. */
function videoCall() {
  return (
    <>
      <rect x="14" y="8" width="292" height="164" rx="6" className="fill-slate-700" />
      {[0, 1, 2, 3].map((i) => {
        const x = 24 + (i % 2) * 139;
        const y = 16 + Math.floor(i / 2) * 62;
        return (
          <g key={i}>
            <rect x={x} y={y} width="133" height="57" rx="4" className="fill-slate-300" />
            <circle cx={x + 66.5} cy={y + 22} r="10" className="fill-slate-500" />
            <path d={`M${x + 46} ${y + 57} a20.5 20 0 0 1 41 0 Z`} className="fill-slate-500" />
          </g>
        );
      })}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={93 + i * 28} y="147" width="20" height="18" rx="9" className={i === 4 ? "fill-red-500" : "fill-slate-500"} />
      ))}
    </>
  );
}

function SourceLink({ source }: { source: UxSource }) {
  return (
    <a href={source.url} target="_blank" rel="noopener noreferrer" className={LINK}>
      {source.name}
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  );
}

/** Every source used, once: first the notes in reading order (the numbers in the table), then the review site. */
function numberSources(review: UxReview): UxSource[] {
  const list: UxSource[] = [];
  for (const { key } of UX_TOPICS) {
    for (const product of review.products) {
      for (const id of product.notes[key].sources) {
        if (!list.includes(product.sources[id])) list.push(product.sources[id]);
      }
    }
  }
  if (review.reviewers) list.push(review.reviewers.source);
  return list;
}

/** The player opens above the cards, so move the reader (and the page) to it. */
function focusPlayer(player: HTMLDivElement | null) {
  player?.focus();
}

function formatDay(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
