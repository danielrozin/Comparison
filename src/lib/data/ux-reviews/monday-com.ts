import type { UxProfile } from "./types";

/**
 * The picture is one of the product images monday.com offers for download in its
 * press kit (monday.com/newsroom/press-kit/logos, read 30 December 2026). The kit
 * shows a small copy; this is the maker's own full-size file of the same picture.
 */
export const MONDAY_COM_UX: UxProfile = {
  slug: "monday-com",
  name: "Monday.com",
  feel: "Visual: every task or project is a row, and colored columns show details such as its status and owner.",
  media: {
    kind: "image",
    src: "https://monday.com/p/wp-content/uploads/2026/07/AI_Work-Portfolio-Dashboard-PM-Agents.png",
    alt: "Monday.com board listing projects in rows, with colored status, priority and progress columns",
    caption: "A promotional picture from monday.com's press kit, with labels added by monday.com on top of the board.",
    credit: { name: "Image: monday.com press kit", url: "https://monday.com/newsroom/press-kit/logos" },
  },
  notes: {
    setup: {
      text: "Open the Template center, check a template's preview and press Use template. Then change it to fit your work.",
      sources: ["templates"],
    },
    learning: {
      text: "A board is made of groups, rows and columns, whether it tracks tasks, projects or clients.",
      sources: ["board"],
    },
    daily: {
      text: "You update the board itself: change a colored status, an owner or a date in its row. You can sort and filter a long board.",
      sources: ["board", "status"],
    },
    phone: {
      text: "iPhone, iPad and Android. The app can show a board as a table, a calendar, a timeline or a Kanban board, if your plan includes that view. Dashboards can be viewed but not edited, and Gantt charts need a browser.",
      sources: ["mobileApps", "mobileViews", "mobileDashboards"],
    },
    accessibility: {
      text: "monday.com says it is still working toward WCAG 2.1 AA. Its guide says editing with a screen reader is limited and keyboard-only use is partly supported (November 2026).",
      sources: ["accessibility", "screenReaders"],
    },
  },
  sources: {
    templates: {
      name: "monday.com Support: Templates",
      url: "https://support.monday.com/hc/en-us/articles/360001362625-monday-com-templates",
    },
    board: {
      name: "monday.com Support: The basics of a board",
      url: "https://support.monday.com/hc/en-us/articles/115005317249",
    },
    status: {
      name: "monday.com Support: The Status Column",
      url: "https://support.monday.com/hc/en-us/articles/360001269685-The-Status-Column",
    },
    mobileApps: {
      name: "monday.com Support: Mobile apps",
      url: "https://support.monday.com/hc/en-us/articles/115005317225-monday-com-mobile-apps-iPhone-iPad-tablet-and-Android",
    },
    mobileViews: {
      name: "monday.com Support: Board views on mobile",
      url: "https://support.monday.com/hc/en-us/articles/360015740220-Mobile-app-board-views",
    },
    mobileDashboards: {
      name: "monday.com Support: Dashboards on mobile",
      url: "https://support.monday.com/hc/en-us/articles/360015527099-Mobile-app-Dashboards",
    },
    accessibility: {
      name: "monday.com Support: Accessibility",
      url: "https://support.monday.com/hc/en-us/articles/360000571925-Accessibility-on-monday-com",
    },
    screenReaders: {
      name: "monday.com Support: Boards with screen readers",
      url: "https://support.monday.com/hc/en-us/articles/33660661840530-Using-monday-com-boards-with-screen-readers",
    },
  },
  checkedOn: "2026-12-29",
};
