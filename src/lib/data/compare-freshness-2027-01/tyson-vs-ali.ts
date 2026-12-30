// Mike Tyson vs Muhammad Ali (checked Dec 24, 2026). Layered onto the Nov 2026
// round. The stored analysis still gave Tyson's record as 50-6 (it is 50-7 with
// 2 no contests since the 2024 Jake Paul bout, as the table and FAQs already
// say) and dated Ali's third title to a 1977 Shavers fight (it was the 1978
// Spinks rematch). Also fixes the end year of Tyson's defense streak, Ali's age
// in his last two fights, and an unsourced Ring ranking.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const CHECKED = "2026-12-24";

export const TYSON_VS_ALI: Record<string, CompareContentOverride> = {
  "mike-tyson-vs-muhammad-ali": {
    checkedOn: CHECKED,
    expertAnalysisReplacements: {
      "His 50\u20136 career includes 44 knockouts.":
        "He finished 50\u20137 with 2 no contests and 44 knockouts; the seventh loss came against Jake Paul in November 2024, at 58.",
      "and defeating Ernie Shavers in 1977.": "and beating Leon Spinks in their 1978 rematch.",
    },
    attributes: {
      "championship-defense-streak": {
        "Mike Tyson": { valueText: "9 consecutive (1987-1989)" },
      },
      "notable-comeback-at-advanced-age": {
        "Muhammad Ali": { valueText: "38 and 39 (1980-81 bouts vs Holmes, Berbick)" },
      },
      "ring-magazine-ratings-peak": {
        "Mike Tyson": { valueText: "14th greatest heavyweight (The Ring, 1998)" },
        "Muhammad Ali": { valueText: "1st greatest heavyweight (The Ring, 1998)" },
      },
    },
    sources: [
      {
        claim: "Tyson 50-7, 44 KOs, 2 no contests (Norris 1999, Golota 2000)",
        url: "https://www.espn.co.uk/boxing/story/_/id/39717002/mike-tyson-biography-boxing-record-fights-more",
      },
      {
        claim: "Ali won the heavyweight title a third time by beating Spinks, Sept 15, 1978",
        url: "https://www.history.com/this-day-in-history/september-15/ali-defeats-spinks-to-win-world-heavyweight-championship",
      },
      {
        claim: "The Ring 1998 heavyweight list: Ali first, Tyson 14th",
        url: "https://boxrec.com/wiki/index.php/Division-By-Division_-_The_Greatest_Fighters_of_All-Time",
      },
    ],
    retiredClaims: ["50\u20136 career", "50-6 career", "Ernie Shavers in 1977", "#2 greatest heavyweight"],
  },
};
