import type { UxProfile } from "./types";

/**
 * We found no page where Pipedrive clears pictures of its product for publication, and could
 * not confirm a video as its own. So this uses our own drawing, with a link to Pipedrive's
 * own help article on the pipeline, which shows the real screen.
 */
export const PIPEDRIVE_UX: UxProfile = {
  slug: "pipedrive",
  name: "Pipedrive",
  feel: "Built around one picture: every possible sale is a card that you move from stage to stage until it is won or lost.",
  media: {
    kind: "drawing",
    drawing: "deal-pipeline",
    alt: "Simple drawing of a sales tool with a narrow bar of icons on the left and deal cards arranged by sales stage",
    caption: "Our drawing of the layout. Pipedrive shows the real screen in its own help.",
    credit: { name: "Pipedrive Help: Pipeline view", url: "https://support.pipedrive.com/en/article/pipeline-view" },
  },
  notes: {
    setup: {
      text: "The free trial lasts 14 days and needs no credit card. You can bring in people, organizations and deals from an Excel or CSV file: Pipedrive matches the columns to its own fields by name, and you check a preview before anything is added.",
      sources: ["pricing", "importing"],
    },
    learning: {
      text: "A deal is a possible sale to a person or an organization. A lead is someone you haven't judged ready yet, and can be turned into a deal. An activity is a step toward the sale, such as a call.",
      sources: ["data"],
    },
    daily: {
      text: "Each deal is a card with its title, contact, value and owner, sorted by the next activity. Once won or lost, it leaves the view. Icons on the left lead to the other sections. Email sync and automations start at the Growth plan.",
      sources: ["pipeline", "interface", "limits"],
    },
    phone: {
      text: "iPhone and Android, with your pipeline, activities, calendar and contacts. You can work without a connection, and changes sync later. The business card scanner is on Android only, and on iPhone only outgoing calls made in the app are logged.",
      sources: ["phone", "offline"],
    },
    accessibility: {
      text: "We found no public accessibility report or WCAG statement in Pipedrive's help. It has keyboard shortcuts for adding, searching and moving between sections, which you can switch off, and a light and a dark mode.",
      sources: ["interface"],
    },
  },
  sources: {
    pricing: { name: "Pipedrive: Pricing", url: "https://www.pipedrive.com/en/pricing" },
    importing: {
      name: "Pipedrive Help: Importing data with spreadsheets",
      url: "https://support.pipedrive.com/en/article/importing-data-into-pipedrive-with-spreadsheets",
    },
    limits: {
      name: "Pipedrive Help: Usage limits",
      url: "https://support.pipedrive.com/en/article/usage-limits-in-pipedrive",
    },
    data: {
      name: "Pipedrive Help: How data is organized",
      url: "https://support.pipedrive.com/en/article/how-is-pipedrive-data-organized",
    },
    pipeline: { name: "Pipedrive Help: Pipeline view", url: "https://support.pipedrive.com/en/article/pipeline-view" },
    interface: { name: "Pipedrive Help: Interface", url: "https://support.pipedrive.com/en/article/quick-actions-in-pipedrive" },
    phone: {
      name: "Pipedrive Help: What the mobile apps can do",
      url: "https://support.pipedrive.com/en/article/what-features-do-the-mobile-apps-have",
    },
    offline: {
      name: "Pipedrive Help: Do the mobile apps work offline?",
      url: "https://support.pipedrive.com/en/article/do-the-mobile-apps-work-offline",
    },
  },
  checkedOn: "2026-10-25",
};
