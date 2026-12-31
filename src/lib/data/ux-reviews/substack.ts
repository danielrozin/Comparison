import type { UxProfile } from "./types";

/**
 * We looked for no press kit of Substack's: this uses our own drawing, with a link to
 * its own guide to publishing. Its older app guide says posts can't be published in the
 * app; its newer article (June 9, 2026) says they can on iOS and Android, so we follow that.
 */
export const SUBSTACK_UX: UxProfile = {
  slug: "substack",
  name: "Substack",
  feel: "Simple: you write a post, choose who gets it, and it goes out by email and on your page.",
  media: {
    kind: "drawing",
    drawing: "publisher-profile",
    alt: "Simple drawing of a writer's public page with a name and picture at the top, tabs for posts and short notes, and a list of posts below",
    caption: "Our drawing of the layout. Substack describes the real screens in its own guide to publishing.",
    credit: {
      name: "Substack Help: How can I publish on Substack?",
      url: "https://support.substack.com/hc/en-us/articles/29152946791188-How-can-I-publish-on-Substack",
    },
  },
  notes: {
    setup: {
      text: "You sign up, choose a unique handle and get a public profile you can post from. A full website for your publication is optional and is switched on in the settings. To take payments, you connect a Stripe account.",
      sources: ["publish", "paid"],
    },
    learning: {
      text: "A post is a full article, podcast or video that can go out by email. A note is a short public message on your profile. If you turn on payments, you set a monthly and a yearly price.",
      sources: ["publish", "features", "paid"],
    },
    daily: {
      text: "A dashboard holds your drafts, subscribers and statistics. Publishing is free, no matter how many subscribers you have. Once readers pay, Substack keeps 10% and Stripe takes its own fees.",
      sources: ["publish", "cost"],
    },
    phone: {
      text: "iPhone and Android, for readers and writers. You can write, publish and edit posts in the app, with pictures, video and paywalls, and post notes. A few settings, such as who may comment by default, are changed on the web.",
      sources: ["appPost", "publish"],
    },
    accessibility: {
      text: "Substack says it uses guidance from accessibility standards, including WCAG 2.1, but names no level it has reached. It adds that posts are made by their publishers, so they can differ. We found no public report.",
      sources: ["accessibility"],
    },
  },
  sources: {
    publish: {
      name: "Substack Help: How can I publish on Substack?",
      url: "https://support.substack.com/hc/en-us/articles/29152946791188-How-can-I-publish-on-Substack",
    },
    features: { name: "Substack: Features", url: "https://substack.com/features" },
    paid: {
      name: "Substack: How paid subscriptions work",
      url: "https://faq.substack.com/p/how-do-paid-subscriptions-on-substack",
    },
    cost: {
      name: "Substack Help: How much does Substack cost?",
      url: "https://support.substack.com/hc/en-us/articles/360037607131-How-much-does-Substack-cost",
    },
    appPost: {
      name: "Substack Help: How to publish a post from the app",
      url: "https://support.substack.com/hc/en-us/articles/28586634838292-How-to-publish-a-post-from-the-Substack-app",
    },
    accessibility: { name: "Substack: Accessibility", url: "https://substack.com/accessibility" },
  },
  checkedOn: "2026-10-14",
};
