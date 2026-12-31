import type { UxProfile } from "./types";

/** Our own drawing, with a link to Kajabi's own tour of its dashboard. */
export const KAJABI_UX: UxProfile = {
  slug: "kajabi",
  name: "Kajabi",
  feel: "Broad: courses, website, email and payments share one account, so there is more to find your way around at first.",
  media: {
    kind: "drawing",
    drawing: "course-dashboard-checklist",
    alt: "Simple drawing of a start page with four figures across the top, a checklist of setup steps below them and links to help at the bottom",
    caption: "Our drawing of the layout. Kajabi describes the real screen in its own tour of the dashboard.",
    credit: {
      name: "Kajabi Help: Navigate the dashboard",
      url: "https://help.kajabi.com/en/articles/17174353-navigate-the-dashboard",
    },
  },
  notes: {
    setup: {
      text: "You start with a 14-day free trial, as no free plan is listed. The first screen shows a setup checklist that walks you through the basics. New products start from a ready-made outline you can change.",
      sources: ["pricing", "dashboard", "products"],
    },
    learning: {
      text: "A product is what you make, such as a course, coaching, podcast or newsletter. An offer is what people buy to get it. Courses are built from modules, which hold lessons and quizzes. Pages and emails then point people to the offer.",
      sources: ["products"],
    },
    daily: {
      text: "The dashboard opens on four figures you choose. Emails and landing pages are unlimited on every plan. The limits are products and contacts: Basic allows 5 products and 2,500 contacts, and all your downloads together count as one product.",
      sources: ["dashboard", "pricing", "products"],
    },
    phone: {
      text: "There are two sides. Customers take courses, join coaching and post in communities in the Kajabi app for iPhone, iPad and Android. You use the Kajabi Creator app to follow sales, get alerts, edit contacts and add a video to a lesson.",
      sources: ["customerApp", "creatorApp"],
    },
    accessibility: {
      text: "Kajabi's policy says it strives to meet level AA of WCAG 2.1 on its website. It was last edited in May 2021 and doesn't mention the app or the sites customers build. In the app, customers can turn on captions in any language the site has added.",
      sources: ["policy", "customerApp"],
    },
  },
  sources: {
    pricing: { name: "Kajabi: Pricing", url: "https://kajabi.com/pricing" },
    dashboard: {
      name: "Kajabi Help: Navigate the dashboard",
      url: "https://help.kajabi.com/en/articles/17174353-navigate-the-dashboard",
    },
    products: {
      name: "Kajabi Help: Products overview",
      url: "https://help.kajabi.com/en/articles/17174383-kajabi-products-overview",
    },
    customerApp: {
      name: "Kajabi Help: Use a Kajabi mobile app",
      url: "https://help.kajabi.com/en/articles/17616207-use-a-kajabi-mobile-app",
    },
    creatorApp: {
      name: "Kajabi Help: The Kajabi Creator app",
      url: "https://help.kajabi.com/en/articles/17175659-explore-the-kajabi-creator-mobile-app",
    },
    policy: {
      name: "Kajabi: Accessibility policy (May 2021)",
      url: "https://legal.kajabi.com/policies/accessibility-policy",
    },
  },
  checkedOn: "2026-12-26",
};
