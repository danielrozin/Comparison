import type { UxProfile } from "./types";

/**
 * We found no page where Airtable offers pictures of its product for publication, and no
 * video we could confirm as Airtable's own: YouTube refused our reader (31 December 2026).
 * So this uses our own drawing, with a link to Airtable's guide that shows the real screens.
 */
export const AIRTABLE_UX: UxProfile = {
  slug: "airtable",
  aliases: ["airtable-power", "airtable-workflows"],
  name: "Airtable",
  feel: "Part spreadsheet, part database: you work in a grid of rows and columns, and tables can link to each other.",
  media: {
    kind: "drawing",
    drawing: "sheet",
    alt: "Simple drawing of a grid with numbered rows and columns named Task, Owner, Start and Status",
    caption: "Our drawing of its grid view. The real screens are in Airtable's own guide for beginners.",
    credit: {
      name: "Airtable: Get started in 10 minutes",
      url: "https://www.airtable.com/guides/start/how-to-create-a-base",
    },
  },
  notes: {
    setup: {
      text: "Airtable's beginner guide has six steps: create a base, add your columns, fill in rows, sort and filter them, look at them in another view, and invite your team. You can also start from a template.",
      sources: ["quickStart"],
    },
    learning: {
      text: "A base holds everything for one job, and inside it are tables, records (the rows) and fields (the columns). Linking a record in one table to another table is the bigger idea to learn, and the beginner guide doesn't cover it.",
      sources: ["quickStart", "fields"],
    },
    daily: {
      text: "You start in a grid and can show the same records as a calendar, gallery, board or form. Timeline and Gantt views need a paid plan. The free plan stops at 1,000 records per base and five people who can edit.",
      sources: ["views", "plans"],
    },
    phone: {
      text: "iPhone, iPad and Android. Grid, calendar, gallery and Kanban views work in the apps. Timeline, Gantt and list views, automations and extensions don't. Formula and lookup fields can only be read there.",
      sources: ["mobile"],
    },
    accessibility: {
      text: "Airtable says it aims to follow WCAG 2.2 AA (page updated September 2026). An outside auditor checks it regularly, and you can request the accessibility report with a form.",
      sources: ["accessibility"],
    },
  },
  sources: {
    quickStart: {
      name: "Airtable Guides: Get started in 10 minutes",
      url: "https://www.airtable.com/guides/start/how-to-create-a-base",
    },
    fields: {
      name: "Airtable Support: Supported field types",
      url: "https://support.airtable.com/articles/4808831313-supported-field-types-in-airtable-overview",
    },
    views: {
      name: "Airtable Support: Getting started with views",
      url: "https://support.airtable.com/articles/5189551686-getting-started-with-airtable-views",
    },
    plans: { name: "Airtable Support: Plans overview", url: "https://support.airtable.com/docs/en/airtable-plans" },
    mobile: {
      name: "Airtable Support: Desktop and mobile differences",
      url: "https://support.airtable.com/articles/9609457174-airtable-desktop-and-mobile-feature-differences",
    },
    accessibility: { name: "Airtable: Accessibility", url: "https://www.airtable.com/company/accessibility" },
  },
  checkedOn: "2026-10-20",
};
