/**
 * Repo override for /blog/does-hulu-have-live-sports (refresh, 26 December 2026).
 * The URL stays; the repo copy replaces the DB row, which had last season's prices and no sources:
 * Hulu + Live TV $89.99/$99.99/$88.99, YouTube TV $72.99, Hulu $7.99 to $17.99.
 *
 * Read on 26 December 2026 (US prices, before tax):
 * - help.hulu.com "How much does Hulu cost": every plan, bundle and add-on price.
 * - help.hulu.com sports add-on: seven channels, $9.99, needs a Live TV plan.
 * - hulu.com/live-sports and disneyplus.com/welcome/hulu-live-tv: channels, 3-day trial, two
 *   screens, unlimited DVR for nine months, leagues, blackouts. NBA TV isn't on the list.
 * - hulu.com/guides/stream-nfl-games (15 Dec 2026): NFL channels and Monday games.
 * - support.espn.com: ESPN Select and Unlimited content plays in the Hulu app.
 * - disneyplus.com: ESPN Select against ESPN Unlimited; Super Bowl LXI on 14 Feb 2027, ABC and
 *   ESPN, open to all Disney+ subscribers and on Hulu + Live TV.
 * - tv.youtube.com: YouTube TV price, streams, Sunday Ticket (read 25 December 2026).
 * Not said: whether a Hulu-only plan streams the Super Bowl. Disney's pages don't answer it.
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const HULU_LIVE_SPORTS_BLOG_SLUG = "does-hulu-have-live-sports";

/** Original DB publish date is preserved; only updatedAt moves. */
const PUBLISHED_AT = "2026-07-09T22:41:44.566Z";
const UPDATED_AT = "2026-12-26T00:00:00Z";

const HULU_PRICE = "https://help.hulu.com/article/hulu-how-much-does-hulu-cost";
const HULU_SPORTS = "https://www.hulu.com/live-sports";
const HULU_PLANS = "https://www.disneyplus.com/welcome/hulu-live-tv";
const HULU_NFL = "https://hulu.com/guides/stream-nfl-games";
const HULU_ADDON = "https://help.hulu.com/article/hulu-sports-addon";
const ESPN_BUNDLE = "https://support.espn.com/hc/en-us/articles/13625304066836-Disney-Bundle";
const ESPN_PLANS = "https://www.disneyplus.com/explore/articles/espn-unlimited-explained";
const SUPER_BOWL = "https://www.disneyplus.com/explore/articles/how-to-watch-the-super-bowl-2027";
const YTTV_PLANS = "https://tv.youtube.com/learn/explore-plans/";

export const HULU_LIVE_SPORTS_FAQS: { question: string; answer: string }[] = [
  {
    question: "Does basic Hulu have live sports?",
    answer:
      "No. The $12.49 plan and the ad-free $21.49 plan are for shows and movies. For live sports you need Hulu + Live TV at $99.99 a month, or a bundle that adds ESPN.",
  },
  {
    question: "Can I watch NFL games on Hulu?",
    answer:
      "Yes, with Hulu + Live TV. It has ABC, CBS, FOX, NBC, ESPN and NFL Network, which covers local Sunday games, Sunday night and Monday night. NFL RedZone is in the $9.99 Sports Add-on.",
  },
  {
    question: "Can I watch the Super Bowl on Hulu?",
    answer:
      "Yes, with Hulu + Live TV. Super Bowl LXI is on February 14, 2027 on ABC and ESPN, and both are in the plan. Disney also says every Disney+ subscriber can stream the game in Disney+.",
  },
  {
    question: "Does Hulu have NBA games?",
    answer:
      "Hulu + Live TV has the ABC, ESPN and NBC games. It doesn't list NBA TV, and games that are only on Prime Video or Peacock aren't included.",
  },
  {
    question: "Is ESPN Select the same as ESPN on Hulu?",
    answer:
      "No. ESPN Select, the old ESPN+, streams its own live events and replays. The ESPN channel itself comes with Hulu + Live TV or with a bundle that has ESPN Unlimited.",
  },
  {
    question: "Does Hulu have a free trial for live sports?",
    answer:
      "Hulu + Live TV lists a 3-day free trial in December 2026. After that it's $99.99 a month with ads.",
  },
];

const FAQ_SECTION = HULU_LIVE_SPORTS_FAQS.map((faq) => `### ${faq.question}\n\n${faq.answer}`).join("\n\n");

const CONTENT = `**Updated Dec 2026.** Yes, Hulu has live sports, but not on its standard plans. You need **Hulu + Live TV, $99.99 a month**, which includes ABC, CBS, FOX, NBC, ESPN and NFL Network. If you mostly want ESPN, the Disney+, Hulu and ESPN Unlimited bundle is $35.99 a month.

## Which Hulu plan has live sports?

| Plan | Price a month | Live sports you get |
| --- | --- | --- |
| Hulu, with ads | $12.49 | None |
| Hulu Premium, no ads | $21.49 | None |
| Disney+, Hulu and ESPN Select | $21.99 | ESPN Select's own events, such as NHL and LALIGA games |
| Disney+, Hulu and ESPN Unlimited | $35.99 | ESPN's channels live, plus ESPN Select |
| Hulu + Live TV | $99.99 | 100+ channels, including every one listed in the next section |
| Hulu + Live TV, Premium | $109.99 | The same channels, with no ads on Hulu and Disney+ shows |

*Table: US prices for new customers, before tax, December 2026.*

The first bundle isn't a way to get the ESPN channel. ESPN Select is the old ESPN+: its own live events, replays and films. ESPN Unlimited adds ESPN, ESPN2, SEC Network, ACC Network and the rest of ESPN's channels.

## What sports channels does Hulu + Live TV have?

- **National channels:** ABC, CBS, FOX and NBC in most areas.
- **ESPN:** ESPN, ESPN2 and ESPNU.
- **Football:** NFL Network.
- **College sports:** ACC Network, Big Ten Network, SEC Network and CBS Sports Network.
- **More sports:** FS1, FS2, TNT, MLB Network and Golf Channel.

Hulu says regional sports are available in many cities. Which ones you get depends on your ZIP code, and blackouts still apply, so enter your ZIP code before you pay.

**What's missing:** NBA TV and NFL Sunday Ticket.

## Which sports can you watch?

| Sport | On Hulu + Live TV | Not included |
| --- | --- | --- |
| NFL | ABC, CBS, FOX, NBC, ESPN, NFL Network | Sunday Ticket; games only on Prime Video, Peacock or another streaming service |
| NBA | ABC, ESPN, NBC | NBA TV; games only on Prime Video or Peacock |
| College football and basketball | ABC, CBS, FOX, NBC, ESPN, conference channels | Games only on Peacock |
| MLB | MLB Network, national channels, some regional sports | Out-of-market games |
| Golf | Golf Channel, national channels | n/a |

*Table: channels on Hulu + Live TV, December 2026.*

For every way to watch basketball, see [how to watch NBA games](/blog/how-to-watch-nba-games).

## Can you watch the Super Bowl on Hulu?

Yes, with Hulu + Live TV. Super Bowl LXI is on **Sunday, February 14, 2027**, on ABC and ESPN.

There's a cheaper way this season. Disney says all Disney+ subscribers can stream the game in Disney+, so the $12.99 Disney+ and Hulu bundle covers it. Our [Disney+ vs Hulu comparison](/compare/disney-plus-vs-hulu) goes through that bundle.

## What does the Sports Add-on include?

It costs **$9.99 a month** on top of a Live TV plan. You get seven channels: NFL RedZone, FanDuel Racing, Outdoor Channel, RACER, Sportsman Channel, Strike Zone and Tennis Channel. It's worth it mainly for RedZone or tennis. You can't add it to standard Hulu.

## Recording and screens

Hulu + Live TV includes unlimited recording and keeps games for up to nine months. Two screens can play at once. The Unlimited Screens add-on is $9.99 a month.

You can watch in the Hulu app. Since December 1, 2026, live channels and recordings also play in the Disney+ app.

## Hulu + Live TV or YouTube TV for sports?

YouTube TV is $89.99 a month, $10 less. It has NBA TV, three screens at once and the option to add NFL Sunday Ticket. Hulu + Live TV includes Disney+, Hulu and ESPN Select in its price. If you'd pay for those anyway, Hulu is the better deal. If you only want games, YouTube TV is.

See the full [YouTube TV vs Hulu + Live TV comparison](/compare/youtube-tv-vs-hulu-live), or [Peacock vs Hulu](/compare/hulu-vs-peacock) if $12.99 for NBC's games would be enough.

## Frequently asked questions

${FAQ_SECTION}

## Sources

- [Hulu Help Center: what Hulu costs](${HULU_PRICE})
- [Hulu: live sports channels](${HULU_SPORTS})
- [Disney+: Hulu + Live TV plans](${HULU_PLANS})
- [Hulu: NFL games, December 2026](${HULU_NFL})
- [Hulu Help Center: Sports Add-on](${HULU_ADDON})
- [ESPN Support: Disney bundles](${ESPN_BUNDLE})
- [Disney+: ESPN Select and ESPN Unlimited](${ESPN_PLANS})
- [Disney+: how to watch the 2027 Super Bowl](${SUPER_BOWL})
- [YouTube TV: plans, prices and channels](${YTTV_PLANS})
`;

export const HULU_LIVE_SPORTS_ARTICLE: BlogArticle = {
  id: "blog-hulu-live-sports",
  slug: HULU_LIVE_SPORTS_BLOG_SLUG,
  title: "Does Hulu Have Live Sports? Plans, Channels and Prices",
  excerpt:
    "Yes, with Hulu + Live TV at $99.99 a month. Standard Hulu has none. See the channels, which games are missing, and how to watch the 2027 Super Bowl.",
  content: CONTENT,
  category: "entertainment",
  tags: ["hulu", "live sports", "streaming", "live tv", "espn"],
  metaTitle: "Does Hulu Have Live Sports? Plans and Prices",
  metaDescription:
    "Standard Hulu has no live sports. Hulu + Live TV is $99.99 a month with ESPN, ABC, CBS, FOX, NBC and NFL Network. See channels, add-ons and cheaper ways.",
  relatedComparisonSlugs: ["youtube-tv-vs-hulu-live", "hulu-vs-peacock", "disney-plus-vs-hulu"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: UPDATED_AT,
  viewCount: 0,
};
