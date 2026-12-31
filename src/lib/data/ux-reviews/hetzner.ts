import type { UxProfile } from "./types";

/**
 * About Hetzner's cloud servers and Hetzner Console, not its dedicated servers or web hosting.
 * Hetzner's guide to creating a server was last changed in December 2021.
 *
 * We found no page that clears pictures of the product for publication, and no video whose
 * title we could confirm. So this uses our own drawing, with a link to the maker's own guide.
 */
export const HETZNER_UX: UxProfile = {
  slug: "hetzner",
  name: "Hetzner",
  feel: "Technical from the start: a detailed form to order a server, and then a machine you log in to yourself.",
  media: {
    kind: "drawing",
    drawing: "cloud-server-type-table",
    alt: "Simple drawing of a console with a narrow menu on the left and a page of choices for a new server, with a table of server types at the top",
    caption: "Our drawing of the layout. Hetzner describes the real steps in its own guide.",
    credit: {
      name: "Hetzner Docs: Creating a server",
      url: "https://docs.hetzner.com/cloud/servers/getting-started/creating-a-server/",
    },
  },
  notes: {
    setup: {
      text: "In a project, you click Servers, then Add server. The form goes through type, location, system, network and an optional key for logging in, among others. Add the key now, because the console can't add one later. You can also start from a ready-made app.",
      sources: ["create"],
    },
    learning: {
      text: "Words such as volume, firewall, placement group and cloud config are part of the order form, and most of them you can skip. Hetzner calls its browser console a tool for emergencies, so you normally log in from your own computer.",
      sources: ["create", "faq"],
    },
    daily: {
      text: "Graphs show processor and network use. Memory isn't among them, because that needs software on your server. You can change to another server type later, but not to one with a smaller disk. Backups are off unless you add them, and they are billed.",
      sources: ["faq", "create", "pricing"],
    },
    phone: {
      text: "We found no phone app from Hetzner for its cloud servers. There are apps made by others, such as My Hetzner, which calls itself unofficial.",
      sources: ["app"],
    },
    accessibility: {
      text: "We found no accessibility statement or public report for Hetzner Console on Hetzner's website or in its documentation.",
      sources: ["faq"],
    },
  },
  sources: {
    create: {
      name: "Hetzner Docs: Creating a server",
      url: "https://docs.hetzner.com/cloud/servers/getting-started/creating-a-server/",
    },
    faq: {
      name: "Hetzner Docs: Cloud servers FAQ",
      url: "https://docs.hetzner.com/cloud/servers/faq/",
    },
    pricing: {
      name: "Hetzner: Cloud servers and prices",
      url: "https://www.hetzner.com/cloud/regular-performance",
    },
    app: {
      name: "App Store: My Hetzner, by Lukas Kämmerling",
      url: "https://apps.apple.com/us/app/my-hetzner/id1342303703",
    },
  },
  checkedOn: "2026-12-31",
};
