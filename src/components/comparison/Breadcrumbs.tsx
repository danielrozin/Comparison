import { Fragment } from "react";
import Link from "next/link";
import { comparisonBreadcrumbLevels } from "@/lib/seo/breadcrumb-trail";

interface BreadcrumbsProps {
  title: string;
  slug: string;
  category?: string | null;
}

function ChevronSep() {
  return (
    <svg className="w-3 h-3 text-text-secondary/30 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
    </svg>
  );
}

export function Breadcrumbs({ title, slug, category }: BreadcrumbsProps) {
  // Same levels as the BreadcrumbList in comparisonPageSchema(): Home, the
  // category, its sub-page when one fits (Software > Productivity & PM), then
  // the page. Each level is a real page (see breadcrumb-trail.ts).
  const levels = comparisonBreadcrumbLevels(category, { title, slug });

  // BreadcrumbList JSON-LD is emitted from comparisonPageSchema() in lib/seo/schema.ts
  // — do not duplicate it here. (DAN-410)
  return (
    <nav aria-label="Breadcrumb" className="border-b border-border/60 bg-surface/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ol className="flex items-center gap-1.5 [&>li]:shrink-0 text-xs sm:text-sm overflow-x-auto scrollbar-none whitespace-nowrap py-2.5 [-webkit-overflow-scrolling:touch] [mask-image:linear-gradient(to_right,transparent_0,black_16px,black_calc(100%-32px),transparent_100%)]">
          <li>
            <Link
              href="/"
              className="flex items-center gap-1.5 min-h-11 -my-2 px-1 text-text-secondary hover:text-primary-600 transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-1 rounded"
              aria-label="Home"
            >
              <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span className="sr-only sm:not-sr-only">Home</span>
            </Link>
          </li>

          {levels.map((level, i) => {
            // On a phone, Home > Software > Productivity & PM > title runs past
            // the screen. Show the closest level there; the full trail from
            // the sm breakpoint up and always in the structured data.
            const phoneHidden = levels.length > 1 && i < levels.length - 1;
            return (
            <Fragment key={level.path}>
              <li aria-hidden="true" className={phoneHidden ? "hidden sm:list-item" : undefined}><ChevronSep /></li>
              <li className={phoneHidden ? "hidden sm:list-item" : undefined}>
                <Link
                  href={level.path}
                  className="inline-flex items-center min-h-11 -my-2 px-1 text-text-secondary hover:text-primary-600 transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-1 rounded"
                >
                  {level.name}
                </Link>
              </li>
            </Fragment>
            );
          })}

          <li aria-hidden="true"><ChevronSep /></li>
          <li className="flex items-center gap-1.5" aria-current="page">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-primary-50 border border-primary-100 text-primary-700 font-semibold max-w-[200px] sm:max-w-none truncate">
              {title}
            </span>
          </li>
        </ol>
      </div>
    </nav>
  );
}
