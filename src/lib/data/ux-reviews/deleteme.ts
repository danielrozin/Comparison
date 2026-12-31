import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the dashboard for publication, and no video on
 * the pages we read. So this uses our own drawing, with a link to DeleteMe's own help
 * article on its privacy report, which has a picture of the real one.
 */
export const DELETEME_UX: UxProfile = {
  slug: "deleteme",
  name: "DeleteMe",
  feel: "You hand over your details, and a report every three months tells you what was found and removed.",
  media: {
    kind: "drawing",
    drawing: "privacy-report-by-site",
    alt: "Simple drawing of a report with four totals at the top and a list of websites below, each marked as in progress or removed, beside a narrow menu on the left",
    caption: "Our drawing of the parts of the dashboard and report. The real report is in DeleteMe's own help article.",
    credit: {
      name: "DeleteMe Help: Your privacy report",
      url: "https://help.joindeleteme.com/hc/en-us/articles/8585306360083-Your-DeleteMe-Privacy-Report",
    },
  },
  notes: {
    setup: {
      text: "You fill in a data sheet with your names, addresses, phone numbers, email addresses, date of birth, employer and relatives. DeleteMe says it never asks for a Social Security number or bank details there. The first report comes about a week after you sign up.",
      sources: ["register", "report"],
    },
    learning: {
      text: "The report is the thing to understand. Site by site, it shows whether your data was found, which kind, and whether the removal is in progress or done. Each removal goes through four stages: scanning, matching, opting out and verification.",
      sources: ["report", "dashboard"],
    },
    daily: {
      text: "DeleteMe looks at each site again every three months and sends four reports a year. If you find yourself on another site, you paste its address under Custom Request. New customers have to wait for their first report before they can do that.",
      sources: ["expect", "custom", "customNews"],
    },
    phone: {
      text: "We found no phone app for this service: you sign in on DeleteMe's website. DeleteMe has a separate iPhone and Android app, Permission Slip, that sends data requests to companies for people in the United States.",
      sources: ["home", "faq"],
    },
    accessibility: {
      text: "DeleteMe has an accessibility statement, linked at the foot of its website.",
      sources: ["home"],
    },
  },
  sources: {
    register: {
      name: "DeleteMe Help: Member registration process",
      url: "https://help.joindeleteme.com/hc/en-us/articles/51685309859859-Member-Registration-Process",
    },
    report: {
      name: "DeleteMe Help: Your privacy report",
      url: "https://help.joindeleteme.com/hc/en-us/articles/8585306360083-Your-DeleteMe-Privacy-Report",
    },
    dashboard: {
      name: "DeleteMe Help: Welcome to the new DeleteMe",
      url: "https://help.joindeleteme.com/hc/en-us/articles/51208695383955-Welcome-to-the-New-DeleteMe-A-Smarter-Way-to-Reclaim-Your-Privacy",
    },
    expect: {
      name: "DeleteMe Help: What to expect when you sign up",
      url: "https://help.joindeleteme.com/hc/en-us/articles/8584256022931-What-should-I-expect-when-I-sign-up-for-DeleteMe",
    },
    custom: {
      name: "DeleteMe Help: Submit a custom removal request",
      url: "https://help.joindeleteme.com/hc/en-us/articles/8176349468947-How-do-I-submit-a-custom-removal-request",
    },
    customNews: {
      name: "DeleteMe: The new dashboard with custom removals",
      url: "https://joindeleteme.com/blog/new-deleteme-dashboard-custom-removals/",
    },
    home: { name: "DeleteMe", url: "https://joindeleteme.com/" },
    faq: { name: "DeleteMe: FAQ", url: "https://joindeleteme.com/faq/" },
  },
  checkedOn: "2026-12-31",
};
