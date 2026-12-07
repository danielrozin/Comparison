// Same-intent /best/* consolidation (Dec 2026). Google's AI-search guidance
// treats separate pages per query variation as scaled content, and these
// pairs/trios ranked against each other. Survivors are the hand-written,
// sourced BEST_CONFIG pages (or, for fitness, the higher-volume keyword).

export const BEST_CONSOLIDATIONS: Record<string, string> = {
  "vpn-2026": "vpn-services-2026",
  "vpn-comparison": "vpn-services-2026",
  "pm-software-2026": "project-management-tools-2026",
  "laptop-for-students": "laptops-for-students",
  "fitness-wearables": "fitness-tracker-2026",
};

export const BEST_REDIRECTS = Object.entries(BEST_CONSOLIDATIONS).map(([from, to]) => ({
  source: `/best/${from}`,
  destination: `/best/${to}`,
  permanent: true,
}));

export function isRedirectedBestSlug(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(BEST_CONSOLIDATIONS, slug);
}
