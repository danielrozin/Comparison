/**
 * Repo override for /blog/does-walmart-take-apple-pay.
 * The URL stays; the repo copy replaces the DB row.
 *
 * Checked on 9 December 2026 against:
 * - Walmart corporate newsroom, "More Ways to Pay: Tap to Pay Is Coming to
 *   Walmart and Sam's Club" (21 Aug 2026), including its editor's note dated
 *   4 Dec 2026 (Apple Pay / Google Pay rolling out online and in-app,
 *   complete by early 2027).
 * - Press with dates, used only where Walmart has published nothing:
 *   TechCrunch (21 Aug 2026), MacRumors (21 Aug 2026, Canada since 2020),
 *   Retail Dive (25 Aug 2026, Walmart FAQ wallets list), 9to5Mac (21 Aug 2026
 *   internal-memo state schedule; 24 Nov 2026 online removal; 23 Nov 2026
 *   "U.S. rollout complete"), Appleosophy (19 Nov 2026), Finovate
 *   (1 Dec 2026, Walmart confirmed to the New York Post on Black Friday that
 *   Apple Pay was not available online or in-app).
 * Not found: any apple.com newsroom post about Walmart; walmart.com help
 * pages are bot-walled, so the Walmart Pay page could not be read.
 *
 * Corrected: the old post said Walmart does not accept Apple Pay anywhere and
 * "has no plans to change". Walmart has accepted Tap to Pay (Apple Pay) in
 * select U.S. stores and Sam's Clubs since 24 Aug 2026, targeting all U.S.
 * stores and clubs by end of 2026 and fuel stations by mid-2027; online and
 * in-app Apple Pay began rolling out per Walmart's 4 Dec 2026 note. The old
 * post also said Sam's Club does not take Apple Pay (wrong now).
 *
 * Removed as unverifiable or outdated: the "0.15% Apple fee" claim, "NFC
 * terminals configured to reject Apple Pay", the payment-method tables
 * (PayPal/Venmo via Walmart Pay, checks, Cash App, Affirm, EBT), Walmart Pay
 * tokenization/security claims, the 13-retailer Apple Pay table, Walmart+
 * claims, the self-checkout "No" answer (Walmart has not published a
 * lane-level statement), and the broken /compare/amazon-vs-walmart link (404).
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const WALMART_APPLE_PAY_BLOG_SLUG = "does-walmart-take-apple-pay";

/** Original DB publish date is preserved; only updatedAt moves. */
const PUBLISHED_AT = "2026-07-09T23:56:11.132Z";
const UPDATED_AT = "2026-12-09T00:00:00Z";

const WALMART_NEWS =
  "https://corporate.walmart.com/news/2026/08/21/more-ways-to-pay-tap-to-pay-is-coming-to-walmart-and-sams-club";
const TECHCRUNCH = "https://techcrunch.com/2026/08/21/walmart-to-finally-start-accepting-apple-pay-and-google-pay/";
const MACRUMORS = "https://www.macrumors.com/2026/08/21/walmart-to-begin-accepting-apple-pay-in-us/";
const RETAIL_DIVE = "https://www.retaildive.com/news/walmart-apple-pay-google-pay-digital-wallet/828604/";
const NINETOFIVE_SCHEDULE =
  "https://9to5mac.com/2026/08/21/when-is-apple-pay-coming-to-your-walmart-heres-the-full-schedule/";
const NINETOFIVE_REMOVAL = "https://9to5mac.com/2026/11/24/walmart-drops-apple-pay-support-from-its-app-and-website/";
const APPLEOSOPHY = "https://appleosophy.com/2026/11/19/walmart-app-website-quietly-remove-support-for-apple-pay/";
const FINOVATE = "https://finovate.com/walmart-stops-accepting-apple-pay/";

export const WALMART_APPLE_PAY_FAQS: { question: string; answer: string }[] = [
  {
    question: "Does Walmart take Apple Pay in stores?",
    answer:
      "Yes. Walmart started accepting Tap to Pay, which includes Apple Pay, at select U.S. stores and Sam's Club locations on August 24, 2026, and said it plans to reach all U.S. stores and clubs by the end of 2026.",
  },
  {
    question: "Can I use Apple Pay on Walmart.com or in the Walmart app?",
    answer:
      "It is rolling out. In a December 4, 2026 update, Walmart said Apple Pay and Google Pay support for online and in-app purchases has begun rolling out and should be complete by early 2027, so you may not see it at checkout yet.",
  },
  {
    question: "Can I use Apple Pay at Walmart gas stations?",
    answer:
      "Not yet everywhere. Walmart said Tap to Pay will come to its fuel stations by mid-2027, after the store rollout.",
  },
  {
    question: "Does Sam's Club take Apple Pay?",
    answer:
      "Yes, in clubs where Tap to Pay is live. Sam's Club is part of the same rollout that began August 24, 2026, with all U.S. clubs targeted by the end of 2026. Scan & Go is still available.",
  },
  {
    question: "Does Walmart still accept Walmart Pay?",
    answer:
      "Yes. Walmart describes Tap to Pay as an addition to its existing options such as cash, credit cards and Walmart Pay, the QR-code payment in the Walmart app.",
  },
  {
    question: "Why did Apple Pay disappear from Walmart's website in November?",
    answer:
      "Walmart has not given a reason. Apple Pay showed up at online checkout and was reported missing again around November 19 to 24, 2026. Walmart's December 4 update says the online and in-app rollout is now underway again.",
  },
];

const FAQ_SECTION = WALMART_APPLE_PAY_FAQS.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n");

const CONTENT = `**Updated Dec 2026.** Yes, Walmart now takes Apple Pay in its U.S. stores. Walmart began accepting Tap to Pay (contactless cards, phones and smartwatches, including Apple Pay) at select stores and Sam's Club locations on August 24, 2026, with all U.S. stores and clubs targeted by the end of 2026. Online and in the Walmart app, Apple Pay began rolling out in December 2026 and Walmart expects it to be complete by early 2027.

| Where you pay | Apple Pay status (as of Dec 9, 2026) | Walmart's stated timing |
| --- | --- | --- |
| Walmart stores (checkout terminals) | Yes, Tap to Pay | Started Aug 24, 2026; all U.S. stores by end of 2026 |
| Sam's Club clubs | Yes, Tap to Pay | Same rollout; all U.S. clubs by end of 2026 |
| Walmart.com and Walmart app | Rolling out, may not show yet | Began per Dec 4, 2026 update; complete by early 2027 |
| Sam's Club online and app | Rolling out, may not show yet | Same Dec 4 update; complete by early 2027 |
| Walmart fuel stations | Not yet | By mid-2027 |
| Walmart Canada | Yes | Accepted since 2020 |

*Table: where Apple Pay works at Walmart, from Walmart's August 21, 2026 announcement and its December 4, 2026 update.*

## Does Walmart take Apple Pay now?

Yes, in stores. On August 21, 2026, Walmart announced that "beginning Aug. 24" it would add Tap to Pay to its payment options at select Walmart stores and Sam's Club locations, "with plans to roll it out to all U.S. stores and clubs by the end of 2026 and to fuel stations by mid-2027."

Tap to Pay means you can check out with an eligible contactless card, phone or smartwatch. Apple Pay on an iPhone or Apple Watch is one of those options. Google Pay and Samsung Pay also work, and Retail Dive reported that Walmart's FAQ lists Garmin Pay and other wearables too.

This reverses a policy that lasted about 11 years. Walmart had backed CurrentC, a retailer-run mobile payment app that shut down in 2016, and then pushed its own QR-code system, Walmart Pay.

## Has the rollout reached every Walmart store?

Walmart's official target is all U.S. stores and clubs by the end of 2026. Walmart has not published a store list. An internal memo obtained by 9to5Mac in August laid out a state-by-state schedule that started in Arkansas on August 24 and ended with the Northeast and Washington, D.C. on October 12, and 9to5Mac reported on November 23 that the U.S. rollout was complete.

If your store's card reader shows the contactless symbol, you can hold your iPhone or Apple Watch near it to pay. If it does not, Walmart Pay and physical cards still work.

## Can you use Apple Pay on Walmart.com or in the Walmart app?

Not reliably yet. In an editor's note dated December 4, 2026, Walmart said: "Walmart and Sam's Club have begun rolling out support for Apple Pay and Google Pay for online and in-app purchases, with the rollout expected to be complete by early 2027."

The online path has been bumpy. Apple Pay briefly appeared at Walmart's online and app checkout this fall, then was reported missing on November 19 (Appleosophy) and November 24 (9to5Mac). Finovate reported that Walmart confirmed to the New York Post on Black Friday that Apple Pay was not available for online or in-app purchases at that time. Walmart did not give a reason. If you do not see Apple Pay under payment methods at checkout, your account has not received it yet.

## Does Walmart self-checkout take Apple Pay?

Walmart's announcement does not single out self-checkout or staffed lanes. It says customers can tap an eligible card, phone or watch at checkout in stores where Tap to Pay is live. In practice, look for the contactless symbol on the card reader at the lane you use.

## Can you use Apple Pay at Walmart gas stations?

Not everywhere yet. Fuel stations come last in Walmart's plan, with Tap to Pay targeted by mid-2027.

## Does Sam's Club take Apple Pay?

Yes, in clubs where Tap to Pay is live. Sam's Club is part of the same rollout and the same December 4 online update. Members can still use Scan & Go to scan and pay as they shop. If you are weighing a membership, see our [Sam's Club vs Walmart comparison](/compare/sams-club-vs-walmart).

## Is Walmart Pay going away?

No. Walmart calls Tap to Pay "a great addition to the other payment options already offered like cash, credit card or Walmart Pay." Walmart Pay works by opening the Walmart app and scanning the QR code shown at the register. Walmart also said customers can add eligible Walmart, Sam's Club and OnePay cards to their digital wallets, which means those cards can now be used through Apple Pay.

## Which other big retailers take Apple Pay?

If you shop around, we cover the same question for other chains: [does Target accept Apple Pay](/blog/does-target-accept-apple-pay) and [does Home Depot take Apple Pay](/blog/does-home-depot-take-apple-pay). To compare the two biggest general-merchandise chains on price, delivery and membership, read [Target vs Walmart](/compare/target-vs-walmart), or [Costco vs Walmart](/compare/costco-vs-walmart) if you buy in bulk.

Payment options can change by store and over time. This page is general information; check walmart.com or ask your store for the latest status.

## Frequently asked questions

${FAQ_SECTION}

## Sources

- [Walmart: More Ways to Pay: Tap to Pay Is Coming to Walmart and Sam's Club (Aug 21, 2026; editor's note Dec 4, 2026)](${WALMART_NEWS})
- [TechCrunch: Walmart to finally start accepting Apple Pay and Google Pay (Aug 21, 2026)](${TECHCRUNCH})
- [MacRumors: Walmart to Begin Accepting Apple Pay in U.S. Stores (Aug 21, 2026)](${MACRUMORS})
- [Retail Dive: Walmart tap to pay and digital wallets (Aug 25, 2026)](${RETAIL_DIVE})
- [9to5Mac: When is Apple Pay coming to your Walmart? Here's the full schedule (Aug 21, 2026)](${NINETOFIVE_SCHEDULE})
- [Appleosophy: Walmart app and website quietly remove support for Apple Pay (Nov 19, 2026)](${APPLEOSOPHY})
- [9to5Mac: Walmart drops Apple Pay support from its app and website (Nov 24, 2026)](${NINETOFIVE_REMOVAL})
- [Finovate: report on Walmart and Apple Pay online checkout (Dec 1, 2026)](${FINOVATE})
`;

export const WALMART_APPLE_PAY_ARTICLE: BlogArticle = {
  id: "blog-walmart-apple-pay",
  slug: WALMART_APPLE_PAY_BLOG_SLUG,
  title: "Does Walmart Take Apple Pay? Yes, in Stores (Dec 2026 Update)",
  excerpt:
    "Yes. Walmart has accepted Apple Pay through Tap to Pay at U.S. stores and Sam's Clubs since August 24, 2026. Online and in-app Apple Pay is rolling out, due by early 2027.",
  content: CONTENT,
  category: "retail",
  tags: ["walmart", "apple pay", "tap to pay", "sam's club", "contactless payment", "walmart pay"],
  metaTitle: "Does Walmart Take Apple Pay? Yes, in Stores",
  metaDescription:
    "Walmart has accepted Apple Pay in U.S. stores since Aug 24, 2026, and online and app support rolls out by early 2027. See where it works now.",
  relatedComparisonSlugs: ["target-vs-walmart", "sams-club-vs-walmart", "costco-vs-walmart"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: UPDATED_AT,
  viewCount: 0,
};
