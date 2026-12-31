import type { UxProfile } from "./types";

/**
 * Sales Cloud, the sales software most people mean by "Salesforce". Salesforce also calls it
 * Agentforce Sales. We found no page that clears pictures of the product for publication, and
 * could not confirm a video as the maker's own. So this uses our own drawing, with a link to
 * Salesforce's own beginner lesson, which shows the real screen.
 */
export const SALESFORCE_UX: UxProfile = {
  slug: "salesforce",
  name: "Salesforce",
  feel: "Many apps in one: a bar of tabs changes with the app you open, and an administrator decides much of what you see.",
  media: {
    kind: "drawing",
    drawing: "crm-top-tabs",
    alt: "Simple drawing of a sales tool with a bar of tabs across the top, a grid button for switching apps, and a table of deals below",
    caption: "Our drawing of the layout. Salesforce shows the real screen in its own beginner lesson.",
    credit: {
      name: "Trailhead: Navigation and setup in Lightning Experience",
      url: "https://trailhead.salesforce.com/content/learn/modules/lex_implementation_basics/lex_implementation_basics_setup",
    },
  },
  notes: {
    setup: {
      text: "The Free Suite, for two people, has a guided setup for sales, service and email marketing. Larger editions, from Pro Suite up, can be customized and automated further, so there is more to decide before a team starts.",
      sources: ["free", "pricing"],
    },
    learning: {
      text: "Work is split into apps, such as one for sales. Each app has its own navigation bar of items, for example leads or opportunities, which are possible sales. The App Launcher finds other apps and items by name.",
      sources: ["navigation", "pricing"],
    },
    daily: {
      text: "You move between items on the navigation bar, and a list you open stays there as a tab until you log out, or longer if you add it. Forecasting and sales quotes start at Pro Suite.",
      sources: ["navigation", "pricing"],
    },
    phone: {
      text: "iPhone and Android, included with every edition. It shows the same information as the web version and many of your company's changes to it. Some data and actions aren't in the app, and Salesforce sends you to a computer for those.",
      sources: ["phone"],
    },
    accessibility: {
      text: "Salesforce says it strives for WCAG 2.2 AA. It publishes accessibility reports, among them one for Sales Cloud from its Winter '26 release and ones for the iPhone and Android apps from September 2026.",
      sources: ["accessibility"],
    },
  },
  sources: {
    free: { name: "Salesforce: Free Suite questions and answers", url: "https://www.salesforce.com/crm/free-crm/faq/" },
    pricing: { name: "Salesforce: Sales Cloud pricing", url: "https://www.salesforce.com/sales/pricing/" },
    navigation: {
      name: "Trailhead: Navigation and setup in Lightning Experience",
      url: "https://trailhead.salesforce.com/content/learn/modules/lex_implementation_basics/lex_implementation_basics_setup",
    },
    phone: {
      name: "Salesforce Help: Salesforce mobile app",
      url: "https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app.htm&type=5",
    },
    accessibility: {
      name: "Salesforce: Product accessibility status",
      url: "https://www.salesforce.com/company/legal/508_accessibility/",
    },
  },
  checkedOn: "2026-12-31",
};
