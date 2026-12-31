import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the dashboard for publication, and could not
 * confirm a video tour as Incogni's own. So this uses our own drawing, with a link to
 * Incogni's page about its app, which describes the dashboard.
 */
export const INCOGNI_UX: UxProfile = {
  slug: "incogni",
  name: "Incogni",
  feel: "Set it up once, then follow a count of requests sent, in progress and completed.",
  media: {
    kind: "drawing",
    drawing: "removal-progress-dashboard",
    alt: "Simple drawing of a dashboard with four figures at the top, a chart of requests over time and a second chart that sorts data brokers by how they respond",
    caption: "Our drawing of the layout. Incogni describes the real dashboard on its page about the app.",
    credit: { name: "Incogni: App", url: "https://incogni.com/features/app" },
  },
  notes: {
    setup: {
      text: "You pay first, then confirm your email, set a password and enter your name, address and date of birth, plus a phone number in the United States. You sign a form that lets Incogni write to data brokers for you, and start the removals.",
      sources: ["start"],
    },
    learning: {
      text: "There is little to learn. The dashboard counts requests as total sent, in progress, completed and scheduled. A chart also sorts data brokers into groups, from compliant to resistant.",
      sources: ["statuses"],
    },
    daily: {
      text: "Requests repeat by themselves. Some data brokers act within hours, others take weeks. Standard looks for up to 3 email addresses, 3 home addresses and 3 phone numbers. Sending in a site that isn't on Incogni's list needs a higher plan, such as Unlimited.",
      sources: ["pricing"],
    },
    phone: {
      text: "iPhone and Android, to sign up, follow removals and send custom requests. Incogni's help names the United States, Canada, Poland and Lithuania. Incogni's pages disagree on whether you can edit your details and billing in the app. The website does it all.",
      sources: ["app", "appHelp"],
    },
    accessibility: {
      text: "We found no accessibility statement or public report from Incogni on its website or in its help center.",
      sources: ["appHelp"],
    },
  },
  sources: {
    start: {
      name: "Incogni Support: Getting started",
      url: "https://support.incogni.com/hc/en-us/articles/4905856866450-Getting-started-with-Incogni",
    },
    statuses: {
      name: "Incogni Support: Data removal statuses",
      url: "https://support.incogni.com/hc/en-us/articles/4904721869458-What-do-the-data-removal-statuses-on-my-dashboard-mean",
    },
    pricing: { name: "Incogni: Pricing", url: "https://incogni.com/pricing" },
    app: { name: "Incogni: App", url: "https://incogni.com/features/app" },
    appHelp: {
      name: "Incogni Support: Does Incogni have an app?",
      url: "https://support.incogni.com/hc/en-us/articles/33123744836114-Does-Incogni-have-an-app",
    },
  },
  checkedOn: "2026-12-30",
};
