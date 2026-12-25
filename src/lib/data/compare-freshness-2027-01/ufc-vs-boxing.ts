// UFC vs Boxing, January 2027 freshness round (checked Dec 19, 2026).
// Layered onto the Nov 2026 round in compare-fact-fixes-2026-11.ts. Fixes:
// UFC revenue stated four ways ($1.1B, $1.2 valueNumber, $1.4B, $1.5B), the
// unsourced boxing "$7.4 billion" and per-event TV audiences, the old ESPN-era
// media deal and PPV figures in the analysis, fighter pay and revenue share.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";
import { FRESHNESS_2027_01_CHECK_DATE } from "./check-date";

const UFC = "UFC (Ultimate Fighting Championship)";
const BOXING = "Professional Boxing";

export const UFC_VS_BOXING: Record<string, CompareContentOverride> = {
  "ufc-vs-boxing": {
    // The stored meta description (shown in the page's WebPage structured data)
    // still said boxing earns $7.4B and UFC "grows 340% faster" (Dec 24, 2026).
    metaDescription:
      "UFC vs Boxing: UFC made $1.5 billion in 2025 and dropped pay-per-view in 2026, while boxing's biggest fights still pay more per night. Compare safety, earnings and audiences.",
    verdict:
      "Boxing still pays its biggest stars more per fight, draws the largest one-night audiences and has a longer history, making it ideal for traditionalists and those seeking hand-striking purity. UFC offers a steadier year-round schedule, growing revenue ($1.5 billion in 2025, up 7%) and more diverse technical action, making it better for viewers seeking varied striking and grappling. Choose boxing for legacy prestige and lucrative mega-fights; choose UFC for year-round competitive excitement and global growth momentum.",

    keyDifferences: {
      "Global Annual Revenue (2024)": {
        entityAValue: "$1.41 billion (2024); $1.50 billion (2025)",
        entityBValue: "No verified global total (split across promoters)",
        winner: "tie",
      },
      "Average PPV Buys Per Event": {
        entityBValue: "No verified average; varies widely by fight",
        winner: "tie",
      },
      "Global TV Audience Per Event": {
        entityAValue: "Record: ~34 million total global viewers, est. (UFC Freedom 250, June 2026)",
        entityBValue: "Record: 108 million average live global viewers (Paul vs Tyson, Nov 2024)",
        winner: "b",
      },
      "Average Fighter Injury Rate": {
        entityBValue: "No directly comparable verified rate",
        winner: "tie",
      },
    },

    // Unsourced rows with no honest neutral wording (UFC-only rows where a
    // "No verified figure" cell would leave nothing to compare).
    dropAttributeSlugs: [
      "audience-age-under-45",
      "median-fanbase-age",
      "youtube-avg-highlights-views-per-event",
      "media-rights-deal-annual-growth-rate",
      "premium-event-ticket-price-range",
    ],

    attributes: {
      "global-annual-revenue": {
        [UFC]: { valueText: "$1.5 billion (2025)", valueNumber: 1.5, winner: false },
        [BOXING]: { valueText: "No verified total", valueNumber: null, winner: false },
      },
      "average-event-ppv-buys": {
        [UFC]: { valueText: "N/A (no U.S. PPV since 2026)", valueNumber: null, winner: false },
        [BOXING]: { valueText: "No verified average", valueNumber: null, winner: false },
      },
      "injury-rate-per-event": {
        [UFC]: { valueText: "28.6 per 100 fight participations (2001-04 study)", valueNumber: 28.6, winner: false },
        [BOXING]: { valueText: "No directly comparable verified rate", valueNumber: null, winner: false },
      },
      "years-established": {
        [UFC]: { valueText: "33 years (1993)", valueNumber: 33 },
        [BOXING]: { valueText: "140+ years (1880s)", valueNumber: 140 },
      },
      "combined-social-media-followers": {
        [UFC]: { valueText: "~350 million (as of Dec 31, 2025)", valueNumber: 350 },
      },
      "average-major-event-ppv-buys-2024-2025-": {
        [UFC]: { valueText: "N/A (moved to Paramount+ in 2026)", valueNumber: null },
      },
      "annual-global-sponsorship-revenue": {
        [UFC]: { valueText: "$314.3 million (2025, partnerships and marketing)", valueNumber: 314.3 },
      },
    },

    prosCons: {
      [UFC]: {
        "Stronger millennial and Gen Z viewership (65% of audience under 45)":
          "Large digital reach: about 350 million social media followers as of Dec 31, 2025",
      },
      [BOXING]: {
        "$7.4 billion annual global revenue (6x larger than UFC)":
          "Top fights draw the biggest single-night gates, such as over $47 million for Canelo vs Crawford (Sept 2025)",
        "Individual fighter purses often exceed UFC by 200-300% in major bouts (Fury vs Usyk: $100M+ purses)":
          "Top boxers earn far more per fight: Canelo's reported payout for the Crawford fight (Sept 2025) was $100M-$150M",
        "Lower injury rate at 10.4% per event due to restricted technique ruleset":
          "Single-discipline ruleset (punches only) limits the types of strikes allowed",
        "Lower average PPV performance (150,000-200,000 buys excluding megastars like Mayweather)":
          "Outside mega-fights, audiences are much smaller and split across many broadcasters",
      },
    },

    faqAnswers: {
      "Does UFC or boxing make more money?":
        "UFC earned $1.5 billion in revenue in 2025, per parent company TKO. It earned $1.46 billion in the first nine months of 2026, while boxing's revenue is split across promoters with no official league-wide total. Boxing's top fights still produce bigger single-night gates, such as the $47 million-plus gate for Canelo vs Crawford.",
      "Do UFC fighters make more money than boxers?":
        "At the top: boxers earn significantly more per fight. Canelo Álvarez's reported payout for the Crawford fight (Sept 2025) was $100M-$150M, and Tyson Fury's for his first Usyk fight (May 2024) was estimated at $100M-$150M. UFC's top stars historically earned far less in disclosed base pay, with PPV bonuses on top before UFC dropped PPV in 2026. Mid-card and undercard: UFC actually pays more reliably; undercard boxers can earn as little as $5,000, while UFC offers show/win money with medical coverage. The structural difference: UFC controls the entire promotional apparatus, and its fighters receive roughly 13-16% of UFC revenue, per a 2024 analysis of antitrust-case data; boxing promoters often concede a much larger share to top stars.",
    },

    expertAnalysisReplacements: {
      "acquired by TKO Group Holdings (formerly Endeavor) for $4 billion in 2016":
        "acquired by Endeavor (then WME-IMG) for $4 billion in 2016 and part of TKO Group Holdings since 2023",
      "generating approximately $1.1 billion in annual revenue": "generating $1.5 billion in revenue in 2025",
      "UFC fighters earn approximately 16-18% of total UFC revenue (per a 2023 antitrust filing), significantly below the 50%+ revenue share typical in professional boxing":
        "UFC fighters receive roughly 13-16% of total UFC revenue (2022-2023 estimates from antitrust-case analysis), well below the roughly 50% that players get in major U.S. leagues",
      "In 2024, the UFC signed a 10-year media rights deal with ESPN/TNC worth approximately $2.5 billion — one of the largest in combat sports history.":
        "In August 2025, the UFC signed a seven-year, $7.7 billion media rights deal with Paramount (about $1.1 billion a year) starting in 2026, which ended pay-per-view.",
      "TV/streaming deals (ESPN, DAZN, Showtime/Paramount+, Netflix)": "TV/streaming deals (DAZN, Netflix, ESPN and others)",
      "Canelo Álvarez's fight purses ($50-80 million+ per fight)":
        "Canelo Álvarez's fight purses (a reported $100M-$150M for the Crawford fight in 2025)",
      "Netflix's 2023 deal with Jake Paul's Most Valuable Promotions and the 2024 Paul vs. Tyson fight (110 million+ streams)":
        "Netflix's 2024 partnership with Jake Paul's Most Valuable Promotions and that year's Paul vs. Tyson fight (108 million average live global viewers)",
      "(approximately 60% of fights end before the scorecards in recent years)": "(many bouts end inside the distance)",
      "UFC PPV events (typically $79.99 per event on ESPN+) generated an estimated 6-8 million buys for top cards (McGregor era) with recent top events doing 1-2 million.":
        "UFC PPV events, sold on ESPN+ through 2025, peaked at just under 2.4 million buys for UFC 229 (2018), the MMA record; since 2026, numbered events are included with Paramount+.",
      "Floyd Mayweather vs. Manny Pacquiao (2015) produced a record $600M+ in PPV revenue":
        "Floyd Mayweather vs. Manny Pacquiao (2015) drew more than 4.4 million buys and over $400 million in U.S. PPV revenue",
      "UFC dominates casual combat sports viewership in the US among 18-35 males":
        "UFC has the steadier U.S. presence, with 13 numbered events a year on Paramount+",
    },

    sources: [
      {
        claim: "UFC revenue $1,502.2M (2025) vs $1,406.2M (2024); partnerships and marketing $314.3M (2025)",
        url: "https://www.sec.gov/Archives/edgar/data/1973266/000119312526071552/tko-ex99_1.htm",
      },
      {
        claim: "UFC revenue $1,456.1M in the first nine months of 2026",
        url: "https://www.sec.gov/Archives/edgar/data/0001973266/000119312526447231/tko-ex99_1.htm",
      },
      {
        claim: "UFC ~350M social followers; Endeavor bought UFC in 2016; TKO formed Sept 2023",
        url: "https://s202.q4cdn.com/437702206/files/doc_financials/2025/ar/TKO-2025-Annual-Report.pdf",
      },
      {
        claim: "UFC sold to WME-IMG for $4 billion (2016)",
        url: "https://www.cbssports.com/mma/news/reports-ufc-sells-for-4-billion-to-wme-img-dana-white-remains-president",
      },
      {
        claim: "UFC Freedom 250: 7.0M U.S. average, ~34M total global viewers (est.)",
        url: "https://www.ufc.com/news/ufc-freedom-250-delivers-34-million-total-global-viewers",
      },
      {
        claim: "Netflix-MVP partnership announced Mar 2024",
        url: "http://about.netflix.com/en/news/netflix-and-most-valuable-promotions-partner-on-jake-paul-vs-mike-tyson",
      },
      {
        claim: "Canelo vs Crawford gate over $47M",
        url: "https://about.netflix.com/en/news/over-41-million-global-viewers-on-netflix-watch-terence-crawford-defeat",
      },
      {
        claim: "Canelo's reported $100M-$150M payout for Crawford fight",
        url: "https://www.cbssports.com/boxing/news/canelo-alvarez-vs-terence-crawford-fight-purses-salaries-how-much-money-did-each-fighter-reportedly-earn",
      },
      {
        claim: "Fury estimated $100M-$150M for Usyk fight (May 2024)",
        url: "https://dknetwork.draftkings.com/2024/05/19/how-much-are-tyson-fury-and-oleksandr-usyk-getting-paid-for-saturdays-undisputed-heavyweight-title-fight/",
      },
      {
        claim: "UFC athletes' revenue share ~13-15% (from 16% in 2022); ~50% in major U.S. leagues",
        url: "https://www.promarket.org/2024/04/17/cung-le-v-zuffa-promised-to-change-the-ufc-what-the-settlement-means-for-mma-fighters-and-the-industry",
      },
      {
        claim: "UFC 229 just under 2.4M PPV buys (MMA record)",
        url: "https://www.fightful.com/mma/ufc-229-khabib-vs-mcgregor-sets-mma-record-pay-view-buys",
      },
      {
        claim: "Mayweather-Pacquiao 4.4M+ buys, $400M+ U.S. PPV revenue",
        url: "https://www.rollingstone.com/culture/culture-sports/mayweather-vs-pacquiao-shatters-ppv-records-158752/",
      },
    ],
    checkedOn: FRESHNESS_2027_01_CHECK_DATE,

    retiredClaims: [
      "$1.4 billion",
      "$7.4 billion",
      "6x larger than UFC",
      "higher-revenue sport",
      "300 million-500 million",
      "400 million-900 million",
      "150,000-200,000",
      "175,000",
      "10.4%",
      "65% of audience under 45",
      "200-300%",
      "~120 million",
      "$620 million",
      "~35 million (2025)",
      "+28% (2020",
      "$300–$3,000",
      "144+ years",
      "TKO Group Holdings (formerly Endeavor)",
      "approximately $1.1 billion in annual revenue",
      "16-18%",
      "82–84%",
      "10-year media rights deal",
      "ESPN/TNC",
      "$79.99",
      "6-8 million buys",
      "$600M+",
      "110 million+ streams",
      "Netflix's 2023 deal",
      "Showtime/Paramount+",
      "$40–80M",
      "$40–60M",
      "$50-80 million+",
      "~$3M base",
      "boxing promotes",
      "30–40% of fight revenue",
      "60% of fights end before the scorecards",
      "18-35 males",
    ],
  },
};
