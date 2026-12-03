// US streaming prices as checked on 2026-11-30 (fact-check round PR #574).
// Every figure here appears with the same source in compare-fact-fixes-2026-11.ts
// or compare-content-overrides.ts. Do not add a price without a source URL.
// All math on the study page is derived from these rows, never hand-typed.

export const PRICES_CHECKED_ON = "2026-11-30";

export interface StreamingPlan {
  name: string;
  monthly: number;
  /** Annual price where the provider sells one and we verified it. */
  annual?: number;
}

export interface StreamingService {
  id: string;
  name: string;
  plans: StreamingPlan[];
  note: string;
  source: { label: string; url: string };
  comparePages: { slug: string; label: string }[];
}

export const STREAMING_SERVICES: StreamingService[] = [
  {
    id: "netflix",
    name: "Netflix",
    plans: [
      { name: "Standard with ads", monthly: 8.99 },
      { name: "Standard", monthly: 19.99 },
      { name: "Premium", monthly: 26.99 },
    ],
    note: "Prices since March 2026. 4K is only on Premium.",
    source: {
      label: "applescoop.org",
      url: "https://applescoop.org/story/netflix-plans-prices-2026-standard-with-ads-standard-premium",
    },
    comparePages: [{ slug: "netflix-vs-peacock-comparison-2026", label: "Netflix vs Peacock" }],
  },
  {
    id: "disney-plus",
    name: "Disney+",
    plans: [
      { name: "Basic (with ads)", monthly: 12.49 },
      { name: "Premium", monthly: 21.49 },
    ],
    note: "Prices since the September 2026 increase.",
    source: { label: "howtogeek.com", url: "https://www.howtogeek.com/disney-plus-price-increase-again/" },
    comparePages: [
      { slug: "disney-plus-vs-paramount-plus", label: "Disney+ vs Paramount+" },
      { slug: "disney-vs-hbo-max", label: "Disney+ vs HBO Max" },
      { slug: "disney-plus-vs-peacock", label: "Disney+ vs Peacock" },
    ],
  },
  {
    id: "hbo-max",
    name: "HBO Max",
    plans: [
      { name: "Basic with ads", monthly: 10.99 },
      { name: "Standard", monthly: 18.49 },
      { name: "Premium", monthly: 22.99 },
    ],
    note: "2026 plan prices.",
    source: {
      label: "applescoop.org",
      url: "https://applescoop.org/story/hbo-max-plans-prices-2026-basic-ads-standard-premium",
    },
    comparePages: [{ slug: "disney-vs-hbo-max", label: "Disney+ vs HBO Max" }],
  },
  {
    id: "paramount-plus",
    name: "Paramount+",
    plans: [
      { name: "Essential", monthly: 8.99, annual: 89.99 },
      { name: "Premium", monthly: 13.99, annual: 139.99 },
    ],
    note: "Prices since January 15, 2026.",
    source: {
      label: "techradar.com",
      url: "https://www.techradar.com/streaming/paramount-plus/paramount-is-making-big-changes-in-2026-and-its-not-all-good-news-for-subscribers",
    },
    comparePages: [
      { slug: "disney-plus-vs-paramount-plus", label: "Disney+ vs Paramount+" },
      { slug: "paramount-vs-peacock", label: "Paramount+ vs Peacock" },
    ],
  },
  {
    id: "peacock",
    name: "Peacock",
    plans: [
      { name: "Select", monthly: 8.99 },
      { name: "Premium", monthly: 12.99, annual: 129.99 },
      { name: "Premium Plus", monthly: 19.99, annual: 199.99 },
    ],
    note: "Prices since August 18, 2026.",
    source: { label: "deadline.com", url: "https://deadline.com/2026/08/peacock-raises-prices-across-plans-1237044536/" },
    comparePages: [
      { slug: "paramount-vs-peacock", label: "Paramount+ vs Peacock" },
      { slug: "netflix-vs-peacock-comparison-2026", label: "Netflix vs Peacock" },
    ],
  },
];

export const BUNDLES = [
  {
    name: "Disney+, Hulu, HBO Max bundle",
    tiers: [
      { name: "With ads", monthly: 21.99 },
      { name: "No ads", monthly: 34.99 },
    ],
    note: "No annual option.",
    source: { label: "disneyplus.com", url: "https://www.disneyplus.com/welcome/disney-hulu-hbo-max-bundle" },
  },
  {
    name: "Disney+, Hulu, ESPN Unlimited bundle",
    tiers: [{ name: "Bundle", monthly: 35.99 }],
    note: "ESPN Unlimited alone is $31.99 a month.",
    source: { label: "disneyplus.com", url: "https://www.disneyplus.com/welcome/disney-hulu-espn-unlimited" },
  },
];

const round2 = (n: number) => Math.round(n * 100) / 100;

export function cheapestPlan(s: StreamingService): StreamingPlan {
  return s.plans.reduce((a, b) => (b.monthly < a.monthly ? b : a));
}

export function topPlan(s: StreamingService): StreamingPlan {
  return s.plans.reduce((a, b) => (b.monthly > a.monthly ? b : a));
}

/** Savings from paying yearly vs 12 monthly payments. */
export function annualSaving(p: StreamingPlan): { dollars: number; pct: number } | null {
  if (p.annual == null) return null;
  const twelve = p.monthly * 12;
  return { dollars: round2(twelve - p.annual), pct: Math.round(((twelve - p.annual) / twelve) * 100) };
}

export function studyFigures() {
  const cheapestMonthly = round2(STREAMING_SERVICES.reduce((n, s) => n + cheapestPlan(s).monthly, 0));
  const topMonthly = round2(STREAMING_SERVICES.reduce((n, s) => n + topPlan(s).monthly, 0));
  const entryPrices = STREAMING_SERVICES.map((s) => ({ name: s.name, plan: cheapestPlan(s) }));
  const lowest = Math.min(...entryPrices.map((e) => e.plan.monthly));
  const tiedAtLowest = entryPrices.filter((e) => e.plan.monthly === lowest);
  const priciest = STREAMING_SERVICES.map((s) => ({ name: s.name, plan: topPlan(s) })).reduce((a, b) =>
    b.plan.monthly > a.plan.monthly ? b : a,
  );

  // Cheapest verified way to get all five: Disney+ + HBO Max via the ad bundle
  // (Hulu included), Paramount+ Essential on the annual plan, Netflix and
  // Peacock on their cheapest monthly plans.
  const get = (id: string) => STREAMING_SERVICES.find((s) => s.id === id)!;
  const bundleAds = BUNDLES[0].tiers[0].monthly;
  const disneyPlusHboSeparately = round2(cheapestPlan(get("disney-plus")).monthly + cheapestPlan(get("hbo-max")).monthly);
  const paramountAnnual = get("paramount-plus").plans[0].annual!;
  const smartYearly = round2(
    cheapestPlan(get("netflix")).monthly * 12 +
      cheapestPlan(get("peacock")).monthly * 12 +
      bundleAds * 12 +
      paramountAnnual,
  );
  const naiveYearly = round2(cheapestMonthly * 12);

  return {
    cheapestMonthly,
    cheapestYearly: naiveYearly,
    topMonthly,
    topYearly: round2(topMonthly * 12),
    lowest,
    tiedAtLowest,
    priciest,
    bundleAds,
    disneyPlusHboSeparately,
    bundleSavingMonthly: round2(disneyPlusHboSeparately - bundleAds),
    smartYearly,
    smartMonthlyEffective: round2(smartYearly / 12),
    smartSavingYearly: round2(naiveYearly - smartYearly),
  };
}

export const usd = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });
