// NFL vs NBA freshness corrections (January 2027 round, checked Dec 19, 2026).
// Two pages share most of their content: nfl-vs-nba-viewership and
// nfl-vs-nba-revenue. Layered onto the Nov 2026 round in
// compare-fact-fixes-2026-11.ts, so keys below are the text the live page shows.
//
// Main changes: NBA 2025-26 team revenue ($13.7B, $456M per team) and league
// revenue (~$14.5B), Forbes 2026 NBA average value ($6.1B), Mahomes as the top
// NFL contract, 2026 Sunday Ticket prices, Super Bowl LX (125.6M), the NFL's
// 2025 season (18.7M). Unsourced ticket prices, international revenue shares,
// game lengths and market shares are reworded neutrally or dropped. Winner flags
// fixed on the flagship-event and franchise-valuation rows, where the NFL leads.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";
import { FRESHNESS_2027_01_CHECK_DATE } from "./check-date";

const NFL = "National Football League (NFL)";
const NBA = "National Basketball Association (NBA)";

const SRC = {
  nbaRevenue: "https://www.eurohoops.net/en/nba-news/2023532/the-nba-made-14-5-billion-in-revenue-last-season/",
  nbaRevenueAlt: "https://www.marketscale.com/industries/sports-entertainment/nba-teams-made-137-billion-in-a-145-billion-season",
  nfl2025Season: "https://nfl.com/news/nfl-sees-second-highest-regular-season-average-viewership-since-1988",
  nflWeek14: "https://www.sportsmediawatch.com/2026/12/nfl-viewership-record-pace-despite-week-14-dip/",
  top100: "https://www.boston.com/sports/new-england-patriots/2026/01/10/nfl-2025-regular-season-tv-ratings/",
  superBowlLx: "https://www.nielsen.com/news-center/2026/nielsen-super-bowl-lx-final-viewership-rises-to-125-6-million-viewers-with-verified-big-data/",
  superBowlLixRecord: "https://www.thewrap.com/media-platforms/tv/super-bowl-2026-bad-bunny-halftime-show-ratings-nbc-peacock/",
  nba2025_26Viewers: "https://frontofficesports.com/nba-viewership-up-16-percent-new-rights-deal/",
  nba2024_25Viewers: "https://www.sportsmediawatch.com/2025/04/nba-regular-season-viewership-down-slightly/",
  nbaFirstMonth: "https://www.nba.com/news/first-month-of-nba-season-reaches-more-than-75-million-viewers",
  nbaFinals2026: "https://pr.nba.com/2026-nba-finals-viewership/",
  nflMediaDeals: "https://www.sportbusiness.com/2026/11/the-great-us-rights-freeze-dancing-to-the-nfls-tune/",
  nbaMediaDeal: "https://www.cbssports.com/nba/news/nba-signs-new-tv-deal-details-on-11-year-76-billion-deal-with-espn-nbc-amazon-as-tnt-gets-left-out/",
  forbesNfl2026: "https://www.forbes.com.au/news/sport/the-nfls-most-valuable-teams-2026/",
  forbesNba2026: "https://forbes.it/2026/10/17/squadre-nba-piu-preziose-2026",
  mahomes: "https://www.nfl.com/photos/ranking-the-nfl-s-biggest-contracts-for-2026",
  curry: "https://www.thenationalnews.com/sport/2026/10/20/nba-salaries-202627-who-are-the-highest-paid-players-as-new-season-gets-under-way/",
  nbaInternational: "https://www.nba.com/news/2026-27-international-players-opening-night",
  nflInternational: "https://www.nfl.com/news/2026-nfl-schedule-release-nine-international-games-dates-times-matchups",
  superBowlAds: "https://www.adweek.com/convergent-tv/nbcuniversal-first-10-million-super-bowl-ads/",
  sundayTicket: "https://9to5google.com/2026/09/10/youtube-nfl-sunday-ticket-2026-details/",
  nflRevenue2025: "https://www.fantasynerds.com/news/story/2026/09/11/nfl-teams-rake-in-record-235-billion-revenue-outpacing-other-leagues-1620447",
} as const;

// Table rows shared by both pages. Each value repeats its valueText (required by
// the override type) and sets valueNumber to match the text and the row's unit.
const SHARED_ATTRIBUTES: NonNullable<CompareContentOverride["attributes"]> = {
  "average-annual-revenue-per-franchise": {
    [NFL]: { valueText: "About $734M", valueNumber: 734 },
    [NBA]: { valueText: "$456M", valueNumber: 456 },
  },
  "average-revenue-per-team": {
    [NFL]: { valueText: "About $734 million (2025)", valueNumber: 734 },
    [NBA]: { valueText: "$456 million (2025-26)", valueNumber: 456 },
  },
  "flagship-annual-event-viewership-2026-": {
    [NFL]: { valueText: "125.6 million (Super Bowl LX)", valueNumber: 125.6, winner: true },
    [NBA]: { valueText: "20.6 million (2026 NBA Finals average, U.S.)", valueNumber: 20.6, winner: false },
  },
  "average-regular-season-viewership-2026-": {
    [NFL]: { valueText: "18.7 million (2025 season)", valueNumber: 18.7 },
    [NBA]: { valueText: "1.78 million (2025-26)", valueNumber: 1.78 },
  },
  "average-tv-viewership-per-game": {
    [NFL]: { valueText: "18.7 million", valueNumber: 18.7 },
    [NBA]: { valueText: "1.78 million", valueNumber: 1.78 },
  },
  "yoy-viewership-growth-2026-": {
    [NFL]: { valueText: "+10% (2025 season)", valueNumber: 10 },
    [NBA]: { valueText: "+16% (2025-26)", valueNumber: 16 },
  },
  "media-rights-deal-value": {
    [NBA]: { valueText: "$76 billion over 11 years (2025-26 to 2035-36)", valueNumber: 76 },
  },
  "salary-cap-per-franchise-2026-": {
    [NFL]: { valueText: "$301.2 million", valueNumber: 301.2 },
    [NBA]: { valueText: "$164.961 million (2026-27)", valueNumber: 164.961 },
  },
  "average-franchise-valuation": {
    [NFL]: { valueText: "$9.5 billion (Forbes 2026)", valueNumber: 9.5, winner: true },
    [NBA]: { valueText: "About $6.1 billion (Forbes 2026)", valueNumber: 6.1, winner: false },
  },
  "international-revenue-percentage": {
    [NFL]: { valueText: "Small share of revenue", valueNumber: null, winner: false },
    [NBA]: { valueText: "Larger share of revenue", valueNumber: null, winner: true },
  },
  "highest-single-season-player-salary": {
    [NFL]: { valueText: "$63.1 million per year (Patrick Mahomes, 2026)", valueNumber: 63.1, winner: false },
    [NBA]: { valueText: "$62.5 million (Stephen Curry, 2026-27)", valueNumber: 62.5, winner: false },
  },
};

const SHARED_SOURCES: { claim: string; url: string }[] = [
  { claim: "NBA teams $13.7B (avg $456M) of ~$14.5B league revenue, 2025-26 (Sportico via Eurohoops)", url: SRC.nbaRevenue },
  { claim: "NBA made about $14.5B in 2025-26, teams $13.7B (Sportico via MarketScale)", url: SRC.nbaRevenueAlt },
  { claim: "Forbes NBA avg value $6.1B (2026), up 14%", url: SRC.forbesNba2026 },
  { claim: "Forbes NFL avg value $9.5B (2026), up 34%", url: SRC.forbesNfl2026 },
  { claim: "Patrick Mahomes $63.1M per year, top NFL contract for 2026", url: SRC.mahomes },
  { claim: "Stephen Curry $62.5M, top NBA salary in 2026-27", url: SRC.curry },
  { claim: "NBA $76B over 11 years, 2025-26 to 2035-36", url: SRC.nbaMediaDeal },
];

export const NFL_VS_NBA: Record<string, CompareContentOverride> = {
  "nfl-vs-nba-viewership": {
    checkedOn: FRESHNESS_2027_01_CHECK_DATE,
    shortAnswer:
      "The NFL generates about $23.5 billion in annual team revenue (2025) compared to the NBA's roughly $13.7 billion (2025-26), with the NFL drawing 18.7 million viewers per game in 2025 versus the NBA's 1.78 million in 2025-26, making football America's dominant professional sports league by viewership and revenue.",
    keyDifferences: {
      "Annual Revenue": {
        entityBValue: "About $13.7 billion (2025-26 team revenue)",
      },
      // No source for either price, and the revenue page stated different ones.
      "Average Ticket Price": {
        entityAValue: "Generally higher (larger stadiums, fewer games)",
        entityBValue: "Generally lower per game",
        winner: "tie",
      },
    },
    attributes: {
      // No source; patched rather than dropped so no lower stored row
      // (stadium utilization) moves up into the 25-row table.
      "median-player-salary": {
        "National Football League (NFL)": { valueText: "No verified figure", valueNumber: null, winner: false },
        "National Basketball Association (NBA)": { valueText: "No verified figure", valueNumber: null, winner: false },
      },
      ...SHARED_ATTRIBUTES,
      "annual-revenue": {
        [NFL]: { valueText: "About $23.5B (2025)", valueNumber: 23.5 },
        [NBA]: { valueText: "About $13.7B (2025-26)", valueNumber: 13.7 },
      },
      // Unit is "months" but the text is weeks; the stored numbers (17, 36) matched neither.
      "season-duration": {
        [NFL]: { valueText: "18 weeks", valueNumber: null },
        [NBA]: { valueText: "About 25 weeks", valueNumber: null },
      },
    },
    // No source, and the two shares cannot both be U.S. viewing shares.
    dropAttributeSlugs: ["u-s-viewership-market-share"],
    prosCons: {
      [NFL]: {
        "Teams generated about $23.5 billion in 2025, nearly double the NBA":
          "Teams generated about $23.5 billion in 2025, about 1.7 times the NBA's $13.7 billion in 2025-26",
        "Average ticket price of $389 reflects premium fan experience":
          "Higher ticket prices reflect a premium, scarce-game experience",
      },
      [NBA]: {
        "Average ticket price of $231 is more accessible to general audiences":
          "Lower average ticket prices make games more accessible",
        "Streaming-friendly format with fast-paced action averaging 2.5 hours per game":
          "Streaming-friendly format with fast-paced games that typically run a little over two hours",
        "Teams generated $12.25 billion in 2024-25, about half the NFL's revenue despite more games played":
          "Teams generated $13.7 billion in 2025-26, under 60% of the NFL's revenue despite more games played",
      },
    },
    faqAnswers: {
      "Do more people watch the NFL or NBA?":
        "The NFL draws about ten times the NBA's regular-season TV audience: 18.7 million viewers per game in 2025 versus 1.78 million for NBA national games in 2025-26. The NBA's 2026-27 opening month set a record at 2.62 million per game, and the NFL's 2026 season was running about 2% ahead of 2025 through Week 14.",
      "Is NFL more popular than NBA globally?":
        "Domestically, yes by a wide margin. Globally, it's more nuanced. The NBA has a significant international following, particularly in Africa, Asia, Europe, and Latin America, markets where American football has minimal penetration. NFL international games (nine in 2026, from London, Paris, Madrid and Munich to Mexico City, Rio de Janeiro and Melbourne) are growing its global footprint but the NBA has decades of head start in international development.",
    },
    expertAnalysisReplacements: {
      "For the 2024 NFL season, regular-season games averaged approximately 17.9 million viewers per game across all broadcast platforms":
        "For the 2025 NFL season, regular-season games averaged 18.7 million viewers per game across all broadcast platforms, the second-highest on record behind 1989",
      "The NFL accounted for 93 of the 100 most-watched broadcasts in the United States in 2024":
        "NFL games made up 89 of the 100 most-watched U.S. programs in 2025",
      "Super Bowl LVIII in February 2024 drew 123.4 million viewers across all platforms, breaking the previous US television viewership record.":
        "Super Bowl LX in February 2026 drew 125.6 million viewers across all platforms, second only to Super Bowl LIX's record 127.7 million.",
      "Fantasy football — played by an estimated 45 million Americans — creates":
        "Fantasy football, played by tens of millions of Americans, creates",
      "Sports betting (now legal in 38 states following the 2018 Supreme Court ruling)":
        "Sports betting (now legal in most U.S. states following the 2018 Supreme Court ruling)",
      "NBA regular-season games averaged approximately 1.5 million viewers per game in 2024-25, with the season-ending playoffs and Finals (averaging approximately 11-12 million per game) representing the league's peak.":
        "NBA national regular-season games averaged 1.78 million viewers in 2025-26, up 16% from 1.53 million in 2024-25, and the 2026 Finals averaged 20.6 million, the most since 1998.",
      "The 2024-25 regular season saw a 2% viewership decline — concerning to the league, though still within historical ranges. The NBA's 2025-26 broadcast transition (new deals with Amazon Prime Video, NBC, and ESPN) is expected to change viewership distribution substantially, with more games on streaming platforms that don't report Nielsen linear ratings the same way.":
        "The 2024-25 regular season dipped 2%, but the first season under the new Amazon Prime Video, NBC and ESPN deals reversed that, and the 2026-27 season opened with a record 2.62 million viewers per game through its first month.",
      " Global NBA League Pass subscriptions have grown annually since 2020.": "",
      "NFL broadcast advertising commands premium CPMs ($700,000+ per 30-second Super Bowl spot)":
        "NFL broadcast advertising commands premium prices (NBC sold some 30-second Super Bowl LX spots for $10 million or more)",
    },
    sources: [
      ...SHARED_SOURCES,
      { claim: "NFL 2025 season 18.7M per game, up 10%; record 19M set in 1989", url: SRC.nfl2025Season },
      { claim: "NFL 2026 season about 2% ahead of 2025 through Week 14 (per telecast window)", url: SRC.nflWeek14 },
      { claim: "89 of the 100 most-watched programs of 2025 were NFL games", url: SRC.top100 },
      { claim: "Super Bowl LIX holds the record at 127.7M; LX drew 125.6M", url: SRC.superBowlLixRecord },
      { claim: "NBA 2025-26 national games 1.78M, up 16%", url: SRC.nba2025_26Viewers },
      { claim: "NBA 2024-25 regular season 1.53M, down 2%", url: SRC.nba2024_25Viewers },
      { claim: "2026 NBA Finals 20.6M, most since 1998", url: SRC.nbaFinals2026 },
      { claim: "NBA 2026-27 first month 2.62M per game, a record", url: SRC.nbaFirstMonth },
      { claim: "NBC sold some Super Bowl LX 30-second spots for $10M or more", url: SRC.superBowlAds },
      { claim: "2026 NFL international games: nine games in seven countries", url: SRC.nflInternational },
    ],
    retiredClaims: [
      "$12.25 billion",
      "$12.25B",
      "$408M",
      "$408 million",
      "About $5.4 billion",
      "Dak Prescott",
      "Supermax",
      "67.88%",
      "$389",
      "$231",
      "through Week 9",
      "averaging 2.5 hours",
      "nearly double",
      "about half the NFL",
      "17.9 million",
      "93 of the 100",
      "Super Bowl LVIII",
      "123.4 million",
      "legal in 38 states",
      "45 million Americans",
      "approximately 1.5 million",
      "11-12 million",
      "League Pass subscriptions have grown",
      "$700,000+",
      "(London, Munich, Mexico City)",
    ],
  },

  "nfl-vs-nba-revenue": {
    checkedOn: FRESHNESS_2027_01_CHECK_DATE,
    // The stored meta description (shown in the WebPage structured data) still
    // said $18.6B vs $10.3B and 115M vs 13M championship viewers (Dec 24, 2026).
    metaDescription:
      "NFL vs NBA revenue: about $23.5B vs $13.7B in team revenue, 17 vs 82 games, and 125.6M Super Bowl viewers vs 20.6M for the NBA Finals. Which league earns more?",
    shortAnswer:
      "The NFL generates significantly higher total revenue (about $23.5B in 2025 vs $13.7B in 2025-26) and attracts far larger audiences (125.6M Super Bowl LX viewers vs 20.6M for the 2026 NBA Finals), while the NBA features more games per season (82 vs 17) and offers year-round engagement with international expansion.",
    keyDifferences: {
      "Annual League Revenue": {
        entityAValue: "About $23.5 billion (2025 team revenue)",
        entityBValue: "About $13.7 billion (2025-26 team revenue)",
      },
      // No source for either range, and the table stated different shares.
      "International Revenue Contribution": {
        entityAValue: "Small share of total revenue",
        entityBValue: "Larger share of total revenue",
      },
      // No current-season source for either duration.
      "Average Game Length": {
        entityAValue: "About 3 hours",
        entityBValue: "A little over 2 hours",
      },
      // 53 is the roster limit; game-day actives are fewer.
      "Roster Size": {
        entityAValue: "53-man roster",
      },
      // Includes the playoffs; the sister page gives regular-season weeks.
      "Season Duration": {
        entityAValue: "6 months with playoffs (Sept-Feb)",
        entityBValue: "9 months with playoffs (Oct-June)",
      },
    },
    attributes: {
      // No source; patched rather than dropped so no lower stored row
      // (unsourced ticket prices) moves up into the 25-row table.
      "stadium-capacity-utilization": {
        "National Football League (NFL)": { valueText: "No verified figure", valueNumber: null, winner: false },
        "National Basketball Association (NBA)": { valueText: "No verified figure", valueNumber: null, winner: false },
      },
      ...SHARED_ATTRIBUTES,
      "total-annual-league-revenue": {
        [NFL]: { valueText: "About $23.5 billion (2025 team revenue)", valueNumber: 23.5 },
        [NBA]: { valueText: "About $13.7 billion (2025-26 team revenue)", valueNumber: 13.7 },
      },
    },
    // No source for either row.
    dropAttributeSlugs: ["u-s-viewership-market-share", "median-player-salary"],
    prosCons: {
      [NFL]: {
        "Mobile gambling integration reaches $10 billion in annual sports betting volume":
          "Deep sports-betting and fantasy integration drives weekly engagement",
        "Injury-prone sport with average career length of 3.3 years affecting player longevity":
          "Injury-prone sport with short average careers affecting player longevity",
        "Lower international revenue (12-15%) compared to NBA due to regional sport status":
          "Smaller international revenue share than the NBA due to regional sport status",
      },
      [NBA]: {
        "International revenue represents 24-28% of total revenue with presence in 215 countries":
          "International revenue is a larger share of total revenue, with games broadcast in more than 200 countries and territories",
        "Average game duration of 2 hours 18 minutes enables more accessible broadcast scheduling":
          "Games running a little over two hours enable more accessible broadcast scheduling",
        "Player talent concentration: top 75 players represent 80% of total league value per 2024 analysis":
          "125 international players from 43 countries on 2026-27 opening-night rosters",
        "Team revenue of $12.25 billion (2024-25) trails the NFL by nearly half, limiting franchise valuations":
          "Team revenue of $13.7 billion (2025-26) trails the NFL's $23.5 billion by about 40%, limiting franchise valuations",
      },
    },
    faqAnswers: {
      "Does the NFL or NBA make more money?":
        "The NFL makes far more money than the NBA. NFL teams generated about $23.5 billion in 2025, versus about $13.7 billion for NBA teams in 2025-26, the first season of the NBA's new media deal. Sportico estimates total NBA revenue reached about $14.5 billion that season, still well behind the NFL.",
      "Is the NFL more expensive to watch than the NBA?":
        "Yes, the NFL is generally more expensive to watch than the NBA. NFL tickets generally cost more than NBA tickets. NFL Sunday Ticket costs $378 a season for YouTube TV subscribers in 2026 ($480 through YouTube Primetime Channels), while NBA League Pass prices vary by package and region. However, the NBA offers more games per season (82 vs 17), meaning cost-per-game is significantly lower in basketball. For casual fans seeking value, the NBA provides more content at a lower overall price point.",
    },
    expertAnalysisReplacements: {
      "The NFL generated approximately $23 billion in total revenue during the 2024-2025 season, compared to the NBA's $12 billion — nearly double, and that gap continues to widen with each new media rights cycle (Statista, 2026).":
        "NFL teams generated about $23.5 billion in revenue in the 2025 season, compared with about $13.7 billion for NBA teams in 2025-26, roughly 1.7 times as much.",
      "First, the NFL's new 11-year broadcast deal, valued at roughly $110 billion across Amazon, ESPN, Fox, CBS, and NBC, dwarfs the NBA's":
        "First, the NFL's 11-year broadcast deals (signed in 2021), worth roughly $110 billion across Amazon, ESPN, Fox, CBS, and NBC, dwarf the NBA's",
      "NFL stadiums averaged 67,000-plus fans per game while NBA arenas averaged around 18,000":
        "NFL stadiums draw several times more fans per game than NBA arenas",
      "with the league reporting over 2.5 billion social media followers across platforms, outpacing the NFL's approximately 1.2 billion (NBA Global, 2026)":
        "with the league's social media following far larger than the NFL's",
      "the average NFL franchise hit $6.1 billion in 2025, while the average NBA franchise crossed $4.5 billion":
        "the average NFL franchise hit $9.5 billion in Forbes' 2026 rankings, while the average NBA franchise reached $6.1 billion",
      "Super Bowl LVIX drew over 125 million U.S. viewers": "Super Bowl LX drew 125.6 million U.S. viewers",
      " (Nielsen Sports, 2026)": "",
    },
    sources: [
      ...SHARED_SOURCES,
      { claim: "NFL teams ~$23.5B revenue in 2025, up 6%", url: SRC.nflRevenue2025 },
      { claim: "NFL 11-year deals signed in 2021, worth about $111B", url: SRC.nflMediaDeals },
      { claim: "NFL Sunday Ticket 2026: $378 via YouTube TV, $480 via Primetime Channels", url: SRC.sundayTicket },
      { claim: "Super Bowl LX 125.6M (Nielsen final)", url: SRC.superBowlLx },
      { claim: "125 international players from 43 countries, 2026-27", url: SRC.nbaInternational },
    ],
    retiredClaims: [
      "$12.25 billion",
      "$12.25B",
      "$14.3 billion",
      "$408M",
      "$408 million",
      "About $5.4 billion",
      "Dak Prescott",
      "Supermax",
      "67.88%",
      "12-15%",
      "24-28%",
      "3 hours 11 minutes",
      "2 hours 18 minutes",
      "$10 billion in annual sports betting",
      "3.3 years",
      "215 countries",
      "top 75 players",
      "53 players (active)",
      "$151",
      "$94",
      "$349",
      "$99–$199",
      "approximately $23 billion",
      "NBA's $12 billion",
      "nearly double",
      "gap continues to widen",
      "(Statista, 2026)",
      "67,000-plus",
      "2.5 billion social media followers",
      "$6.1 billion in 2025",
      "crossed $4.5 billion",
      "LVIX",
      "(Nielsen Sports, 2026)",
      "trails the NFL by nearly half",
    ],
  },
};
