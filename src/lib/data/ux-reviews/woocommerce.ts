import type { UxProfile } from "./types";

/**
 * We found no page that clears WooCommerce's product screens for publication, so
 * this uses our own drawing plus a video from the official WooCommerce channel
 * (August 19, 2025), with chapters on adding products and managing orders.
 *
 * Another way: WooCommerce's page on WordPress.org has six screenshots (ps.w.org/woocommerce/assets/),
 * and WordPress.org's plugin guidelines say "All code, data, and images — anything stored in
 * the plugin directory hosted on WordPress.org — must comply with the GPL or a
 * GPL-Compatible license." (developer.wordpress.org/plugins/wordpress-org/detailed-plugin-guidelines/,
 * copy of 30 December 2026). They have no captions and we could not open them.
 *
 * The accessibility report covers the shop that customers see, not the admin. The
 * note says so.
 */
export const WOOCOMMERCE_UX: UxProfile = {
  slug: "woocommerce",
  name: "WooCommerce",
  feel: "A shop added to WordPress: you manage products and orders from the same place as the rest of your site.",
  media: {
    kind: "drawing-video",
    drawing: "product-form",
    youtubeId: "g55J7UfTpzM",
    videoTitle: "How to set up WooCommerce and start selling: products, orders, and growth",
    alt: "Simple drawing of a product being edited: a long menu on the left, fields for name and price in the middle with tabs for general, stock and shipping, and a publish button on the right",
    caption: "Our drawing of the layout. Press play for WooCommerce's own video from August 2025, which covers adding products and managing orders.",
    credit: { name: "Video: WooCommerce on YouTube", url: "https://www.youtube.com/watch?v=g55J7UfTpzM" },
  },
  notes: {
    setup: {
      text: "You need a WordPress site first. Find WooCommerce on its Plugins screen, install and activate it. A setup wizard asks about your store and what you will sell, and a checklist then shows what to finish before you open.",
      sources: ["install", "wizard", "home"],
    },
    learning: {
      text: "Every product has a type: simple, grouped, external or variable, which means it comes in sizes or colors. For a simple product, price, stock and shipping sit in separate tabs of one box, called Product data.",
      sources: ["addProduct", "productSettings"],
    },
    daily: {
      text: "The Home screen shows sales, orders and products sold for today, this week or this month, plus a list of messages. The plugin is free. Hosting and many extensions cost extra.",
      sources: ["home", "pricing"],
    },
    phone: {
      text: "iPhone, iPad and Android. You can add products, create and update orders, and take payments in person. Only administrators and shop managers can use it, and the app's site statistics need the Jetpack plugin.",
      sources: ["mobile", "android", "ios"],
    },
    accessibility: {
      text: "WooCommerce says the shop your customers see largely meets WCAG 2.2 AA and that it is still fixing some issues. An outside firm's report from June 2025 left out the admin, the part you work in, where WooCommerce says some issues may still exist.",
      sources: ["report", "accessibility"],
    },
  },
  sources: {
    install: {
      name: "WooCommerce Docs: Installing WooCommerce",
      url: "https://woocommerce.com/document/installing-uninstalling-woocommerce/",
    },
    wizard: {
      name: "WooCommerce Docs: Setup wizard",
      url: "https://woocommerce.com/document/woocommerce-setup-wizard/",
    },
    home: { name: "WooCommerce Docs: Home screen", url: "https://woocommerce.com/document/home-screen/" },
    productSettings: {
      name: "WooCommerce: Product editor settings",
      url: "https://woocommerce.com/document/managing-products/product-editor-settings/",
    },
    addProduct: {
      name: "WooCommerce Docs: How to add a product",
      url: "https://woocommerce.com/document/managing-products/add-product/",
    },
    pricing: { name: "WooCommerce: Pricing", url: "https://woocommerce.com/pricing/" },
    mobile: { name: "WooCommerce Docs: Mobile app", url: "https://woocommerce.com/documentation/woocommerce/mobile/" },
    android: { name: "WooCommerce Docs: The Android app", url: "https://woocommerce.com/document/android/" },
    ios: { name: "WooCommerce Docs: The iPhone and iPad app", url: "https://woocommerce.com/document/woocommerce-ios/" },
    report: {
      name: "WooCommerce: Accessibility report, June 2025",
      url: "https://woocommerce.com/accessibility/woocommerce-accessibility-conformance-report/",
    },
    accessibility: { name: "WooCommerce: Accessibility", url: "https://woocommerce.com/accessibility/" },
  },
  checkedOn: "2026-12-22",
};
