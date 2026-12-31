import type { UxProfile } from "./types";

/**
 * We found no page where ActiveCampaign clears pictures of its product for publication,
 * and no video that we could confirm as its own. So this uses our own drawing, with a
 * link to its guide to the screen.
 */
export const ACTIVECAMPAIGN_UX: UxProfile = {
  slug: "activecampaign",
  name: "ActiveCampaign",
  feel: "A large toolbox: each icon on the left opens another area, from contacts and automations to deals and your website.",
  media: {
    kind: "drawing",
    drawing: "icon-strip-and-panel",
    alt: "Simple drawing of a screen with a narrow strip of icons on the far left, an open panel of menu items beside it, a bar along the top, and a home page with suggestions from the AI",
    caption: "Our drawing of the layout. ActiveCampaign describes the real screen in its own guide.",
    credit: {
      name: "ActiveCampaign Help: Navigating your account",
      url: "https://help.activecampaign.com/hc/en-us/articles/5650432191900-Navigating-your-ActiveCampaign-account",
    },
  },
  notes: {
    setup: {
      text: "You start with a free 14-day trial, and a Smart Start Guide on the home page takes you through three setup tasks. The trial is based on the Pro plan, so some of what you try isn't in the cheaper Starter and Plus plans.",
      sources: ["navigate", "plans"],
    },
    learning: {
      text: "Icons on the left stand for areas such as Contacts, Automations, Email, Deals and Website, and each opens a panel with its own list. Automations are the part to learn: something a contact does starts a chain of steps you set.",
      sources: ["navigate", "plans"],
    },
    daily: {
      text: "New accounts open on a home page built around the AI, called Active Intelligence, and an icon in the top bar opens a panel where you can chat with it. On the Starter plan, an automation stops at five actions. The plans that lift that limit start with Plus.",
      sources: ["navigate", "pricing"],
    },
    phone: {
      text: "iPhone and Android, for contacts, deals, tasks, campaign reports, texts and WhatsApp chats. The app needs an internet connection and a second sign-in step. On Android you can't filter email campaigns in the Recent Activities tab.",
      sources: ["phone"],
    },
    accessibility: {
      text: "We found no public accessibility report or WCAG statement for ActiveCampaign. A 2021 post on its blog says that its product work includes accessibility standards, but doesn't name one.",
      sources: ["inclusive"],
    },
  },
  sources: {
    navigate: {
      name: "ActiveCampaign Help: Navigating your account",
      url: "https://help.activecampaign.com/hc/en-us/articles/5650432191900-Navigating-your-ActiveCampaign-account",
    },
    plans: {
      name: "ActiveCampaign Help: Overview of plans",
      url: "https://help.activecampaign.com/hc/en-us/articles/14251311251356-Overview-of-ActiveCampaign-plans",
    },
    pricing: { name: "ActiveCampaign: Pricing", url: "https://www.activecampaign.com/pricing" },
    phone: {
      name: "ActiveCampaign Help: Mobile app overview",
      url: "https://help.activecampaign.com/hc/en-us/articles/360000684464-ActiveCampaign-Mobile-app-overview",
    },
    inclusive: {
      name: "ActiveCampaign blog: Being inclusive means including all",
      url: "https://www.activecampaign.com/blog/being-inclusive-means-including-all",
    },
  },
  checkedOn: "2026-12-28",
};
