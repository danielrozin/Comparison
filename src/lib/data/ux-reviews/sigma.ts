import type { UxProfile } from "./types";

/**
 * Sigma, the data analysis tool from Sigma Computing. We found no page that clears pictures
 * of the product for publication, and could not confirm a video as the maker's own. So this
 * uses our own drawing, with a link to Sigma's own beginner lesson, which shows the real screen.
 */
export const SIGMA_UX: UxProfile = {
  slug: "sigma",
  aliases: ["sigma-computing"],
  name: "Sigma",
  feel: "Close to a spreadsheet: tables and a formula bar in a web browser, on top of data that stays in your company's database.",
  media: {
    kind: "drawing",
    drawing: "workbook-formula-bar",
    alt: "Simple drawing of a workbook with a formula bar above a table and a chart, and a bar for adding items and page tabs along the bottom",
    caption: "Our drawing of the layout. Sigma shows the real screen in its own beginner lesson.",
    credit: {
      name: "Sigma: Fundamentals 01, Overview",
      url: "https://quickstarts.sigmacomputing.com/guide/fundamentals_1_getting_around_v3/index.html",
    },
  },
  notes: {
    setup: {
      text: "Nothing to install: it runs in a web browser. The 7-day trial comes with sample data, and the free Sigma Public takes CSV files but no private data. For company data, someone with the right access has to connect a data platform such as Snowflake, BigQuery, Redshift or Databricks.",
      sources: ["trial", "platforms"],
    },
    learning: {
      text: "You work in a workbook, made of pages. Each page holds elements, such as tables, charts and filters. A data model is a shared set of tables and definitions, so that different workbooks calculate things the same way.",
      sources: ["fundamentals"],
    },
    daily: {
      text: "You add elements from a bar at the bottom and type calculations in a formula bar. Figures come live from your database. What you may do depends on your license: only Build lets you make workbooks, while View, Act and Analyze start from existing ones.",
      sources: ["fundamentals", "licenses"],
    },
    phone: {
      text: "We found no phone app in Sigma's help. Workbooks adapt to small screens by themselves, and the person who builds one can turn on a separate layout for phones.",
      sources: ["layouts"],
    },
    accessibility: {
      text: "We found no public accessibility report or WCAG statement in Sigma's help. It has keyboard shortcuts for Windows and Mac, for example for tables, formulas and text, and pressing Ctrl and / shows them on Windows.",
      sources: ["shortcuts"],
    },
  },
  sources: {
    trial: { name: "Sigma Help: Start your trial", url: "https://help.sigmacomputing.com/docs/start-your-sigma-trial" },
    platforms: {
      name: "Sigma Help: Supported data platforms and browsers",
      url: "https://help.sigmacomputing.com/docs/region-warehouse-and-feature-support",
    },
    fundamentals: {
      name: "Sigma: Fundamentals 01, Overview",
      url: "https://quickstarts.sigmacomputing.com/guide/fundamentals_1_getting_around_v3/index.html",
    },
    licenses: {
      name: "Sigma Help: Account types and licenses",
      url: "https://help.sigmacomputing.com/docs/account-type-and-license-overview",
    },
    shortcuts: {
      name: "Sigma Help: Keyboard shortcuts for Windows",
      url: "https://help.sigmacomputing.com/hc/en-us/articles/17612683920659-Keyboard-shortcuts-Microsoft-Windows",
    },
    layouts: { name: "Sigma Help: Design workbook layouts", url: "https://help.sigmacomputing.com/docs/design-workbook-layouts" },
  },
  checkedOn: "2026-12-30",
};
