import type { UxProfile } from "./types";

/**
 * Wix's press pages offer press releases and an address for questions
 * (wix.com/press-room/home/press-releases, read 31 December 2026), but no product
 * screens to publish. So this uses our own drawing plus Wix's own video.
 *
 * The notes are about Wix Harmony, the editor Wix launched in January 2026, and
 * say so where the older Wix Editor differs. An older help page
 * (July 2025) says the phone app can't edit sites, and a newer one (December 2026) describes
 * it for some users; the phone note follows the newer one. Most of those help pages came
 * without a copy date.
 */
export const WIX_UX: UxProfile = {
  slug: "wix",
  name: "Wix",
  feel: "Guided: an AI assistant can build the first version, and you change it by clicking and dragging things on the page.",
  media: {
    kind: "drawing-video",
    drawing: "site-top-bar",
    youtubeId: "IZpDoqPaItM",
    videoTitle: "Wix Harmony: The new way to create",
    alt: "Simple drawing of a website editor with one wide web page, a bar of tools above it and a round chat button in the bottom right corner",
    caption: "Our drawing of the layout. Press play for Wix's own video about its Harmony editor, from January 2026.",
    credit: { name: "Video: Wix on YouTube", url: "https://www.youtube.com/watch?v=IZpDoqPaItM" },
  },
  notes: {
    setup: {
      text: "Create an account, start a new site and choose Wix Harmony, one of Wix's editors. You can start from a template, or answer questions from Aria, its AI assistant, which then builds a first version for you to change.",
      sources: ["createWithAi", "harmony"],
    },
    learning: {
      text: "A page is made of full-width sections, and you place things like text and pictures in them. Wix has several editors, and a site can't move between Harmony and the older Wix Editor, so choose before you build.",
      sources: ["sections", "editors", "harmony"],
    },
    daily: {
      text: "Click something on the page, and a bar above the page shows the tools for it. Harmony adjusts your design for phones by itself, and you can fine-tune that view. The free plan has 500 MB of storage, Wix ads and no online payments.",
      sources: ["tour", "harmony", "mobileView", "plans"],
    },
    phone: {
      text: "iPhone and Android. The Wix app is for answering customers, updating the site and checking its figures. For sites made in the older Wix Editor, a help page from December 2026 describes changing text and pictures from a phone, but not yet for everyone. We found nothing on editing a Harmony site there.",
      sources: ["app", "phoneEditing"],
    },
    accessibility: {
      text: "Wix says its site builders and dashboards, the part you build with, \"are not yet fully compliant\". The published sites are a separate matter: Wix says they have built-in accessibility features that follow global standards.",
      sources: ["accessibility"],
    },
  },
  sources: {
    createWithAi: {
      name: "Wix Help: Creating a site with AI in Wix Harmony",
      url: "https://support.wix.com/en/article/wix-harmony-editor-creating-a-site-with-ai",
    },
    sections: {
      name: "Wix Help: Sections in Wix Harmony",
      url: "https://support.wix.com/en/article/wix-harmony-editor-adding-and-customizing-sections",
    },
    editors: {
      name: "Wix Help: The difference between Wix Editor and Wix Harmony",
      url: "https://support.wix.com/en/article/wix-harmony-editor-the-difference-between-wix-editor-and-wix-harmony",
    },
    harmony: {
      name: "Wix Help: Introducing the Wix Harmony Editor",
      url: "https://support.wix.com/en/article/introducing-the-wix-harmony-editor",
    },
    tour: {
      name: "Wix Help: A guided tour of Wix Harmony",
      url: "https://support.wix.com/en/article/wix-harmony-editor-a-guided-tour",
    },
    mobileView: {
      name: "Wix Help: Adjusting your Wix Harmony site for mobile",
      url: "https://support.wix.com/en/article/wix-harmony-editor-adjusting-your-site-for-mobile",
    },
    plans: { name: "Wix: What a Wix website costs", url: "https://www.wix.com/blog/how-much-is-a-wix-website" },
    app: { name: "Wix Help: Downloading the Wix app", url: "https://support.wix.com/en/article/wix-app-downloading-the-app" },
    phoneEditing: {
      name: "Wix Help: Editing your site on your mobile device",
      url: "https://support.wix.com/en/article/wix-editor-editing-your-site-on-your-mobile-device",
    },
    accessibility: {
      name: "Wix Help: Request for accessible site builders and dashboards",
      url: "https://support.wix.com/en/article/accessibility-request-making-wix-site-builders-and-site-dashboards-accessible",
    },
  },
  checkedOn: "2026-10-15",
};
