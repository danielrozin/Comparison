import type { UxProfile } from "./types";

/**
 * We found no page where Mailchimp clears pictures of its product for publication, and no
 * video of its own that we could confirm. So this uses our own drawing, with a link to
 * Mailchimp's guide to its email builder.
 */
export const MAILCHIMP_UX: UxProfile = {
  slug: "mailchimp",
  name: "Mailchimp",
  feel: "Emails come together like building blocks, and all your contacts sit in one place called an audience.",
  media: {
    kind: "drawing",
    drawing: "email-block-builder",
    alt: "Simple drawing of an email made of stacked blocks, such as a picture, a line of text and a button, with a panel of blocks and styles beside it",
    caption: "Our drawing of the idea. Mailchimp describes the real screen in its own guide to the builder.",
    credit: {
      name: "Mailchimp Help: Design an Email with the New Builder",
      url: "https://mailchimp.com/help/design-an-email-new-builder/",
    },
  },
  notes: {
    setup: {
      text: "You sign up in the browser and confirm your email address. Mailchimp then asks for your business name, your website and a postal address, which goes on every email you send. The free plan needs no credit card.",
      sources: ["account"],
    },
    learning: {
      text: "Your contacts live in an audience, and Mailchimp advises keeping just one. Inside it, you sort people with tags, groups and segments. Someone who is in two audiences counts as two contacts, which matters because plans go by contacts.",
      sources: ["audience", "plans"],
    },
    daily: {
      text: "You build an email from blocks and set its look for computer and phone in a Styles panel. The free plan stops at 250 contacts and 500 sends a month, and automation flows need a paid plan.",
      sources: ["builder", "plans", "shopify"],
    },
    phone: {
      text: "iPhone and Android: write and send emails, add contacts, answer messages and read reports. You can't create text message campaigns or edit ads in the app, and Mailchimp says it isn't meant to replace the full version.",
      sources: ["iphone", "android"],
    },
    accessibility: {
      text: "We found no public accessibility report for Mailchimp. Its owner, Intuit, says it strives for the best in website accessibility, and gives a phone number and an email address for reporting problems.",
      sources: ["accessibility"],
    },
  },
  sources: {
    account: { name: "Mailchimp Help: How to Create an Account", url: "https://mailchimp.com/help/create-an-account/" },
    audience: {
      name: "Mailchimp Help: Getting Started with Your Audience",
      url: "https://mailchimp.com/help/getting-started-audience/",
    },
    plans: {
      name: "Mailchimp Help: About Mailchimp Pricing Plans",
      url: "https://mailchimp.com/help/about-mailchimp-pricing-plans/",
    },
    builder: {
      name: "Mailchimp Help: Design an Email with the New Builder",
      url: "https://mailchimp.com/help/design-an-email-new-builder/",
    },
    shopify: { name: "Mailchimp: Shopify integration", url: "https://mailchimp.com/integrations/shopify-mailchimp/" },
    iphone: { name: "Mailchimp Help: Mailchimp for iOS", url: "https://mailchimp.com/en/help/about-mailchimp-for-ios/" },
    android: {
      name: "Mailchimp Help: Mailchimp for Android",
      url: "https://mailchimp.com/en/help/about-mailchimp-for-android/",
    },
    accessibility: { name: "Intuit: Accessibility", url: "https://www.intuit.com/accessibility/" },
  },
  checkedOn: "2026-12-06",
};
