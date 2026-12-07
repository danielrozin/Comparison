/**
 * Publish: How to watch NBA games in the 2026-27 season without cable (Dec 2026).
 *
 * Hand-written, sourced article. Schedules and game counts come from NBA.com's
 * 2026-27 viewing guide (Aug 13, 2026) and local viewing options page
 * (Nov 24, 2026); prices from ESPN's support page (updated Nov 9, 2026),
 * Amazon, YouTube TV, and dated press coverage where the official page could
 * not be read. Checked on 2026-12-07. Sources are listed at the end.
 *
 * Run in CI against prod:
 *   gh workflow run publish-editorial.yml -f script=scripts/publish-how-to-watch-nba-games.ts
 *
 * Idempotent: saveBlogArticle upserts by slug.
 */

import { saveBlogArticle, type BlogArticle } from "../src/lib/services/blog-generator";

const content = `# How to Watch NBA Games in the 2026-27 Season Without Cable

*Checked on December 7, 2026. Prices and schedules change during the season, so confirm on each service before you subscribe. Sources are listed at the end.*

National NBA games in 2026-27 are split between three partners: **ESPN/ABC** (stream with **ESPN Unlimited**, $31.99/month), **NBC/Peacock** (stream with **Peacock Premium**, $12.99/month) and **Amazon Prime Video** (included with **Prime**, $14.99/month). Having all three costs about **$60 a month**. The cheapest setup is an antenna for free ABC and NBC games plus Peacock Premium and Prime, about **$28 a month**. Out-of-market games are on **NBA League Pass**. Your local team's games are usually on a local channel, DAZN, a Peacock add-on or the team's own streaming service.

## Who shows NBA games in 2026-27

This is the second season of the NBA's 11-year media deals. According to NBA.com, the league's national partners carry **246 regular-season games** between them: 80 on ABC/ESPN, 100 on NBC/Peacock and 66 on Prime Video.

| Broadcaster | Typical window | How to stream without cable | Monthly price |
|---|---|---|---|
| ESPN / ABC | Wednesday and Friday (ESPN); Saturday and Sunday (ESPN and ABC); Christmas Day | ESPN app with **ESPN Unlimited**; ABC games also free with an antenna | $31.99 (ESPN Unlimited) |
| NBC / Peacock / NBCSN | Monday (Peacock, some on NBC Sports Network); Tuesday (NBC and Peacock); Sunday nights from Jan. 24 (NBC and Peacock) | **Peacock Premium** or Premium Plus; NBC games also free with an antenna | $12.99 (Premium) / $19.99 (Premium Plus) |
| Amazon Prime Video | Friday, with Thursday games and Saturday afternoons added midseason; NBA Cup knockout rounds | Prime Video app with an **Amazon Prime** membership | $14.99 (Prime, or $139/year) |
| NBA League Pass | Out-of-market games not shown nationally | NBA App or NBA.com | $16.99 (League Pass) / $24.99 (Premium) |

Some of these windows start midseason, so a given week may not have a game on every night listed. NBA.com's schedule shows the broadcaster for each game.

## Watching national games

### ESPN and ABC: you need ESPN Unlimited, not ESPN Select

NBA.com says all ABC/ESPN games are available on ESPN's direct-to-consumer streaming service. ESPN sells two plans, and they are not the same:

- **ESPN Unlimited ($31.99/month or $319.99/year)** includes the live ESPN networks and ESPN on ABC. This is the plan that carries ESPN's NBA games.
- **ESPN Select ($13.99/month or $139.99/year)** is the former ESPN+ content only. Disney describes it as the plan "for fans who want ESPN+ content only", and it does not list ESPN, ESPN2 or ABC.

ESPN raised both prices on September 17, 2026 (they were $29.99 and $12.99). If you only care about games on **ABC**, an over-the-air antenna gets them free.

### NBC and Peacock: Premium is the minimum

NBC/Peacock has the biggest national package: 100 games. Peacock streams the Monday games, NBC and Peacock share Tuesday nights, and Sunday nights on NBC and Peacock run from January 24 to April 4 (except February 14 and 21).

Peacock's cheapest plan, **Select ($8.99/month), does not include live sports**, according to Peacock's help page. You need **Premium ($12.99/month)** or **Premium Plus ($19.99/month, no ads)**. Those prices took effect August 18, 2026.

Some Monday games also air on **NBC Sports Network (NBCSN)**, the cable channel NBCUniversal relaunched in November 2025. YouTube TV lists NBCSN in its channel lineup. If you stream through Peacock you don't need NBCSN.

### Amazon Prime Video

Prime Video has 66 games: Friday nights, with Thursday games and Saturday afternoons added midseason. It also has the **NBA Cup knockout rounds**: quarterfinals on December 4 and 5, semifinals on December 8 and/or 9, and the championship on **December 11** in Indianapolis. Prime costs **$14.99/month or $139/year**.

### Live TV services, if you want one app

If you'd rather have ESPN, ABC, NBC and NBCSN in one place, a live TV streaming service does that, but it costs more than the three apps combined. YouTube TV's own page lists the main plan at **$89.99/month** and a **Sports + News plan at $71.99/month** that includes ESPN, ABC, NBC and NBCSN (the same page's FAQ shows $64.99 for the Sports plan, and PCWorld listed the base plan at $83 on October 15, 2026, so check the price at signup). None of these include Prime Video's games. For a side-by-side, see [Fubo vs YouTube TV](/blog/fubotv-vs-youtube-tv) and [YouTube TV vs Hulu + Live TV](/compare/youtube-tv-vs-hulu-live). If you already pay for Hulu, our guide to [whether Hulu has live sports](/blog/does-hulu-have-live-sports-in-2026-nfl-nba-mlb-vs-espn-peacock) explains what it does and doesn't include.

## Local and out-of-market games

### NBA League Pass and blackouts

League Pass covers games that are **not** on a national platform and **not** in your local market. Prices reported from NBA.com's U.S. pricing page on October 12, 2026:

- **League Pass:** $16.99/month or $109.99/season (ads, one device)
- **League Pass Premium:** $24.99/month or $159.99/season (no ads, up to three devices)
- **Team Pass** (one team): $13.99/month

The two blackout rules that matter:

1. **National games are blacked out.** NBA.com says League Pass can't show games on ESPN, ABC, NBC, Peacock or Prime Video live; they become available **after 6:00 a.m. ET the next day**.
2. **Your local team is blacked out.** NBA support says U.S. blackouts include local team games, based on your device's location. You can enter your ZIP code on the League Pass page to see which teams are blacked out where you live. Game audio stays available during blackouts.

### Your local team: FanDuel Sports Network is gone

The biggest change this season is local TV. Main Street Sports Group, which ran the FanDuel Sports Network regional channels, shut down after the 2025-26 regular season, and the affected teams moved to new homes. NBA.com's local viewing list (November 24, 2026) shows the main options:

- **DAZN:** Cavaliers, Hornets, Pacers, Pistons, Magic, Grizzlies, Timberwolves and Spurs, plus the Nets (YES Network) and Knicks (MSG Network). Sports Media Watch puts DAZN's standard in-market plan at $20/month or $120/season.
- **Peacock add-ons:** Celtics (NBC Sports Boston), Warriors (NBC Sports Bay Area), 76ers (NBC Sports Philadelphia) and Kings (NBC Sports California). Sports Media Watch lists $14.95/month for the Celtics and Warriors, $17.95 for the Kings and $24.95 for the 76ers, on top of a Peacock plan.
- **Team-run services:** for example Bucks+, Thunder+, MavsTV+, ClipperVision, BlazerVision, Pelicans+ and Spectrum SportsNet+ (Lakers), several of them sold through the NBA App.
- **Free over-the-air games:** many former FanDuel teams now put games on local broadcast stations, such as the Cavaliers, Pacers, Grizzlies and Timberwolves (15 games each) and the Spurs (up to 22).
- **Prime Video:** Hawks local games stream on Prime Video, included with Prime.

## Three cheapest setups

All totals are monthly and use the prices above. Taxes and promotions aren't included.

**1. Budget national: about $27.98/month.** An antenna (one-time cost) for ABC and NBC games, plus Peacock Premium ($12.99) and Amazon Prime ($14.99). You get every Peacock and Prime Video game and the national games on ABC and NBC. You miss the games that air only on ESPN's cable channels.

**2. Every national game: about $59.97/month.** ESPN Unlimited ($31.99) + Peacock Premium ($12.99) + Amazon Prime ($14.99). This covers all three national partners, about 246 regular-season games, and is still cheaper than YouTube TV's main plan, which doesn't include Prime Video's games.

**3. Out-of-market fan: about $41.97 to $76.96/month.** Follow one out-of-market team with Team Pass ($13.99) + Peacock Premium ($12.99) + Prime ($14.99) = $41.97. Or get everything: League Pass ($16.99) + ESPN Unlimited ($31.99) + Peacock Premium ($12.99) + Prime ($14.99) = $76.96. Your local team's games still need the local option listed above.

Annual plans cut the cost. Prime is $139/year, ESPN Unlimited is $319.99/year and League Pass is $109.99 for the season.

## Playoffs

NBA.com's 2026-27 guide says:

- **Play-In Tournament:** all six games are exclusive to Prime Video.
- **First and second rounds:** ESPN/ABC will show games, and NBC/Peacock promises "comprehensive playoff coverage". The guide doesn't break down the early rounds further.
- **Conference Finals:** the 2027 Western Conference Finals are on ESPN/ABC and the 2027 Eastern Conference Finals are on Prime Video.
- **NBA Finals:** exclusive to ESPN/ABC.

If you only plan to watch the playoffs, you'll need all three services for full coverage, so you can sign up month by month in the spring rather than paying all season. For how NBA audiences compare with the NFL's, see [NFL vs NBA viewership](/compare/nfl-vs-nba-viewership).

## Frequently asked questions

### What is the cheapest way to watch NBA games without cable?

An antenna plus Peacock Premium and Amazon Prime, about $28 a month, gets you NBC, Peacock, Prime Video and ABC games. Add ESPN Unlimited ($31.99) to also get ESPN's games.

### Can I watch NBA games on ESPN Select?

No, you need ESPN Unlimited ($31.99/month) to stream ESPN and ABC's NBA games. Select is the former ESPN+ content and does not include the live ESPN networks or ABC.

### Does NBA League Pass include national games?

No, national games on ESPN, ABC, NBC, Peacock and Prime Video are blacked out live on League Pass. NBA.com says they become available after 6:00 a.m. ET the next day.

### Which Peacock plan do I need for NBA games?

Peacock Premium ($12.99/month) or Premium Plus ($19.99/month). Peacock's cheapest plan, Select, does not include live sports.

### Do I need Amazon Prime to watch NBA games on Prime Video?

Prime Video's NBA games come with an Amazon Prime membership, $14.99/month or $139/year. Amazon also sells Prime Video on its own, so check that it includes NBA games before choosing it.

### How do I watch my local NBA team now that FanDuel Sports Network shut down?

It depends on the team: most former FanDuel teams moved to DAZN, local broadcast stations or team-run apps. NBA.com's local viewing options page lists the channel and streaming service for all 30 teams.

## Sources

- [NBA.com: How to watch games in the 2026-27 season (Aug 13, 2026)](https://www.nba.com/news/how-to-watch-games-2026-27-season)
- [NBA.com: Local viewing options, 2026-27 (Nov 24, 2026)](https://www.nba.com/news/local-viewing-options)
- [NBA.com: League Pass pricing and blackout notice](https://www.nba.com/watch/pricing)
- [NBA.com: League Pass FAQs, 2026-27](https://www.nba.com/nba-league-pass-faqs)
- [NBA League Pass support: Blackout guide](https://support.watch.nba.com/hc/en-us/articles/115002481154)
- [American TV: NBA League Pass 2026-27 plans and prices (from NBA.com, Oct 12, 2026)](https://www.americantv.com/nba-league-pass-plans-prices.php)
- [ESPN support: ESPN Select and Unlimited prices (updated Nov 9, 2026)](https://support.espn.com/hc/en-us/articles/40375475974036)
- [Disney+: ESPN Unlimited explained (Jun 23, 2026)](https://www.disneyplus.com/explore/articles/espn-unlimited-explained)
- [Peacock help: Select tier](https://www.peacocktv.com/help/article/select-tier)
- [TechCrunch: Peacock raises prices across all plans (Aug 18, 2026)](https://techcrunch.com/2026/08/18/peacock-is-raising-prices-across-all-of-its-streaming-plans)
- [NBC Sports Pressbox: NBCUniversal launches new NBC Sports Network](https://www.nbcsports.com/pressbox/press-releases/nbcuniversal-to-launch-new-nbc-sports-network-next-monday-november-17)
- [Amazon: Prime membership cost](https://www.aboutamazon.com/news/retail/prime-membership-cost-benefits)
- [YouTube TV: Plans and channels](https://tv.youtube.com/welcome/)
- [PCWorld: NBA 2026-27 streaming guide (Oct 15, 2026)](https://pcworld.com/article/3260994/nba-2026-2027-streaming-guide-making-sense-of-total-chaos.html)
- [Sports Media Watch: NBA local broadcasts FAQ, 2026-27 (Oct 2026)](https://www.sportsmediawatch.com/2026/10/smw-faq-nba-broadcasts-2026-27/)
`;

const article: BlogArticle = {
  slug: "how-to-watch-nba-games",
  title: "How to Watch NBA Games in the 2026-27 Season Without Cable",
  excerpt:
    "National NBA games in 2026-27 are on ESPN/ABC (ESPN Unlimited, $31.99), NBC/Peacock (Premium, $12.99) and Prime Video (Prime, $14.99). Here's who airs which nights, how League Pass blackouts work, local options after FanDuel Sports Network, and three cheapest setups.",
  content,
  category: "sports",
  tags: ["nba", "streaming", "espn", "peacock", "prime video", "nba league pass", "cord cutting"],
  metaTitle: "How to Watch NBA Games Without Cable (2026-27 Guide)",
  metaDescription:
    "Where to stream NBA games in 2026-27: ESPN, Peacock and Prime Video prices, League Pass blackouts, local options and the cheapest setups. See the guide.",
  relatedComparisonSlugs: ["nfl-vs-nba-viewership", "youtube-tv-vs-hulu-live"],
  sourceQuery: "how to watch nba games",
  status: "published",
  publishedAt: new Date("2026-12-07T12:00:00Z"),
};

async function main() {
  console.log(`Publishing BlogArticle slug="${article.slug}"...`);
  const result = await saveBlogArticle(article, { source: "editorial" });
  if (!result) {
    console.error("FAIL: saveBlogArticle returned null (missing DATABASE_URL or dedup refusal).");
    process.exit(1);
  }
  console.log(`OK: id=${result.id}`);
  console.log(`Live URL (after ISR revalidate): https://www.aversusb.net/blog/${article.slug}`);
}

main().catch((err) => {
  console.error("Publish error:", err);
  process.exit(1);
});
