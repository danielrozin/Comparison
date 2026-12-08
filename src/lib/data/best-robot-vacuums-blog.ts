/**
 * Repo override for /blog/best-robot-vacuums-2026-roomba-vs-roborock-vs-dyson-compared.
 * The URL stays; this copy replaces the DB row.
 *
 * Checked on 8 December 2026 against official pages only:
 * - irobot.com (US): Roomba line-up page and Roomba Max 875 Combo product page
 *   (prices, ClearView Pro dual-line LiDAR, 300-object avoidance, 60-day home
 *   trial); iRobot Protect FAQ (one-year limited manufacturer's warranty).
 * - iRobot press releases (media.irobot.com): 14 Dec 2025 strategic
 *   transaction / pre-packaged chapter 11; 23 Jan 2026 completion with Picea.
 * - us.roborock.com product data: Saros 20, Saros Z70, Q7 L5 (prices, Pa,
 *   AdaptiLift Chassis 3.0, five-axis arm, 7.98 cm height).
 * - dyson.com (US): robot vacuum category, Spot+Scrub Ai and R3 Nurovi
 *   Spot+Scrub UV product pages (prices, 30,000 Pa); V12 sits under cordless.
 * - Hyundai Corporation (hyundaicorp.com, June 2025) on the Hyundai brand
 *   licensing/OEM business for electronics and home appliances; HYUNDAI home
 *   appliance catalog site listing a Robot Vacuum category.
 *
 * Corrected vs the old post: the Dyson V12 Detect Slim is a cordless stick
 * vacuum, not a robot (Dyson's robots are the R1 Nurovi Dry, Spot+Scrub Ai
 * and R3 Nurovi Spot+Scrub UV); the Roomba j7 and Saros 10 are no longer the
 * current flagships (Roomba Max 875 Combo, Saros 20 / Z70); all prices
 * replaced with official-store prices dated Dec 8, 2026; added iRobot's
 * chapter 11 and Picea ownership.
 *
 * Removed because no official source supports them: the 5,300 Pa / 22,000 Pa
 * / 150 AW figures, the 1/3/5-year warranty row, "testing shows" coverage
 * claims, "unmatched" smart-home and "dominates carpet" claims, pet-hair
 * ratings, the TP-Link Tapo budget pick, and the
 * /compare/roomba-j7-vs-roborock-saros-10 link (404). No specific
 * Hyundai-branded model is named because no official US listing was found.
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const BEST_ROBOT_VACUUMS_BLOG_SLUG = "best-robot-vacuums-2026-roomba-vs-roborock-vs-dyson-compared";

/** Original DB publish date is preserved; only updatedAt moves. */
const PUBLISHED_AT = "2026-03-27T15:09:17.560Z";
const UPDATED_AT = "2026-12-08T00:00:00Z";

const IROBOT_ROOMBA = "https://www.irobot.com/en_US/roomba.html";
const IROBOT_MAX_875 =
  "https://www.irobot.com/en_US/roomba-max-875-combo-robot-plus-autowash-dock/Z185020.html";
const IROBOT_PROTECT = "https://irobot.com/en_US/legal/protection-plan/protect-faqs.html";
const IROBOT_PR_DEC_2025 =
  "https://media.irobot.com/2025-12-14-iRobot-Announces-Strategic-Transaction-to-Drive-Long-Term-Growth-Plan";
const IROBOT_PR_JAN_2026 =
  "https://media.irobot.com/2026-01-23-iRobot-Completes-Court-Supervised-Transaction-with-Picea,-Enabling-the-Next-Chapter-of-Growth";
const ROBOROCK_US = "https://us.roborock.com/collections/robot-vacuums";
const ROBOROCK_SAROS_20 = "https://us.roborock.com/products/roborock-saros-20";
const ROBOROCK_SAROS_Z70 = "https://us.roborock.com/products/roborock-saros-z70";
const DYSON_ROBOTS = "https://www.dyson.com/vacuum-cleaners/robot";
const DYSON_SPOT_SCRUB = "https://www.dyson.com/vacuum-cleaners/robot/spot-scrub-ai/black";
const DYSON_R3 = "https://www.dyson.com/vacuum-cleaners/robot/r3-nurovi-spot-scrub-uv/light-grey";
const DYSON_V12 = "https://www.dyson.com/vacuum-cleaners/cordless/v12";
const HYUNDAI_CORP =
  "https://www.hyundaicorp.com/en/hyundai-corporation-eyes-manufacturing-using-hyundai-tv-as-a-stepping-stone/";
const HYUNDAI_ROBOT_CATALOG = "https://hyundaihometech.com/robot_vacuum/";

export const BEST_ROBOT_VACUUMS_FAQS = [
  {
    question: "Is a Hyundai robot vacuum better than a Roomba?",
    answer:
      "There is no single Hyundai robot vacuum to compare. Hyundai-branded appliances are made by manufacturers that license the Hyundai name from Hyundai Corporation, not by the Hyundai car company, so specs, app and warranty depend on the seller. Compare the listed navigation, dock, warranty and US support against a Roomba of the same price.",
  },
  {
    question: "Is Roborock better than Roomba?",
    answer:
      "It depends on what you need. As of December 8, 2026, Roborock's US store lists higher maker-stated suction (36,000 Pa on the Saros 20) and more models, while iRobot sells Roombas with a 60-day home trial on irobot.com and a one-year limited warranty. Suction figures are the makers' own claims, not independent tests.",
  },
  {
    question: "Does Dyson make a robot vacuum?",
    answer:
      "Yes. In the US, Dyson sells the R1 Nurovi Dry, the Spot+Scrub Ai and the R3 Nurovi Spot+Scrub UV. The Dyson V12 Detect is a cordless stick vacuum, not a robot.",
  },
  {
    question: "Is iRobot going out of business?",
    answer:
      "No. iRobot filed a pre-packaged chapter 11 case on December 14, 2025, and on January 23, 2026 completed its sale to Picea, its main contract manufacturer. It is now privately held, keeps its Bedford, Massachusetts headquarters and still sells Roombas.",
  },
  {
    question: "Who owns Roomba now?",
    answer:
      "Picea (Shenzhen PICEA Robotics and Santrum Hong Kong) owns 100% of iRobot since January 23, 2026. iRobot set up a separate US subsidiary, iRobot Safe, with a board of US citizens to protect US customer data.",
  },
  {
    question: "How much does a good robot vacuum cost in 2026?",
    answer:
      "On the makers' US stores on December 8, 2026, prices ran from $199.99 (Roborock Q7 L5) and $249.99 (Roomba 105 Vac with AutoEmpty dock, on sale) to $1,199.99 for the Roomba Max 875 Combo and Dyson R3 Nurovi Spot+Scrub UV. Prices change often during sales.",
  },
];

const FAQ_MD = BEST_ROBOT_VACUUMS_FAQS.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n");

const CONTENT = `**Updated Dec 2026.** There is no single best robot vacuum: Roborock lists the highest maker-stated suction and the widest range, Roomba pairs LiDAR navigation with a 60-day home trial at irobot.com, and Dyson now sells three true robot vacuums (the V12 is a stick vacuum, not a robot). If you searched "Hyundai vs Roomba": Hyundai-branded robot vacuums are made by companies that license the Hyundai name, not by the Hyundai car company, so compare each model's own specs and warranty against a Roomba at the same price.

| Brand | Model | Price on official US store (Dec 8, 2026) | What the maker lists |
| --- | --- | --- | --- |
| iRobot | Roomba Max 875 Combo + AutoWash dock | $1,199.99 | Dual-line LiDAR, AI avoidance of 300 common objects, heated mop spray, up to 90 days hands-free |
| iRobot | Roomba 105 Vac + AutoEmpty dock | $249.99 (sale; was $449.99) | Entry model with self-emptying dock |
| Roborock | Saros 20 | $989.99 | 36,000 Pa suction, AdaptiLift Chassis 3.0 crosses thresholds up to 3.46 in |
| Roborock | Saros Z70 | $1,099.99 (compare-at $2,599.99) | Foldable five-axis mechanical arm, 7.98 cm tall |
| Roborock | Q7 L5 | $199.99 (was $249.99) | 8,000 Pa suction, vacuum and mop |
| Dyson | R3 Nurovi Spot+Scrub UV | $1,199.99 (out of stock Dec 8) | 30,000 Pa motor suction, wet and dry |
| Dyson | Spot+Scrub Ai | $799.99 (was $1,199.99) | Wet and dry, self-cleaning wet roller, cyclone auto-empty dock |
| Dyson | R1 Nurovi Dry | $399.99 (was $549.99) | Dry-only robot vacuum |

*Table: current Roomba, Roborock and Dyson robot vacuums with prices from irobot.com, us.roborock.com and dyson.com, checked December 8, 2026. Suction figures are each maker's own claim.*

## Roomba vs Roborock vs Dyson: which should you buy?

Match the brand to what you care about most, using what each company actually publishes:

- **Roborock** if you want the most choice at every price and the highest maker-stated suction. Its US store lists 25 robot vacuums, from the $199.99 Q7 L5 to the Saros 20 line, and the Saros Z70 adds a robotic arm that moves small obstacles.
- **Roomba** if you want to try it at home first. irobot.com offers a 60-day home trial and free return shipping on robots, and the top Max 875 Combo uses dual-line LiDAR plus AI that recognizes 300 common objects.
- **Dyson** if you want a wet-and-dry robot with Dyson's cyclone dock. Its range is small: three models in the US, one of them out of stock on December 8, 2026.

A note on suction: Pa (pascal) figures are each maker's own published numbers, not independent test results, so treat them as a guide rather than a head-to-head score. For a non-robot comparison of two of these brands, see [Dyson vs Shark](/compare/dyson-vs-shark-vacuum).

## Hyundai vs Roomba: what is a Hyundai robot vacuum?

Hyundai-branded home appliances do not come from Hyundai Motor. Hyundai Corporation Holdings acquired the "Hyundai" trademark for electronics and ICT products in 2007 and, per Hyundai Corporation, leases the brand to overseas manufacturers or uses contract (OEM) production. Its appliances are sold in about 160 countries, and a HYUNDAI home-appliance catalog site lists robot vacuums as a product category.

What that means for you:

- **Roomba** is iRobot's own product line, sold and supported by iRobot, with a one-year limited manufacturer's warranty on eligible products bought from iRobot.
- **A Hyundai robot vacuum** is built and supported by whichever licensee sells it in your country. Its app, spare parts and warranty come from that company.

Before you buy a Hyundai-branded model, check four things on the listing: navigation type (LiDAR or camera versus a basic gyroscope), whether it has a self-emptying dock, the warranty length and who honors it, and whether there is US customer support. Then compare it with a Roomba at the same price, such as the Roomba 105 Vac. Our [Roomba alternatives](/alternatives/irobot-roomba) page lists other brands worth checking.

## What happened to iRobot in 2025?

On December 14, 2025, iRobot announced a restructuring agreement with Picea, its secured lender and main contract manufacturer, and started a pre-packaged chapter 11 case in Delaware. It said it expected no disruption to app functionality or customer programs, and that common shareholders would get nothing.

On January 23, 2026, iRobot said the deal had closed: it left chapter 11, became privately held and is now wholly owned by Picea (Shenzhen PICEA Robotics and Santrum Hong Kong). iRobot keeps its headquarters in Bedford, Massachusetts, and created a separate US subsidiary, iRobot Safe, with a board of US citizens to protect US consumer data. Roombas are still sold on irobot.com.

## Is the Dyson V12 Detect a robot vacuum?

No. Dyson lists the V12 under cordless (stick) vacuums. Dyson's robot vacuums in the US are the R1 Nurovi Dry, the Spot+Scrub Ai and the R3 Nurovi Spot+Scrub UV. If you are choosing between a robot and a stick vacuum, our [Roomba vs Shark IQ comparison](/compare/irobot-roomba-vs-shark-iq) covers another popular robot option.

## What warranty and trial do you get?

- **iRobot:** eligible products include a one-year limited manufacturer's warranty, and irobot.com offers a 60-day home trial.
- **Roborock and Dyson:** check the warranty shown on the specific product page before you buy, because terms differ by model and by where you buy.

## Frequently asked questions

${FAQ_MD}

## Sources

- [iRobot: Roomba robot vacuums (US store)](${IROBOT_ROOMBA})
- [iRobot: Roomba Max 875 Combo + AutoWash dock](${IROBOT_MAX_875})
- [iRobot: Protect plan FAQ (limited warranty)](${IROBOT_PROTECT})
- [iRobot press release: Strategic transaction and chapter 11 (December 14, 2025)](${IROBOT_PR_DEC_2025})
- [iRobot press release: Transaction with Picea completed (January 23, 2026)](${IROBOT_PR_JAN_2026})
- [Roborock US: Robot vacuums](${ROBOROCK_US})
- [Roborock US: Saros 20](${ROBOROCK_SAROS_20})
- [Roborock US: Saros Z70](${ROBOROCK_SAROS_Z70})
- [Dyson US: Robot vacuums](${DYSON_ROBOTS})
- [Dyson US: Spot+Scrub Ai](${DYSON_SPOT_SCRUB})
- [Dyson US: R3 Nurovi Spot+Scrub UV](${DYSON_R3})
- [Dyson US: V12 cordless vacuums](${DYSON_V12})
- [Hyundai Corporation: Hyundai brand home appliance business (June 2025)](${HYUNDAI_CORP})
- [HYUNDAI home appliances: Robot vacuum category](${HYUNDAI_ROBOT_CATALOG})
`;

export const BEST_ROBOT_VACUUMS_ARTICLE: BlogArticle = {
  id: "blog-best-robot-vacuums",
  slug: BEST_ROBOT_VACUUMS_BLOG_SLUG,
  title: "Roomba vs Roborock vs Dyson (and Hyundai): Robot Vacuums Compared for 2026",
  excerpt:
    "Current Roomba, Roborock and Dyson robot vacuums with official US prices (Dec 2026), what Hyundai robot vacuums are, and iRobot's 2025-2026 sale to Picea.",
  content: CONTENT,
  category: "technology",
  tags: ["robot vacuums", "Roomba", "Roborock", "Dyson", "hyundai vs roomba", "iRobot", "smart home"],
  metaTitle: "Roomba vs Roborock vs Dyson vs Hyundai 2026",
  metaDescription:
    "Compare Roomba, Roborock and Dyson robot vacuums with official US prices, see what a Hyundai robot vacuum really is, and learn who owns iRobot now.",
  relatedComparisonSlugs: ["irobot-roomba-vs-shark-iq", "dyson-vs-shark-vacuum"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: UPDATED_AT,
  viewCount: 0,
};
