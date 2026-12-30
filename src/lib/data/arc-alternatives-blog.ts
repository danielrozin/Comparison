/**
 * Arc has shut down: what to use instead. New repo post, 27 December 2026 (daily build 8).
 * Arc stopped working on Mac and Windows on 22 December 2026, five days before this post.
 * No Semrush units were left on 27 December, so demand is not measured yet.
 *
 * Sources read 26-27 December 2026 (details in editorial-compares/arc-shared.ts):
 * - arc.net and the Arc Help Center sunset article: shutdown date, account and data deletion,
 *   Dia import of Spaces, Favorites, pinned tabs and folders, Arc Search on iPhone and Android.
 * - diabrowser.com and its 15 December 2026 release notes.
 * - vivaldi.com, vivaldi.com/features/workspaces, vivaldi.com/blog/keep-exploring.
 * - zen-browser.app and zen-browser.app/download.
 * - brave.com and brave.com/leo.
 * - firefox.com.
 * - google.com/chrome (copy of 22 Oct 2026) and Chrome Help on vertical tabs.
 * No affiliate links.
 */

import type { BlogArticle } from "@/lib/services/blog-generator";
import {
  ARC_HOME,
  ARC_SUNSET,
  BRAVE_HOME,
  CHROME_VERTICAL_TABS,
  DIA_HOME,
  FIREFOX_HOME,
  VIVALDI_WORKSPACES,
  ZEN_HOME,
} from "@/lib/data/editorial-compares/arc-shared";

export const ARC_ALTERNATIVES_BLOG_SLUG = "arc-browser-alternatives";

const PUBLISHED_AT = "2026-12-27T00:00:00Z";

export const ARC_ALTERNATIVES_FAQS = [
  {
    question: "Is Arc browser shut down?",
    answer:
      "Yes. The Browser Company shut Arc down for Mac and Windows on December 22, 2026. It no longer works or gets updates, and opening it shows a thank-you note with a button to download Dia.",
  },
  {
    question: "What is the closest browser to Arc?",
    answer:
      "Dia, from the same team. Its setup can import your Arc Spaces, Favorites, pinned tabs and folders while Arc is still installed. If you don't want AI in your browser, Vivaldi's Workspaces and Zen's Workspaces come closest.",
  },
  {
    question: "What happens to my Arc account and data?",
    answer:
      "Arc accounts were switched off on December 22, 2026, and The Browser Company says it deletes the personal data tied to each account within 30 days. Data saved on your own computer stays there.",
  },
  {
    question: "Does Arc Search still work?",
    answer:
      "On iPhone, yes, as a basic mobile browser. On Android it was retired on December 22, 2026 and taken off Google Play; if it's still on your phone, you can save your open tabs from its settings.",
  },
  {
    question: "Is there a free Arc alternative with no AI?",
    answer:
      "Vivaldi has said it won't add an AI chatbot or summaries, and it has Workspaces, tab stacks and tiling. Zen is free and open source with Workspaces and Split View.",
  },
];

const CONTENT = `**Updated December 27, 2026.** Arc stopped working on Mac and Windows on December 22, 2026. If you want your Arc setup back as it was, move to **Dia**, from the same team, while Arc is still installed so it can import your Spaces. If you'd rather not have AI in your browser, **Vivaldi** or **Zen** keep the tab organizing without it.

## What happened to Arc

The Browser Company [shut Arc down](${ARC_HOME}) for macOS and Windows on December 22, 2026. It no longer works and gets no security updates. Arc accounts were switched off the same day, and the company says in its [help article on the sunset](${ARC_SUNSET}) that it deletes the personal data tied to each account within 30 days. Arc Search keeps working on iPhone as a basic browser.

## The six best replacements

| Browser | Closest Arc feature | AI built in | Platforms | Price |
| --- | --- | --- | --- | --- |
| Dia | Imports Arc's Spaces and pinned tabs | Yes | Mac, Windows | Free download |
| Vivaldi | Workspaces, tab stacks, tiling | No, by choice | Desktop, Android, iOS | No price listed |
| Zen | Workspaces, Split View | Not listed | Mac, Windows, Linux | Free, open source |
| Brave | Chromium base, ad blocking | Leo, free | Windows, Mac, Linux, Android, iOS | Free |
| Firefox | Tracker and fingerprint blocking | Not listed | Windows, Mac, Linux, Android, iOS | Free |
| Chrome | Vertical tabs, split view | Gemini | Windows, Mac, Chromebook, Android, iOS | Free |

*Table: each browser's own site, read December 26-27, 2026.*

1. **[Dia](${DIA_HOME}):** The Browser Company calls it Arc's replacement. Run its setup before you delete Arc, because the import needs Arc installed. It's built around AI: chat that reads your open tabs, Autopilot that fills forms and clicks through pages, and scheduled routines. See [Arc vs Dia](/compare/arc-vs-dia).
2. **[Vivaldi](${VIVALDI_WORKSPACES}):** Workspaces keep sets of tabs apart, like Arc's Spaces, and tab stacks and tiling handle the rest. It blocks ads and trackers, and it has said it won't add a chatbot. See [Arc vs Vivaldi](/compare/arc-vs-vivaldi).
3. **[Zen](${ZEN_HOME}):** free and open source, with Workspaces and Split View, on Mac, Windows and Linux.
4. **[Brave](${BRAVE_HOME}):** blocks third-party ads and trackers by default, runs on every platform, and has its Leo assistant built in. See [Brave vs Arc](/compare/brave-vs-arc).
5. **[Firefox](${FIREFOX_HOME}):** free, from the non-profit Mozilla, with tracker and fingerprint blocking on every platform. See [Arc vs Firefox](/compare/arc-vs-firefox).
6. **Chrome:** now shows [tabs down the side](${CHROME_VERTICAL_TABS}) and has split view and Gemini, but no Spaces. See [Arc vs Chrome](/compare/arc-vs-google-chrome).

## Which one fits you

- **You want Arc back as it was:** Dia. Import before you remove Arc.
- **You liked Spaces but not the AI:** Vivaldi, or Zen if you want open source.
- **You want privacy on every device:** Brave or Firefox.
- **You just want things to work:** Chrome, with vertical tabs turned on.`;

export const ARC_ALTERNATIVES_ARTICLE: BlogArticle = {
  id: "blog-arc-browser-alternatives",
  slug: ARC_ALTERNATIVES_BLOG_SLUG,
  title: "Arc Has Shut Down: The Best Arc Browser Alternatives",
  excerpt:
    "Arc stopped working on December 22, 2026. Dia imports your Spaces; Vivaldi and Zen keep workspaces without AI; Brave, Firefox and Chrome for the rest.",
  content: CONTENT,
  category: "software",
  tags: ["Arc", "Dia", "Vivaldi", "Zen Browser", "Brave", "Firefox", "Chrome", "web browsers"],
  metaTitle: "Arc Browser Alternatives After the Shutdown",
  metaDescription:
    "Arc shut down on December 22, 2026. The six best replacements, from Dia, which imports your Spaces, to Vivaldi and Zen without AI, and what happens to your data.",
  relatedComparisonSlugs: ["arc-vs-dia", "arc-vs-vivaldi", "brave-vs-arc", "arc-vs-firefox", "arc-vs-google-chrome"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: PUBLISHED_AT,
  viewCount: 0,
};
