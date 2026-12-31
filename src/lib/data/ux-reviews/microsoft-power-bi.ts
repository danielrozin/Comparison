import type { UxProfile } from "./types";

/**
 * Microsoft allows screenshots on websites only under conditions (see microsoft-teams.ts),
 * and we could not confirm a video. So this uses our own drawing, with a link to Microsoft's
 * own guide, which shows the real screen.
 */
export const MICROSOFT_POWER_BI_UX: UxProfile = {
  slug: "microsoft-power-bi",
  aliases: ["power-bi"],
  name: "Microsoft Power BI",
  feel: "Two places: you build a report on a canvas, mostly in a Windows program, then share it on the web.",
  media: {
    kind: "drawing",
    drawing: "report-canvas-panes",
    alt: "Simple drawing of a report with charts in the middle, a ribbon of buttons on top, and two panes on the right for chart types and data fields",
    caption: "Our drawing of the layout. Microsoft shows the real screen in its own guide.",
    credit: {
      name: "Microsoft Learn: Get started with Power BI Desktop",
      url: "https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-getting-started",
    },
  },
  notes: {
    setup: {
      text: "Power BI Desktop is a free program for Windows. You install it, choose Get Data, pick a file or database, and load it. You can also start in a web browser, where a report can be made from an Excel file.",
      sources: ["desktop", "service"],
    },
    learning: {
      text: "Three words come up early. A semantic model is your loaded data, a report is pages of charts built on it, and a dashboard is one page of tiles pinned from reports. Cleaning up data happens in a separate window, Power Query Editor.",
      sources: ["service", "desktop"],
    },
    daily: {
      text: "You tick data fields in one pane and choose a chart type in another, and the chart appears on the canvas. With a free license you work alone: sharing a report takes a Pro or Premium Per User license.",
      sources: ["desktop", "service", "pricing"],
    },
    phone: {
      text: "iPhone, iPad and Android, for viewing and filtering. Reports are made in Power BI Desktop and dashboards on the web, not in the app. Reports you have opened before can be read without a connection, but not those that query their source live.",
      sources: ["mobile", "offline"],
    },
    accessibility: {
      text: "Microsoft says all Power BI charts can be used with the keyboard, and that a screen reader reads out a chart's title, type and description. It assesses its products against WCAG levels A and AA, but its reports are in a search tool, where we couldn't open one for Power BI.",
      sources: ["accessibility", "reports"],
    },
  },
  sources: {
    desktop: {
      name: "Microsoft Learn: Get started with Power BI Desktop",
      url: "https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-getting-started",
    },
    service: {
      name: "Microsoft Learn: Get started in the Power BI service",
      url: "https://learn.microsoft.com/en-us/power-bi/fundamentals/service-get-started",
    },
    pricing: {
      name: "Microsoft: Power BI pricing",
      url: "https://www.microsoft.com/en-us/microsoft-fabric/features/power-bi/pricing",
    },
    mobile: {
      name: "Microsoft Learn: What are the Power BI mobile apps?",
      url: "https://learn.microsoft.com/en-us/power-bi/explore-reports/mobile/mobile-apps-for-mobile-devices",
    },
    offline: {
      name: "Microsoft Learn: View your data offline in the mobile apps",
      url: "https://learn.microsoft.com/en-us/power-bi/explore-reports/mobile/mobile-apps-offline-data",
    },
    accessibility: {
      name: "Microsoft Learn: Design Power BI reports for accessibility",
      url: "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-creating-reports",
    },
    reports: {
      name: "Microsoft: Accessibility conformance reports",
      url: "https://www.microsoft.com/en-us/accessibility/conformance-reports",
    },
  },
  checkedOn: "2026-12-01",
};
