import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Shared facts for the streaming compares refreshed on 26 December 2026.
 * One place per US price, so the next rise is one edit here plus the tests.
 * All prices are monthly, before tax, read on 26 December 2026 at the provider's own page
 * unless a comment says otherwise. Peacock's prices began August 18, 2026; Disney+ and Hulu's
 * September 23, 2026; YouTube TV's December 3, 2026.
 */
export const P = {
  netflixAds: "$8.99",
  netflixStandard: "$19.99",
  netflixPremium: "$26.99",
  hboAds: "$10.99",
  hboStandard: "$18.49",
  hboPremium: "$22.99",
  disneyAds: "$12.49",
  disneyPremium: "$21.49",
  huluAds: "$12.49",
  huluPremium: "$21.49",
  duoAds: "$12.99",
  duoPremium: "$21.99",
  trioHboAds: "$21.99",
  trioHboNoAds: "$34.99",
  huluLive: "$99.99",
  peacockSelect: "$8.99",
  peacockPremium: "$12.99",
  peacockPlus: "$19.99",
  paramountEssential: "$8.99",
  paramountPremium: "$13.99",
  prime: "$14.99",
  primeUltra: "$4.99",
  appleTv: "$14.99",
  appleTvPeacock: "$17.99",
  youtubeTv: "$89.99",
  // Live TV rivals, read 27-28 December 2026 (directv.com/tv-plans, fubo.tv/welcome/plans).
  directvEntertainment: "$94.99",
  directvChoice: "$99.99",
  directvUltimate: "$129.99",
  directvPremier: "$174.99",
  fuboCore: "$88.99",
  fuboUltra: "$98.99",
  fuboLatino: "$19.99",
  // Sling, read 1 January 2027 (sling.com/service and its plan pages). Orange, Blue and the
  // combined plan carry "from" or "starting at" on Sling's own pages.
  slingOrange: "$45.99",
  slingBlue: "$45.99",
  slingOrangeBlue: "$60.99",
  slingSelect: "$19.99",
  slingEssentials: "$24.99",
} as const;

export const STREAMING_UPDATED = "2026-12-26T00:00:00Z";

interface Source {
  name: string;
  url: string;
  description: string;
}

export const SRC = {
  netflixPlans: { name: "Netflix Help Center: plans and prices", url: "https://help.netflix.com/node/24926", description: "Three plans, devices at once, picture quality, downloads and extra members." },
  netflixLive: { name: "Netflix Help Center: live events", url: "https://help.netflix.com/node/129840", description: "WWE Raw, NFL games and other live events, included with every plan." },
  netflixNfl: { name: "Netflix Tudum: NFL on Netflix in 2026", url: "https://www.netflix.com/tudum/articles/nfl-games-on-netflix", description: "Five regular-season games, with two on Christmas Day." },
  netflixMlb: { name: "Netflix Tudum: baseball on Netflix", url: "https://www.netflix.com/tudum/articles/mlb-netflix-opening-day-home-run-derby-field-of-dreams", description: "Opening Night, the Home Run Derby and one special game a year, 2026 to 2028." },
  hboPlans: { name: "HBO Max Help Center: plans and prices", url: "https://help.hbomax.com/Answer/Detail/000002547", description: "Basic with Ads, Standard and Premium, monthly and yearly, with devices and downloads." },
  hboInfo: { name: "HBO Max: what each plan includes", url: "https://hbomax.com/information", description: "Live sports by plan, and which leagues HBO Max carries." },
  hboName: { name: "Variety: Max becomes HBO Max again", url: "https://variety.com/2025/tv/news/hbo-max-returns-max-name-change-1236450130/", description: "The July 2025 name change." },
  disneyPrice: { name: "Disney+ Help Center: prices and bundles", url: "https://help.disneyplus.com/article/disneyplus-price", description: "Disney+ with ads, Premium, yearly price and bundles." },
  disneyStreams: { name: "Disney+ Help Center: devices at once", url: "https://help.disneyplus.com/en-US/article/disneyplus-concurrent-streams", description: "Four devices on Disney+ in the U.S." },
  disneyDownloads: { name: "Disney+ Help Center: downloads", url: "https://help.disneyplus.com/en-US/article/disneyplus-downloads", description: "Which Disney+ and Hulu plans allow downloads." },
  disneySuperBowl: { name: "Disney+: how to watch the 2027 Super Bowl", url: "https://www.disneyplus.com/explore/articles/how-to-watch-the-super-bowl-2027", description: "February 14, 2027, open to all Disney+ subscribers." },
  disneyHboBundle: { name: "Disney+: Disney+, Hulu and HBO Max bundle", url: "https://www.disneyplus.com/welcome/disney-hulu-hbo-max-bundle", description: "Bundle price with ads and without." },
  huluPrice: { name: "Hulu Help Center: what Hulu costs", url: "https://help.hulu.com/article/hulu-how-much-does-hulu-cost", description: "Hulu alone, bundles and Live TV, prices from September 23, 2026." },
  huluStreams: { name: "Hulu Help Center: devices at once", url: "https://help.hulu.com/article/hulu-streams", description: "Two screens on a standard Hulu plan." },
  huluBundle: { name: "Hulu: Disney+, Hulu and ESPN bundles", url: "https://www.hulu.com/disney-hulu-espn-select-bundle", description: "Most new episodes arrive the day after they air." },
  peacockPlans: { name: "Peacock: what each plan includes", url: "https://www.peacocktv.com/upsell", description: "What Select leaves out, and downloads on Premium Plus." },
  peacockPrice: { name: "Peacock Help: plans and prices", url: "https://www.peacocktv.com/help/article/how-much-does-a-peacock-subscription-cost", description: "Select, Premium and Premium Plus, monthly and yearly." },
  peacockStreams: { name: "Peacock Help: devices at once", url: "https://www.peacocktv.com/help/article/how-many-streams-can-i-view-concurrently", description: "Up to three streams at once." },
  peacockSports: { name: "NBCUniversal: fall 2026 sports", url: "https://www.nbcuniversal.com/article/how-watch-everything-2026-fall-sports-lineup-across-nbcuniversal", description: "NFL, NBA, college football and Premier League on Peacock." },
  peacockNba: { name: "Peacock: NBA games", url: "https://www.peacocktv.com/sports/nba", description: "About 100 NBA games in the 2026-27 season." },
  peacockShows: { name: "NBCUniversal: new NBC and Peacock shows", url: "https://www.nbcuniversal.com/article/nbc-and-peacock-kick-fall-three-new-series", description: "New NBC series stream on Peacock the next day, September 2026." },
  hboStudent: { name: "HBO Max: student plan", url: "https://www.hbomax.com/student", description: "Basic with Ads at $5.49 a month for verified U.S. college students, renewing for up to 12 months." },
  hboTrial: { name: "HBO Max Help Center: free trials", url: "https://help.hbomax.com/us/Answer/Detail/000002501", description: "Most HBO Max providers don't offer a free trial to new subscribers." },
  paramountMerger: { name: "Paramount+: what's happening to Paramount+", url: "https://www.paramountplus.com/sneak-peak/whats-happening-to-paramount-plus/", description: "Plan prices, the October 6, 2026 merger with Warner Bros. Discovery, and the bundle with HBO Max, November 2026." },
  skydanceLetter: { name: "Skydance: Q3 2026 shareholder letter", url: "https://ir.paramount.com/static-files/af510edc-00d2-44ca-8e8c-b73466e99694", description: "Plans for an HBO Max and Paramount+ bundle in early 2027, November 9, 2026." },
  paramountHome: { name: "Paramount+: plans", url: "https://www.paramountplus.com/", description: "Essential and Premium prices, three devices, Showtime and sports." },
  paramountCbs: { name: "Paramount+: how to watch CBS shows", url: "https://www.paramountplus.com/sneak-peak/how-to-watch-cbs-shows-on-paramount-plus/", description: "CBS episodes the next day, NFL on CBS, and the live CBS station on Premium." },
  // Yearly prices only: Paramount+'s own plan list gives monthly prices.
  paramountYearly: { name: "TechRadar: Paramount+ yearly prices", url: "https://www.techradar.com/deals/paramount-plus-cost-price-plans-deals", description: "$89.99 and $139.99 a year since January 2026." },
  primeUltra: { name: "Amazon: Prime Video Ultra", url: "https://www.aboutamazon.com/news/entertainment/prime-video-ultra-ad-free-streaming-subscription", description: "Prime price, the $4.99 ad-free add-on, devices, downloads and 4K, April 2026." },
  primeSports: { name: "Amazon: live sports on Prime Video", url: "https://aboutamazon.com/news/entertainment/live-sports-streaming-prime-video", description: "Thursday Night Football, NBA and other sports included with Prime, updated December 9, 2026." },
  primeNba: { name: "Amazon: NBA on Prime", url: "https://www.aboutamazon.com/md/news/entertainment/stream-nba-prime-video", description: "67 regular-season NBA games in 2026-27." },
  appleTv: { name: "Apple: Apple TV", url: "https://www.apple.com/apple-tv/", description: "$14.99 a month, no ads, Formula 1, MLS and baseball, and the Peacock bundle." },
  appleStreams: { name: "Apple Support: streams and downloads", url: "https://support.apple.com/118239", description: "Six streams at once for most Apple TV titles." },
  appleRise: { name: "MacRumors: Apple TV price increase", url: "https://macrumors.com/2026/08/28/apple-tv-price-increase/", description: "From $12.99 to $14.99 a month in August 2026." },
  youtubePlans: { name: "YouTube TV: plans, prices and channels", url: "https://tv.youtube.com/learn/explore-plans/", description: "$89.99 main plan, new customer offer, genre plans and channels." },
  youtubePrice: { name: "YouTube TV Help: December 2026 price change", url: "https://support.google.com/youtubetv/answer/9285852", description: "New members from December 3, 2026; existing members from January 6, 2027." },
  youtubeWelcome: { name: "YouTube TV: what's included", url: "https://tv.youtube.com/welcome/", description: "Unlimited DVR, six accounts and three streams." },
  directvPlans: { name: "DIRECTV: TV plans and prices", url: "https://www.directv.com/tv-plans/", description: "Entertainment, Choice, Ultimate and Premier prices, two-month offers, Genre Packs, 5-day trial and no annual contract." },
  directvStream: { name: "DIRECTV: streaming TV", url: "https://www.directv.com/stream/", description: "Unlimited cloud DVR on every streaming plan, recordings kept 9 months, and no DIRECTV device required." },
  fuboPlans: { name: "Fubo: plans and prices", url: "https://www.fubo.tv/welcome/plans", description: "Core, Ultra and Latino prices, channel counts, first-month discount, screens and cloud DVR." },
  fuboChannels: { name: "Fubo: channels and the regional sports fee", url: "https://www.fubo.tv/welcome/channels", description: "Local networks by plan, and a regional sports fee of $12.99 to $16.99 a month where it applies." },
  slingService: { name: "Sling: plans and prices", url: "https://www.sling.com/service", description: "Select, Essentials, Orange, Blue and combined plans with prices, and local channels in select markets." },
  slingOrange: { name: "Sling: Sling Orange", url: "https://www.sling.com/plans/sling-orange", description: "30+ channels with ESPN, TNT, TBS and CNN, one stream, no local channels, 50 hours of DVR." },
  slingBlue: { name: "Sling: Sling Blue", url: "https://www.sling.com/plans/sling-blue", description: "40+ channels with FOX News, USA and Bravo, three streams, FOX, ABC and NBC in select markets." },
  slingOrangeBlue: { name: "Sling: Sling Orange & Blue", url: "https://www.sling.com/plans/sling-orange-and-blue", description: "50 channels, up to four streams split between the two, 50 hours of DVR." },
  slingDvr: { name: "Sling: cloud DVR", url: "https://www.sling.com/service/dvr", description: "Up to 50 hours free, unlimited hours for $5 a month." },
  fuboPlanList: { name: "Fubo Help Center: plans and add-ons", url: "https://support.fubo.tv/hc/en-us/articles/46958827468301-What-Plans-and-Add-ons-does-Fubo-Have", description: "Pro, Core, Elite and Ultra plans, regional NBA, NHL and MLB games, unlimited DVR." },
} satisfies Record<string, Source>;

interface Side {
  slug: string;
  name: string;
  shortDesc: string;
  pros: string[];
  cons: string[];
  bestFor: string;
}

interface StreamingCompare {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  publishedAt: string;
  shortAnswer: string;
  verdict: string;
  winnerReason: string;
  keyFact: string;
  a: Side;
  b: Side;
  /** label, side A, side B */
  differences: [string, string, string][];
  /** slug, name, group, side A, side B */
  rows: [string, string, string, string, string][];
  /** Markdown after the short answer. */
  analysis: string;
  faqs: { question: string; answer: string }[];
  related: { slug: string; title: string }[];
  sources: (keyof typeof SRC)[];
  dataPoints: number;
  /** Defaults to STREAMING_UPDATED; a page first published later passes its own date. */
  updatedAt?: string;
}

/** One streaming service against another: no winner, sources listed once and reused. */
export function streamingCompare(o: StreamingCompare): EditorialComparison {
  const sources: Source[] = o.sources.map((key) => SRC[key]);
  const side = (s: Side, position: number) => ({
    id: s.slug,
    slug: s.slug,
    name: s.name,
    shortDesc: s.shortDesc,
    imageUrl: null,
    entityType: "product",
    position,
    pros: s.pros,
    cons: s.cons,
    bestFor: s.bestFor,
  });
  const built = buildEditorialComparison({
    slug: o.slug,
    title: o.title,
    shortAnswer: o.shortAnswer,
    verdict: `${o.verdict}\n\nU.S. prices as of December 2026.`,
    category: "entertainment",
    publishedAt: o.publishedAt,
    updatedAt: o.updatedAt ?? STREAMING_UPDATED,
    entities: [side(o.a, 0), side(o.b, 1)],
    keyDifferences: o.differences.map(([label, entityAValue, entityBValue]) => ({
      label,
      entityAValue,
      entityBValue,
      winner: "tie" as const,
    })),
    attributes: o.rows.map(([slug, name, group, a, b]) => textAttr(slug, name, group, o.a.slug, o.b.slug, a, b)),
    faqs: o.faqs,
    relatedComparisons: o.related.map((r) => ({ ...r, category: "entertainment" })),
    expertAnalysis: `${o.shortAnswer}\n\n${o.analysis.trim()}`,
    quickAnswer: { tldr: o.shortAnswer, winnerName: null, winnerReason: o.winnerReason, keyFact: o.keyFact },
    citationStats: {
      sourceCount: sources.length,
      dataPointCount: o.dataPoints,
      reviewsAnalyzed: null,
      preferencePercent: null,
      preferenceEntity: null,
      lastResearched: (o.updatedAt ?? STREAMING_UPDATED).slice(0, 10),
      sources: sources.map(({ name, url }) => ({ name, url })),
    },
    resources: sources.map(({ name, url, description }) => ({ type: "external" as const, label: name, url, description })),
    metaTitle: o.metaTitle,
  });
  built.metadata.metaDescription = o.metaDescription;
  return built;
}
