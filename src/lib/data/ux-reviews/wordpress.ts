import type { UxProfile } from "./types";

/**
 * About the free software from WordPress.org, which you run on a web host of your
 * choice, not about the hosted service WordPress.com. Both pages that use this
 * profile compare the software.
 *
 * The picture comes from WordPress.org's own documentation. The documentation team
 * says: "The general content (not limited to text, images and other supporting
 * materials) are licensed under CC0." (make.wordpress.org/docs/licensing, copy of
 * 2 November 2026). It is used in wordpress.org/documentation/article/wordpress-block-editor/,
 * where its description is "WordPress Block Editor overview", and its file name says
 * version 6.7. A second reader looked at it.
 */
export const WORDPRESS_UX: UxProfile = {
  slug: "wordpress",
  name: "WordPress",
  feel: "Built from parts: a theme sets the look, plugins add functions, and you write each page block by block.",
  media: {
    kind: "image",
    whole: true,
    src: "https://wordpress.org/documentation/files/2019/03/block-editor-overview-6.7-1024x579.jpg",
    alt: "WordPress's block editor with red labels: a toolbar on top, the content in the middle with a title and a photo, and post and block settings on the right",
    caption:
      "A screenshot of the editor in WordPress 6.7, from WordPress.org's own documentation. The current version is 7.2, so some buttons may look different now.",
    credit: {
      name: "Image: WordPress.org documentation, CC0",
      url: "https://wordpress.org/documentation/article/wordpress-block-editor/",
    },
  },
  notes: {
    setup: {
      text: "This is the free software from WordPress.org, not the WordPress.com service. Your web host may install it in one click, or you run a five-minute installation. You then log in by adding /wp-admin to your site's address.",
      sources: ["firstSteps"],
    },
    learning: {
      text: "A menu on the left leads to posts, pages, appearance, plugins and settings. A theme decides how the site looks, and plugins add functions. Text, pictures and videos go onto a page as separate blocks.",
      sources: ["firstSteps", "editor"],
    },
    daily: {
      text: "The editor has a toolbar on top, your content in the middle and settings at the side. The software itself is free. New versions install themselves on new sites, but automatic updates for plugins and themes have to be switched on.",
      sources: ["editor", "features", "coreUpdates", "autoUpdates"],
    },
    phone: {
      text: "For a site you host yourself, there is the Jetpack app for iPhone and Android. Some functions need the Jetpack plugin on your site. The app's standard editor handles only some kinds of block, and the rest may need a computer.",
      sources: ["app", "appBlocks"],
    },
    accessibility: {
      text: "WordPress aims for WCAG 2.2 AA in the admin screens you work in and in the themes it comes with, \"where possible\", and says some features may not fully comply yet. It can't promise the same for other themes. The statement has no date.",
      sources: ["accessibility"],
    },
  },
  sources: {
    firstSteps: {
      name: "WordPress: First steps with WordPress",
      url: "https://wordpress.org/documentation/article/first-steps-with-wordpress-block-editor/",
    },
    editor: {
      name: "WordPress: The block editor",
      url: "https://wordpress.org/documentation/article/wordpress-block-editor/",
    },
    features: { name: "WordPress: Features", url: "https://wordpress.org/about/features/" },
    coreUpdates: {
      name: "WordPress: Upgrading WordPress",
      url: "https://developer.wordpress.org/advanced-administration/upgrade/upgrading/",
    },
    autoUpdates: {
      name: "WordPress: Automatic updates for plugins and themes",
      url: "https://wordpress.org/documentation/article/plugins-themes-auto-updates/",
    },
    app: { name: "WordPress.com Apps: Getting started", url: "https://apps.wordpress.com/support/mobile/getting-started/" },
    appBlocks: {
      name: "WordPress.com Apps: Supported blocks",
      url: "https://apps.wordpress.com/support/mobile/posts-and-pages/supported-blocks-in-jetpack-and-wordpress-mobile-apps/",
    },
    accessibility: { name: "WordPress: Accessibility", url: "https://wordpress.org/about/accessibility/" },
  },
  checkedOn: "2026-11-12",
};
