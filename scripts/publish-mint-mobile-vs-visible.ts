/**
 * Publish: Mint Mobile vs Visible (Dec 2026).
 *
 * Hand-written, sourced article. Every price and plan term was checked against
 * Mint Mobile's and Visible's own plan pages, FCC broadband labels, network
 * management disclosures and feature pages on 2026-12-07. Promo codes and intro
 * prices change often; re-check the plans pages before re-running.
 *
 * Run in CI against prod:
 *   gh workflow run publish-editorial.yml -f script=scripts/publish-mint-mobile-vs-visible.ts
 *
 * Idempotent: saveBlogArticle upserts by slug.
 */

import { saveBlogArticle, type BlogArticle } from "../src/lib/services/blog-generator";

const content = `# Mint Mobile vs Visible: Prices, Data, Hotspot and Network Compared

*Plans checked on December 7, 2026, on Mint Mobile's and Visible's own plan pages and disclosures. Sources are listed at the end.*

**Pick Mint Mobile if you want the lowest first-year price and T-Mobile coverage works where you live:** new customers pay **$15/mo on every plan, Unlimited included** ($180 upfront for 12 months), but taxes and fees are extra and Unlimited renews at $30/mo. **Pick Visible if you'd rather pay month to month on Verizon's network with taxes included:** the base plan is **$25/mo ($19/mo for a year with code HOLIDAYHACK)**, and Visible+ ($35/mo) adds premium data that isn't slowed by prioritization.

## Mint Mobile vs Visible at a glance

| | Mint Mobile | Visible |
|---|---|---|
| Network | T-Mobile 5G and 4G LTE | Verizon 5G and 4G LTE (Visible+ and Pro add 5G Ultra Wideband) |
| Plans | 6GB, 17GB, 23GB, Unlimited | Visible, Visible+, Visible+ Pro (all unlimited) |
| New-customer price | $15/mo on any plan for the first term ($10/mo for the 3-month 6GB plan) | Visible $19/mo for 12 months, Visible+ $29/mo for up to 36 months, Visible+ Pro $39/mo for up to 60 months (code HOLIDAYHACK, monthly plans only) |
| Regular price | Unlimited: $30/mo (12-month), $35/mo (6-month), $40/mo (3-month) | $25 / $35 / $45 per month, or $275 / $375 / $450 per year |
| Taxes and fees | Extra | Included |
| Priority / deprioritization | Unlimited: lower priority after 50GB in a month, when the network is busy. Capped plans slow (usually to 128 Kbps) after the allotment | Visible: data may be slower than other traffic when the network is busy. Visible+ and Pro: premium data, "no data slowdowns due to prioritization" |
| Hotspot | Included on all plans; Unlimited includes up to 20GB | Unlimited on all plans, at up to 5 Mbps (Visible), 10 Mbps (Visible+), 15 Mbps (Visible+ Pro) |
| Video | SD on Unlimited (typically 480p) | Up to 480p (Visible), 1080p (Visible+), 4K (Visible+ Pro) on 5G Ultra Wideband |
| International | Free calling to Mexico, Canada and the UK; roaming passes from $5/day | Unlimited talk and text to Mexico and Canada; Global Pass from $5/day |
| Contract / payment | No contract, no early termination fee; you prepay 3, 6 or 12 months | No contract; pay monthly or yearly (annual plans aren't refundable after activation) |

## Pricing: what you actually pay

### Mint Mobile: intro price, then the regular rate

Mint sells prepaid blocks of 3, 6 or 12 months. For new customers, every plan is **$15/mo for the first term** except the 3-month 6GB plan, which is **$10/mo ($30 upfront)**. After that first term, you renew at full price. Mint's FCC broadband labels list these regular monthly prices:

| Plan | 3 months | 6 months | 12 months |
|---|---|---|---|
| 6GB | $25/mo | $20/mo | $15/mo |
| 17GB | $35/mo | $25/mo | $20/mo |
| 23GB | $45/mo | $35/mo | $25/mo |
| Unlimited | $40/mo | $35/mo | $30/mo |

The pattern is simple: the longer you prepay, the less you pay per month. The 12-month 6GB plan is $15/mo with or without the intro offer. Taxes and fees are added at checkout; the 12-month Unlimited label, for example, lists a $2.10 monthly recovery fee plus government fees.

### Visible: monthly, annual or promo

Visible's prices include taxes and fees. Monthly, the plans are **$25 (Visible), $35 (Visible+) and $45 (Visible+ Pro)**. Paying a year at once costs **$275, $375 or $450**. With code **HOLIDAYHACK**, new members get $6/mo off monthly plans: $19, $29 or $39 per month, for up to 12, 36 or 60 months depending on the plan. Visible also shows a **BLACKFRIDAY** code that halves the Visible+ Pro annual plan to $225/yr for 3 years for new members. Both codes are labeled limited-time, and you have to keep service uninterrupted to keep the discount.

## First-year cost: two worked examples

Prices below are what each carrier listed on December 7, 2026, for one line, new customer, bringing your own phone.

**Light user (a few GB a month, mostly Wi-Fi):**

- **Mint 6GB, 12 months:** $180 upfront ($15/mo), plus taxes and fees. Year two at the same 12-month rate: $180.
- **Visible (base plan) with HOLIDAYHACK:** $19 × 12 = $228, taxes included. Year two at $25/mo: $300, or $275 on the annual plan.

Mint is about $48 cheaper in year one before taxes, and the gap stays similar in year two.

**Heavy user (streams, uses hotspot, wants unlimited):**

- **Mint Unlimited, 12 months:** $180 upfront in year one, plus taxes and fees. Year two renews at $30/mo: $360.
- **Visible+ with HOLIDAYHACK:** $29 × 12 = $348 a year, taxes included, for up to 36 months.
- **Visible+ Pro annual with BLACKFRIDAY (if still offered):** $225 a year for 3 years, taxes included.

Mint wins year one for heavy users too, but its Unlimited plan is deprioritized after 50GB and streams in SD. Visible+ costs more in year one, yet its data isn't slowed by prioritization, and the promo price holds for up to three years instead of one.

## Data, priority and hotspot

**Mint Unlimited** isn't throttled by speed cap, but Mint's network management policy says customers who use **more than 50GB in a month** get lower priority than other T-Mobile traffic for the rest of the cycle, at busy times and places. Hotspot use counts toward that 50GB. On the **6GB, 17GB and 23GB plans**, speeds drop (usually to 128 Kbps) once you use your allotment.

**Visible's base plan** is deprioritized all the time: Visible says that when the network is busy, your data may be slower than other traffic. **Visible+ and Visible+ Pro** get premium data, which Visible defines as no slowdowns due to prioritization.

Hotspot works differently on each carrier. Mint gives you **up to 20GB of hotspot data on Unlimited**. Visible gives **unlimited hotspot data, but caps its speed** at 5, 10 or 15 Mbps by plan, which is fine for a laptop's email and browsing but slow for big downloads.

## Coverage: T-Mobile vs Verizon

Both carriers run on a major network rather than their own towers. **Mint Mobile uses T-Mobile's 5G and 4G LTE networks**, and **Visible uses Verizon's 5G and 4G LTE networks**. Visible+ and Visible+ Pro also get Verizon's 5G Ultra Wideband, Verizon's fastest 5G, where it's available.

Which network is better depends on where you live, work and travel, so check your addresses on each map before you buy:

- [Mint Mobile coverage map](https://www.mintmobile.com/coverage/) (T-Mobile network)
- [Visible coverage map](https://www.visible.com/plans/coverage) (Verizon network)

For a full comparison of the two underlying networks, see [T-Mobile vs Verizon](/compare/t-mobile-vs-verizon).

## How to switch to either carrier

Both carriers let you keep your number and activate with an eSIM if your phone supports it.

1. **Check your phone.** It needs to be unlocked and compatible. Mint and Visible both have compatibility checkers on their eSIM pages.
2. **Get your port-in details.** Ask your current carrier for your account number and transfer PIN. Don't cancel your old service first, or you can lose the number.
3. **Sign up and activate.** On Visible, setup runs through the Visible app; Visible says activation can take under 15 minutes and offers a 15-day free trial with eSIM. On Mint, you buy the plan, choose eSIM and activate online.
4. **Your number moves over** and your old line closes automatically when the port finishes.

## Frequently asked questions

### Is Mint Mobile cheaper than Visible?

In year one, usually yes: Mint is $15/mo for new customers on every plan, while Visible starts at $19/mo with a promo. After the intro term, Mint Unlimited renews at $30–$40/mo plus taxes, while Visible's base plan is $25/mo with taxes included.

### Does Mint Mobile use T-Mobile and Visible use Verizon?

Yes. Mint runs on T-Mobile's 5G and 4G LTE networks, and Visible runs on Verizon's 5G and 4G LTE networks, with 5G Ultra Wideband on Visible+ and Visible+ Pro.

### Which has better hotspot, Mint or Visible?

Visible has unlimited hotspot data capped at 5–15 Mbps by plan; Mint Unlimited gives up to 20GB of hotspot without a stated speed cap. Pick Visible for steady light tethering and Mint for occasional faster tethering.

### Do I have to pay upfront for Mint Mobile?

Yes, Mint is prepaid in 3, 6 or 12-month blocks, so a 12-month plan is $180 upfront for new customers. There's no contract or early termination fee, but you pay for the whole term at checkout.

### Does Visible slow down your data?

On the base Visible plan, yes, when the network is busy your data may be slower than other traffic. Visible+ and Visible+ Pro use premium data, which Visible says isn't slowed by prioritization.

### Can I use eSIM on Mint Mobile and Visible?

Yes, both carriers support eSIM activation on compatible, unlocked phones, and both let you transfer your current number.

## Sources

- [Mint Mobile: Phone plans and FCC broadband labels (intro and regular prices, fees, Unlimited terms)](https://www.mintmobile.com/plans/)
- [Mint Mobile: Network Management Policy (50GB prioritization, 128 Kbps after allotment, video optimization)](https://www.mintmobile.com/network-management-policy/)
- [Mint Mobile: Mobile hotspot](https://www.mintmobile.com/features/mobile-hotspot)
- [Mint Mobile: International roaming (Minternational Pass)](https://www.mintmobile.com/features/international-roaming/)
- [Mint Mobile: eSIM](https://www.mintmobile.com/esim/)
- [Mint Mobile: Coverage map](https://www.mintmobile.com/coverage/)
- [Visible: Plans (prices, promo codes, prioritization, hotspot, video, international)](https://www.visible.com/plans)
- [Visible: eSIM sign-up and switching](https://www.visible.com/esim)
- [Visible: Coverage map](https://www.visible.com/plans/coverage)
`;

const article: BlogArticle = {
  slug: "mint-mobile-vs-visible",
  title: "Mint Mobile vs Visible: Prices, Data, Hotspot and Network Compared",
  excerpt:
    "Mint Mobile is $15/mo for new customers on T-Mobile's network, paid upfront with taxes extra. Visible is $25/mo ($19 with a promo) on Verizon's network with taxes included. Compare data priority, hotspot, international and first-year cost.",
  content,
  category: "technology",
  tags: ["mint mobile", "visible", "phone plans", "prepaid", "t-mobile", "verizon", "mvno"],
  metaTitle: "Mint Mobile vs Visible: Which Cheap Plan Wins? (2026)",
  metaDescription:
    "Mint is $15/mo for new customers on T-Mobile; Visible is $25/mo on Verizon with taxes included. Compare data, hotspot and first-year cost.",
  relatedComparisonSlugs: ["t-mobile-vs-verizon"],
  sourceQuery: "mint mobile vs visible",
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
