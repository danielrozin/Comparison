import type { UxProfile } from "./types";

/**
 * n8n run by its makers. The editor is the same n8n that you can install on your own server.
 *
 * We found no page that clears pictures of the product for publication, and no video whose
 * title we could confirm. So this uses our own drawing, with a link to the maker's own guide.
 */
export const N8N_CLOUD_UX: UxProfile = {
  slug: "n8n-cloud",
  name: "n8n Cloud",
  feel: "A drawing board for automations: boxes joined by lines, or a chat that puts them together for you.",
  media: {
    kind: "drawing",
    drawing: "workflow-canvas-nodes",
    alt: "Simple drawing of an automation editor with a menu on the left, boxes joined by lines on a wide canvas, a Publish button on top and an Execute button below",
    caption: "Our drawing of the layout. The real screen is in n8n's own guide to a first workflow.",
    credit: {
      name: "n8n Docs: Build your first workflow",
      url: "https://docs.n8n.io/build-your-first-workflow",
    },
  },
  notes: {
    setup: {
      text: "You sign up for a free trial, and there is no server to install. In the left menu, you either start a chat with n8n's assistant and describe what you want, or create an empty workflow and add the first step yourself.",
      sources: ["workflow", "pricing"],
    },
    learning: {
      text: "A workflow is a row of steps, called nodes, on a canvas. The first one decides when it starts, such as every day at 8. You open each node to fill in its details, and can test one step before you run them all.",
      sources: ["workflow"],
    },
    daily: {
      text: "A workflow runs by itself once you press Publish. The owner of the account also has a Cloud console, which shows how many runs are used up and lets you set the n8n version and time zone. Each run counts toward a monthly number.",
      sources: ["workflow", "console", "pricing"],
    },
    phone: {
      text: "n8n's guides describe the editor on a computer. We found no phone app made by n8n.",
      sources: ["workflow"],
    },
    accessibility: {
      text: "We found no accessibility statement or public report from n8n on its website or in its documentation.",
      sources: ["workflow"],
    },
  },
  sources: {
    workflow: {
      name: "n8n Docs: Build your first workflow",
      url: "https://docs.n8n.io/build-your-first-workflow",
    },
    console: {
      name: "n8n Docs: Use the Cloud console",
      url: "https://docs.n8n.io/deploy/use-n8n-cloud/use-the-admin-dashboard",
    },
    pricing: {
      name: "n8n: Pricing",
      url: "https://n8n.io/pricing/",
    },
  },
  checkedOn: "2026-12-30",
};
