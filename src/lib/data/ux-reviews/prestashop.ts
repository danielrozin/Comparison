import type { UxProfile } from "./types";

/**
 * We found no PrestaShop press kit that clears product screens, and no licence for the
 * pictures in its user documentation. So this uses our own drawing and links
 * to the page of PrestaShop's own guide that shows the real screen. We found no recent video
 * of the back office on its official channels.
 *
 * The notes are about the free Classic version, on PrestaShop 9. The Hosted plan is
 * based on PrestaShop 8 (prestashop.com/prestashop-offers/hosted, read 31 December 2026).
 */

export const PRESTASHOP_UX: UxProfile = {
  slug: "prestashop",
  name: "PrestaShop",
  feel: "Built only for running a shop. With the free version, you arrange the server it runs on yourself.",
  media: {
    kind: "drawing",
    drawing: "store-three-menus",
    alt: "Simple drawing of a shop's back office with menus named Sell, Improve and Configure on the left, and a dashboard with a date range, activity figures and a graph",
    caption: "Our drawing of the layout. The real screen is in PrestaShop's own guide.",
    credit: {
      name: "PrestaShop Docs: Discovering the administration area",
      url: "https://docs.prestashop-project.org/v.9-documentation/user-guide/discovering-administration-area",
    },
  },
  notes: {
    setup: {
      text: "For the free version, you create a database, upload the files to your web server and go through a six-step installer. PrestaShop also sells a Hosted plan, where the shop is installed for you.",
      sources: ["install", "offers"],
    },
    learning: {
      text: "The menu has three parts. Sell holds orders, products and customers. Improve holds modules, design, shipping and payment. Configure holds the settings. Modules are add-ons that give the shop more functions.",
      sources: ["backOffice", "offers"],
    },
    daily: {
      text: "The dashboard shows visitors, active carts, pending orders and sales for the dates you choose, and can compare them with an earlier period. The Classic version is free to download, without hosting or a domain.",
      sources: ["backOffice", "offers"],
    },
    phone: {
      text: "PrestaShop says there is no official app for running your shop. You open the back office in your phone's browser, where every function is available. It suggests this for quick jobs, such as following orders, and a computer for the rest.",
      sources: ["phone"],
    },
    accessibility: {
      text: "PrestaShop says the theme that comes with version 9.1 meets over 95% of the EU accessibility act's requirements (March 2026). That is about the shop your customers see. We found no statement about the back office you work in.",
      sources: ["release"],
    },
  },
  sources: {
    install: {
      name: "PrestaShop Docs: Installing PrestaShop",
      url: "https://docs.prestashop-project.org/v.9-documentation/getting-started/installing-prestashop",
    },
    backOffice: {
      name: "PrestaShop Docs: Discovering the administration area",
      url: "https://docs.prestashop-project.org/v.9-documentation/user-guide/discovering-administration-area",
    },
    offers: { name: "PrestaShop: Offers", url: "https://prestashop.com/prestashop-offers/" },
    phone: {
      name: "PrestaShop Help: How to use PrestaShop on mobile",
      url: "https://help-center.prestashop.com/hc/en-us/articles/19477801030162--How-to-use-PrestaShop-on-mobile",
    },
    release: {
      name: "PrestaShop: PrestaShop 9.1 is available",
      url: "https://build.prestashop-project.org/news/2026/prestashop-9-1-0-available/",
    },
  },
  checkedOn: "2026-12-24",
};
