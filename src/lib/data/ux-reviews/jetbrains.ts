import type { UxProfile } from "./types";

/**
 * JetBrains sells a family of IDEs, one per language or job. The page means the family, and
 * names IntelliJ IDEA and PyCharm. Where a note is about one of them, it says so. The general
 * notes rest on IntelliJ IDEA's guide.
 *
 * We found no JetBrains page that clears pictures of the IDEs for publication. So this uses
 * our own drawing plus JetBrains' own video, which is embedded in its release post
 * (blog.jetbrains.com/idea/2026/11/whats-new-in-intellij-idea-2026-3/, November 5, 2026).
 *
 * The report for IntelliJ IDEA counts, for WCAG levels A and AA: 22 "Supports", 22 "Partially
 * Supports", 1 "Does Not Support" (1.4.10 Reflow), 11 "Not Applicable".
 */
export const JETBRAINS_UX: UxProfile = {
  slug: "jetbrains-ides",
  name: "JetBrains IDEs",
  feel: "A full workbench for one main language: the code editor, with panels you open for other jobs.",
  media: {
    kind: "drawing-video",
    drawing: "ide-tool-windows",
    youtubeId: "MRLYxerW5nI",
    videoTitle: "JetBrains' video about IntelliJ IDEA 2026.3",
    alt: "Simple drawing of a development program with a project's folders on the left, code in the middle and a panel with results along the bottom",
    caption:
      "Our drawing of the layout. Press play for JetBrains' own video about IntelliJ IDEA, one of the IDEs, from November 2026.",
    credit: { name: "Video: JetBrains, on YouTube", url: "https://www.youtube.com/watch?v=MRLYxerW5nI" },
  },
  notes: {
    setup: {
      text: "Pick the IDE for your language, such as IntelliJ IDEA for Java and Kotlin or PyCharm for Python. IntelliJ IDEA's guide says it offers to import settings from other editors it finds on your computer. Then you create or open a project.",
      sources: ["ides", "firstRun"],
    },
    learning: {
      text: "Around the editor are tool windows, panels that add to it, such as one that shows your project's structure. Refactorings are commands that improve code without adding new functions. Some show you a preview first.",
      sources: ["interface", "refactoring"],
    },
    daily: {
      text: "You write code yourself, or run an AI agent in Air, a panel built in since version 2026.3, and review what it changed. IntelliJ IDEA and PyCharm have free core features, also for commercial work. IntelliJ IDEA's advanced tools need a subscription.",
      sources: ["air", "airFaq", "ides", "unified"],
    },
    phone: {
      text: "The free Air app for iPhone and Android, from December 2026, lets you start and steer AI agents in an IDE on your computer. The IDE has to be running. You can't edit files or run commands by hand from the phone.",
      sources: ["airMobile"],
    },
    accessibility: {
      text: "JetBrains publishes reports for its main IDEs. The one for IntelliJ IDEA 2025.1 (May 2025) marks about half of the WCAG A and AA requirements that apply as met and most of the rest as partly met. Screen readers aren't supported on Linux.",
      sources: ["reports", "ideaReport"],
    },
  },
  sources: {
    ides: { name: "JetBrains: IDEs", url: "https://www.jetbrains.com/ides/" },
    firstRun: {
      name: "IntelliJ IDEA Help: Run IntelliJ IDEA for the first time",
      url: "https://www.jetbrains.com/help/idea/run-for-the-first-time.html",
    },
    interface: {
      name: "IntelliJ IDEA Help: User interface",
      url: "https://www.jetbrains.com/help/idea/guided-tour-around-the-user-interface.html",
    },
    refactoring: {
      name: "IntelliJ IDEA Help: Code refactoring",
      url: "https://www.jetbrains.com/help/idea/refactoring-source-code.html",
    },
    air: {
      name: "JetBrains blog: Air in JetBrains IDEs",
      url: "https://blog.jetbrains.com/ai/2026/11/air-in-jetbrains-ides-ga/",
    },
    airFaq: {
      name: "JetBrains Support: Questions about the Air plugin",
      url: "https://support.jetbrains.com/hc/en-us/articles/40397444680722-FAQ-Air-plugin-in-JetBrains-IDEs",
    },
    unified: {
      name: "JetBrains: Questions about the unified IntelliJ IDEA",
      url: "https://lp.jetbrains.com/intellij-idea-unified-faq/",
    },
    airMobile: {
      name: "JetBrains blog: Control agents from your phone",
      url: "https://blog.jetbrains.com/air/2026/12/air-mobile-app/",
    },
    reports: {
      name: "JetBrains: Accessibility conformance reports",
      url: "https://sales.jetbrains.com/hc/en-gb/articles/115000637784-Where-can-I-find-JetBrains-Accessibility-Conformance-Reports-ACRs-VPATs",
    },
    ideaReport: {
      name: "JetBrains: Accessibility report for IntelliJ IDEA 2025.1",
      url: "https://sales.jetbrains.com/hc/en-gb/article_attachments/38810849359378",
    },
  },
  checkedOn: "2026-10-06",
};
