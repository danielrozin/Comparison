/**
 * Blog post schema extras — slug-keyed FAQPage / ItemList JSON-LD additions
 * for blog posts that need richer structured data than the default Article +
 * BreadcrumbList emitted by /blog/[slug]/page.tsx.
 *
 * DAN-827 / DAN-426: "Best Cloud Platforms 2026" roundup needs
 * Article + BreadcrumbList + FAQPage + ItemList (positions 1–8).
 */

import { IMAX_DOLBY_FAQS } from "@/lib/data/imax-dolby-blog";
import { VERIZON_PRICE_BLOG_SLUG, VERIZON_PRICE_FAQS } from "@/lib/data/verizon-price-increase-blog";
import { HBO_PARAMOUNT_BUNDLE_BLOG_SLUG, HBO_PARAMOUNT_BUNDLE_FAQS } from "@/lib/data/hbo-max-paramount-plus-bundle-blog";
import { GROK_5_BETA_BLOG_SLUG, GROK_5_BETA_FAQS } from "@/lib/data/grok-5-beta-blog";
import { FILE_TAXES_FREE_BLOG_SLUG, FILE_TAXES_FREE_FAQS } from "@/lib/data/file-taxes-free-blog";
import { IPHONE_DUO_FAQS } from "@/lib/data/iphone-duo-blog";
import { CASHIERS_CHECK_FAQS } from "@/lib/data/cashiers-check-blog";
import { TEMU_SHEIN_AMAZON_FAQS } from "@/lib/data/temu-shein-amazon-blog";
import { IPHONE_BROWSER_FAQS } from "@/lib/data/iphone-browser-blog";
import { ANTIMALWARE_SERVICE_EXECUTABLE_FAQS } from "@/lib/data/antimalware-service-executable-blog";
import { BEST_CLOUD_PLATFORMS_FAQS } from "@/lib/data/best-cloud-platforms-blog";
import { MACBOOK_PRO_WEIGHT_FAQS } from "@/lib/data/macbook-pro-weight-blog";
import { MACBOOK_PRO_THICKNESS_FAQS } from "@/lib/data/macbook-pro-thickness-blog";
import { MACBOOK_AIR_WEIGHT_FAQS } from "@/lib/data/macbook-air-weight-blog";
import { SHOPIFY_WOO_SQUARESPACE_FAQS } from "@/lib/data/shopify-woocommerce-squarespace-blog";
import { COMPARE_CAR_INSURANCE_QUOTES_FAQS } from "@/lib/data/compare-car-insurance-quotes-blog";
import { NAVIGATION_APPS_FAQS } from "@/lib/data/navigation-apps-blog";
import { BEST_ACCOUNTING_FREELANCERS_FAQS } from "@/lib/data/best-accounting-freelancers-blog";
import { STREAMING_SERVICES_FAQS } from "@/lib/data/streaming-services-blog";
import { BEST_PRODUCTIVITY_APPS_FAQS } from "@/lib/data/best-productivity-apps-blog";
import { CHEAPEST_CAR_INSURANCE_FAQS } from "@/lib/data/cheapest-car-insurance-blog";
import { MARVEL_MOVIES_RANKED_FAQS } from "@/lib/data/marvel-movies-ranked-blog";
import { KDENLIVE_SHOTCUT_RESOLVE_FAQS } from "@/lib/data/kdenlive-shotcut-resolve-blog";
import { FREE_WORD_ALTERNATIVE_MAC_FAQS } from "@/lib/data/free-word-alternative-mac-blog";
import { BEST_STREAMING_2026_BLOG_SLUG, BEST_STREAMING_2026_FAQS } from "@/lib/data/best-streaming-2026-blog";
import { DISNEY_PLUS_VS_PEACOCK_BLOG_SLUG, DISNEY_PLUS_VS_PEACOCK_FAQS } from "@/lib/data/disney-plus-vs-peacock-blog";
import { BEST_FOOD_DELIVERY_BLOG_SLUG, BEST_FOOD_DELIVERY_FAQS } from "@/lib/data/best-food-delivery-apps-blog";
import { CHASE_CAPITAL_ONE_BLOG_SLUG, CHASE_CAPITAL_ONE_FAQS } from "@/lib/data/chase-capital-one-blog";
import { MARCUS_HYSA_BLOG_SLUG, MARCUS_HYSA_FAQS } from "@/lib/data/marcus-hysa-blog";
import { IKEA_WAYFAIR_BLOG_SLUG, IKEA_WAYFAIR_FAQS } from "@/lib/data/ikea-wayfair-blog";
import { BEST_ROBOT_VACUUMS_BLOG_SLUG, BEST_ROBOT_VACUUMS_FAQS } from "@/lib/data/best-robot-vacuums-blog";
import { NORMAL_BLOOD_PRESSURE_BLOG_SLUG, NORMAL_BLOOD_PRESSURE_FAQS } from "@/lib/data/normal-blood-pressure-blog";
import { HOME_DEPOT_CARD_BLOG_SLUG, HOME_DEPOT_CARD_FAQS } from "@/lib/data/home-depot-credit-card-blog";
import { WALMART_APPLE_PAY_BLOG_SLUG, WALMART_APPLE_PAY_FAQS } from "@/lib/data/walmart-apple-pay-blog";
import { TARGET_APPLE_PAY_BLOG_SLUG, TARGET_APPLE_PAY_FAQS } from "@/lib/data/target-apple-pay-blog";
import { BEST_KEURIG_PODS_BLOG_SLUG, BEST_KEURIG_PODS_FAQS } from "@/lib/data/best-keurig-pods-blog";
import { WELLS_FARGO_ZELLE_BLOG_SLUG, WELLS_FARGO_ZELLE_FAQS } from "@/lib/data/wells-fargo-zelle-blog";
import { CHICK_FIL_A_BREAKFAST_BLOG_SLUG, CHICK_FIL_A_BREAKFAST_FAQS } from "@/lib/data/chick-fil-a-breakfast-blog";
import { CAVA_MENU_BLOG_SLUG, CAVA_MENU_FAQS } from "@/lib/data/cava-menu-blog";
import { MERCEDES_ALTERNATIVES_BLOG_SLUG, MERCEDES_ALTERNATIVES_FAQS } from "@/lib/data/mercedes-alternatives-blog";
import { BEST_ANTIVIRUS_BLOG_SLUG, BEST_ANTIVIRUS_FAQS } from "@/lib/data/best-antivirus-blog";
import { BEST_CRM_BLOG_SLUG, BEST_CRM_FAQS } from "@/lib/data/best-crm-software-blog";
import { BEST_AI_CHATBOTS_BLOG_SLUG, BEST_AI_CHATBOTS_FAQS } from "@/lib/data/best-ai-chatbots-blog";
import { DOCTOR_VS_LAWYER_BLOG_SLUG, DOCTOR_VS_LAWYER_FAQS } from "@/lib/data/doctor-vs-lawyer-blog";
import { BEST_PASSWORD_MANAGERS_BLOG_SLUG, BEST_PASSWORD_MANAGERS_FAQS } from "@/lib/data/best-password-managers-blog";
import { BEST_LIVE_TV_BLOG_SLUG, BEST_LIVE_TV_FAQS } from "@/lib/data/best-live-tv-streaming-blog";
import { AMEX_ZELLE_BLOG_SLUG, AMEX_ZELLE_FAQS } from "@/lib/data/amex-zelle-blog";
import { PRICE_CHECK_DEC_2026_BLOG_SLUG, PRICE_CHECK_DEC_2026_FAQS } from "@/lib/data/price-check-dec-2026-blog";
import { COURSE_PLATFORM_COST_BLOG_SLUG, COURSE_PLATFORM_COST_FAQS } from "@/lib/data/course-platform-cost-blog";
import { NEWSLETTER_PLATFORM_COSTS_BLOG_SLUG, NEWSLETTER_PLATFORM_COSTS_FAQS } from "@/lib/data/newsletter-platform-costs-blog";
import { LLC_FORMATION_COST_BLOG_SLUG, LLC_FORMATION_COST_FAQS } from "@/lib/data/llc-formation-cost-blog";
import { BUDGETING_APP_COSTS_BLOG_SLUG, BUDGETING_APP_COSTS_FAQS } from "@/lib/data/budgeting-app-costs-blog";
import { BABBEL_COST_BLOG_SLUG, BABBEL_COST_FAQS } from "@/lib/data/babbel-cost-blog";
import { PS5_OR_XBOX_BLOG_SLUG, PS5_OR_XBOX_FAQS } from "@/lib/data/ps5-or-xbox-blog";
import { ARC_ALTERNATIVES_BLOG_SLUG, ARC_ALTERNATIVES_FAQS } from "@/lib/data/arc-alternatives-blog";
import { ZERO_BASED_BUDGETING_BLOG_SLUG, ZERO_BASED_BUDGETING_FAQS } from "@/lib/data/zero-based-budgeting-apps-blog";
import { TAX_BRACKETS_BLOG_SLUG, TAX_BRACKETS_FAQS } from "@/lib/data/tax-brackets-blog";
import { HULU_LIVE_SPORTS_BLOG_SLUG, HULU_LIVE_SPORTS_FAQS } from "@/lib/data/hulu-live-sports-blog";
import { YOUTUBE_TV_PRICE_BLOG_SLUG, YOUTUBE_TV_PRICE_FAQS } from "@/lib/data/youtube-tv-price-increase-blog";
import { MS_TODO_ALTERNATIVES_BLOG_SLUG, MS_TODO_ALTERNATIVES_FAQS } from "@/lib/data/microsoft-to-do-alternatives-blog";
import { BLOG_FANOUT } from "@/lib/data/blog-fanout-qa";

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogListItem {
  position: number;
  name: string;
  anchor: string; // in-page anchor (e.g. "aws") — appended after #
}

export interface BlogSchemaExtras {
  /** Override JSON-LD Article.author with a named Person. */
  author?: { name: string; url?: string };
  faqs?: BlogFaq[];
  itemList?: {
    name: string;
    description?: string;
    items: BlogListItem[];
  };
}

export const BLOG_SCHEMA_EXTRAS: Record<string, BlogSchemaExtras> = {
  // Dec 2026 repo rewrites: FAQs mirror each post's visible FAQ section.
  [VERIZON_PRICE_BLOG_SLUG]: { faqs: VERIZON_PRICE_FAQS },
  [HBO_PARAMOUNT_BUNDLE_BLOG_SLUG]: { faqs: HBO_PARAMOUNT_BUNDLE_FAQS },
  [GROK_5_BETA_BLOG_SLUG]: { faqs: GROK_5_BETA_FAQS },
  [FILE_TAXES_FREE_BLOG_SLUG]: { faqs: FILE_TAXES_FREE_FAQS },
  [PRICE_CHECK_DEC_2026_BLOG_SLUG]: { faqs: PRICE_CHECK_DEC_2026_FAQS },
  [COURSE_PLATFORM_COST_BLOG_SLUG]: { faqs: COURSE_PLATFORM_COST_FAQS },
  [NEWSLETTER_PLATFORM_COSTS_BLOG_SLUG]: { faqs: NEWSLETTER_PLATFORM_COSTS_FAQS },
  [LLC_FORMATION_COST_BLOG_SLUG]: { faqs: LLC_FORMATION_COST_FAQS },
  [BUDGETING_APP_COSTS_BLOG_SLUG]: { faqs: BUDGETING_APP_COSTS_FAQS },
  [BABBEL_COST_BLOG_SLUG]: { faqs: BABBEL_COST_FAQS },
  [PS5_OR_XBOX_BLOG_SLUG]: { faqs: PS5_OR_XBOX_FAQS },
  [ARC_ALTERNATIVES_BLOG_SLUG]: { faqs: ARC_ALTERNATIVES_FAQS },
  [ZERO_BASED_BUDGETING_BLOG_SLUG]: { faqs: ZERO_BASED_BUDGETING_FAQS },
  [TAX_BRACKETS_BLOG_SLUG]: { faqs: TAX_BRACKETS_FAQS },
  [HULU_LIVE_SPORTS_BLOG_SLUG]: { faqs: HULU_LIVE_SPORTS_FAQS },
  [YOUTUBE_TV_PRICE_BLOG_SLUG]: { faqs: YOUTUBE_TV_PRICE_FAQS },
  [MS_TODO_ALTERNATIVES_BLOG_SLUG]: { faqs: MS_TODO_ALTERNATIVES_FAQS },
  [BEST_STREAMING_2026_BLOG_SLUG]: { faqs: BEST_STREAMING_2026_FAQS },
  [DISNEY_PLUS_VS_PEACOCK_BLOG_SLUG]: { faqs: DISNEY_PLUS_VS_PEACOCK_FAQS },
  [BEST_FOOD_DELIVERY_BLOG_SLUG]: { faqs: BEST_FOOD_DELIVERY_FAQS },
  [CHASE_CAPITAL_ONE_BLOG_SLUG]: { faqs: CHASE_CAPITAL_ONE_FAQS },
  [MARCUS_HYSA_BLOG_SLUG]: { faqs: MARCUS_HYSA_FAQS },
  [IKEA_WAYFAIR_BLOG_SLUG]: { faqs: IKEA_WAYFAIR_FAQS },
  [BEST_ROBOT_VACUUMS_BLOG_SLUG]: { faqs: BEST_ROBOT_VACUUMS_FAQS },
  [NORMAL_BLOOD_PRESSURE_BLOG_SLUG]: { faqs: NORMAL_BLOOD_PRESSURE_FAQS },
  [HOME_DEPOT_CARD_BLOG_SLUG]: { faqs: HOME_DEPOT_CARD_FAQS },
  [WALMART_APPLE_PAY_BLOG_SLUG]: { faqs: WALMART_APPLE_PAY_FAQS },
  [TARGET_APPLE_PAY_BLOG_SLUG]: { faqs: TARGET_APPLE_PAY_FAQS },
  [BEST_KEURIG_PODS_BLOG_SLUG]: { faqs: BEST_KEURIG_PODS_FAQS },
  [WELLS_FARGO_ZELLE_BLOG_SLUG]: { faqs: WELLS_FARGO_ZELLE_FAQS },
  [CHICK_FIL_A_BREAKFAST_BLOG_SLUG]: { faqs: CHICK_FIL_A_BREAKFAST_FAQS },
  [CAVA_MENU_BLOG_SLUG]: { faqs: CAVA_MENU_FAQS },
  [MERCEDES_ALTERNATIVES_BLOG_SLUG]: { faqs: MERCEDES_ALTERNATIVES_FAQS },
  [BEST_ANTIVIRUS_BLOG_SLUG]: { faqs: BEST_ANTIVIRUS_FAQS },
  [BEST_CRM_BLOG_SLUG]: { faqs: BEST_CRM_FAQS },
  [BEST_AI_CHATBOTS_BLOG_SLUG]: { faqs: BEST_AI_CHATBOTS_FAQS },
  [DOCTOR_VS_LAWYER_BLOG_SLUG]: { faqs: DOCTOR_VS_LAWYER_FAQS },
  [BEST_PASSWORD_MANAGERS_BLOG_SLUG]: { faqs: BEST_PASSWORD_MANAGERS_FAQS },
  [BEST_LIVE_TV_BLOG_SLUG]: { faqs: BEST_LIVE_TV_FAQS },
  [AMEX_ZELLE_BLOG_SLUG]: { faqs: AMEX_ZELLE_FAQS },
  // ROO-235: FAQs mirror the visible FAQ section of the repo article.
  "imax-vs-dolby-cinema-2026-is-the-premium-ticket-worth-it": { faqs: IMAX_DOLBY_FAQS },
  // ROO-272: FAQs mirror the visible FAQ section of the repo article.
  "iphone-duo-features": { faqs: IPHONE_DUO_FAQS },
  "how-to-get-a-cashiers-check": { faqs: CASHIERS_CHECK_FAQS },
  "temu-vs-shein-vs-amazon-where-to-shop-for-cheap-fashion-in-2026": { faqs: TEMU_SHEIN_AMAZON_FAQS },
  "best-browser-for-iphone-2026-safari-vs-chrome-vs-firefox": { faqs: IPHONE_BROWSER_FAQS },
  // ROO-273: FAQs mirror the visible FAQ section of the repo article.
  "what-is-antimalware-service-executable": { faqs: ANTIMALWARE_SERVICE_EXECUTABLE_FAQS },
  // ROO-235: FAQs mirror the visible FAQ section of the repo article; no personal byline.
  "macbook-pro-weight-2025-2026-complete-specs-comparison-guide": { faqs: MACBOOK_PRO_WEIGHT_FAQS },
  "macbook-pro-thickness-2024-2026-how-the-latest-models-compare": { faqs: MACBOOK_PRO_THICKNESS_FAQS },
  // ROO-406: FAQs mirror the visible FAQ section of the repo override.
  "macbook-air-weight-comparison-2025-2026-which-model-is-right-for-you": { faqs: MACBOOK_AIR_WEIGHT_FAQS },
  // ROO-276: FAQs mirror the visible FAQ section of the repo article.
  "how-to-compare-car-insurance-quotes": { faqs: COMPARE_CAR_INSURANCE_QUOTES_FAQS },
  "shopify-vs-woocommerce-vs-squarespace-2026": { faqs: SHOPIFY_WOO_SQUARESPACE_FAQS },
  "best-navigation-apps-2026-google-maps-waze-and-apple-maps-compared": { faqs: NAVIGATION_APPS_FAQS },
  "best-accounting-software-freelancers-2026": { faqs: BEST_ACCOUNTING_FREELANCERS_FAQS },
  "best-streaming-service-2026-hulu-vs-amazon-prime-vs-netflix": { faqs: STREAMING_SERVICES_FAQS },
  "best-productivity-apps-2026": { faqs: BEST_PRODUCTIVITY_APPS_FAQS },
  // YMYL rewrite: FAQs mirror the visible FAQ section of the repo override.
  "cheapest-car-insurance-companies-2026-ranked-and-compared": { faqs: CHEAPEST_CAR_INSURANCE_FAQS },
  "best-marvel-movies-ranked-2026-mcu-definitive-list": { faqs: MARVEL_MOVIES_RANKED_FAQS },
  // ROO-266: FAQs mirror the visible FAQ section of the repo article.
  "kdenlive-vs-shotcut-vs-davinci-resolve": { faqs: KDENLIVE_SHOTCUT_RESOLVE_FAQS },
  "best-cloud-platforms-2026": {
    faqs: BEST_CLOUD_PLATFORMS_FAQS,
    itemList: {
      name: "Best Cloud Platforms 2026: 8 Top Providers Compared",
      description:
        "Compare the 8 best cloud platforms of 2026 — pricing, free tiers, services, and use cases. AWS, Azure, GCP, Oracle, IBM, DigitalOcean, Linode, Vultr ranked.",
      items: [
        { position: 1, name: "Amazon Web Services (AWS)", anchor: "amazon-web-services-aws" },
        { position: 2, name: "Microsoft Azure", anchor: "microsoft-azure" },
        { position: 3, name: "Google Cloud (GCP)", anchor: "google-cloud-gcp" },
        { position: 4, name: "Oracle Cloud Infrastructure (OCI)", anchor: "oracle-cloud-infrastructure-oci" },
        { position: 5, name: "IBM Cloud", anchor: "ibm-cloud" },
        { position: 6, name: "DigitalOcean", anchor: "digitalocean" },
        { position: 7, name: "Linode (Akamai Cloud)", anchor: "linode-akamai-cloud" },
        { position: 8, name: "Vultr", anchor: "vultr" },
      ],
    },
  },
  // ROO-430: FAQs mirror the visible FAQ section. No personal byline.
  "best-free-microsoft-word-alternative-for-mac": { faqs: FREE_WORD_ALTERNATIVE_MAC_FAQS },
};

export function getBlogSchemaExtras(slug: string): BlogSchemaExtras | null {
  const extras = BLOG_SCHEMA_EXTRAS[slug];
  if (extras) return extras;
  // Any other post with a "Quick answers" section gets matching FAQPage markup.
  const fanout = BLOG_FANOUT[slug];
  return fanout ? { faqs: fanout.faqs } : null;
}
