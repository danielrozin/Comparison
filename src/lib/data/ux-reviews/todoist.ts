import type { UxProfile } from "./types";

/**
 * Doist's press page (https://doist.com/press) offers no pictures of Todoist. Todoist's
 * getting started article has Todoist's own videos in it, but not their titles, and
 * YouTube did not open for our reader, so no video is named here. This is our own
 * drawing, with a link to that article.
 *
 * That article says boards need a paid plan; the board article (updated 10 December
 * 2026) lists every plan. The daily note follows the board article.
 */
export const TODOIST_UX: UxProfile = {
  slug: "todoist",
  name: "Todoist",
  feel: "Quick to type into: you write the task and its date in one line, and Today collects what is due.",
  media: {
    kind: "drawing",
    drawing: "projects-and-sections",
    alt: "Simple drawing of a to-do app with Inbox, Today, Upcoming and a list of projects on the left, and one project's tasks under two headings with small colored flags on the right",
    caption: "Our drawing of the layout. The real screen is in the videos of Todoist's own getting started guide.",
    credit: {
      name: "Todoist Help: Get started with Todoist",
      url: "https://www.todoist.com/help/todoist/get-started/get-started-with-todoist-OgNNJR",
    },
  },
  notes: {
    setup: {
      text: "You create a project and add tasks to it. Type the date as part of the task, such as \"Buy grapes today\", and Todoist schedules it. Tasks without a project wait in the Inbox.",
      sources: ["getStarted"],
    },
    learning: {
      text: "Projects hold tasks, sections split a project, and big tasks can have sub-tasks. Labels, four priority levels and filters, which are saved searches, come later if you want them. Quick Add has shortcuts, such as # for a project.",
      sources: ["getStarted", "glossary", "quickAdd"],
    },
    daily: {
      text: "Today shows what is due across all your projects, and Upcoming shows the days ahead. The free plan holds 5 personal projects. You can show a project as a list or a board on every plan; calendar and table layouts need a paid one.",
      sources: ["getStarted", "pricing", "layouts"],
    },
    phone: {
      text: "iPhone and Android. On an iPhone you can put tasks on the Home Screen and Lock Screen. Boards don't work in the Upcoming view on phones, and bringing lists over from Microsoft To Do needs a web browser.",
      sources: ["quickAdd", "widgets", "layouts", "importer"],
    },
    accessibility: {
      text: "We found no public accessibility report from Todoist. Its 2026 list of changes does name fixes for screen readers, on the web and for VoiceOver on iPhone, the latest in December.",
      sources: ["changelog"],
    },
  },
  sources: {
    getStarted: {
      name: "Todoist Help: Get started with Todoist",
      url: "https://www.todoist.com/help/todoist/get-started/get-started-with-todoist-OgNNJR",
    },
    glossary: {
      name: "Todoist Help: Glossary",
      url: "https://www.todoist.com/help/todoist/get-started/todoist-glossary-cA60laWMH",
    },
    quickAdd: {
      name: "Todoist Help: Task Quick Add",
      url: "https://www.todoist.com/help/todoist/features/use-task-quick-add-in-todoist-va4Lhpzz",
    },
    pricing: { name: "Todoist: Pricing", url: "https://www.todoist.com/pricing" },
    layouts: {
      name: "Todoist Help: Board layout",
      url: "https://www.todoist.com/help/todoist/features/use-the-board-layout-in-todoist-AiAVsyEI",
    },
    widgets: {
      name: "Todoist Help: Widgets on Apple devices",
      url: "https://www.todoist.com/help/todoist/features/use-a-todoist-widget-on-an-apple-device-ptRdme",
    },
    importer: {
      name: "Todoist Help: Import from Microsoft To Do",
      url: "https://www.todoist.com/help/todoist/get-started/import-your-tasks-from-microsoft-to-do-to-todoist-X3sj3sRcO",
    },
    changelog: {
      name: "Todoist Help: 2026 changelog",
      url: "https://www.todoist.com/help/todoist/product-updates/2026-changelog-HD3jJAtLd",
    },
  },
  checkedOn: "2026-12-29",
};
