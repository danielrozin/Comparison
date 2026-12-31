import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the product for publication, so this uses our
 * own drawing, based on HiBob's own article about Bob's redesign.
 * HiBob's help center sends visitors to a sign-in page, so the notes rest on its
 * product pages, its FAQ and its accessibility statement.
 */
export const HIBOB_UX: UxProfile = {
  slug: "hibob",
  name: "HiBob",
  feel: "Social for an HR tool: staff can post and react, while the menu stays in one place on the left.",
  media: {
    kind: "drawing",
    drawing: "hr-menu-and-banner",
    alt: "Simple drawing of an HR program with a menu of modules down the left side and, on the right, a company banner above a few posts",
    caption: "Our drawing of the layout, based on HiBob's own article about its redesign.",
    credit: {
      name: "HiBob: The Great Bob Makeover",
      url: "https://www.hibob.com/blog/bob-design-makeover-enhancing-ux-and-ui/",
    },
  },
  notes: {
    setup: {
      text: "HiBob's product is called Bob. You ask for a quote, choose the modules you need on top of the core, and get help setting it up. HiBob says mid-sized companies can go live in weeks, depending on size, setup and modules.",
      sources: ["faq", "pricing"],
    },
    learning: {
      text: "Everything starts from the menu on the left, which also holds your profile, search and settings. You can widen it to show the full name of each module, or fold it away for more room to work.",
      sources: ["design"],
    },
    daily: {
      text: "The core holds the employee database, documents, time off, workflows and reports. Reviews and goals, hiring, learning, payroll and time tracking are modules you add, so what you see depends on what your company bought.",
      sources: ["pricing"],
    },
    phone: {
      text: "iPhone and Android. Staff can look up coworkers, clock in and out, ask for time off and post shoutouts, and managers can approve requests. HiBob says your access is the same on a phone as on a laptop.",
      sources: ["mobile"],
    },
    accessibility: {
      text: "HiBob's statement of March 1, 2026 says the goal for the software is WCAG 2.2 AA, which it hasn't claimed to reach. We found no public report.",
      sources: ["accessibility"],
    },
  },
  sources: {
    pricing: { name: "HiBob: Pricing", url: "https://www.hibob.com/pricing-plans/" },
    faq: { name: "HiBob: Platform FAQ", url: "https://www.hibob.com/faq/" },
    design: { name: "HiBob: The Great Bob Makeover", url: "https://www.hibob.com/blog/bob-design-makeover-enhancing-ux-and-ui/" },
    mobile: { name: "HiBob: Mobile app", url: "https://www.hibob.com/platform/core/mobile-app/" },
    accessibility: {
      name: "HiBob: Accessibility statement",
      url: "https://www.hibob.com/privacy/hibobs-website-accessibility-statement/",
    },
  },
  checkedOn: "2026-12-30",
};
