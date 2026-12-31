import type { UxProfile } from "./types";

/**
 * We found no page where Perplexity offers pictures of its app for publication,
 * and no video we could confirm as Perplexity's own (YouTube refused our reader).
 * So this uses our own drawing, with a link to the site, where the search box opens.
 *
 * What Perplexity used to call threads and spaces, its help now calls sessions and
 * projects.
 */
export const PERPLEXITY_UX: UxProfile = {
  slug: "perplexity",
  aliases: ["perplexity-ai"],
  name: "Perplexity",
  feel: "Search first: each answer comes with numbered links to the pages it used.",
  media: {
    kind: "drawing",
    drawing: "answer-with-citations",
    alt: "Simple drawing of a search page with a question at the top, a written answer with small numbers in it, a row of numbered source cards, and a box for a follow-up question",
    caption: "Our drawing of the layout. The real screen is on Perplexity's own site.",
    credit: { name: "Perplexity: Search page", url: "https://www.perplexity.ai/" },
  },
  notes: {
    setup: {
      text: "Type a full question, or two or three keywords, and Perplexity answers. Searches made without signing in stay visible for 14 days and then disappear. Once you sign in, they are kept in your history.",
      sources: ["getStarted", "session"],
    },
    learning: {
      text: "Perplexity searches the internet and writes an answer with numbered links to its sources. Follow-up questions stay in the same session, and a project groups sessions and files on one topic.",
      sources: ["howItWorks", "getStarted"],
    },
    daily: {
      text: "You read the answer, open the sources you want to check, and ask follow-up questions. The free plan has practically unlimited basic searches, three Pro Searches a day and one Research query a month. Making documents or spreadsheets needs a paid plan.",
      sources: ["howItWorks", "plans", "assets"],
    },
    phone: {
      text: "iPhone, iPad and Android. On an iPhone you can hold a spoken conversation, which is then saved to your history, and start it from the Home Screen or the Action Button. Files Perplexity makes can be previewed on a phone.",
      sources: ["mobile", "iosVoice", "assets"],
    },
    accessibility: {
      text: "We found no public accessibility report on Perplexity's site or in its help center, and its trust center opened for us without its contents. Its own article on AI and accessibility (November 2026) doesn't say how its app works with a screen reader or a keyboard.",
      sources: ["accessibilityArticle"],
    },
  },
  sources: {
    getStarted: {
      name: "Perplexity Help Center: Getting started",
      url: "https://www.perplexity.ai/help-center/en/articles/10354975-getting-started-with-perplexity",
    },
    session: {
      name: "Perplexity Help Center: What is a session?",
      url: "https://www.perplexity.ai/help-center/en/articles/10354769-what-is-a-thread",
    },
    howItWorks: {
      name: "Perplexity Help Center: How does Perplexity work?",
      url: "https://www.perplexity.ai/help-center/en/articles/10352895-how-does-perplexity-work",
    },
    plans: {
      name: "Perplexity Help Center: Which plan is right for you?",
      url: "https://www.perplexity.ai/help-center/en/articles/11187416-which-perplexity-subscription-plan-is-right-for-you",
    },
    assets: {
      name: "Perplexity Help Center: Creating assets",
      url: "https://www.perplexity.ai/help-center/en/articles/12528830-creating-assets-with-perplexity-overview",
    },
    mobile: { name: "Perplexity: iPhone, iPad and Android apps", url: "https://www.perplexity.ai/mobile" },
    iosVoice: {
      name: "Perplexity Help Center: Voice assistant for iOS",
      url: "https://www.perplexity.ai/help-center/en/articles/11132456-how-to-use-the-perplexity-voice-assistant-for-ios",
    },
    accessibilityArticle: {
      name: "Perplexity: AI accessibility",
      url: "https://www.perplexity.ai/en-GB/hub/blog/ai-accessibility",
    },
  },
  checkedOn: "2026-10-24",
};
