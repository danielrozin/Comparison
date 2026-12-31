import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the product for publication, so this uses our
 * own drawing, based on Greenhouse's own help article about its dashboard.
 */
export const GREENHOUSE_UX: UxProfile = {
  slug: "greenhouse",
  aliases: ["greenhouse-analytics"],
  name: "Greenhouse",
  feel: "Structured: you agree on the interview steps first, and the software then keeps everyone to them.",
  media: {
    kind: "drawing",
    drawing: "hiring-tiles-and-rail",
    alt: "Simple drawing of a hiring program: a wide column of tiles for interviews and applications to review, and a narrow column on the right for tasks and approvals",
    caption: "Our drawing of the layout, based on Greenhouse's own help article about its dashboard.",
    credit: {
      name: "Greenhouse Support: Personalize your dashboard",
      url: "https://support.greenhouse.io/hc/en-us/articles/115003243886-Personalize-your-Greenhouse-Recruiting-dashboard",
    },
  },
  notes: {
    setup: {
      text: "Greenhouse suggests settling some questions before launch: who creates jobs, who plans the interviews and who approves offers. You then announce the date, send account invitations on launch day and train each group, from interviewers to admins.",
      sources: ["rollout"],
    },
    learning: {
      text: "Each job has an interview plan. An interviewer gets a kit with notes, the job description and the questions to answer, and fills in a scorecard afterwards. Who can move a candidate on or reject them is agreed beforehand.",
      sources: ["rollout", "mobile"],
    },
    daily: {
      text: "The dashboard shows tiles for your interviews and the applications to review, with tasks and approvals in a column on the right. You can hide or reorder tiles, unless you have Basic access. There is no free plan on the price page.",
      sources: ["dashboard", "pricing"],
    },
    phone: {
      text: "iPhone and Android, plus Macs with an Apple chip. You can review applications, open interview kits, submit scorecards, approve offers and jobs, and see where the candidates for each job stand. What you see depends on your role.",
      sources: ["mobile"],
    },
    accessibility: {
      text: "Greenhouse says its redesigned job boards, the pages candidates see, meet WCAG 2.0 AA. We found no public report on the part that recruiters use.",
      sources: ["jobBoards"],
    },
  },
  sources: {
    rollout: {
      name: "Greenhouse Support: Rolling out Greenhouse",
      url: "https://support.greenhouse.io/hc/en-us/articles/21216751399579-Rolling-out-Greenhouse-at-your-company",
    },
    dashboard: {
      name: "Greenhouse Support: Personalize your dashboard",
      url: "https://support.greenhouse.io/hc/en-us/articles/115003243886-Personalize-your-Greenhouse-Recruiting-dashboard",
    },
    mobile: {
      name: "Greenhouse Support: Mobile app",
      url: "https://support.greenhouse.io/hc/en-us/articles/360000397992-Greenhouse-Recruiting-mobile-app",
    },
    pricing: { name: "Greenhouse: Plans and pricing", url: "https://www.greenhouse.com/pricing" },
    jobBoards: {
      name: "Greenhouse Support: Job board redesign",
      url: "https://support.greenhouse.io/hc/en-us/articles/29897862235291-Legacy-job-board-deprecation-plan",
    },
  },
  checkedOn: "2026-10-23",
};
