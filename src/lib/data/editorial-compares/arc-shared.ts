import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Shared facts for the Arc browser pages (daily build, 27 December 2026).
 * Arc stopped working on 22 December 2026. Every Arc page in the repo takes the
 * shutdown facts from here so they say the same thing.
 *
 * Sources, read 26-27 December 2026:
 * - arc.net: "Arc for macOS and Windows was deprecated on December 22, 2026, and no longer
 *   works or receives updates." Accounts deactivated the same day; personal data deleted
 *   within 30 days. Points users to Dia ("the new browser from the team that built Arc").
 * - resources.arc.net article 44412972248471 ("Arc Sunset: Key Dates and What to Expect"):
 *   opening Arc shows a thank-you note and a button to download Dia; Arc Search for iOS keeps
 *   working as a mobile browser; Dia's setup can import Spaces, Favorites, pinned tabs and folders
 *   while Arc is still installed.
 * - arc.net FAQ, reread 30 December 2026: "Arc Search for Android was fully deprecated on
 *   December 22, 2026, and is no longer in the Google Play Store"; anyone who still has it can
 *   save open tabs from App Settings > Export Data. The iOS app still works as a lite browser.
 * - diabrowser.com: "Available for macOS and Windows", free download, Dia for Work adds SSO and
 *   admin tools. Release notes, 15 December 2026: Splits, Autopilot, scheduled routines.
 * - brave.com, brave.com/leo: free, Shields block third-party ads and tracking by default,
 *   Windows, macOS, Linux, Android and iOS, built on Chromium, Leo AI assistant built in and free.
 * - firefox.com: free, backed by Mozilla, Windows, macOS, Linux, Android and iOS, ad tracker
 *   blocking and fingerprint blocking.
 * - vivaldi.com, help.vivaldi.com, vivaldi.com/blog/keep-exploring (28 Aug 2025): desktop,
 *   Android and iOS; tab stacks, tab tiling, Workspaces, built-in ad and tracker blocker; will
 *   not add an LLM chatbot or summaries.
 * - google.com/chrome (copy of 22 Oct 2026), support.google.com/chrome/answer/2391819:
 *   vertical tabs ("Show Tabs Vertically"), tab groups, split view, Gemini in Chrome.
 * - resources.arc.net article 25584243918359: "Arc for desktop and Arc Search for mobile are free".
 * - vivaldi.com/compare/chrome: built on Chromium, Chrome Web Store extensions, Workspaces,
 *   encrypted sync with your own key, built-in ad and tracker blocker. No price stated anywhere read.
 * - zen-browser.app: free and open source, Workspaces, Split View, macOS, Windows and Linux.
 */

export const ARC_HOME = "https://arc.net/";
export const ARC_SUNSET = "https://resources.arc.net/hc/en-us/articles/44412972248471";
export const ARC_FREE =
  "https://resources.arc.net/hc/en-us/articles/25584243918359-How-Does-The-Browser-Company-Make-Money-if-Arc-is-Free";
export const DIA_HOME = "https://www.diabrowser.com/";
export const DIA_RELEASE_NOTES = "https://www.diabrowser.com/release-notes/latest";
export const BRAVE_HOME = "https://brave.com/";
export const BRAVE_LEO = "https://brave.com/leo/";
export const FIREFOX_HOME = "https://www.firefox.com/";
export const FIREFOX_FEATURES = "https://www.firefox.com/en-US/features/";
export const VIVALDI_HOME = "https://vivaldi.com/";
export const VIVALDI_WORKSPACES = "https://vivaldi.com/features/workspaces/";
export const VIVALDI_AI_STANCE = "https://vivaldi.com/blog/keep-exploring/";
export const VIVALDI_VS_CHROME = "https://vivaldi.com/compare/chrome/";
export const CHROME_HOME = "https://www.google.com/chrome/";
export const CHROME_VERTICAL_TABS = "https://support.google.com/chrome/answer/2391819";
export const ZEN_HOME = "https://zen-browser.app/";

export const ARC_SHUTDOWN_DATE = "December 22, 2026";

/** One sentence every Arc page opens with. */
export const ARC_GONE =
  "Arc no longer works: The Browser Company shut Arc down for Mac and Windows on December 22, 2026, and it gets no more updates.";

export const ARC_DATA =
  "Arc accounts were switched off the same day, and The Browser Company says it deletes the personal data tied to each account within 30 days. Data saved on your own computer stays there.";

export const ARC_TO_DIA =
  "If Arc is still installed, Dia's setup can bring over your Spaces, Favorites, pinned tabs and folders. Spaces become Profiles there. Opening Arc now shows a thank-you note and a button to download Dia, and you can still export your data as a list of links from that screen.";

export const ARC_MOBILE =
  "Arc Search for iPhone keeps working as a basic mobile browser. Arc Search for Android was retired on the same day and taken off Google Play; if it's still on your phone, you can save your open tabs from its settings.";

export const ARC_SOURCES = [
  { name: "Arc: Thank you for using Arc", url: ARC_HOME },
  { name: "Arc Help Center: Arc Sunset, key dates and what to expect", url: ARC_SUNSET },
  { name: "Arc Help Center: How does The Browser Company make money if Arc is free", url: ARC_FREE },
];

export const ARC_RESOURCES = [
  {
    type: "external" as const,
    label: "Arc: Thank you for using Arc",
    url: ARC_HOME,
    description: "Arc for macOS and Windows stopped working on December 22, 2026. The Browser Company points users to Dia.",
  },
  {
    type: "external" as const,
    label: "Arc Help Center: Arc Sunset, key dates and what to expect",
    url: ARC_SUNSET,
    description: "Accounts switched off December 22, 2026; personal data deleted within 30 days; Dia can import Spaces, Favorites and pinned tabs.",
  },
  {
    type: "external" as const,
    label: "Arc Help Center: How does The Browser Company make money if Arc is free",
    url: ARC_FREE,
    description: "Arc for desktop and Arc Search for mobile were free.",
  },
];

/** Arc's side of each comparison, after the shutdown. */
export function arcEntity(position: number) {
  return {
    id: "arc",
    slug: "arc",
    name: "Arc",
    shortDesc: "Browser by The Browser Company. Shut down for Mac and Windows on December 22, 2026.",
    imageUrl: null,
    entityType: "product" as const,
    position,
    // No pros: the hero score is pros / (pros + cons), and a browser that no
    // longer runs shouldn't score above zero.
    pros: [],
    cons: [
      "Stopped working on Mac and Windows on December 22, 2026",
      "No more updates, including security fixes",
      "Accounts switched off; personal data deleted within 30 days",
    ],
    bestFor: "No one now: it no longer runs on Mac or Windows",
  };
}


type Faq = { question: string; answer: string };
type Source = { name: string; url: string };
type Resource = { type: "external"; label: string; url: string; description: string };

/**
 * One rival browser against Arc, after Arc's shutdown. The page names no winner
 * (winnerName null) because one side no longer runs; the verdict says what to use.
 */
export function buildArcRivalPage(opts: {
  slug: string;
  title: string;
  arcFirst: boolean;
  publishedAt: string;
  updatedAt: string;
  rival: {
    slug: string;
    name: string;
    shortDesc: string;
    pros: string[];
    cons: string[];
    bestFor: string;
    platforms: string;
    price: string;
    ai: string;
    tabs: string;
    blocking: string;
  };
  shortAnswer: string;
  verdict: string;
  analysis: string;
  faqs: Faq[];
  related: { slug: string; title: string; category: string | null }[];
  sources: Source[];
  resources: Resource[];
  keyFact: string;
  winnerReason: string;
  metaTitle: string;
  metaDescription: string;
}): EditorialComparison {
  const r = opts.rival;
  const rivalEntity = {
    id: r.slug,
    slug: r.slug,
    name: r.name,
    shortDesc: r.shortDesc,
    imageUrl: null,
    entityType: "product",
    position: opts.arcFirst ? 1 : 0,
    pros: r.pros,
    cons: r.cons,
    bestFor: r.bestFor,
  };
  const arc = arcEntity(opts.arcFirst ? 0 : 1);
  const [a, b] = opts.arcFirst ? [arc, rivalEntity] : [rivalEntity, arc];
  const pick = (arcValue: string, rivalValue: string): [string, string] =>
    opts.arcFirst ? [arcValue, rivalValue] : [rivalValue, arcValue];
  // Arc no longer runs, so it can't win a row: the browser that works takes each one.
  const rivalSide: "a" | "b" = opts.arcFirst ? "b" : "a";
  const attr = (key: string, label: string, group: string, arcValue: string, rivalValue: string) => {
    const [va, vb] = pick(arcValue, rivalValue);
    return textAttr(key, label, group, a.slug, b.slug, va, vb, rivalSide);
  };
  const diff = (label: string, arcValue: string, rivalValue: string) => {
    const [va, vb] = pick(arcValue, rivalValue);
    return { label, entityAValue: va, entityBValue: vb, winner: rivalSide };
  };
  const sources = [...ARC_SOURCES, ...opts.sources];
  const resources = [...ARC_RESOURCES, ...opts.resources];

  const built = buildEditorialComparison({
    slug: opts.slug,
    title: opts.title,
    shortAnswer: opts.shortAnswer,
    verdict: opts.verdict,
    category: "software",
    publishedAt: opts.publishedAt,
    updatedAt: opts.updatedAt,
    entities: [a, b],
    keyDifferences: [
      diff("Still works?", "No, shut down December 22, 2026", "Yes, updated"),
      diff("Platforms", "None now (was Mac and Windows)", r.platforms),
      diff("Price", "Was free", r.price),
      diff("AI assistant", "None now", r.ai),
    ],
    attributes: [
      attr("status", "Status", "Basics", "Shut down for Mac and Windows on December 22, 2026", "Available and updated"),
      attr("platforms", "Platforms", "Basics", "Arc Search on iPhone only, as a basic browser", r.platforms),
      attr("price", "Price", "Pricing", "Was free", r.price),
      attr("ai", "AI assistant", "Features", "None now", r.ai),
      attr("tabs", "Tab layout", "Features", "Sidebar with Spaces (no longer runs)", r.tabs),
      attr("blocking", "Ad and tracker blocking", "Privacy", "No longer runs", r.blocking),
    ],
    faqs: opts.faqs,
    relatedComparisons: opts.related,
    expertAnalysis: opts.analysis,
    quickAnswer: {
      tldr: opts.shortAnswer,
      winnerName: null,
      winnerReason: opts.winnerReason,
      keyFact: opts.keyFact,
    },
    citationStats: {
      sourceCount: sources.length,
      dataPointCount: 18,
      reviewsAnalyzed: null,
      preferencePercent: null,
      preferenceEntity: null,
      lastResearched: "2026-12-27",
      sources,
    },
    resources,
    metaTitle: opts.metaTitle,
  });
  built.metadata.metaDescription = opts.metaDescription;
  return built;
}

/** The two FAQs every Arc page shares. */
export const ARC_FAQ_STILL_WORKS: Faq = {
  question: "Does Arc browser still work?",
  answer: `No. ${ARC_GONE} ${ARC_MOBILE}`,
};
export const ARC_FAQ_DATA: Faq = {
  question: "What happens to my Arc data?",
  answer: `${ARC_DATA} ${ARC_TO_DIA}`,
};
