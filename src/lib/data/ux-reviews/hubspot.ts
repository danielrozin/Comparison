import type { UxProfile } from "./types";

/**
 * We found no page where HubSpot clears pictures of its product for publication, and we
 * could not confirm a video as HubSpot's own. So this uses our own drawing, with a link to
 * HubSpot's own guide to its screen (last updated September 15, 2026).
 */
export const HUBSPOT_UX: UxProfile = {
  slug: "hubspot",
  name: "HubSpot",
  feel: "One big toolbox: marketing, sales and service share the same customer records, and one long menu leads to all of it.",
  media: {
    kind: "drawing",
    drawing: "crm-icon-bar-deals",
    alt: "Simple drawing of a sales tool with a narrow bar of icons on the left, a search box along the top and deals sorted into columns by stage",
    caption: "Our drawing of the layout. HubSpot explains the real screen in its own guide.",
    credit: {
      name: "HubSpot Knowledge Base: A guide to HubSpot's navigation",
      url: "https://knowledge.hubspot.com/help-and-resources/a-guide-to-hubspots-navigation",
    },
  },
  notes: {
    setup: {
      text: "You can open a free account for up to 2 users without a card. A Quick Create button at the top of the screen adds your first contact, company, deal, ticket or task.",
      sources: ["free", "navigation"],
    },
    learning: {
      text: "Everything is a record: a person is a contact, their employer a company, a possible sale a deal, and a request for help a ticket. You link them to each other, and deals move through stages that match how you sell.",
      sources: ["objects"],
    },
    daily: {
      text: "The menu on the left stays folded to icons until you point at it, and you can bookmark up to ten pages. Search, settings and an AI assistant are along the top. The free plan stops at 1,000 contacts and 2,000 emails a month.",
      sources: ["navigation", "free"],
    },
    phone: {
      text: "iPhone and Android, free to download. The app opens on your tasks, meetings and emails. You can call, see who is calling, update deals, record a meeting and look at reports.",
      sources: ["phone"],
    },
    accessibility: {
      text: "HubSpot's statement, last changed in February 2023, says it aims at WCAG 2.1 AA, but only for its public websites. We found no statement or public report on the app itself.",
      sources: ["accessibility"],
    },
  },
  sources: {
    free: { name: "HubSpot: Free tools", url: "https://www.hubspot.com/pricing/crm" },
    navigation: {
      name: "HubSpot Knowledge Base: A guide to HubSpot's navigation",
      url: "https://knowledge.hubspot.com/help-and-resources/a-guide-to-hubspots-navigation",
    },
    objects: {
      name: "HubSpot Knowledge Base: Objects and records",
      url: "https://knowledge.hubspot.com/records/understand-objects",
    },
    phone: { name: "HubSpot: Mobile app", url: "https://www.hubspot.com/products/mobile" },
    accessibility: {
      name: "HubSpot: Website accessibility statement",
      url: "https://legal.hubspot.com/website-accessibility",
    },
  },
  checkedOn: "2026-12-26",
};
