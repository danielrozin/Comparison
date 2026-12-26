import type React from "react";
import type { ComparisonPageData, ComparisonEntityData } from "@/types";
import Image from "next/image";
import { entityInitials } from "@/lib/utils/entity-initials";
import Link from "next/link";
import { isEntityPageIndexable } from "@/lib/seo/entity-page-indexable";
import { isHumanReviewedSlug } from "@/lib/editorial/human-reviewed";
import { SITE_NAME } from "@/lib/utils/constants";
import { pageDateLine } from "@/lib/seo/content-dates";
import { AffiliateButton } from "./AffiliateButton";
import { HeroShareButton } from "./HeroShareButton";

function WinnerBadge() {
  return (
    <div
      role="img"
      aria-label="Our Pick — winner"
      className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-amber-400 to-yellow-300 text-amber-900 shadow-md shadow-amber-400/40 ring-1 ring-amber-300/60 whitespace-nowrap z-10"
    >
      <svg className="w-3 h-3 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
      <span aria-hidden="true">Our Pick</span>
    </div>
  );
}

const AVATAR_PALETTES = [
  { bg: "from-indigo-500 to-blue-400", ring: "ring-indigo-400/50", shadow: "shadow-[0_0_40px_rgba(99,102,241,0.5)]" },
  { bg: "from-violet-500 to-purple-400", ring: "ring-violet-400/50", shadow: "shadow-[0_0_40px_rgba(167,139,250,0.5)]" },
  { bg: "from-emerald-500 to-teal-400", ring: "ring-emerald-400/50", shadow: "shadow-[0_0_40px_rgba(52,211,153,0.5)]" },
  { bg: "from-amber-500 to-orange-400", ring: "ring-amber-400/50", shadow: "shadow-[0_0_40px_rgba(251,191,36,0.5)]" },
  { bg: "from-rose-500 to-pink-400", ring: "ring-rose-400/50", shadow: "shadow-[0_0_40px_rgba(251,113,133,0.5)]" },
];

function pickPalette(name: string, forceIdx?: number) {
  if (forceIdx !== undefined) return AVATAR_PALETTES[forceIdx % AVATAR_PALETTES.length];
  const code = name.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return AVATAR_PALETTES[code % AVATAR_PALETTES.length];
}

function EntityAvatar({
  entity,
  variant,
}: {
  entity: ComparisonEntityData;
  variant: "a" | "b";
}) {
  const hasImage =
    entity.imageUrl &&
    !entity.imageUrl.includes("ui-avatars.com");

  const palette = pickPalette(entity.name, variant === "a" ? 0 : 1);
  const isPrimary = variant === "a";

  if (hasImage) {
    // Rectangular frame with object-contain: entity photos (cars, gadgets,
    // boxes) must be shown whole, never cropped into a circle. (User feedback
    // on /compare/honda-accord-vs-toyota-camry — the cars were cut off.)
    return (
      <div className={`relative w-full max-w-40 aspect-[10/7] sm:max-w-52 mx-auto mb-3 sm:mb-4`}>
        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${palette.bg} blur-md opacity-40`} />
        <div className={`relative w-full h-full rounded-2xl overflow-hidden ring-2 ${palette.ring} ${palette.shadow} bg-white/10 backdrop-blur-sm`}>
          <Image
            src={entity.imageUrl!}
            alt={entity.name}
            width={208}
            height={144}
            sizes="(min-width: 640px) 208px, 160px"
            priority={true}
            fetchPriority="high"
            className="w-full h-full object-contain p-1.5"
          />
        </div>
      </div>
    );
  }

  const initials = entityInitials(entity.name);

  return (
    // Same frame size as the photo frame above, so a card with initials lines
    // up with a card that has a logo or photo.
    <div className="w-full max-w-40 aspect-[10/7] sm:max-w-52 mx-auto mb-3 sm:mb-4 flex items-center justify-center">
    <div className="relative w-20 h-20 sm:w-28 sm:h-28">
      {/* Pulsing outer glow ring for fallback avatars */}
      <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${palette.bg} blur-xl opacity-40 motion-safe:animate-pulse scale-125`} />
      <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${palette.bg} blur-md opacity-60`} />
      <div
        className={`relative w-full h-full bg-gradient-to-br ${palette.bg} rounded-full flex items-center justify-center ring-2 ${palette.ring} ${palette.shadow}`}
      >
        <span aria-hidden="true" className="text-2xl sm:text-4xl font-black text-white drop-shadow">
          {initials || entity.name.charAt(0)}
        </span>
      </div>
    </div>
    </div>
  );
}

function ScoreBar({
  entity,
  variant,
}: {
  entity: ComparisonEntityData;
  variant: "a" | "b";
}) {
  const total = (entity.pros?.length ?? 0) + (entity.cons?.length ?? 0);
  if (total === 0) return null;
  const pct = Math.round(((entity.pros?.length ?? 0) / total) * 100);
  const barColor = variant === "a" ? "from-primary-400 to-primary-300" : "from-accent-400 to-purple-300";

  return (
    <div className="mt-3 px-1">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs font-semibold text-white/50 uppercase tracking-wider">Score</span>
        <span className="text-xs font-bold text-white/80">{pct}%</span>
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`${entity.name} pros score`}
          className={`h-full bg-gradient-to-r ${barColor} rounded-full`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function EntityCard({
  entity,
  variant,
  isWinner,
}: {
  entity: ComparisonEntityData;
  variant: "a" | "b";
  isWinner?: boolean;
}) {
  const borderClass = isWinner
    ? "border-amber-400/60 ring-1 ring-amber-400/30"
    : variant === "a"
    ? "border-primary-400/30 hover:border-primary-400/60"
    : "border-accent-400/30 hover:border-accent-400/60";
  const pillClass =
    variant === "a"
      ? "text-white bg-primary-500/40 border border-primary-400/50"
      : "text-white bg-accent-500/40 border border-accent-400/50";

  return (
    <div
      className={`relative min-w-0 bg-white/10 backdrop-blur-sm border ${borderClass} rounded-2xl p-3 sm:p-6 text-center hover:bg-white/15 hover:-translate-y-1 transition-all duration-200`}
    >
      {isWinner && <WinnerBadge />}
      <EntityAvatar entity={entity} variant={variant} />
      <h3 className="text-base sm:text-xl font-bold text-white mb-1 break-words">
        {isEntityPageIndexable(entity.status) ? (
          <Link
            href={`/entity/${entity.slug}`}
            className="hover:text-primary-200 transition-colors duration-150 underline-offset-2 hover:underline decoration-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-900 rounded"
            title={`All comparisons featuring ${entity.name}`}
          >
            {entity.name}
          </Link>
        ) : (
          entity.name
        )}
      </h3>
      {entity.shortDesc && (
        <p className="hidden sm:block text-sm text-primary-100/80 leading-snug">
          <span className="line-clamp-3">{entity.shortDesc}</span>
        </p>
      )}
      {/* bestFor is a full sentence. In the ~160px phone card any clamp cut it
          mid-word (and padding let a 4th line peek out), so on phones it moves
          to the full-width BestForList under the cards; from sm up it stays in
          the card. The clamp sits on an inner span so padding can't reveal a
          clipped line. */}
      {entity.bestFor && (
        <p className={`hidden sm:block mt-3 text-xs font-semibold leading-snug px-3 py-2 rounded-xl break-words ${pillClass}`}>
          <span className="line-clamp-4">{entity.bestFor}</span>
        </p>
      )}
      <ScoreBar entity={entity} variant={variant} />
      {entity.affiliateLinks && entity.affiliateLinks.length > 0 && (
        <div className="mt-3">
          <AffiliateButton link={entity.affiliateLinks[0]} productName={entity.name} placement="hero_cta" size="sm" />
        </div>
      )}
    </div>
  );
}

/** Phone-only "Best for" rows: full sentences, full width, nothing truncated. */
function BestForList({ a, b }: { a: ComparisonEntityData; b: ComparisonEntityData }) {
  const rows = [
    { e: a, dot: "bg-primary-300" },
    { e: b, dot: "bg-accent-300" },
  ].filter((r) => r.e.bestFor);
  if (rows.length === 0) return null;
  return (
    <dl className="sm:hidden mt-3 rounded-2xl bg-white/10 border border-white/15 divide-y divide-white/10 text-left">
      {rows.map(({ e, dot }) => (
        <div key={e.name} className="px-4 py-3">
          <dt className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-white/60">
            <span className={`w-2 h-2 rounded-full ${dot}`} aria-hidden="true" />
            {e.name} is best for
          </dt>
          <dd className="mt-1 text-sm leading-snug text-white">{e.bestFor}</dd>
        </div>
      ))}
    </dl>
  );
}

function resolveWinner(comparison: ComparisonPageData): "a" | "b" | null {
  const winnerName = comparison.quickAnswer?.winnerName;
  if (!winnerName) return null;
  const a = comparison.entities[0];
  const b = comparison.entities[1];
  if (!a || !b) return null;
  const lc = winnerName.toLowerCase().trim();
  if (a.name.toLowerCase().trim() === lc) return "a";
  if (b.name.toLowerCase().trim() === lc) return "b";
  return null;
}

function AttrIcon() {
  return (
    <svg className="w-3 h-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  );
}

function DiffIcon() {
  return (
    <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
      <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
    </svg>
  );
}

function ProsIcon() {
  return (
    <svg className="w-3 h-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function ComparisonStats({ comparison }: { comparison: ComparisonPageData }) {
  const attrCount = comparison.attributes?.length ?? 0;
  const diffCount = comparison.keyDifferences?.length ?? 0;
  const totalPros = comparison.entities.reduce((s, e) => s + (e.pros?.length ?? 0), 0);
  const totalCons = comparison.entities.reduce((s, e) => s + (e.cons?.length ?? 0), 0);

  const stats = [
    attrCount > 0 && { label: `${attrCount} attributes`, icon: <AttrIcon /> },
    diffCount > 0 && { label: `${diffCount} differences`, icon: <DiffIcon /> },
    (totalPros + totalCons) > 0 && { label: `${totalPros + totalCons} pros/cons`, icon: <ProsIcon /> },
  ].filter(Boolean) as { label: string; icon: React.ReactNode }[];

  if (stats.length === 0) return null;

  return (
    <div className="flex items-center justify-center gap-2 flex-wrap mt-2">
      {stats.map((s) => (
        <span
          key={s.label}
          className="inline-flex items-center gap-1 text-xs font-semibold text-white/70 bg-white/10 border border-white/15 rounded-full px-2 py-0.5"
        >
          {s.icon}
          {s.label}
        </span>
      ))}
    </div>
  );
}

/** Brand suffix belongs on `<title>` (`buildPageTitle`), not the visible H1. */
// Stored meta titles can end in " | A Versus B" or the generator's
// fallback " | Comparison". Both belong in <title>, not in the visible H1.
const HEADING_SUFFIXES = [` | ${SITE_NAME}`, " | Comparison"];

export function visibleCompareHeading(raw: string): string {
  let out = raw.trim();
  for (const suffix of HEADING_SUFFIXES) {
    if (out.toLowerCase().endsWith(suffix.toLowerCase())) {
      out = out.slice(0, out.length - suffix.length).trim();
    }
  }
  return out;
}

export function ComparisonHero({ comparison }: { comparison: ComparisonPageData }) {
  const dateLine = pageDateLine(comparison.metadata?.publishedAt, comparison.metadata?.updatedAt);
  const entityA = comparison.entities[0];
  const entityB = comparison.entities[1];

  if (!entityA || !entityB) return null;

  const winner = resolveWinner(comparison);

  return (
    <section aria-labelledby="comparison-hero-heading" className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-indigo-900 text-white overflow-hidden">
      {/* Background grid — inline SVG pattern avoids a separate HTTP request during the LCP window */}
      <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" aria-hidden="true">
        <defs>
          <pattern id="hero-grid" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M0 0h32v32" fill="none" stroke="#888" strokeWidth=".5" strokeOpacity=".4"/>
            <path d="M0 16h32M16 0v32" fill="none" stroke="#888" strokeWidth=".5" strokeOpacity=".2"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid)"/>
      </svg>

      {/* Floating blobs — hidden on mobile to avoid GPU compositing overhead (blur-3xl forces
          a compositor layer; on mobile GPU this delays first paint and hurts mobile LCP). */}
      <div className="hidden sm:block absolute top-6 left-10 w-56 h-56 bg-primary-400/20 rounded-full blur-3xl" aria-hidden="true" />
      <div className="hidden sm:block absolute bottom-10 right-10 w-72 h-72 bg-accent-500/15 rounded-full blur-3xl" aria-hidden="true" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16 sm:pb-20">
        {/* Breadcrumb category pill — links to category page for discoverability */}
        {comparison.category && (
          <div className="flex justify-center mb-4 motion-safe:animate-fade-in">
            <Link
              href={`/category/${comparison.category.toLowerCase().replace(/\s+/g, "-")}`}
              className="inline-flex items-center gap-1.5 min-h-11 sm:min-h-0 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 border border-white/20 text-primary-100 uppercase tracking-wider hover:bg-white/20 hover:border-white/40 hover:text-white transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-900"
            >
              {comparison.category}
            </Link>
          </div>
        )}

        {/* Title */}
        <h1 id="comparison-hero-heading" className="text-2xl sm:text-4xl lg:text-5xl font-display font-black text-center text-white mb-2 sm:mb-3 leading-tight">
          {visibleCompareHeading(comparison.metadata?.metaTitle || comparison.title)}
        </h1>

        {/* Publisher, plus Daniel's byline only after he has reviewed this slug. */}
        <div className="text-center text-xs sm:text-sm text-primary-200/80 mb-6 sm:mb-8 flex items-center justify-center gap-2 flex-wrap">
          <span className="flex items-center gap-1.5">
            {isHumanReviewedSlug(comparison.slug) ? (
              <>
                <span className="inline-flex w-4 h-4 rounded-full bg-gradient-to-br from-primary-400/80 to-accent-500/80 items-center justify-center flex-shrink-0" aria-hidden="true">
                  <span className="text-white font-bold leading-none text-[8px]">DR</span>
                </span>
                <Link href="/authors/daniel-rozin" rel="author" className="inline-flex items-center min-h-11 sm:min-h-0 hover:text-white transition-colors font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-1 focus-visible:ring-offset-primary-900 rounded">Daniel Rozin</Link>
              </>
            ) : (
              <span className="font-semibold">{SITE_NAME}</span>
            )}
          </span>
          {dateLine && (
            <>
              <span aria-hidden="true" className="text-primary-300/40">·</span>
              <time dateTime={dateLine.iso} className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
                {dateLine.label} {new Date(dateLine.iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}
              </time>
            </>
          )}
        </div>

        {/* Short Answer preview badge — AEO/GEO snippet signal */}
        {(comparison.quickAnswer?.tldr || comparison.shortAnswer) && (
          <div className="flex justify-center mb-6 sm:mb-8">
            <div className="inline-flex items-start gap-2.5 max-w-2xl bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-4 py-3 text-left">
              <div className="flex-shrink-0 w-5 h-5 bg-yellow-400/20 rounded-full flex items-center justify-center mt-0.5">
                <svg className="w-3 h-3 text-yellow-300" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </div>
              <p id="hero-tldr" className="text-sm sm:text-base text-primary-100/90 leading-relaxed">
                {comparison.quickAnswer?.tldr || comparison.shortAnswer}
              </p>
            </div>
          </div>
        )}

        {/* Entity VS Cards */}
        <div role="group" aria-label={`${entityA.name} versus ${entityB.name}`} className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-2 sm:gap-6 items-stretch">
          <div className="motion-safe:animate-slide-up [&>*]:h-full" style={{ animationDelay: "0.2s" }}>
            <EntityCard entity={entityA} variant="a" isWinner={winner === "a"} />
          </div>

          {/* VS Badge */}
          <div className="flex flex-col items-center justify-center self-center gap-2 motion-safe:animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="relative w-10 h-10 sm:w-16 sm:h-16 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 motion-safe:animate-pulse opacity-40 scale-125" />
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 shadow-lg shadow-accent-500/40" />
              <div className="absolute inset-0 rounded-full ring-2 ring-white/30" />
              <span className="relative font-display font-black text-base sm:text-xl text-white tracking-tight">VS</span>
            </div>
          </div>

          <div className="motion-safe:animate-slide-up [&>*]:h-full" style={{ animationDelay: "0.2s" }}>
            <EntityCard entity={entityB} variant="b" isWinner={winner === "b"} />
          </div>
        </div>

        <BestForList a={entityA} b={entityB} />

        {/* Comparison stats row */}
        <div className="motion-safe:animate-fade-in" style={{ animationDelay: "0.35s" }}>
          <ComparisonStats comparison={comparison} />
        </div>

        {/* Jump to verdict CTA — only when there's verdict content */}
        {(comparison.verdict || comparison.quickAnswer?.tldr || comparison.shortAnswer) && (
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-5 motion-safe:animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <a
              href="#verdict"
              className="inline-flex flex-shrink-0 items-center gap-2 min-h-11 sm:min-h-0 px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap text-white/80 bg-white/15 hover:bg-white/25 border border-white/20 hover:border-white/40 backdrop-blur-sm transition-all duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-900"
            >
              <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              Skip to verdict
              <svg className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </a>
            <a
              href="#key-differences"
              aria-label="Jump to key differences section"
              className="inline-flex flex-shrink-0 items-center gap-2 min-h-11 sm:min-h-0 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap text-white/80 hover:text-white border border-white/20 hover:border-white/40 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-primary-900"
            >
              See differences
            </a>
            <HeroShareButton />
          </div>
        )}
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
        <svg viewBox="0 0 1440 64" fill="none" className="w-full">
          <path d="M0 64V16C240 48 480 0 720 16C960 32 1200 0 1440 16V64H0Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
