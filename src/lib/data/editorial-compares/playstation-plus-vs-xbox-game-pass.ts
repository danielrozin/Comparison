import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * PlayStation Plus vs Xbox Game Pass, rebuilt 27 December 2026 (daily build 8).
 * "xbox game pass game removals" and "xbox game pass january 2027" were rising on
 * Google Trends. The database page gave Ultimate at $359.88 a year (the old $29.99)
 * and three library sizes. Publish date kept from the live page.
 * Sources, read 26-27 December 2026:
 * - playstation.com/en-us/ps-plus (copy of 27 Oct 2026, after the 20 May 2026 rise):
 *   Essential $10.99 / $27.99 / $79.99, Extra $16.99 / $43.99 / $134.99, Premium $19.99 /
 *   $54.99 / $159.99 for 1, 3 and 12 months; online multiplayer on every tier; Game Catalog
 *   ("hundreds of games") on Extra and Premium; Classics and cloud streaming on Premium.
 * - xbox.com store pages: Essential $9.99 (50+ games, 5 hours cloud), Premium $14.99 (200+,
 *   10 hours, Xbox games within a year of launch, not Call of Duty), Ultimate $22.99 (day-one
 *   games, 15 hours cloud, EA Play, Ubisoft+ Classics, Fortnite Crew), PC Game Pass $13.99.
 * - xbox.com/en-US/xbox-game-pass: 50+ / 200+ / 500+ games, 300+ for PC.
 * - news.xbox.com, 21 April 2026: Ultimate down from $29.99 to $22.99, PC Game Pass from $16.49
 *   to $13.99; new Call of Duty games join Ultimate and PC Game Pass about a year after launch.
 * The reported 2027 Game Pass overhaul is a leak, not announced: left out.
 */

const PUBLISHED = "2026-03-31T22:55:52.902Z";
const UPDATED = "2026-12-27T00:00:00Z";

const PS_PLUS = "https://www.playstation.com/en-us/ps-plus/";
const GP_HUB = "https://www.xbox.com/en-US/xbox-game-pass";
const GP_ULTIMATE = "https://www.xbox.com/en-US/games/store/p/cfq7ttc0khs0";
const GP_PREMIUM = "https://www.xbox.com/en-US/games/store/p/CFQ7TTC0P85B";
const GP_ESSENTIAL = "https://www.xbox.com/en-US/games/store/xbox-live-gold/CFQ7TTC0K5DJ";
const GP_PC = "https://www.xbox.com/en-US/games/store/p/CFQ7TTC0KGQ8/0002";
const XBOX_WIRE = "https://news.xbox.com/en-us/2026/04/21/xbox-game-pass-update/";

const SHORT_ANSWER =
  "Your console decides it: PS Plus is for PlayStation and Game Pass is for Xbox and PC. If you're choosing, Game Pass Ultimate at $22.99 a month is the one with new Xbox games on day one, while PS Plus costs less if you pay for a year: $79.99 for Essential and $159.99 for Premium. Both include online multiplayer on every tier. US prices as of December 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- PS Plus: Essential $10.99, Extra $16.99, Premium $19.99 a month, or $79.99, $134.99 and $159.99 for 12 months.
- Game Pass: Essential $9.99, Premium $14.99, Ultimate $22.99 a month; PC Game Pass $13.99.
- Microsoft cut Ultimate from $29.99 to $22.99 a month on April 21, 2026.
- Only Game Pass Ultimate and PC Game Pass get new games on day one. New Call of Duty games now join about a year after launch.
- Online multiplayer comes with every tier of both.

## What each tier costs

| Tier | PlayStation Plus | Xbox Game Pass |
| --- | --- | --- |
| Entry | Essential $10.99 a month, $79.99 a year | Essential $9.99 a month |
| Middle | Extra $16.99 a month, $134.99 a year | Premium $14.99 a month |
| Top | Premium $19.99 a month, $159.99 a year | Ultimate $22.99 a month |
| PC | none | PC Game Pass $13.99 a month |

*Table: US prices from PlayStation and Xbox, December 2026.*

## What you get

- **Entry tiers** cover online multiplayer. Game Pass Essential adds 50+ games and 5 hours of cloud play a month.
- **Middle tiers** add a game library: PS Plus Extra's Game Catalog of hundreds of games, or Game Pass Premium's 200+, where Xbox-made games arrive within a year of launch.
- **Top tiers**: PS Plus Premium adds the Classics Catalog and cloud streaming. Game Pass Ultimate adds day-one games, 500+ games, 15 hours of cloud play, EA Play, Ubisoft+ Classics and Fortnite Crew.

## Call of Duty

Xbox said in April 2026 that new Call of Duty games no longer join Ultimate or PC Game Pass at launch. They arrive the following holiday season, about a year later. Call of Duty games already in the library stay.

## Which to pick

- **You own a PS5**: PS Plus. Essential for online play, Extra if you want a library of older games.
- **You own an Xbox or play on PC**: Game Pass. Ultimate if you buy new Xbox games at launch; Premium if waiting a year is fine.
- **Choosing a console**: see [PS5 vs Xbox Series X](/compare/ps5-vs-xbox-series-x) and the [PS5 or Xbox guide](/blog/ps5-or-xbox).`;

const BUILT = buildEditorialComparison({
  slug: "playstation-plus-vs-xbox-game-pass",
  title: "PlayStation Plus vs Xbox Game Pass",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Pick the service for the console you own. Between the two, Game Pass Ultimate is the stronger deal if you want new games on day one, at $22.99 a month since Microsoft's April 2026 cut. PS Plus is cheaper on a 12-month plan, from $79.99, and its Extra tier gives you a large back catalog.\n\nUS prices as of December 2026.",
  category: "entertainment",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: "playstation-plus",
      slug: "playstation-plus",
      name: "PlayStation Plus",
      shortDesc: "Sony's PlayStation subscription: Essential, Extra and Premium tiers (December 2026).",
      imageUrl: null,
      entityType: "service",
      position: 0,
      pros: [
        "12-month plans from $79.99",
        "Online multiplayer on every tier",
        "Classics Catalog and cloud streaming on Premium",
      ],
      cons: [
        "No new first-party games on day one",
        "Cloud streaming only on the top tier",
      ],
      bestFor: "PS5 owners who want online play and a back catalog",
    },
    {
      id: "xbox-game-pass",
      slug: "xbox-game-pass",
      name: "Xbox Game Pass",
      shortDesc: "Microsoft's subscription for Xbox and PC: Essential, Premium, Ultimate and PC Game Pass (December 2026).",
      imageUrl: null,
      entityType: "service",
      position: 1,
      pros: [
        "New games on day one with Ultimate and PC Game Pass",
        "Ultimate cut to $22.99 a month in April 2026",
        "EA Play, Ubisoft+ Classics and Fortnite Crew in Ultimate",
      ],
      cons: [
        "New Call of Duty games arrive about a year after launch",
        "Cloud play capped at 5, 10 or 15 hours a month",
      ],
      bestFor: "Xbox and PC players who buy new games at launch",
    },
  ],
  keyDifferences: [
    { label: "Entry tier", entityAValue: "Essential $10.99 a month", entityBValue: "Essential $9.99 a month", winner: "tie" },
    { label: "Top tier", entityAValue: "Premium $19.99 a month", entityBValue: "Ultimate $22.99 a month", winner: "tie" },
    { label: "12-month plans", entityAValue: "$79.99 to $159.99", entityBValue: "Not listed", winner: "tie" },
    { label: "New games on day one", entityAValue: "No", entityBValue: "Ultimate and PC Game Pass", winner: "tie" },
  ],
  attributes: [
    textAttr("entry", "Entry tier (monthly)", "Pricing", "playstation-plus", "xbox-game-pass", "Essential $10.99", "Essential $9.99"),
    textAttr("middle", "Middle tier (monthly)", "Pricing", "playstation-plus", "xbox-game-pass", "Extra $16.99", "Premium $14.99"),
    textAttr("top", "Top tier (monthly)", "Pricing", "playstation-plus", "xbox-game-pass", "Premium $19.99", "Ultimate $22.99"),
    textAttr("year", "12-month price", "Pricing", "playstation-plus", "xbox-game-pass", "$79.99 / $134.99 / $159.99", "Not listed"),
    textAttr("library", "Game library", "Games", "playstation-plus", "xbox-game-pass", "Hundreds of games on Extra and Premium", "50+, 200+ and 500+ by tier"),
    textAttr("dayone", "New games on day one", "Games", "playstation-plus", "xbox-game-pass", "No", "Ultimate and PC Game Pass"),
    textAttr("cloud", "Cloud play", "Features", "playstation-plus", "xbox-game-pass", "Premium only", "5, 10 or 15 hours a month by tier"),
    textAttr("online", "Online multiplayer", "Features", "playstation-plus", "xbox-game-pass", "Every tier", "Every console tier"),
  ],
  faqs: [
    {
      question: "How much do PS Plus and Game Pass cost?",
      answer:
        "PS Plus is $10.99, $16.99 or $19.99 a month for Essential, Extra and Premium, or $79.99, $134.99 and $159.99 for 12 months. Game Pass is $9.99 for Essential, $14.99 for Premium and $22.99 for Ultimate a month, and PC Game Pass is $13.99. US prices, December 2026.",
    },
    {
      question: "Did Game Pass Ultimate get cheaper?",
      answer:
        "Yes. On April 21, 2026 Microsoft cut Ultimate from $29.99 to $22.99 a month in the US, and PC Game Pass from $16.49 to $13.99.",
    },
    {
      question: "Is Call of Duty on Game Pass on day one?",
      answer:
        "Not any more. Xbox said in April 2026 that new Call of Duty games join Ultimate and PC Game Pass the holiday season after launch, about a year later. Ones already in the library stay.",
    },
    {
      question: "Do you need PS Plus or Game Pass to play online?",
      answer:
        "On console, yes. Every PS Plus tier includes online multiplayer, and so does every Xbox Game Pass tier for console.",
    },
    {
      question: "Which has more games?",
      answer:
        "Game Pass Ultimate lists 500+ games and Premium 200+. PlayStation describes the PS Plus Game Catalog on Extra and Premium as hundreds of games, with no exact count.",
    },
  ],
  relatedComparisons: [
    { slug: "steam-vs-xbox-game-pass", title: "Steam vs Xbox Game Pass", category: "entertainment" },
    { slug: "playstation-plus-vs-steam", title: "PlayStation Plus vs Steam", category: "entertainment" },
    { slug: "ps5-vs-xbox-series-x", title: "PS5 vs Xbox Series X", category: "technology" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "PS Plus for PS5 owners and 12-month savings; Game Pass Ultimate for day-one games on Xbox and PC.",
    keyFact: "Game Pass Ultimate is $22.99 a month since April 21, 2026; PS Plus 12-month plans start at $79.99.",
  },
  citationStats: {
    sourceCount: 7,
    dataPointCount: 30,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-27",
    sources: [
      { name: "PlayStation: PlayStation Plus", url: PS_PLUS },
      { name: "Xbox: Game Pass plans", url: GP_HUB },
      { name: "Xbox Store: Game Pass Ultimate", url: GP_ULTIMATE },
      { name: "Xbox Store: Game Pass Premium", url: GP_PREMIUM },
      { name: "Xbox Store: Game Pass Essential", url: GP_ESSENTIAL },
      { name: "Xbox Store: PC Game Pass", url: GP_PC },
      { name: "Xbox Wire: Game Pass Ultimate price update", url: XBOX_WIRE },
    ],
  },
  resources: [
    { type: "external", label: "PlayStation: PlayStation Plus", url: PS_PLUS, description: "Essential, Extra and Premium for 1, 3 and 12 months; what each tier includes." },
    { type: "external", label: "Xbox: Game Pass plans", url: GP_HUB, description: "Essential 50+, Premium 200+, Ultimate 500+ games; PC 300+; cloud hours by tier." },
    { type: "external", label: "Xbox Store: Game Pass Ultimate", url: GP_ULTIMATE, description: "$22.99 a month: day-one games, 15 hours cloud, EA Play, Ubisoft+ Classics, Fortnite Crew." },
    { type: "external", label: "Xbox Store: Game Pass Premium", url: GP_PREMIUM, description: "$14.99 a month: 200+ games, 10 hours cloud, Xbox games within a year of launch." },
    { type: "external", label: "Xbox Store: Game Pass Essential", url: GP_ESSENTIAL, description: "$9.99 a month: 50+ games, 5 hours cloud, online multiplayer." },
    { type: "external", label: "Xbox Store: PC Game Pass", url: GP_PC, description: "$13.99 a month: PC games on day one and EA Play." },
    { type: "external", label: "Xbox Wire: Game Pass Ultimate price update", url: XBOX_WIRE, description: "April 21, 2026: Ultimate $29.99 to $22.99, PC Game Pass $16.49 to $13.99; Call of Duty joins a year later." },
  ],
  metaTitle: "PS Plus vs Xbox Game Pass: Price and Games",
});

BUILT.metadata.metaDescription =
  "PS Plus vs Xbox Game Pass at December 2026 US prices: Ultimate $22.99 a month after April's cut, PS Plus from $79.99 a year. Tiers, games and day-one releases.";

export const PLAYSTATION_PLUS_VS_XBOX_GAME_PASS: EditorialComparison = BUILT;
