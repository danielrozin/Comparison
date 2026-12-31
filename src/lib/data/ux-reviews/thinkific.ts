import type { UxProfile } from "./types";

/** Our own drawing, with a link to Thinkific's own tour of its dashboard. */
export const THINKIFIC_UX: UxProfile = {
  slug: "thinkific",
  name: "Thinkific",
  feel: "Orderly: every tool sits in one menu on the left, from courses and landing pages to sales and students.",
  media: {
    kind: "drawing",
    drawing: "course-site-admin",
    alt: "Simple drawing of a course site's control page, with a menu on the left, three sales figures across the top and a row of recently edited courses below",
    caption: "Our drawing of the layout. Thinkific describes the real screen in its own tour of the dashboard.",
    credit: {
      name: "Thinkific Help: The admin dashboard, a closer look",
      url: "https://support.thinkific.com/hc/en-us/articles/360030719833-Admin-Dashboard-A-Closer-Look",
    },
  },
  notes: {
    setup: {
      text: "You start with a 30-day trial of the whole platform, as there is no free plan. New sites show a checklist of first steps on the dashboard, and a site builder and landing pages come with every plan.",
      sources: ["pricing", "dashboard"],
    },
    learning: {
      text: "The left menu is the map. Products holds courses, communities, downloads and coaching. Channels holds your website and landing pages. Marketing, Sales and Users each have their own tools.",
      sources: ["dashboard"],
    },
    daily: {
      text: "The home page shows your revenue, leads and new accounts, with the products you edited last below. Courses are unlimited on every plan. On Start you can't send bulk email to students, take PayPal or remove Thinkific's branding.",
      sources: ["dashboard", "pricing"],
    },
    phone: {
      text: "The iPhone and Android app is for students. It has no offline mode, though some lesson files can be downloaded. Buying products and opening certificates need the web. You can't run your school from the app. An app under your own name costs $199 a month extra.",
      sources: ["app", "pricing"],
    },
    accessibility: {
      text: "Thinkific says its new student pages, such as sign-in, checkout and the course player, meet WCAG 2.1 AA as of September 24, 2026, after outside audits. The tools you build courses with are not yet verified. The full report is sent on request.",
      sources: ["accessibility"],
    },
  },
  sources: {
    pricing: { name: "Thinkific: Pricing", url: "https://www.thinkific.com/pricing/" },
    dashboard: {
      name: "Thinkific Help: The admin dashboard, a closer look",
      url: "https://support.thinkific.com/hc/en-us/articles/360030719833-Admin-Dashboard-A-Closer-Look",
    },
    app: {
      name: "Thinkific Help: Mobile app questions",
      url: "https://support.thinkific.com/hc/en-us/articles/10114502955671-Mobile-App-FAQ-Frequently-Asked-Questions",
    },
    accessibility: { name: "Thinkific: Accessibility statement", url: "https://www.thinkific.com/accessibility/" },
  },
  checkedOn: "2026-12-24",
};
