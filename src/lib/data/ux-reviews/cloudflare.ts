import type { UxProfile } from "./types";

/**
 * About buying and keeping a domain at Cloudflare Registrar, which is what the page compares, not
 * about Cloudflare's security or developer products.
 *
 * We found no page that clears pictures of the product for publication, and no video whose
 * title we could confirm. So this uses our own drawing, with a link to the maker's own guide.
 */
export const CLOUDFLARE_UX: UxProfile = {
  slug: "cloudflare",
  name: "Cloudflare",
  feel: "Plain and to the point for a domain: search, pay, and manage it from one page.",
  media: {
    kind: "drawing",
    drawing: "domain-details-tabs",
    alt: "Simple drawing of a domain's page with its name on top, tabs below it, and boxes for the expiry date, auto-renew and contact details",
    caption: "Our drawing of the layout. Cloudflare describes the real screen in its own guide.",
    credit: {
      name: "Cloudflare Docs: Domain management",
      url: "https://developers.cloudflare.com/registrar/account-options/domain-management/",
    },
  },
  notes: {
    setup: {
      text: "You need an account with a confirmed email address. Then you search for a name, choose how many years to pay for, enter your contact details and pay. Registering takes up to 30 seconds. You also confirm the owner's email, or the domain is put on hold.",
      sources: ["register"],
    },
    learning: {
      text: "The one thing to know first is nameservers, the servers that tell the internet where your site is. A domain registered here uses Cloudflare's. You can't switch to another company's unless you move the domain away.",
      sources: ["register", "faq"],
    },
    daily: {
      text: "There is little to do after buying. Auto-renew is on unless you turn it off. The Manage domains page shows the expiry date, the fees and your contact details, and lets you add years. Renewals aren't refunded.",
      sources: ["register", "domains", "faq"],
    },
    phone: {
      text: "Cloudflare's guides describe its dashboard in a web browser. We found no Cloudflare app for managing domains.",
      sources: ["register", "domains"],
    },
    accessibility: {
      text: "Cloudflare said in September 2022 that its dashboard meets WCAG 2.1 AA and Section 508, the US government's rules. That followed an outside audit in 2021 that listed many gaps. We found no newer statement.",
      sources: ["accessibility"],
    },
  },
  sources: {
    register: {
      name: "Cloudflare Docs: Register a new domain",
      url: "https://developers.cloudflare.com/registrar/get-started/register-domain/",
    },
    domains: {
      name: "Cloudflare Docs: Domain management",
      url: "https://developers.cloudflare.com/registrar/account-options/domain-management/",
    },
    faq: {
      name: "Cloudflare Docs: Registrar FAQ",
      url: "https://developers.cloudflare.com/registrar/faq/",
    },
    accessibility: {
      name: "Cloudflare blog: Project A11Y",
      url: "https://blog.cloudflare.com/project-a11y/",
    },
  },
  checkedOn: "2026-11-24",
};
