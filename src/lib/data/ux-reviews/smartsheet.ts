import type { UxProfile } from "./types";

/**
 * We found no press kit with product screens on smartsheet.com (30 December
 * 2026). So this uses our own drawing plus Smartsheet's own video.
 *
 * Its help pages disagree on whether a sheet can be created in the phone app,
 * so the phone note leaves that out.
 */
export const SMARTSHEET_UX: UxProfile = {
  slug: "smartsheet",
  name: "Smartsheet",
  feel: "Familiar if you live in spreadsheets: work is a grid of rows and columns that can turn into a chart or a board.",
  media: {
    kind: "drawing-video",
    drawing: "sheet",
    youtubeId: "mU-_92jV-iI",
    videoTitle: "Getting started in Smartsheet's timeline view",
    alt: "Simple drawing of a spreadsheet with numbered rows and columns named Task, Owner, Start and Status",
    caption:
      "Our drawing of the layout. Press play for the real screen in Smartsheet's own video about its timeline view, which needs a Business or Enterprise plan.",
    credit: { name: "Video: Smartsheet on YouTube", url: "https://www.youtube.com/watch?v=mU-_92jV-iI" },
  },
  notes: {
    setup: {
      text: "Press Create, choose Sheet and a starting view, and give it a name. You can also start from a template or import a file.",
      sources: ["createSheet"],
    },
    learning: {
      text: "A sheet is a grid: each row is a task or record, and each column is one thing you track about it. Newer views sit beside older ones, so some have two versions.",
      sources: ["createSheet", "views"],
    },
    daily: {
      text: "Buttons in the top toolbar switch the same data between a table, a board, a Gantt chart and other views, without changing it. Timeline view needs a Business or Enterprise plan.",
      sources: ["views"],
    },
    phone: {
      text: "iPhone and Android. Sheets open in several views, including a grid and one made for phones, and forms can be filled in offline.",
      sources: ["mobileControls", "mobileApp"],
    },
    accessibility: {
      text: "Smartsheet says it partly meets WCAG 2.1 AA and that not every area is accessible yet. It points screen reader users to JAWS with Chrome, or VoiceOver. Its full report is sent on request.",
      sources: ["accessibility"],
    },
  },
  sources: {
    createSheet: {
      name: "Smartsheet Help: Create a sheet",
      url: "https://help.smartsheet.com/learning-track/level-1-foundations/create-sheet",
    },
    views: {
      name: "Smartsheet Help: Sheet views",
      url: "https://help.smartsheet.com/articles/765715-grid-gantt-calendar-and-card-views",
    },
    mobileControls: {
      name: "Smartsheet Help: Mobile sheets and reports",
      url: "https://help.smartsheet.com/articles/2483555-mobile-sheet-and-report-controls-overview",
    },
    mobileApp: {
      name: "Smartsheet Help: Mobile app",
      url: "https://help.smartsheet.com/learning-track/get-started/mobile-app",
    },
    accessibility: {
      name: "Smartsheet: Accessibility",
      url: "https://www.smartsheet.com/trust/compliance/accessibility",
    },
  },
  checkedOn: "2026-12-27",
};
