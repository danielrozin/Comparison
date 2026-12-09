/**
 * Repo override for /blog/does-target-accept-apple-pay.
 * The URL stays; this copy replaces the DB row. Original publish date kept.
 *
 * Checked on 9 December 2026 against: Target Help "Accepted payment options"
 * (target.com/help/articles/payment-options/accepted-payment-options and
 * article 000055609), Target Help contactless payments (article 000062596),
 * Target Help Wallet, Target Help Drive Up and Order Pickup (000062613),
 * Target Circle membership rules (000211153), target.com/circlecard, Apple
 * Support "Make purchases using Apple Pay" (102626), Walmart corporate news
 * (21 Aug 2026, editor's note 4 Dec 2026) and Retail Dive (22 Jan 2019).
 *
 * Corrected:
 * - Target Circle Card (RedCard) CANNOT be added to Apple Pay, Google Pay or
 *   Samsung Pay (Target Help). Old post told readers to add it to Apple Wallet
 *   for 5% off. It is used through Wallet in the Target app instead.
 * - Personal checks are NOT accepted in stores (Target Help lists personal,
 *   business and cashier's checks and money orders as not accepted).
 * - Target announced contactless and Apple Pay in January 2019 (Retail Dive,
 *   22 Jan 2019), not October 2019.
 * - Walmart no longer "blocks Apple Pay": Walmart began Tap to Pay at select
 *   stores on 24 Aug 2026 (all U.S. stores by end of 2026) and, per a 4 Dec
 *   2026 editor's note, began rolling out Apple Pay online and in-app.
 * - Google Pay and Samsung Pay are listed for Target stores only, not for
 *   Target.com or the app. Target.com also takes Cash App Pay, Sezzle,
 *   PayPal Pay in 4, Afterpay, Klarna and Zip (added).
 * - Apple Pay in-store steps now follow Apple Support wording.
 *
 * Removed because no official source supports it: "every self-checkout
 * kiosk" claim, "under 2 seconds", "1-2 inches", Target Express specifics,
 * the Target-vs-Walmart wallet table, and the claim that Apple Pay is
 * specifically offered for Drive Up / Order Pickup (Target's Drive Up help
 * page does not list payment methods; the answer now relies on the general
 * Target.com/app payment list).
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const TARGET_APPLE_PAY_BLOG_SLUG = "does-target-accept-apple-pay";

/** Original DB publish date is preserved; only updatedAt moves. */
const PUBLISHED_AT = "2026-07-10T08:43:09.502Z";
const UPDATED_AT = "2026-12-09T00:00:00Z";

const TGT_PAYMENTS = "https://www.target.com/help/articles/payment-options/accepted-payment-options";
const TGT_PAYMENTS_ALT = "https://www.target.com/help/article/000055609";
const TGT_CONTACTLESS = "https://www.target.com/help/article/000062596";
const TGT_WALLET = "https://www.target.com/help/articles/payment-options/wallet";
const TGT_DRIVEUP = "https://www.target.com/help/article/000062613";
const TGT_CIRCLE_RULES = "https://www.target.com/help/article/000211153";
const TGT_CIRCLE_CARD = "https://www.target.com/circlecard";
const APPLE_PAY_HOWTO = "https://support.apple.com/en-us/102626";
const WALMART_TAP = "https://corporate.walmart.com/news/2026/08/21/more-ways-to-pay-tap-to-pay-is-coming-to-walmart-and-sams-club";
const RETAILDIVE_2019 = "https://www.retaildive.com/news/target-rolls-out-in-store-contactless-payments/546611/";

export const TARGET_APPLE_PAY_FAQS: { question: string; answer: string }[] = [
  {
    question: "Does Target accept Apple Pay in store?",
    answer:
      "Yes. Target's help center lists Apple Pay, Google Pay, Samsung Pay and any contactless digital wallet as accepted in Target stores. Tap your iPhone or Apple Watch on the card reader when it is ready for payment.",
  },
  {
    question: "Does Target.com accept Apple Pay?",
    answer:
      "Yes. Apple Pay is on Target's list of accepted payment options for Target.com and the Target app, along with cards, PayPal, Cash App Pay and several pay-over-time plans.",
  },
  {
    question: "Can I add my Target Circle Card (RedCard) to Apple Pay?",
    answer:
      "No. Target says the Target Circle Card can't be added to digital wallets such as Apple Pay, Google Pay or Samsung Pay. To pay with it from your phone, add it to Wallet in the Target app and scan your Wallet barcode at checkout.",
  },
  {
    question: "Does Target accept Google Pay and Samsung Pay?",
    answer:
      "In stores, yes. Target lists Google Pay and Samsung Pay among accepted mobile wallets in stores. They are not on Target's list of payment options for Target.com or the Target app.",
  },
  {
    question: "Can I use Target Circle deals and pay with Apple Pay?",
    answer:
      "Target lets you redeem Target Circle deals in store by scanning the Wallet barcode in the Target app, showing a printed barcode or entering the phone number on your Target Circle account. Payment happens separately at the card reader, where Apple Pay is accepted.",
  },
  {
    question: "Does Target take personal checks?",
    answer:
      "No. Target's help center lists personal checks, business checks, cashier's checks, money orders and foreign checks as payment types it does not accept in stores.",
  },
];

const FAQ_SECTION = TARGET_APPLE_PAY_FAQS.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n");

const CONTENT = `**Updated Dec 2026.** Yes, Target accepts Apple Pay. You can tap an iPhone or Apple Watch at the card reader in any Target store, and Apple Pay is also an accepted payment option on Target.com and in the Target app. The one catch: the Target Circle Card (RedCard) can't be added to Apple Pay, so you can't get its 5% discount through Apple Pay.

| Where you shop | Apple Pay | Google Pay / Samsung Pay | Target Circle Card |
| --- | --- | --- | --- |
| Target stores | Yes | Yes | Yes (physical card or Target app Wallet) |
| Target.com | Yes | Not listed | Yes |
| Target app | Yes | Not listed | Yes |

*Table: mobile wallet and Target Circle Card acceptance at Target, from Target's help center, as of December 2026.*

This page is general information, not financial advice. Payment options can change, so check [Target's accepted payment options page](${TGT_PAYMENTS}) for the latest list.

## Does Target accept Apple Pay in store?

Yes. Target's help center lists "Mobile Payments such as Apple Pay, Google Pay, Samsung Pay, or any contactless digital wallet" among the ways to pay in Target stores. Its contactless page says any contactless payment type works, including cards, phone wallets and wearables such as smartwatches.

You can tap your phone at the card reader as soon as it is ready for payment, even while the cashier is still scanning items. Your receipt may show different last four digits than your card, because Apple Pay sends a token instead of your real card number.

## How do you pay with Apple Pay at Target?

Apple's steps for paying in a store with iPhone:

1. Double-click the side button to bring up your default card.
2. Authenticate with Face ID, Touch ID or your passcode if asked.
3. To use another card, tap the default card and choose a different one.
4. Hold the top of your iPhone near the card reader until you see "Done" and a checkmark.

On Apple Watch, double-click the side button and hold the watch display near the reader until you feel a gentle tap.

## Does Target self-checkout take Apple Pay?

Target's help pages don't treat self-checkout separately. They say any contactless payment type is accepted in stores, so tap your phone or watch on the card reader at the end of your transaction, the same way you would at a staffed lane.

## Do Target.com and the Target app accept Apple Pay?

Yes. Apple Pay is on Target's list of accepted payment options for Target.com and the Target app. Choose Apple Pay at checkout and confirm with Face ID, Touch ID or your passcode.

Order Pickup and Drive Up orders are placed on Target.com or in the Target app (Drive Up is app-only at select stores), so you pay with the same online payment options at checkout. Gift card orders are excluded from pickup.

## Can you add a Target Circle Card to Apple Pay?

No. Target says the Target Circle Card can't be added to digital wallets like Apple Pay, Google Pay or Samsung Pay. Instead, you can add it to Wallet in the Target app and scan your Wallet barcode at the register to pay with it.

That leaves you with a choice at the register:

| | Apple Pay | Target Circle Card via Target app Wallet |
| --- | --- | --- |
| How you pay | Tap phone or watch at the reader | Scan Wallet barcode from the Target app |
| Discount at Target | Whatever your linked card offers | 5% off most purchases, per Target |
| Works outside Target | Yes, wherever contactless is accepted | No (Target Mastercard excepted) |
| Annual fee | Set by your card issuer | None, per Target |

*Table: Apple Pay vs paying with the Target Circle Card from the Target app, from Target and Apple, as of December 2026.*

Target describes the Circle Card discount as "5% off your Target purchase instantly at checkout," with some exclusions. The debit version links to your checking account; the credit card and Target Mastercard need credit approval. If you are weighing a store card against your current card, our [personal finance guide](/guides/personal-finance) covers how card rewards and fees work. Check Target's [Target Circle Card page](${TGT_CIRCLE_CARD}) for current terms.

## Can you use Target Circle deals with Apple Pay?

Target's rules say you can redeem Target Circle deals in store three ways: scan the Wallet barcode in the Target app, show a printed barcode (photos of barcodes are not accepted) or enter the phone number on your Target Circle account. The Wallet barcode expires after several minutes and can't be saved to Apple Wallet. Once your deals are applied, you pay at the card reader, where Apple Pay is accepted.

## What payment methods does Target accept?

| Payment type | Target stores | Target.com and app |
| --- | --- | --- |
| Apple Pay | Yes | Yes |
| Google Pay, Samsung Pay | Yes | Not listed |
| Visa, Mastercard, Amex, Discover | Yes | Yes |
| U.S. debit / ATM cards | Yes | Visa or Mastercard debit, run as credit |
| Target Circle Card products | Yes | Yes |
| Target GiftCards | Yes | Yes |
| Cash | Yes | No |
| EBT / SNAP | Yes | SNAP EBT accepted |
| PayPal, Cash App Pay | Not listed | Yes |
| Affirm, Sezzle, PayPal Pay in 4, Afterpay, Klarna, Zip | Not listed | Yes |
| HSA / FSA / HRA cards | Yes | Yes |
| WIC, Alipay, Campus Cash | Authorized stores only | Not listed |
| Personal checks, money orders | No | Not listed |

*Table: payment methods listed in Target's help center, as of December 2026.*

Target.com accepts up to two credit or debit cards in one order, and SNAP EBT can't be combined with a split payment. Target GiftCards can't be used to pay a Target Circle Card bill or to buy other Target GiftCards. In stores, Venmo cards work but Venmo QR code payments do not.

## When did Target start accepting Apple Pay?

Target announced contactless payments, including Apple Pay, Google Pay and Samsung Pay, on January 22, 2019, according to Retail Dive, with Apple Pay arriving in stores in the following weeks.

## Do Walmart and Amazon take Apple Pay?

Walmart is changing. It began adding Tap to Pay at select stores on August 24, 2026, with plans to reach all U.S. stores and clubs by the end of 2026. In a December 4, 2026 update, Walmart said it had begun rolling out Apple Pay and Google Pay for online and in-app purchases, with completion expected by early 2027. See [does Walmart take Apple Pay](/blog/does-walmart-take-apple-pay) and our [Target vs Walmart comparison](/compare/target-vs-walmart). For Amazon, read [does Amazon take Apple Pay](/blog/does-amazon-take-apple-pay-in-2026), and for another big-box store, [does Home Depot take Apple Pay](/blog/does-home-depot-take-apple-pay).

Shopping Target for the lowest price? See [does Target price match](/blog/does-target-price-match).

## Frequently asked questions

${FAQ_SECTION}

## Sources

- [Target Help: Accepted payment options](${TGT_PAYMENTS})
- [Target Help: Payment options (article 000055609)](${TGT_PAYMENTS_ALT})
- [Target Help: Contactless payments](${TGT_CONTACTLESS})
- [Target Help: Wallet](${TGT_WALLET})
- [Target Help: Drive Up and Order Pickup](${TGT_DRIVEUP})
- [Target Help: Target Circle membership](${TGT_CIRCLE_RULES})
- [Target: Target Circle Card](${TGT_CIRCLE_CARD})
- [Apple Support: Make purchases using Apple Pay](${APPLE_PAY_HOWTO})
- [Walmart: More ways to pay, Tap to Pay is coming to Walmart and Sam's Club (Aug 2026, updated Dec 2026)](${WALMART_TAP})
- [Retail Dive: Target rolls out in-store contactless payments (Jan 2019)](${RETAILDIVE_2019})
`;

export const TARGET_APPLE_PAY_ARTICLE: BlogArticle = {
  id: "blog-target-apple-pay",
  slug: TARGET_APPLE_PAY_BLOG_SLUG,
  title: "Does Target Accept Apple Pay? In Store, Online and in the App",
  excerpt:
    "Yes. Target accepts Apple Pay in stores, on Target.com and in the Target app. The Target Circle Card can't be added to Apple Pay, though.",
  content: CONTENT,
  category: "retail",
  tags: ["target", "apple pay", "payment methods", "contactless payment", "mobile wallet", "target circle card"],
  metaTitle: "Does Target Accept Apple Pay? (Dec 2026)",
  metaDescription:
    "Yes, Target takes Apple Pay in stores, online and in the app, but not with the Circle Card. See every payment Target accepts and how to pay.",
  relatedComparisonSlugs: ["target-vs-walmart"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: UPDATED_AT,
  viewCount: 0,
};
