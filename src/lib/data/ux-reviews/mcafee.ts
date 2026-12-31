import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the product for publication, and McAfee's
 * support articles on the app did not open for us. So this uses our own drawing of the
 * one idea McAfee describes on its open pages: a score with a list of things to do.
 */
export const MCAFEE_UX: UxProfile = {
  slug: "mcafee-total-protection",
  aliases: ["mcafee"],
  name: "McAfee",
  feel: "It guides you: a tour at the start, then a score with a list of what to do next.",
  media: {
    kind: "drawing",
    drawing: "security-score-and-steps",
    alt: "Simple drawing of a security page with one large score at the top and a short list of steps to raise it below",
    caption: "Our drawing of the idea, from McAfee's own description of its Protection Score.",
    credit: {
      name: "McAfee: Find your Protection Score",
      url: "https://www.mcafee.com/blogs/internet-security/how-to-secure-your-online-life-find-your-protection-score/",
    },
  },
  notes: {
    setup: {
      text: "The first time you open Total Protection, a guided tour helps you run a scan and shows the features. The terms of the free trial ask for payment details, and McAfee charges you when it ends unless you cancel.",
      sources: ["plan", "mac"],
    },
    learning: {
      text: "The idea to know is the Protection Score, a mark from 0 to 1,000 with a list of what you can do to raise it. McAfee itself says that a perfect score doesn't mean you're perfectly safe.",
      sources: ["score", "plan"],
    },
    daily: {
      text: "Total Protection scans for viruses, saves and fills in passwords, and tells you when your details turn up in a leak. A VPN is included. Credit monitoring needs a higher plan, such as McAfee+ Advanced.",
      sources: ["plan", "deals"],
    },
    phone: {
      text: "Android and iPhone both get warnings about risky sites and scam messages, and alerts about leaked details. Scanning for viruses works on Android only. The free app covers one device, with a Wi-Fi check and a VPN.",
      sources: ["mobile"],
    },
    accessibility: {
      text: "We found no accessibility statement or public report from McAfee on its website.",
      sources: ["legal"],
    },
  },
  sources: {
    plan: { name: "McAfee: Total Protection", url: "https://www.mcafee.com/en-us/antivirus/mcafee-total-protection.html" },
    mac: { name: "McAfee: Antivirus for Mac, with trial terms", url: "https://www.mcafee.com/en-us/antivirus/mac.html" },
    score: {
      name: "McAfee: Find your Protection Score",
      url: "https://www.mcafee.com/blogs/internet-security/how-to-secure-your-online-life-find-your-protection-score/",
    },
    deals: { name: "McAfee: McAfee+ plans", url: "https://www.mcafee.com/en-us/deals/" },
    mobile: { name: "McAfee: Mobile security", url: "https://www.mcafee.com/en-us/antivirus/mobile.html" },
    legal: { name: "McAfee: Antivirus overview", url: "https://www.mcafee.com/en-us/antivirus.html" },
  },
  checkedOn: "2026-12-27",
};
