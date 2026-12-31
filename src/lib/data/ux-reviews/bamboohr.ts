import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the product for publication, so this uses our
 * own drawing, based on BambooHR's own description of its Home page and left menu.
 * BambooHR's help center did not open for our reader on 31 December 2026, so the notes
 * rest on its price page, product pages and product updates.
 */
export const BAMBOOHR_UX: UxProfile = {
  slug: "bamboohr",
  aliases: ["bamboohr-management"],
  name: "BambooHR",
  feel: "Calm: a menu on the left, a Home page of small panels, and more shown to people who manage others.",
  media: {
    kind: "drawing",
    drawing: "hr-home-widgets",
    alt: "Simple drawing of an HR program with a menu down the left side and a home page of small panels, one for time off and others for who is out and celebrations",
    caption: "Our drawing of the layout, based on BambooHR's own description of its Home page.",
    credit: {
      name: "BambooHR: Insights Dashboard and homepage redesign",
      url: "https://www.bamboohr.com/product-updates/introducing-insights-dashboard-and-a-redesigned-home",
    },
  },
  notes: {
    setup: {
      text: "You choose one of three plans, Core, Pro or Elite, and then decide whether to add Payroll, Benefits Administration or Time & Attendance. Settings hold the access levels, which control what admins, managers and other employees get to see.",
      sources: ["pricing", "home"],
    },
    learning: {
      text: "The menu is on the left. Home is made of small panels, such as who's out, company links and celebrations. People with access to more data get more panels, and the Edit button at the top right changes which ones appear.",
      sources: ["menu", "home"],
    },
    daily: {
      text: "Time off and hiring are part of every plan. Open jobs are limited to 5 on Core, 25 on Pro and 50 on Elite. Reviews, 1:1s and goals start at Pro. Payroll and benefits administration are add-ons for US employees only.",
      sources: ["pricing"],
    },
    phone: {
      text: "iPhone and Android. Employees can ask for time off and sign documents, and managers can approve requests. Pay stubs, tax documents and time tracking are there too, depending on your plan.",
      sources: ["mobile"],
    },
    accessibility: {
      text: "We found no public accessibility report or statement for the software on BambooHR's product pages or in its Trust Center.",
      sources: ["trust"],
    },
  },
  sources: {
    pricing: { name: "BambooHR: Plans and pricing", url: "https://www.bamboohr.com/pricing" },
    menu: { name: "BambooHR: New user interface", url: "https://www.bamboohr.com/product-updates/new-user-interface" },
    home: {
      name: "BambooHR: Insights Dashboard and homepage redesign",
      url: "https://www.bamboohr.com/product-updates/introducing-insights-dashboard-and-a-redesigned-home",
    },
    mobile: { name: "BambooHR: Mobile app", url: "https://www.bamboohr.com/platform/hr-data-and-reporting/mobile-app" },
    trust: { name: "BambooHR: Trust Center", url: "https://trust.bamboohr.com/" },
  },
  checkedOn: "2026-10-26",
};
