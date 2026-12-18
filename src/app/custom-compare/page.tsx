import type { Metadata } from "next";
import Link from "next/link";
import { HubShell } from "@/components/layout/HubShell";
import { CustomCompareEscapes } from "@/components/monetization/CustomCompareEscapes";
import { CustomCompareForm } from "@/components/monetization/CustomCompareForm";
import { CustomCompareBuilder } from "@/components/monetization/CustomCompareBuilder";
import { isUserGenerationEnabled } from "@/lib/generation/user-generation-guard";
import { CustomCompareViewTracker } from "@/components/monetization/CustomCompareViewTracker";
import { mergeClosestRows, selectCustomCompareEscapes } from "@/lib/data/custom-compare-escapes";
import { RequestForm } from "@/components/requests/RequestForm";
import { entitiesFromCompareSlug } from "@/lib/monetization/compare-slug-sides";
import { getTrendingComparisons, searchComparisons } from "@/lib/services/comparison-service";
import { filterLiveCompareSlugs } from "@/lib/seo/resolve-internal-links";
import { SITE_NAME, SITE_URL } from "@/lib/utils/constants";

const PAGE_TITLE = `Request a custom comparison | ${SITE_NAME}`;
const PAGE_DESC =
  "Custom comparisons are a Pro feature. Browse popular published comparisons, or see what Pro adds on the pricing page.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  alternates: { canonical: `${SITE_URL}/custom-compare` },
  openGraph: { title: PAGE_TITLE, description: PAGE_DESC, url: `${SITE_URL}/custom-compare` },
};

export const revalidate = 300;

export default async function CustomComparePage({
  searchParams,
}: {
  searchParams: Promise<{ a?: string; b?: string; slug?: string }>;
}) {
  const params = await searchParams;
  const fromSlug = entitiesFromCompareSlug(params.slug);
  const initialA = (params.a || fromSlug?.a || "").slice(0, 200);
  const initialB = (params.b || fromSlug?.b || "").slice(0, 200);

  // Dec 2026: 329 people reached this page in 30 days, nearly all from a
  // missing matchup, and none clicked anything (the links were the site's
  // most-viewed pages, not what they asked for, and the only form was Pro).
  // Show the closest published comparisons to their ask, then a free request.
  const closest = await closestEscapes(initialA, initialB);

  // Highest viewCount among canonical published pages, then drop anything
  // that is not actually live. No hard-coded matchup list.
  let escapes = closest;
  if (escapes.length === 0) {
    const trending = await getTrendingComparisons(12);
    const liveSlugs = await filterLiveCompareSlugs(trending.map((item) => item.slug));
    escapes = selectCustomCompareEscapes(trending, liveSlugs);
  }
  const asked = initialA && initialB ? `${initialA} vs ${initialB}` : "";

  return (
    <HubShell
      eyebrow={asked ? "Not published yet" : "Pro"}
      title={asked ? `${asked} isn't published yet` : "Request a custom comparison"}
      lede={
        asked
          ? "Here are the closest comparisons we have. You can also request this one for free below, and we'll email you when it's live."
          : "Suggest a matchup for free below, or browse the comparisons above. Pro members can also request 2 custom comparisons a month."
      }
      breadcrumbLabel="Custom comparison"
      beforeTitle={
        <CustomCompareEscapes
          links={escapes}
          tone="onDark"
          heading={closest.length > 0 ? "Closest comparisons we have" : "Popular comparisons"}
        />
      }
    >
      <CustomCompareViewTracker />
      <div className="max-w-xl space-y-6">
        {/* ROO-132: free build path first; only when on-demand generation is on. */}
        {isUserGenerationEnabled() && <CustomCompareBuilder initialA={initialA} initialB={initialB} />}
        <section aria-labelledby="free-request-heading" className="bg-white border border-border rounded-xl p-6 shadow-sm">
          <h2 id="free-request-heading" className="text-lg font-bold text-text mb-1">
            Request it free
          </h2>
          <p className="text-sm text-text-secondary mb-4">
            Readers vote on requests, and the most wanted ones get written first. Add your email to hear when it&apos;s live.
          </p>
          <RequestForm initialA={initialA} initialB={initialB} source="/custom-compare" compact />
        </section>
        <p className="text-sm text-text-secondary">
          Already a Pro member? Use the form below with the email you paid with. See all open requests on{" "}
          <Link href="/requests" className="font-semibold text-primary-600 hover:text-primary-700">
            the requests page
          </Link>
          .
        </p>
        <div className="bg-white border border-border rounded-xl p-6 shadow-sm">
          <CustomCompareForm
            initialA={initialA}
            initialB={initialB}
            requestSlug={params.slug || ""}
            escapes={escapes}
          />
        </div>
      </div>
    </HubShell>
  );
}

/** Live published comparisons closest to what the visitor asked for. */
async function closestEscapes(a: string, b: string) {
  if (!a && !b) return [];
  try {
    const [combined, sideA, sideB] = await Promise.all([
      a && b ? searchComparisons(`${a} vs ${b}`, 6) : Promise.resolve([]),
      a ? searchComparisons(a, 6) : Promise.resolve([]),
      b ? searchComparisons(b, 6) : Promise.resolve([]),
    ]);
    const rows = mergeClosestRows(combined, sideA, sideB);
    const live = await filterLiveCompareSlugs(rows.map((row) => row.slug));
    return selectCustomCompareEscapes(rows, live);
  } catch (error) {
    console.warn("custom-compare: closest search failed", error);
    return [];
  }
}
