import type { UxProfile } from "./types";

/**
 * We found no page where Postscript clears pictures of its product for publication, and
 * no video of its own that we could confirm. So this uses our own drawing, with a link to
 * Postscript's guide to building a campaign flow.
 */
export const POSTSCRIPT_UX: UxProfile = {
  slug: "postscript",
  name: "Postscript",
  feel: "Made for one job, texting a Shopify store's customers, with each message drawn as a step in a chart.",
  media: {
    kind: "drawing",
    drawing: "message-flow-chart",
    alt: "Simple drawing of a flow chart made of message steps joined by lines, with an empty bubble to drop the next step into, the flow's name at the top left and two buttons at the top right",
    caption: "Our drawing of the layout. Postscript shows the real screen in its own guide.",
    credit: {
      name: "Postscript Help: Create a Campaign Flow",
      url: "https://help.postscript.io/en/articles/13563955-create-a-campaign-flow",
    },
  },
  notes: {
    setup: {
      text: "You need a Shopify store. You add Postscript from the Shopify App Store or from Postscript's website, and an onboarding wizard takes you through the rest. Copying your store's data can take up to 15 minutes.",
      sources: ["install"],
    },
    learning: {
      text: "The main tool is Flow Builder. You drag steps, such as a text message, into a chart, choose who gets it and who doesn't, then schedule it or start it. More than 45 filters help you pick the right customers.",
      sources: ["campaign", "features"],
    },
    daily: {
      text: "Campaigns are under Messaging in the side menu, and customers' replies arrive in a Responses tab. After a free 30-day trial, the Starter plan has no monthly fee but a minimum of $49 a month in messages.",
      sources: ["campaign", "features", "pricing"],
    },
    phone: {
      text: "We found no Postscript app for iPhone or Android in its help center or on its website. You can send a preview of a message to your own phone before it goes out.",
      sources: ["campaign", "features"],
    },
    accessibility: {
      text: "We found no public accessibility report or statement about Postscript's own screens on its website or in its help center.",
      sources: ["features"],
    },
  },
  sources: {
    install: {
      name: "Postscript Help: Install Postscript",
      url: "https://help.postscript.io/en/articles/13563817-install-postscript",
    },
    campaign: {
      name: "Postscript Help: Create a Campaign Flow",
      url: "https://help.postscript.io/en/articles/13563955-create-a-campaign-flow",
    },
    features: { name: "Postscript: Features", url: "https://postscript.io/features" },
    pricing: { name: "Postscript: Pricing", url: "https://postscript.io/pricing" },
  },
  checkedOn: "2026-12-31",
};
