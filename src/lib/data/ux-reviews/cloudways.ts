import type { UxProfile } from "./types";

/**
 * About Cloudways Flexible, the plans the page compares.
 *
 * We found no page that clears pictures of the product for publication, and no video whose
 * title we could confirm. So this uses our own drawing, with a link to the maker's own guide.
 */
export const CLOUDWAYS_UX: UxProfile = {
  slug: "cloudways",
  name: "Cloudways",
  feel: "Servers first: you choose a server, then put your sites on it, and Cloudways looks after the machine.",
  media: {
    kind: "drawing",
    drawing: "host-servers-and-apps",
    alt: "Simple drawing of a hosting dashboard with a menu on the left, a list of servers in the middle with the sites on each one, and a quick actions button in the top right corner",
    caption: "Our drawing of the layout. Cloudways describes the real screen in its own guide.",
    credit: {
      name: "Cloudways Help: Navigating the new interface",
      url: "https://support.cloudways.com/en/articles/11847555-navigating-the-new-cloudways-interface-how-to-use-it-what-s-new",
    },
  },
  notes: {
    setup: {
      text: "You choose an app such as WordPress, one of five cloud companies, a server size and a location, then press Launch Now. A panel on the right sums up your choices, with the cost by hour and month. The server and the app are ready within a few minutes.",
      sources: ["launch"],
    },
    learning: {
      text: "A server and an application are two things here. The server is the machine you pay for, and each site is an application on it. Both have their own page of settings, so you learn which setting lives where.",
      sources: ["launch", "interface"],
    },
    daily: {
      text: "The Quick Actions menu holds common jobs, such as adding an app to a server. An application's page has its login details and a button to clear the cache. Email and offsite backups are billed on top of the plan.",
      sources: ["interface", "pricing"],
    },
    phone: {
      text: "Cloudways' guide to its interface describes a website and mentions no app. We found no current phone app from Cloudways.",
      sources: ["interface"],
    },
    accessibility: {
      text: "We found no accessibility statement or public report from Cloudways on its website or in its help center.",
      sources: ["interface"],
    },
  },
  sources: {
    launch: {
      name: "Cloudways Help: Launch a server and add an application",
      url: "https://support.cloudways.com/en/articles/5124126-how-to-launch-server-and-add-an-application-on-the-cloudways-platform",
    },
    interface: {
      name: "Cloudways Help: Navigating the new interface",
      url: "https://support.cloudways.com/en/articles/11847555-navigating-the-new-cloudways-interface-how-to-use-it-what-s-new",
    },
    pricing: {
      name: "Cloudways: Pricing",
      url: "https://www.cloudways.com/en/pricing.php",
    },
  },
  checkedOn: "2026-12-31",
};
