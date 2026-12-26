import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Chess.com vs Lichess, opened 26 December 2026.
 * Demand (Semrush US, 26 December 2026): lichess vs chess.com 1,300 (KD 21), chess.com vs lichess 480 (KD 19),
 * chess.com or lichess 110 (KD 16).
 * Sources, read 26 December 2026:
 * - chess.com/membership (US prices, monthly and yearly views): Gold $6.99 or $4.17 a month billed yearly,
 *   Platinum $10.99 or $6.67, Diamond $16.99 or $10, 7-day trial; Game Review unlimited from Platinum;
 *   Move Explanations and Advanced Stats on Diamond.
 * - support.chess.com 8562418: free accounts get 1 Game Review a day, 3 puzzles a day, one lesson a day after
 *   "New to Chess", one coach game a month, ads.
 * - support.chess.com 8566476: Glicko; first rating from the skill level chosen at sign-up.
 * - chess.com news, 27 February 2026: 250 million members.
 * - lichess.org/features: every feature free; 40 deep server analyses a day; unlimited puzzles, studies, insights.
 * - lichess.org/faq: Glicko-2, new accounts start at 1500, don't compare ratings with other organisations.
 * - lichess.org/patron and /about: non-profit association, donations, no ads, 5 million+ games a day.
 * winnerName null. RookMentor (ours) isn't scored here; it's in own-product-notes.ts with its ownership.
 */

const PUBLISHED = "2026-12-26T00:00:00Z";

const CC_PLANS = "https://www.chess.com/membership";
const CC_TIERS = "https://support.chess.com/en/articles/8562418-what-does-each-level-of-premium-membership-get-me";
const CC_RATINGS = "https://support.chess.com/en/articles/8566476";
const CC_MEMBERS = "https://www.chess.com/news/view/chesscom-reaches-250-million-members";
const LI_FEATURES = "https://lichess.org/features";
const LI_FAQ = "https://lichess.org/faq";
const LI_PATRON = "https://lichess.org/patron";
const LI_ABOUT = "https://lichess.org/about";

const SHORT_ANSWER =
  "Pick Lichess if you want everything for free: unlimited puzzles, studies and up to 40 deep game analyses a day, with no ads. Pick Chess.com if you want step-by-step lessons, 100+ bots and a coach that explains your moves, and you'll pay for them. Its free account has ads, 3 puzzles and 1 Game Review a day. You can play on both. Prices and limits as of December 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Playing games is free on both.
- Lichess has no paid tier. Donors get a badge, not extra features.
- Chess.com's paid plans cost $4.17, $6.67 or $10 a month billed yearly in the US, or $6.99, $10.99 and $16.99 month to month.
- If you mainly want unlimited game analysis, that's free on Lichess up to 40 games a day and starts at Platinum on Chess.com.
- The two rating numbers aren't comparable, so don't pick a site for its higher number.

## What you get for free

| | Chess.com free | Lichess |
| --- | --- | --- |
| Puzzles | 3 a day | Unlimited |
| Game analysis | 1 full Game Review a day | 40 deep analyses a day, plus an unlimited analysis board |
| Lessons | New to Chess course, then 1 a day | Basics lessons and unlimited studies |
| Bots or computer play | 20+ bots | Play against Stockfish |
| Stats across your games | Basic; Advanced Stats needs Diamond | Chess Insights, unlimited |
| Ads | Yes | None |

*Table: limits from each site's own help pages, December 2026.*

## What Chess.com's paid plans add

| Plan | Billed yearly | Month to month | What it unlocks |
| --- | --- | --- | --- |
| Gold | $4.17 a month | $6.99 | No ads, unlimited puzzles and lessons, all bots |
| Platinum | $6.67 a month | $10.99 | Gold plus unlimited Game Review |
| Diamond | $10 a month | $16.99 | Platinum plus an explanation for every move and Advanced Stats |

*Table: US prices, December 2026. Each plan starts with a 7-day trial that turns into a paid plan.*

Gold is easy to misread. It lifts the limits on puzzles and lessons, but unlimited Game Review only starts at Platinum.

## Which one helps you improve

Both have what you need to improve: opponents at your level, puzzles and an engine. The difference is how much is explained to you.

Lichess gives you the tools and leaves the thinking to you. The engine marks the mistake and shows a better move, and Learn From Your Mistakes lets you replay it. It doesn't tell you in words why the move was wrong.

Chess.com explains more. Its lessons follow a path from beginner upward, and on Diamond a coach comments on every move. If you're new and want to be told what to do next, that's worth more than extra puzzles.

## Why your rating is different on each site

Lichess starts every new account at 1500 and moves it fast in the first games. Chess.com starts you from the skill level you pick when you sign up. They also use different versions of the Glicko system and have different players. Lichess itself advises against comparing its ratings with other organisations.

So being 1500 on Lichess and lower on Chess.com doesn't mean you got worse. Track one site over time.

## Who should pick which

- **Pick Lichess if** you want free analysis, no ads, or you like working things out yourself.
- **Pick Chess.com's free account if** your friends play there and one review a day is enough.
- **Pay for Platinum if** you want Chess.com's Game Review on every game.
- **Pay for Diamond if** you want each move explained in words.
- **Use both if** you play on Chess.com and don't want to pay. You can export a game there and import it into Lichess to analyze it.`;

const BUILT = buildEditorialComparison({
  slug: "chess-com-vs-lichess",
  title: "Chess.com vs Lichess",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Lichess is the better free site. Puzzles, studies and game analysis cost nothing, and there are no ads.\n\nChess.com is the better guided site if you'll pay. Lessons and bots open up on Gold at $4.17 a month billed yearly, unlimited Game Review on Platinum at $6.67, and move-by-move explanations on Diamond at $10. US prices, December 2026.",
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: PUBLISHED,
  entities: [
    {
      id: "chess-com",
      slug: "chess-com",
      name: "Chess.com",
      shortDesc: "Chess site and app with 250 million members, a free account and three paid plans.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: [
        "Lessons that follow a path from beginner upward",
        "100+ bots on paid plans, 20+ on the free account",
        "Move-by-move explanations on Diamond",
      ],
      cons: [
        "Free account has ads, 3 puzzles and 1 Game Review a day",
        "Unlimited Game Review needs Platinum, not Gold",
        "Advanced Stats only on Diamond",
      ],
      bestFor: "Beginners who want guided lessons and will pay for them",
    },
    {
      id: "lichess",
      slug: "lichess",
      name: "Lichess",
      shortDesc: "Free, open-source chess site run by a non-profit on donations, with no ads.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: [
        "Every feature is free, with no ads",
        "Unlimited puzzles, studies and Chess Insights",
        "40 deep game analyses a day",
      ],
      cons: [
        "The engine doesn't explain mistakes in words",
        "Guided lessons cover only the basics",
        "Ratings can't be compared with Chess.com's",
      ],
      bestFor: "Players who want full analysis without paying",
    },
  ],
  keyDifferences: [
    { label: "Price", entityAValue: "Free, or $4.17 to $10 a month billed yearly", entityBValue: "Free; donations optional", winner: "tie" },
    { label: "Free puzzles", entityAValue: "3 a day", entityBValue: "Unlimited", winner: "tie" },
    { label: "Free game analysis", entityAValue: "1 Game Review a day", entityBValue: "40 deep analyses a day", winner: "tie" },
    { label: "Explains moves in words", entityAValue: "Yes, on every move with Diamond", entityBValue: "No", winner: "tie" },
    { label: "Ads", entityAValue: "On the free account", entityBValue: "None", winner: "tie" },
  ],
  attributes: [
    textAttr("price", "Price (US)", "Cost", "chess-com", "lichess", "Free; Gold $6.99, Platinum $10.99, Diamond $16.99 a month", "Free"),
    textAttr("yearly", "Price billed yearly (US)", "Cost", "chess-com", "lichess", "Gold $4.17, Platinum $6.67, Diamond $10 a month", "Free"),
    textAttr("ads", "Ads", "Cost", "chess-com", "lichess", "On the free account", "None"),
    textAttr("puzzles", "Puzzles without paying", "Practice", "chess-com", "lichess", "3 a day", "Unlimited"),
    textAttr("analysis", "Game analysis without paying", "Practice", "chess-com", "lichess", "1 Game Review a day", "40 deep analyses a day"),
    textAttr("lessons", "Lessons without paying", "Practice", "chess-com", "lichess", "New to Chess course, then 1 a day", "Basics lessons, unlimited studies"),
    textAttr("stats", "Stats across many games", "Practice", "chess-com", "lichess", "Advanced Stats on Diamond", "Chess Insights, free"),
    textAttr("start", "Starting rating", "Ratings", "chess-com", "lichess", "Set by the skill level you choose at sign-up", "1500"),
    textAttr("system", "Rating system", "Ratings", "chess-com", "lichess", "Glicko", "Glicko-2"),
    textAttr("owner", "Funding", "About", "chess-com", "lichess", "Paid plans and ads", "Donations to a non-profit"),
  ],
  faqs: [
    {
      question: "Is Lichess really free?",
      answer:
        "Yes. Every feature is free with no ads, including puzzles, studies and 40 deep game analyses a day. It's a non-profit that runs on donations, and donors get a badge on their profile but no extra features.",
    },
    {
      question: "Is Chess.com free?",
      answer:
        "You can play for free. The free account has ads and gives you 3 puzzles, 1 Game Review and 1 lesson a day after the New to Chess course. Paid plans run from $4.17 to $10 a month billed yearly in the US, as of December 2026.",
    },
    {
      question: "Is Lichess or Chess.com better for beginners?",
      answer:
        "Chess.com, if you want lessons that tell you what to learn next and you're fine paying for more than one a day. Lichess, if you'd rather learn by playing, solving puzzles and checking your games for free.",
    },
    {
      question: "Why is my Lichess rating higher than my Chess.com rating?",
      answer:
        "The two sites start new players differently and rate them against different people. Lichess starts everyone at 1500, and Chess.com starts from the skill level you choose. The numbers aren't on the same scale.",
    },
    {
      question: "Which Chess.com plan has unlimited Game Review?",
      answer:
        "Platinum and Diamond. Gold removes ads and opens unlimited puzzles and lessons, but it doesn't include unlimited Game Review.",
    },
    {
      question: "Can I use both Chess.com and Lichess?",
      answer:
        "Yes. A common setup is to play on Chess.com and import the games into Lichess for free engine analysis. Accounts and ratings stay separate.",
    },
  ],
  relatedComparisons: [],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Lichess for free analysis and no ads; Chess.com for guided lessons if you'll pay.",
    keyFact: "Free game analysis: 40 a day on Lichess, 1 Game Review a day on Chess.com.",
  },
  citationStats: {
    sourceCount: 8,
    dataPointCount: 20,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-26",
    sources: [
      { name: "Chess.com: membership plans and US prices", url: CC_PLANS },
      { name: "Chess.com Help: what each membership level includes", url: CC_TIERS },
      { name: "Chess.com Help: ratings", url: CC_RATINGS },
      { name: "Chess.com: 250 million members", url: CC_MEMBERS },
      { name: "Lichess: features", url: LI_FEATURES },
      { name: "Lichess: FAQ, ratings", url: LI_FAQ },
      { name: "Lichess: become a Patron", url: LI_PATRON },
      { name: "Lichess: about", url: LI_ABOUT },
    ],
  },
  resources: [
    { type: "external", label: "Chess.com: membership plans and US prices", url: CC_PLANS, description: "Gold, Platinum and Diamond, monthly and yearly, with the 7-day trial." },
    { type: "external", label: "Chess.com Help: what each membership level includes", url: CC_TIERS, description: "Daily limits on the free account and what each paid plan unlocks." },
    { type: "external", label: "Chess.com Help: ratings", url: CC_RATINGS, description: "How a first rating is set and why it moves a lot in early games." },
    { type: "external", label: "Chess.com: 250 million members", url: CC_MEMBERS, description: "Member count announced February 27, 2026." },
    { type: "external", label: "Lichess: features", url: LI_FEATURES, description: "Every feature and limit, the same for free and Patron accounts." },
    { type: "external", label: "Lichess: FAQ, ratings", url: LI_FAQ, description: "Glicko-2, the 1500 start and why not to compare ratings between sites." },
    { type: "external", label: "Lichess: become a Patron", url: LI_PATRON, description: "Non-profit status, and what donors get." },
    { type: "external", label: "Lichess: about", url: LI_ABOUT, description: "Open source, no ads, more than five million games a day." },
  ],
  metaTitle: "Chess.com vs Lichess: Which to Use",
});

BUILT.metadata.metaDescription =
  "Chess.com vs Lichess in December 2026: free limits, plan prices from $4.17 a month, game analysis, lessons and why your rating differs on each site.";

export const CHESS_COM_VS_LICHESS: EditorialComparison = BUILT;
