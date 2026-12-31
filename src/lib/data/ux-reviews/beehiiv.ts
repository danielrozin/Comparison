import type { UxProfile } from "./types";

/** Our own drawing, with a link to beehiiv's own guide to writing a post. */
export const BEEHIIV_UX: UxProfile = {
  slug: "beehiiv",
  name: "beehiiv",
  feel: "Step by step: each newsletter goes through the same five tabs, from writing it to a last check before it is sent.",
  media: {
    kind: "drawing",
    drawing: "newsletter-steps",
    alt: "Simple drawing of a newsletter editor with five steps across the top, the newsletter in the middle, an options panel on the right and a switch between web and email view at the bottom",
    caption: "Our drawing of the layout. beehiiv describes the real screen in its own guide to creating a post.",
    credit: {
      name: "beehiiv Help: How to create and publish a post",
      url: "https://www.beehiiv.com/support/article/26311866535575-how-to-create-a-post",
    },
  },
  notes: {
    setup: {
      text: "You can start on the Free plan without a card, for up to 2,500 subscribers. A website comes with every plan. For a new post you choose a blank page or one of your own saved templates.",
      sources: ["pricing", "post"],
    },
    learning: {
      text: "A post has five tabs: Compose to write, Audience for who gets it, Email and Web for how each version looks, and Review to send. In the editor, type / to add something, or click a part to see its settings on the right.",
      sources: ["post", "compose"],
    },
    daily: {
      text: "A switch shows the same post as an email or a web page, and you can send yourself a test. Once an email has gone out, later edits only change the web version. Automations, ads and paid subscriptions need the Lite plan or higher.",
      sources: ["post", "pricing"],
    },
    phone: {
      text: "The editor has worked on phones since October 2026, so you can write and fix posts there. We found no separate app for writers. On sites made with the older website builder, readers can add your newsletter to their phone like an app.",
      sources: ["phone", "readerApp"],
    },
    accessibility: {
      text: "beehiiv advises adding alt text, a short description, to important pictures. We found no accessibility statement or public report on its product and help pages.",
      sources: ["images"],
    },
  },
  sources: {
    pricing: { name: "beehiiv: Pricing", url: "https://www.beehiiv.com/pricing" },
    post: {
      name: "beehiiv Help: How to create and publish a post",
      url: "https://www.beehiiv.com/support/article/26311866535575-how-to-create-a-post",
    },
    compose: {
      name: "beehiiv Help: Options on the Compose page",
      url: "https://www.beehiiv.com/support/article/31326914767639",
    },
    phone: {
      name: "beehiiv: Product roundup, week of October 19, 2026",
      url: "https://product.beehiiv.com/p/product-roundup-week-of-october-19-2026",
    },
    readerApp: {
      name: "beehiiv Help: Adding a mobile app for your publication",
      url: "https://www.beehiiv.com/support/article/25087428892311-adding-a-mobile-app-for-your-publication-and-legacy-website",
    },
    images: {
      name: "beehiiv Help: Adding thumbnails, images and GIFs",
      url: "https://www.beehiiv.com/support/article/4413248838423-adding-thumbnails-images-and-gifs-to-your-posts",
    },
  },
  checkedOn: "2026-10-22",
};
