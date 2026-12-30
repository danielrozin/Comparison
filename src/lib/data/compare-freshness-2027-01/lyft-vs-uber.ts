// Uber vs Lyft (/compare/lyft-vs-uber), checked Dec 19, 2026.
//
// The page still quoted FY2024 revenue and said Lyft runs only in the US and
// Canada. Lyft closed its FREENOW purchase on July 31, 2025 and now runs rides
// and taxis in 11 countries. Revenue moves to FY2025, user and driver counts
// to Q3 2026, and Uber's reach to its FY2025 10-K. Rows with no source (market
// cap and global rank, which move daily; wait times, cost per mile, acceptance
// rate, testing miles, net margin) are dropped. US market share has no
// official figure from either company, so its cells say so.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";
import { FRESHNESS_2027_01_CHECK_DATE } from "./check-date";

const UBER = "Uber Technologies Inc.";
const LYFT = "Lyft Inc.";

const UBER_FY2025_RELEASE =
  "https://www.businesswire.com/news/home/20260204947622/en/Uber-Announces-Results-for-Fourth-Quarter-and-Full-Year-2025";
const UBER_FY2025_10K = "https://s23.q4cdn.com/407969754/files/doc_events/2026/May/04/2025-Annual-Report.pdf";
const UBER_Q3_2026_REMARKS =
  "https://s23.q4cdn.com/407969754/files/doc_earnings/2026/q3/transcript/Uber-Q3-26-Prepared-Remarks.pdf";
const UBER_ONE = "https://uber.com/us/en/u/uber-one/";
const UBER_RESERVE = "https://www.uber.com/ride/how-it-works/reserve/";
const LYFT_FY2025_BLOG = "https://www.lyft.com/blog/posts/lyft-reports-record-q4-and-full-year-2025-results";
const LYFT_FY2025_RELEASE = "https://www.businesswire.com/news/home/20260210470803/en";
const LYFT_Q3_2026_RELEASE =
  "https://www.sec.gov/Archives/edgar/data/0001759509/000162828026071043/lyft-20260930xpressrelease.htm";
const LYFT_FREENOW = "https://www.lyft.com/blog/posts/lyft-goes-global-freenow-acquisition-complete";
const LYFT_FY2025_10K =
  "https://d1io3yog0oux5.cloudfront.net/_2027c2069873875dd570b95b37295382/lyft/db/3723/35179/annual_report/Lyft+Annual+Report+2025.pdf";
const LYFT_PINK = "https://www.lyft.com/memberships/lyft-pink-monthly/faq";
const LYFT_DRIVER_PAY = "https://www.lyft.com/driver/pay";
const LEVEL5_SALE = "https://woven.toyota/en/news/20210720";
const LYFT_CEO_8K = "https://www.sec.gov/Archives/edgar/data/1759509/000119312523080628/d467235dex991.htm";
const JOBY_ELEVATE =
  "https://ir.jobyaviation.com/news-events/press-releases/detail/10/joby-aviation-welcomes-new-75m-investment-from-uber-as-it-acquires-uber-elevate-and-expands-partnership";
const LIME_JUMP = "https://www.li.me/en-ca/blog/new-financing-strengthens-lime-leadership";

const SHORT_ANSWER =
  "Uber reports 2025 revenue of $52.017 billion. Lyft reports 2025 revenue of $6.316 billion. Uber’s revenue is larger ($52.017 billion vs $6.316 billion). Uber offers rides and restaurant delivery in cities around the world. Lyft offers rides in the United States and Canada, and in Europe through FREENOW. Neither is named the winner.";

export const LYFT_VS_UBER: Record<string, CompareContentOverride> = {
  "lyft-vs-uber": {
    checkedOn: FRESHNESS_2027_01_CHECK_DATE,

    metaDescription:
      "Compare Uber (70+ countries, $52B 2025 revenue) vs Lyft (US, Canada and Europe via FREENOW, $6.3B). Driver pay, memberships and services in 2026.",
    shortAnswer: SHORT_ANSWER,
    quickAnswerTldr: SHORT_ANSWER,
    quickAnswerKeyFact:
      "Uber reports 2025 revenue of $52.017 billion. Lyft reports 2025 revenue of $6.316 billion. Neither is named the winner.",
    quickAnswerWinnerReason:
      "By metric only: Uber operates in 70+ countries and offers restaurant delivery; Lyft offers rides in North America and, through FREENOW, in Europe.",
    verdict:
      "Choose Uber if you prioritize global accessibility, diverse services beyond ridesharing (food delivery, freight), and consistent availability across countries. Choose Lyft if you value supporting a smaller competitor focused on North America (plus Europe via FREENOW), prefer a published cap on the platform's fee, or appreciate their focus on getting around (rides, taxis, bikes) rather than delivery and freight. Uber is objectively larger and more ubiquitous, but Lyft remains a competitive alternative in the US and Canada.",

    // Rating minimums vary by city and neither company publishes one figure.
    dropKeyDifferences: ["Average Driver Rating Requirements"],
    keyDifferences: {
      "Annual Revenue": {
        entityAValue: "$52.017 billion, FY2025",
        entityBValue: "$6.316 billion, FY2025",
        winner: "a",
      },
      "Global Market Presence": {
        entityAValue: "70+ countries",
        entityBValue: "11 countries: US, Canada and 9 in Europe (FREENOW)",
        winner: "a",
      },
      "US Rideshare Market Share": {
        entityAValue: "Larger share (no official figure)",
        entityBValue: "Smaller share (no official figure)",
        winner: "a",
      },
      "Revenue Diversification": {
        entityAValue: "Rides, Uber Eats delivery, Uber Freight",
        entityBValue: "Rides, taxi (FREENOW), bikes and scooters",
        winner: "a",
      },
      "Driver Commission Rate": {
        entityAValue: "Varies by trip; no published cap",
        entityBValue: "Capped at 30% of rider payments each month",
        winner: "b",
      },
      "Active Driver Base (Estimated)": {
        entityAValue: "10.8 million drivers and couriers (Q3 2026)",
        entityBValue: "No official figure",
        // No Lyft figure to compare against, so no winner.
        winner: undefined,
      },
    },

    // Market cap and global rank move daily; the rest have no source behind them.
    dropAttributeSlugs: [
      "market-capitalization-usd",
      "market-position",
      "net-profit-margin-2024-",
      "cost-per-mile-average-",
      "autonomous-testing-miles-completed",
      "average-wait-time-major-cities-",
      "average-pickup-time-major-markets-",
      "driver-acceptance-rate",
    ],
    attributes: {
      "annual-revenue": {
        [UBER]: { valueText: "$52.017 billion, FY2025", valueNumber: null, winner: true },
        [LYFT]: { valueText: "$6.316 billion, FY2025", valueNumber: null, winner: false },
      },
      "scorecard-geographic-coverage": {
        [UBER]: { valueText: "70+ countries", valueNumber: 70, winner: true },
        [LYFT]: { valueText: "11 countries: US, Canada and 9 in Europe (FREENOW)", valueNumber: 11, winner: false },
      },
      "us-rideshare-market-share": {
        [UBER]: { valueText: "Larger share (no official figure)", valueNumber: null, winner: true },
        [LYFT]: { valueText: "Smaller share (no official figure)", valueNumber: null, winner: false },
      },
      "scorecard-driver-commission": {
        [UBER]: { valueText: "Varies by trip; no published cap", valueNumber: null },
        [LYFT]: { valueText: "Capped at 30% of rider payments each month", valueNumber: null, winner: true },
      },
      "core-service-focus": {
        [LYFT]: { valueText: "Rideshare (primary); taxi in Europe (FREENOW); bikes and scooters" },
      },
      "driver-earning-potential-2026": {
        [LYFT]: { valueText: "Fee capped at 30% of rider payments" },
      },
      "cities-served": {
        [UBER]: { valueText: "15,000+ cities (Dec 2025)", valueNumber: 15000 },
      },
      "active-service-vehicles": {
        [UBER]: { valueText: "10.8 million drivers and couriers (Q3 2026)", valueNumber: 10800000 },
      },
      // Different metrics (Uber: monthly users of any Uber product; Lyft:
      // unique riders in the quarter), so no ratio is computed.
      "monthly-active-users": {
        [UBER]: { valueText: "215 million monthly platform consumers, rides or Eats (Q3 2026)", valueNumber: null, winner: true },
        [LYFT]: { valueText: "31.6 million active riders in the quarter (Q3 2026)", valueNumber: null, winner: false },
      },
      "market-share-in-china": {
        [UBER]: { valueText: "Exited China in 2016", valueNumber: null },
      },
      "available-service-categories": {
        [UBER]: { valueText: "3 reported segments: Mobility, Delivery, Freight", valueNumber: 3 },
      },
      "net-income-2024-": {
        [UBER]: { valueText: "$9.856 billion (GAAP, includes a one-time tax benefit)", valueNumber: 9.856 },
      },
    },

    entityText: {
      [LYFT]: {
        shortDesc:
          "US-based ride-hailing platform in North America and Europe (via FREENOW), with 31.6 million active riders in Q3 2026.",
        bestFor:
          "Riders in the US and Canada preferring a competitor to Uber, drivers seeking a capped platform fee, FREENOW users in Europe",
      },
    },
    prosCons: {
      [UBER]: {
        "Operating in 72 countries with 10+ million monthly active users globally":
          "Operating in 70+ countries with 215 million monthly active platform consumers (Q3 2026)",
        "71% US rideshare market dominance with 12+ million active riders monthly":
          "13.6 billion trips worldwide in 2025, up 20% from 2024",
        "Diversified $38.7B revenue across Uber Eats ($18B+), Uber Freight, and core rideshare":
          "Diversified $52.0B 2025 revenue across rides, Uber Eats delivery and Uber Freight",
        "Advanced AI-powered matching algorithm reducing average wait times to 3-4 minutes in major cities":
          "Wide vehicle choice and large driver supply in major cities",
        "Higher driver commission rates (25-30%) compared to Lyft, reducing driver earnings per ride":
          "No published cap on Uber's fee, unlike Lyft's 30% monthly cap",
      },
      [LYFT]: {
        "Competitive 29% US market share with 5+ million monthly active riders":
          "Record 31.6 million active riders in Q3 2026 and 51.3 million riders in 2025",
        "Approximately 25% platform commission rate benefiting driver take-home pay versus Uber":
          "Lyft's fee is capped at 30% of rider payments each month, with an adjustment paid if exceeded",
        "Driver satisfaction score 8.2/10 (higher than Uber's 7.8/10) due to transparent pricing and support":
          "Record 945.5 million rides in 2025, up 14% from 2024",
        "Strong brand loyalty in major US metros with consistent 4.8/10 app rating on iOS":
          "Strong brand loyalty in major US metros",
        "Limited to US and Canada only, offering no international expansion or global presence for travelers":
          "Smaller international footprint than Uber: North America plus FREENOW's European markets",
        "No revenue diversification beyond ridesharing, making platform vulnerable to market saturation and economic downturns":
          "No food delivery or freight business, so revenue depends mostly on rides",
      },
    },

    faqAnswers: {
      "Which is bigger, Uber or Lyft?":
        "Neither is named the winner. Uber reports 2025 revenue of $52.017 billion. Lyft reports 2025 revenue of $6.316 billion. Uber’s revenue is larger ($52.017 billion vs $6.316 billion). Uber offers rides and restaurant delivery in cities around the world. Lyft offers rides in the United States and Canada, and in Europe through FREENOW.",
      "Where do Uber and Lyft operate?":
        "Uber operates in over 70 countries and more than 15,000 cities. Lyft offers rides in the United States and Canada and, since buying FREENOW in 2025, in nine European countries, 11 countries in all.",
      "What services do Uber and Lyft offer?":
        "Uber offers rides and restaurant delivery through Uber Eats. Lyft offers rides, plus taxis in Europe through FREENOW and bikes and scooters in some cities.",
    },

    expertAnalysisReplacements: {
      "while Lyft is a strong US-only competitor": "while Lyft is a strong, mostly US-focused competitor",
      "Uber operates in approximately 70 countries and 10,000+ cities worldwide.":
        "Uber operates in over 70 countries and more than 15,000 cities worldwide.",
      "In the US, Uber holds approximately 70-75% of the US ride-hailing market by trips.":
        "In the US, Uber is the larger of the two by trips and bookings; neither company publishes a US market share figure.",
      "Uber Eats is the second-largest food delivery platform in the US (behind DoorDash)":
        "Uber Eats is a major US food delivery platform, competing mainly with DoorDash",
      "Uber One membership ($9.99/month or $96/year) bundles discounts on rides and Eats.":
        "Uber One membership ($9.99/month in the US) bundles delivery perks and 5% back on rides as Uber One credits.",
      "Uber's 2025 annual revenue was approximately $44 billion globally.":
        "Uber's 2025 annual revenue was $52.0 billion.",
      "Uber also offers Uber Reserve, which allows scheduled rides up to 30 days ahead.":
        "Uber also offers Uber Reserve, which allows scheduled rides up to 90 days ahead.",
      "Lyft operates exclusively in the US and Canada (approximately 650 cities).":
        "Lyft operates in the US and Canada and, since its July 2025 FREENOW acquisition, in nine European countries.",
      "It holds approximately 25-30% of the US ride-hailing market.": "Lyft is Uber's main US rival.",
      "Lyft's competitive positioning has shifted since 2023: the company sold its self-driving division to prioritize core profitability, and a new CEO (David Risher, former Amazon executive) implemented cost-cutting that made Lyft more price-competitive.":
        "Lyft's positioning has shifted since 2023: after selling its self-driving division in 2021, it named David Risher (a former Amazon executive) CEO in April 2023, and he cut costs to make Lyft more price-competitive.",
      "In 2023-2024, Lyft ran promotions positioning itself as consistently cheaper than Uber by 10-20% on standard rides, though price comparisons vary significantly by market and time of day.":
        "Prices vary significantly by market and time of day, so neither app is consistently cheaper.",
      "Lyft Pink membership ($9.99/month or $99/year) provides 15% off most rides and priority airport pickups.":
        "Lyft Pink membership ($9.99/month or $99/year) gives 5% off Standard, Extra Comfort and XL rides and free Priority Pickup upgrades when available.",
      ", but driver sentiment surveys continue to favor Lyft.": ".",
      "Rideshare Genius and similar tools automate price comparison between the two.":
        "Price comparison apps can automate this.",
    },

    sources: [
      { claim: "Uber 2025 revenue $52.017 billion; 13.6 billion trips in 2025", url: UBER_FY2025_RELEASE },
      { claim: "Uber 2024 GAAP net income $9.856 billion", url: UBER_FY2025_RELEASE },
      { claim: "Uber in over 70 countries and more than 15,000 cities (Dec 31, 2025)", url: UBER_FY2025_10K },
      {
        claim: "Uber 215 million monthly active platform consumers and 10.8 million drivers and couriers (Q3 2026)",
        url: UBER_Q3_2026_REMARKS,
      },
      { claim: "Uber One $9.99/month and 5% back on rides", url: UBER_ONE },
      { claim: "Uber Reserve books up to 90 days ahead", url: UBER_RESERVE },
      { claim: "Lyft 2025 revenue $6.316 billion", url: LYFT_FY2025_RELEASE },
      { claim: "Lyft 51.3 million riders and 945.5 million rides in 2025", url: LYFT_FY2025_BLOG },
      { claim: "Lyft 31.6 million active riders (Q3 2026)", url: LYFT_Q3_2026_RELEASE },
      {
        claim: "Lyft completed the FREENOW purchase July 31, 2025; 11 countries, nine of them in Europe",
        url: LYFT_FREENOW,
      },
      { claim: "Lyft bikes and scooters; Lyft reports no official US market share", url: LYFT_FY2025_10K },
      { claim: "Lyft Pink $9.99/month or $99/year, 5% off rides, Priority Pickup", url: LYFT_PINK },
      { claim: "Lyft's fee capped at 30% of rider payments each month", url: LYFT_DRIVER_PAY },
      { claim: "Lyft sold its self-driving division (Level 5) in July 2021", url: LEVEL5_SALE },
      { claim: "David Risher became Lyft CEO on April 17, 2023", url: LYFT_CEO_8K },
      { claim: "Uber Elevate sold to Joby Aviation (Dec 2020)", url: JOBY_ELEVATE },
      { claim: "JUMP operations acquired by Lime (May 2020)", url: LIME_JUMP },
    ],

    retiredClaims: [
      "$43.978 billion",
      "$5.786 billion",
      "2024 revenue",
      "US and Canada only",
      "US/Canada only",
      "Lyft offers rides in the United States and Canada.",
      "exclusively in the US and Canada",
      "US-only competitor",
      "North America-focused",
      "72 countries",
      "approximately 70 countries",
      "639 American cities",
      "37 million monthly active users",
      "~37 million",
      "131 million",
      "10+ million monthly active users",
      "12+ million active riders",
      "5+ million monthly active riders",
      "71% US",
      "29% US",
      "29% share",
      "70-75%",
      "25-30% of the US",
      "$38.7B",
      "$18B+",
      "approximately $44 billion",
      "$4.3 billion",
      "net income $1.5B",
      "$153.5B",
      "112th largest",
      "2,600+ ranked",
      "10,500+ cities",
      "10,000+ cities",
      "approximately 650 cities",
      "6+ million globally",
      "600,000-700,000",
      "4+ million driver partners",
      "25-30% platform fee",
      "Approximately 25% platform",
      "(25-30%)",
      "4.6+ stars",
      "8.2/10",
      "4.8/10",
      "3-4 minutes",
      "3-5 minutes",
      "4.2 minutes",
      "$1.25 - $2.50",
      "1.5+ million",
      "<1%",
      "4 major services",
      "Uber Jump",
      "Uber Elevate",
      "Rideshare only",
      "Food Delivery (Secondary)",
      "No revenue diversification",
      "high driver satisfaction",
      "driver sentiment surveys",
      "second-largest food delivery",
      "$96/year",
      "15% off",
      "priority airport pickups",
      "10-20%",
      "30 days ahead",
      "Rideshare Genius",
    ],
  },
};
