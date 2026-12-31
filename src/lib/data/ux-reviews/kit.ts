import type { UxProfile } from "./types";

/**
 * Formerly ConvertKit. We found no page where Kit clears pictures of its product for
 * publication. Its help center embeds YouTube videos (POQZQAZsWVw, CbjvMH1hyXs), but
 * without their titles, so we could not describe them. So this uses our own drawing, with
 * a link to Kit's guide to the page it shows.
 */
export const KIT_UX: UxProfile = {
  slug: "kit",
  aliases: ["convertkit"],
  name: "Kit",
  feel: "Close to writing a newsletter on a blank page: one list of readers, and emails it calls broadcasts.",
  media: {
    kind: "drawing",
    drawing: "newsletter-table",
    alt: "Simple drawing of a page with a menu down the left side and a table of newsletters, each row with its date, number of readers and open rate",
    caption: "Our drawing of the layout. Kit shows the real screen in its own guide to the Broadcasts page.",
    credit: {
      name: "Kit Help: The Kit Broadcasts dashboard",
      url: "https://help.kit.com/en/articles/2502503-the-kit-broadcasts-dashboard",
    },
  },
  notes: {
    setup: {
      text: "Kit was called ConvertKit before. Its starter guide goes in this order: look around your account, make a sign-up page or form, send a first email, then set up automations and connect other tools.",
      sources: ["start", "nav"],
    },
    learning: {
      text: "All your readers are in one list. A tag is a label that stays on a person until you remove it. A segment is a group set by filters, and people move in and out of it by themselves. An email to your list is a broadcast.",
      sources: ["tags", "broadcast"],
    },
    daily: {
      text: "You write a broadcast, choose who gets it, and send it, schedule it or publish it on the web too. Your work saves itself. The free plan covers up to 10,000 subscribers, without automations or email sequences.",
      sources: ["broadcast", "pricing"],
    },
    phone: {
      text: "We found no Kit app for iPhone or Android in its help center or on its website. While you write, you can preview how the email looks on a phone.",
      sources: ["broadcast"],
    },
    accessibility: {
      text: "We found no public accessibility report or statement on Kit's website or in its help center. When you publish a newsletter on the web, you can add a description to its picture for people who use a screen reader.",
      sources: ["broadcast"],
    },
  },
  sources: {
    start: {
      name: "Kit Help: Getting started with Kit",
      url: "https://help.kit.com/en/articles/3670445-getting-started-with-kit-video-series",
    },
    nav: { name: "Kit Help: Kit's new navigation", url: "https://help.kit.com/en/articles/15693313-kit-s-new-navigation" },
    tags: {
      name: "Kit Help: Tags and Segments in Kit",
      url: "https://help.kit.com/en/articles/4257108-tags-and-segments-in-kit-and-when-to-use-which",
    },
    broadcast: {
      name: "Kit Help: Creating, sending and publishing Broadcasts",
      url: "https://help.kit.com/en/articles/2934648-creating-sending-and-publishing-broadcasts",
    },
    pricing: { name: "Kit: Pricing", url: "https://kit.com/pricing" },
  },
  checkedOn: "2026-12-30",
};
