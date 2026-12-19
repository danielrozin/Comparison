// January 2027 freshness round: PS5 Pro vs Xbox Series X and PS5 vs Xbox Series X.
// Checked Dec 19, 2026 against Sony's and Microsoft's own posts and price pages.
// Current US prices: PS5 $649.99, PS5 Digital $599.99, PS5 Pro $899.99 (since
// April 2, 2026); Xbox Series X $799.99, Series X Digital $749.99 (since
// August 1, 2026). Game Pass Ultimate $22.99/month since April 21, 2026.
// Microsoft publishes no console unit sales, so Xbox unit and market-share
// cells read "No verified figure" or the rows are dropped.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";
import { FRESHNESS_2027_01_CHECK_DATE } from "./check-date";

const PS_BLOG_PRICES_2026 =
  "https://blog.playstation.com/2026/03/27/new-price-changes-for-ps5-ps5-pro-and-playstation-portal-remote-player/";
const XBOX_WIRE_PRICES_2026 = "https://news.xbox.com/en-us/2026/06/25/xbox-console-price-update/";
const GAME_INFORMER_XBOX_PRICES_2026 =
  "https://gameinformer.com/2026/06/25/xbox-consoles-are-getting-another-price-increase-in-august";
const XBOX_WIRE_GAME_PASS_2026 = "https://news.xbox.com/en-us/2026/04/21/xbox-game-pass-update/";
const XBOX_WIRE_GAME_PASS_TIERS_2025 =
  "https://news.xbox.com/en-us/2025/10/01/xbox-game-pass-ultimate-premium-essential-plans";
const XBOX_GAME_PASS_PAGE = "https://www.xbox.com/en-US/xbox-game-pass";
const PS_PLUS_PAGE = "https://www.playstation.com/en-us/ps-plus/";
const PS_BLOG_PS5_PRO_LAUNCH =
  "https://blog.playstation.com/2024/09/10/welcome-playstation-5-pro-the-most-visually-impressive-way-to-play-games-on-playstation/";
const PS_BLOG_PS5_LAUNCH =
  "https://blog.playstation.com/2020/09/16/playstation-5-launches-in-november-starting-at-399-for-ps5-digital-edition-and-499-for-ps5-with-ultra-hd-blu-ray-disc-drive/";
const XBOX_WIRE_LAUNCH = "https://news.xbox.com/en-us/2020/09/09/xbox-series-x-and-xbox-series-s-launching-november-10/";
const PS_BLOG_PSSR_2026 = "https://blog.playstation.com/2026/02/27/upgraded-pssr-upscaler-is-coming-to-ps5-pro";
const BETHESDA_STARFIELD_PS5 = "https://bethesda.net/en-US/news/starfield-is-available-now-on-playstation-5";
const PS_BLOG_INDIANA_JONES =
  "https://blog.playstation.com/2025/04/11/indiana-jones-and-the-great-circle-comes-to-ps5-on-april-17-with-ps5-pro-enhancements/";
const PS_BACK_COMPAT = "https://www.playstation.com/en-us/support/games/ps5-backward-compatibility-games/";
const XBOX_BACK_COMPAT =
  "https://news.xbox.com/en-us/2020/10/13/xbox-series-x-and-xbox-series-s-backward-compatibility-update/";
const SONY_Q2_FY26_SUPPLEMENT = "https://www.sony.com/en/SonyInfo/IR/library/er/pdf/26q2_supplement.pdf";
const SIE_BUSINESS_DATA = "https://sonyinteractive.com/en/our-company/business-data-sales/";

export const PS5_VS_XBOX: Record<string, CompareContentOverride> = {
  // The stored analysis still priced the Series X at $649.99/$549.99, put the
  // gap at $250, said the PS5 Pro includes a disc drive and listed Game Pass
  // Ultimate at $19.99. The library rows still counted Starfield as an Xbox
  // exclusive, and the 33.5 TFLOPS row and "2.8x" lines compared Sony's
  // dual-issue figure with Microsoft's standard one.
  "ps5-pro-vs-xbox-series-x": {
    checkedOn: FRESHNESS_2027_01_CHECK_DATE,
    // Dropping rows lets lower stored rows into the 25-row table; the last two
    // here surfaced that way and have no source ("90 TFLOPS" ray tracing,
    // "120 (2024)" 4K frame rate).
    dropAttributeSlugs: [
      "gpu-tflops",
      "exclusive-aaa-game-titles",
      "exclusive-aaa-franchises-2024-2026-",
      "ray-tracing-performance",
      "target-4k-gaming-frame-rate",
    ],
    metaDescription:
      "PS5 Pro or Xbox Series X? Compare GPU power (16.7 vs 12 TFLOPS), 2026 US prices ($899.99 vs $799.99), disc drives, exclusives and Game Pass.",
    keyDifferences: {
      "Platform Exclusives": {
        entityBValue: "Halo, Forza (also on PC); Starfield also on PS5 since April 2026",
      },
    },
    attributes: {
      // Surfaced into the table once unsourced rows above it were dropped.
      "current-market-price": {
        "PS5 Pro": { valueText: "$899.99 (US list price since Apr 2, 2026)", valueNumber: 899.99 },
        "Xbox Series X": { valueText: "$799.99 (US list price since Aug 1, 2026)", valueNumber: 799.99, winner: true },
      },
      "game-pass-playstation-plus-tier-titles": {
        "PS5 Pro": {
          valueText: "Hundreds of games (PlayStation Plus Extra; Sony gives no number)",
          valueNumber: null,
          winner: false,
        },
        "Xbox Series X": { valueText: "500+ (Game Pass Ultimate)", valueNumber: 500, winner: true },
      },
      "backward-compatibility-coverage": {
        "PS5 Pro": {
          valueText: "Most of 4,000+ PS4 games (Sony: overwhelming majority)",
          valueNumber: null,
          winner: false,
        },
        "Xbox Series X": {
          valueText: "Thousands of games across four Xbox generations",
          valueNumber: null,
          winner: false,
        },
      },
      "ai-upscaling-technology": {
        "Xbox Series X": { valueText: "AMD FSR / DirectML", valueNumber: null },
      },
    },
    prosCons: {
      "PS5 Pro": {
        "33.5 TFLOPS GPU — 2.8× more powerful than Xbox Series X's 12 TFLOPS":
          "16.7 TFLOPS GPU vs the Xbox Series X's 12 TFLOPS (Sony's 33.5 figure counts dual-issue)",
      },
      "Xbox Series X": {
        "12 TFLOPS GPU — 2.8× less powerful than PS5 Pro on paper": "12 TFLOPS GPU vs 16.7 TFLOPS on the PS5 Pro",
        "Xbox exclusives (Halo, Forza, Starfield) are also on PC — less platform differentiation":
          "Key Xbox games are also on PC, and some (Starfield, Indiana Jones) are on PS5 too",
      },
    },
    faqAnswers: {
      "Is PS5 Pro worth it over Xbox Series X?":
        "The PS5 Pro is worth it if you want the best graphics and PlayStation exclusives: it has the stronger GPU (16.7 vs 12 TFLOPS), PSSR upscaling and a 2TB SSD. At $899.99 it costs about $100 more than the $799.99 Xbox Series X, which includes a disc drive and supports Game Pass Ultimate ($22.99/month). If value, Game Pass or Windows cross-buy matter more, the Xbox Series X is the better buy.",
      "What is PSSR on PS5 Pro?":
        "PSSR (PlayStation Spectral Super Resolution) is Sony's proprietary AI-powered upscaling technology exclusive to the PS5 Pro. Similar in concept to NVIDIA DLSS (Deep Learning Super Sampling), PSSR allows games to render at a lower native resolution (e.g., 1080p or 1440p internally) and then reconstruct a high-quality 4K output using machine learning. The result is better performance (higher frame rates) at visual quality closer to native 4K than traditional upscaling methods like AMD FSR (used on Xbox Series X). Sony began rolling out an upgraded PSSR to PS5 Pro in early 2026; Resident Evil Requiem was the first game to use it. PSSR is one of the key technical advantages of the PS5 Pro over both the standard PS5 and the Xbox Series X.",
    },
    expertAnalysisReplacements: {
      "Following Sony's April 2026 price increase, the gap between them has widened to $250, making the choice more consequential than ever.":
        "Following Sony's April 2, 2026 increase and Microsoft's August 1, 2026 increase, the US gap between them is about $100 ($899.99 vs $799.99).",
      "$899.99 after April 2, 2026 price increase; disc drive included":
        "$899.99 since April 2, 2026; 2TB SSD, disc drive sold separately",
      "The PS5 Pro is approximately 45% faster in rasterization and 37% faster in GPU compute than the Xbox Series X.":
        "Sony has published no direct speed comparison with the Xbox Series X; on paper the PS5 Pro GPU is rated at 16.7 teraflops against 12.",
      "$649.99, 1TB disc; or $549.99, 1TB digital": "$799.99 1TB disc or $749.99 1TB digital since August 1, 2026",
      "12.15 teraflops": "12 teraflops",
      "Xbox Game Pass Ultimate ($19.99/month)": "Xbox Game Pass Ultimate ($22.99/month since April 21, 2026)",
      "day-one releases for Microsoft first-party titles (Forza Motorsport, Halo, Starfield, Avowed)":
        "day-one releases for most Microsoft first-party titles (new Call of Duty games no longer join at launch since April 2026)",
      "Xbox leads on value per dollar ($649.99 vs $899.99)":
        "Xbox leads on value per dollar ($799.99 vs $899.99 in the US, December 2026)",
      "Xbox Series X is the better value purchase ($250 cheaper)":
        "Xbox Series X is the better value purchase ($100 cheaper in the US since August 1, 2026)",
      "Xbox Series X at $649.99 is the rational choice": "Xbox Series X at $799.99 is the rational choice",
    },
    sources: [
      { claim: "PS5 Pro $899.99 in the US since April 2, 2026", url: PS_BLOG_PRICES_2026 },
      { claim: "Xbox consoles up US$150 for 1 TB models from August 1, 2026", url: XBOX_WIRE_PRICES_2026 },
      {
        claim: "Xbox Series X 1 TB $799.99 and Series X Digital 1 TB $749.99 from August 1, 2026",
        url: GAME_INFORMER_XBOX_PRICES_2026,
      },
      {
        claim: "Game Pass Ultimate $22.99/month from April 21, 2026; new Call of Duty games no longer join Game Pass at launch",
        url: XBOX_WIRE_GAME_PASS_2026,
      },
      { claim: "PS5 Pro has a 2TB SSD; the disc drive is sold separately", url: PS_BLOG_PS5_PRO_LAUNCH },
      { claim: "Starfield launched on PS5 on April 7, 2026", url: BETHESDA_STARFIELD_PS5 },
      { claim: "Indiana Jones and the Great Circle launched on PS5 on April 17, 2025", url: PS_BLOG_INDIANA_JONES },
      { claim: "Game Pass Ultimate lists 500+ games", url: XBOX_GAME_PASS_PAGE },
      { claim: "PlayStation Plus Extra catalog: hundreds of games (no number given)", url: PS_PLUS_PAGE },
      { claim: "The overwhelming majority of the 4,000+ PS4 games are playable on PS5", url: PS_BACK_COMPAT },
      { claim: "Xbox Series X plays thousands of games across four Xbox generations", url: XBOX_BACK_COMPAT },
      { claim: "Upgraded PSSR rolling out to PS5 Pro in 2026, first used in Resident Evil Requiem", url: PS_BLOG_PSSR_2026 },
    ],
    retiredClaims: [
      "$399-449",
      "widened to $250",
      "$250 cheaper",
      "$649.99",
      "$549.99",
      "Game Pass Ultimate ($19.99/month)",
      "2026 price increase; disc drive included",
      "45% faster in rasterization",
      "37% faster in GPU compute",
      "Forza Motorsport, Halo, Starfield, Avowed",
      "Halo, Forza, Starfield",
      "2.8×",
      "33.5 TFLOPS",
      "~80 major exclusives",
      "~50 major exclusives",
      "3 major (Starfield, Indiana Jones, Avowed)",
      "5+ major (Final Fantasy VII",
      "300+ (PlayStation Plus Extra)",
      "80% (PS4 games only)",
      "95%+ across 4 generations",
      "Standard FSR/DLSS support",
    ],
  },

  // The stored row priced both consoles at their 2020 $499 launch price under
  // an "MSRP 2026" label, listed Game Pass Core at $10.99 and PS Plus Essential
  // at $9.99, credited the base PS5 with a PSSR upgrade that is PS5 Pro-only,
  // and carried unit, market-share and exclusive counts with no source.
  "ps5-vs-xbox-series-x": {
    checkedOn: FRESHNESS_2027_01_CHECK_DATE,
    metaDescription:
      "PS5 vs Xbox Series X: Compare 2026 US prices ($649.99 vs $799.99), exclusive games, Game Pass value, GPU performance, and SSD speeds to choose your next console.",
    verdict:
      "Choose PlayStation 5 if you prioritize exclusive franchises like God of War, Final Fantasy, and Spider-Man, faster SSD loading times, and a lower US price ($649.99 vs $799.99 for the disc models after 2026 price rises). Choose Xbox Series X if you value Game Pass's large library (500+ games with Ultimate), a higher-rated GPU, and day-one access to most Microsoft games.",
    entityText: {
      "Xbox Series X": {
        bestFor:
          "Multiplatform players who want maximum gaming variety through Game Pass, plus those seeking highest performance for third-party titles",
      },
    },
    dropAttributeSlugs: [
      // Surfaced into the 25-row table once the rows below were dropped:
      // unsourced or wrong (PS5 plays most of the 4,000+ PS4 games).
      "market-share-2026",
      "backward-compatibility-support",
      "backwards-compatible-generations",
      "years-of-optimization",
      "multi-platform-game-performance-edge",
      "exclusive-game-optimization-maturity",
      "ssd-load-time-advantage",
      "market-share-january-2026-",
      "market-share-percentage",
      "year-over-year-market-share-change",
      "year-over-year-sales-growth",
      "2026-exclusive-titles-available",
      "exclusive-aaa-games-2026-",
      "ssd-transfer-speed",
    ],
    keyDifferences: {
      Subscription: {
        entityAValue: "PS Plus Essential $10.99, Extra $16.99, Premium $19.99 per month",
        entityBValue:
          "Essential $9.99, Premium $14.99, Ultimate $22.99 (since April 21, 2026), PC $13.99 per month. Ultimate lists 500+ games.",
      },
      "Backwards Compatible Games": {
        entityBValue: "Thousands of games across four Xbox generations",
      },
      "Launch Price (Disc Edition)": {
        entityAValue: "$649.99 now ($499.99 at launch, Nov 2020)",
        entityBValue: "$799.99 now ($499 at launch, Nov 2020)",
        winner: "a",
      },
    },
    attributes: {
      // Surfaced into the table once unsourced rows above it were dropped.
      "digital-edition-price-usd-2026-": {
        "Xbox Series X": { valueText: "$749.99 (Series X Digital, since Aug 1, 2026)", valueNumber: 749.99 },
      },
      "global-market-share": {
        "PlayStation 5": { valueText: "No verified figure", valueNumber: null, winner: false },
        "Xbox Series X": { valueText: "No verified figure", valueNumber: null, winner: false },
      },
      "standard-price-usd": {
        "PlayStation 5": { valueText: "$649.99", valueNumber: 649.99, winner: true },
        "Xbox Series X": { valueText: "$799.99", valueNumber: 799.99, winner: false },
      },
      "global-units-sold-as-of-2026": {
        "PlayStation 5": { valueText: "97.9 million sold in (to Sep 30, 2026)", valueNumber: 97.9 },
      },
      subscription: {
        "PlayStation 5": { valueText: "PS Plus Essential $10.99, Extra $16.99, Premium $19.99 per month", valueNumber: null },
        "Xbox Series X": {
          valueText:
            "Essential $9.99, Premium $14.99, Ultimate $22.99 (since April 21, 2026), PC $13.99 per month. Ultimate lists 500+ games.",
          valueNumber: null,
        },
      },
      "launch-price-disc-edition-": {
        "PlayStation 5": { valueText: "$649.99 now ($499.99 at launch, Nov 2020)", valueNumber: 649.99, winner: true },
        "Xbox Series X": { valueText: "$799.99 now ($499 at launch, Nov 2020)", valueNumber: 799.99, winner: false },
      },
      "standard-console-launch-price-msrp-2026-": {
        "PlayStation 5": { valueText: "$649.99 (PS5 disc, since April 2, 2026)", valueNumber: 649.99, winner: true },
        "Xbox Series X": {
          valueText: "$799.99 (Series X disc, since August 1, 2026)",
          valueNumber: 799.99,
          winner: false,
        },
      },
      "game-pass-value-monthly-cost-": {
        "PlayStation 5": { valueText: "$10.99/month (PlayStation Plus Essential)", valueNumber: 10.99, winner: false },
        "Xbox Series X": { valueText: "$9.99/month (Game Pass Essential, formerly Core)", valueNumber: 9.99, winner: true },
      },
      "upcoming-performance-enhancement": {
        "PlayStation 5": {
          valueText: "None announced for base PS5 (upgraded PSSR is PS5 Pro-only, from March 2026)",
          valueNumber: null,
        },
      },
      "global-sales-2026-": {
        "PlayStation 5": { valueText: "4.2 million (Apr to Sep 2026, Sony sell-in)", valueNumber: 4.2, winner: false },
        "Xbox Series X": {
          valueText: "No verified figure (Microsoft does not publish unit sales)",
          valueNumber: null,
          winner: false,
        },
      },
      "global-units-sold-64-months-": {
        "PlayStation 5": {
          valueText: "97.9 million (to Sep 30, 2026); more than 100 million by Nov 10, 2026",
          valueNumber: 97.9,
          winner: false,
        },
        "Xbox Series X": { valueText: "No verified figure", valueNumber: null, winner: false },
      },
      "available-skus": {
        "PlayStation 5": {
          valueText: "2 (PS5 $649.99, Digital $599.99; PS5 Pro $899.99 sold separately)",
          valueNumber: 2,
          winner: false,
        },
        "Xbox Series X": { valueText: "2 (Series X disc $799.99, Digital $749.99)", valueNumber: 2, winner: false },
      },
      "backward-compatibility-rate": {
        "PlayStation 5": {
          valueText: "Most of 4,000+ PS4 games (Sony: overwhelming majority)",
          valueNumber: null,
          winner: false,
        },
        "Xbox Series X": {
          valueText: "Thousands of games across four Xbox generations",
          valueNumber: null,
          winner: false,
        },
      },
    },
    prosCons: {
      "PlayStation 5": {
        "Lower raw GPU performance (10.28 TFLOPS vs 12 TFLOPS)": "Lower raw GPU performance (10.3 TFLOPS vs 12 TFLOPS)",
      },
      "Xbox Series X": {
        "Extensive backwards compatibility with 4,000+ games from Xbox One, 360, and original Xbox":
          "Extensive backwards compatibility with thousands of games from Xbox One, 360, and original Xbox",
      },
    },
    expertAnalysisReplacements: {
      "Nearly five years after launch": "Six years after their November 2020 launch",
      "the PS5's 10.28 TFLOPS": "the PS5's 10.3 TFLOPS",
      "As of mid-2025, PS5 has shipped 84.2 million units globally, significantly outpacing Xbox Series X/S sales of approximately 28 million — a gap that reflects the strength of Sony's exclusive library.":
        "Sony reports more than 100 million PS5 units sold as of November 10, 2026 (97.9 million shipped by September 30, 2026); Microsoft does not publish Xbox Series X|S unit sales, so there is no verified head-to-head figure.",
      "That said, Xbox's acquisition of Bethesda, Activision Blizzard, and other studios means a stronger exclusive pipeline is emerging.":
        "Since buying Bethesda, Activision Blizzard, and other studios, Microsoft has also released many of their games on PS5, including Indiana Jones and the Great Circle (April 2025) and Starfield (April 2026).",
      "offering day-one access to Microsoft first-party titles and a rotating library of 500+ games with Game Pass Ultimate.":
        "offering day-one access to most Microsoft first-party titles (new Call of Duty games no longer join at launch since April 2026) and a rotating library of 500+ games with Game Pass Ultimate ($22.99/month).",
      " — and the sales numbers suggest most consumers agree": "",
    },
    sources: [
      { claim: "PS5 $649.99, PS5 Digital $599.99, PS5 Pro $899.99 in the US since April 2, 2026", url: PS_BLOG_PRICES_2026 },
      { claim: "PS5 launched at $499.99 (disc) on November 12, 2020", url: PS_BLOG_PS5_LAUNCH },
      { claim: "Xbox Series X launched at $499 on November 10, 2020", url: XBOX_WIRE_LAUNCH },
      { claim: "Xbox consoles up US$150 for 1 TB models from August 1, 2026; 2 TB model sunset", url: XBOX_WIRE_PRICES_2026 },
      {
        claim: "Xbox Series X 1 TB $799.99 and Series X Digital 1 TB $749.99 from August 1, 2026",
        url: GAME_INFORMER_XBOX_PRICES_2026,
      },
      {
        claim: "Game Pass Ultimate $22.99 and PC Game Pass $13.99 a month from April 21, 2026; new Call of Duty games no longer join at launch",
        url: XBOX_WIRE_GAME_PASS_2026,
      },
      { claim: "Game Pass Essential (formerly Core) $9.99 and Premium $14.99 a month", url: XBOX_WIRE_GAME_PASS_TIERS_2025 },
      { claim: "PS Plus Essential $10.99, Extra $16.99, Premium $19.99 for one month", url: PS_PLUS_PAGE },
      { claim: "PS5 sell-in: 93.7M to Mar 31, 2026, 1.6M in Apr to Jun and 2.6M in Jul to Sep 2026", url: SONY_Q2_FY26_SUPPLEMENT },
      { claim: "More than 100 million PS5 units as of November 10, 2026", url: SIE_BUSINESS_DATA },
      { claim: "Upgraded PSSR rolls out to PS5 Pro only", url: PS_BLOG_PSSR_2026 },
      { claim: "Starfield launched on PS5 on April 7, 2026", url: BETHESDA_STARFIELD_PS5 },
      { claim: "Indiana Jones and the Great Circle launched on PS5 on April 17, 2025", url: PS_BLOG_INDIANA_JONES },
      { claim: "The overwhelming majority of the 4,000+ PS4 games are playable on PS5", url: PS_BACK_COMPAT },
      { claim: "Xbox Series X plays thousands of games across four Xbox generations", url: XBOX_BACK_COMPAT },
    ],
    retiredClaims: [
      "90.20",
      "Nearly five years after launch",
      "84.2 million",
      "approximately 28 million",
      "sales numbers suggest most consumers agree",
      "a stronger exclusive pipeline is emerging",
      "No dollar price on the current US plan list",
      "Game Pass Core",
      "$9.99/month (PlayStation Plus Essential)",
      "PSSR2",
      "40 million units",
      "25 million units",
      "91.04 million",
      "34.43 million",
      "72.5%",
      "27.5%",
      "72.6%",
      "27.4%",
      "+2.9%",
      "-2.9%",
      "18 major exclusives",
      "8 major exclusives",
      "Forza, Starfield, Game Pass exclusives",
      "Horizon: Zenith Chronicles",
      "Ghost of Tsushima: Revelations",
      "3 (Standard, Digital, Slim)",
      "~95% PS4 compatible",
      "~98% Xbox One compatible",
      "4,000+ Xbox One/360 games",
      "4,000+ games from Xbox One",
      "825 GB/s",
      "560 GB/s",
    ],
  },
};
