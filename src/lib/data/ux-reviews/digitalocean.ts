import type { UxProfile } from "./types";

/**
 * About Droplets, DigitalOcean's virtual servers, which are what the page compares.
 *
 * We found no page that clears pictures of the product for publication, and no video whose
 * title we could confirm. So this uses our own drawing, with a link to the maker's own guide.
 */
export const DIGITALOCEAN_UX: UxProfile = {
  slug: "digitalocean",
  name: "DigitalOcean",
  feel: "One long form to make a server, and then it is yours to run.",
  media: {
    kind: "drawing",
    drawing: "cloud-create-form",
    alt: "Simple drawing of a long form with rows of boxes for region, system and size, and a Create button at the bottom",
    caption: "Our drawing of the layout. DigitalOcean describes the real screen in its own guide.",
    credit: {
      name: "DigitalOcean Docs: Create a Droplet",
      url: "https://docs.digitalocean.com/products/droplets/how-to/create/",
    },
  },
  notes: {
    setup: {
      text: "One form asks for a region, a system or a ready-made app, a size, and a key or a password. You can leave most of it as it is and press Create Droplet. When it is ready, you see the server's address.",
      sources: ["create", "quickstart"],
    },
    learning: {
      text: "DigitalOcean calls a server a Droplet. You pick it from a list to open its page. The work inside it is done with typed commands, either from your own computer or in a console that opens in the browser.",
      sources: ["create", "console"],
    },
    daily: {
      text: "Each Droplet has its own page, with a button for the web console. Backups are off unless you turn them on, and they cost extra. You pay by the second up to a monthly limit. Deleting a Droplet asks you to type its name first.",
      sources: ["create", "console", "pricing", "quickstart"],
    },
    phone: {
      text: "DigitalOcean's guides describe its control panel in a web browser. We found no phone app made by DigitalOcean.",
      sources: ["create", "console"],
    },
    accessibility: {
      text: "We found no accessibility statement or public report for the control panel. DigitalOcean's trust FAQ doesn't mention the subject.",
      sources: ["trust"],
    },
  },
  sources: {
    create: {
      name: "DigitalOcean Docs: Create a Droplet",
      url: "https://docs.digitalocean.com/products/droplets/how-to/create/",
    },
    quickstart: {
      name: "DigitalOcean Docs: Droplet quickstart",
      url: "https://docs.digitalocean.com/products/droplets/getting-started/quickstart/",
    },
    console: {
      name: "DigitalOcean Docs: Connect with the Droplet Console",
      url: "https://docs.digitalocean.com/products/droplets/how-to/connect-with-console/",
    },
    pricing: {
      name: "DigitalOcean: Droplet pricing",
      url: "https://www.digitalocean.com/pricing/droplets",
    },
    trust: {
      name: "DigitalOcean: Trust FAQ",
      url: "https://www.digitalocean.com/trust/faq",
    },
  },
  checkedOn: "2026-12-30",
};
