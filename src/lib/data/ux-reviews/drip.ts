import type { UxProfile } from "./types";

/**
 * We found no page where Drip clears pictures of its product for publication, and no
 * video that we could confirm as its own. So this uses our own drawing, with a link to
 * its guide to workflows.
 */
export const DRIP_UX: UxProfile = {
  slug: "drip",
  name: "Drip",
  feel: "Built around the workflow: you add steps from top to bottom and watch where people go.",
  media: {
    kind: "drawing",
    drawing: "workflow-yes-no",
    alt: "Simple drawing of a workflow that runs from top to bottom: a starting event, a wait, a decision that splits into Yes and No, and a goal at the end",
    caption: "Our drawing of the layout. Drip shows the real screen in its own guide to workflows.",
    credit: {
      name: "Drip Help: Getting started with workflows",
      url: "https://help.drip.com/hc/en-us/articles/4424702569357-Getting-Started-with-Workflows",
    },
  },
  notes: {
    setup: {
      text: "You set your time zone and sender details, and confirm the address your emails come from. Then you add a short piece of code to your website, so that the figures on your dashboard are right. The trial is 14 days, without a credit card, and doesn't include unlimited emails.",
      sources: ["account", "start", "pricing"],
    },
    learning: {
      text: "The main idea is the workflow. It begins with a trigger, such as something a person does, and runs down through actions, waits and Yes or No decisions to a goal. People can only move down in it.",
      sources: ["workflows"],
    },
    daily: {
      text: "You land on a dashboard with your main figures, and tabs lead to Campaigns, People, Forms and Analytics. The plan for up to 2,500 people includes 50 workflows and has no limit on emails. There is no free plan after the trial.",
      sources: ["start", "pricing", "facts"],
    },
    phone: {
      text: "No phone app. Drip says so itself, and points you to your phone's browser instead.",
      sources: ["email"],
    },
    accessibility: {
      text: "We found no public accessibility report for Drip, and no accessibility statement on its website or in its help center.",
      sources: ["email", "facts"],
    },
  },
  sources: {
    account: {
      name: "Drip Help: Set up your Drip account",
      url: "https://help.drip.com/hc/en-us/articles/4424702533645-Set-Up-Your-Drip-Account",
    },
    start: {
      name: "Drip Help: Getting started",
      url: "https://help.drip.com/hc/en-us/articles/12920842128269-Getting-Started-Overview",
    },
    workflows: {
      name: "Drip Help: Getting started with workflows",
      url: "https://help.drip.com/hc/en-us/articles/4424702569357-Getting-Started-with-Workflows",
    },
    pricing: { name: "Drip: Pricing", url: "https://www.drip.com/pricing" },
    facts: { name: "Drip: Official information", url: "https://www.drip.com/ai-info" },
    email: { name: "Drip: Email marketing", url: "https://www.drip.com/product/email-marketing" },
  },
  checkedOn: "2026-12-31",
};
