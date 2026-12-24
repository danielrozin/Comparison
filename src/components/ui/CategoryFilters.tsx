"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

export type SortOption = "alphabetical" | "trending";

interface CategoryFiltersProps {
  basePath: string;
  currentSort: SortOption;
  totalResults: number;
}

export function CategoryFilters({
  basePath,
  currentSort,
  totalResults,
}: CategoryFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const updateParams = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams?.toString() ?? "");
      if (value === "trending" && key === "sort") {
        params.delete("sort");
      } else {
        params.set(key, value);
      }
      // Reset to page 1 when filters change
      params.delete("page");
      params.delete("rating");
      const qs = params.toString();
      router.push(qs ? `${basePath}?${qs}` : basePath);
    },
    [router, searchParams, basePath]
  );

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 p-4 bg-surface-alt rounded-xl border border-border">
      <p className="text-sm text-text-secondary" aria-live="polite" aria-atomic="true">
        {totalResults} result{totalResults !== 1 ? "s" : ""}
      </p>

      <div className="flex flex-wrap items-center gap-3">
        {/* Sort */}
        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-xs font-medium text-text-secondary uppercase tracking-wide">
            Sort
          </label>
          <select
            id="sort"
            value={currentSort}
            onChange={(e) => updateParams("sort", e.target.value)}
            className="min-h-11 sm:min-h-0 text-sm px-3 py-1.5 bg-white border border-border rounded-lg text-text focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:border-primary-500"
          >
            <option value="trending">Trending</option>
            <option value="alphabetical">A-Z</option>
          </select>
        </div>
      </div>
    </div>
  );
}
