import type { UxProfile } from "./types";

/**
 * The picture is Figure 1, "The main Writer workspace", in the Writer chapter of the project's
 * own Getting Started Guide 26.2 (published June 2026). The guide says: "This document may be
 * distributed and/or modified under the terms of either the GNU General Public License",
 * version 3 or later, or the Creative Commons Attribution License, version 4.0 or later
 * (books.libreoffice.org, read 31 December 2026). We use it under CC BY 4.0: show it unaltered.
 * The file is .avif.
 *
 * If the picture can't be used, the drawing "document-toolbars-sidebar" fits.
 *
 * The notes are about Writer, the word processor.
 */
export const LIBREOFFICE_UX: UxProfile = {
  slug: "libreoffice",
  aliases: ["libreoffice-writer"],
  name: "LibreOffice Writer",
  feel: "A classic word processor: menus, two rows of buttons, and a sidebar for formatting.",
  media: {
    kind: "image",
    whole: true,
    src: "https://books.libreoffice.org/en/GS262/GS26202-GettingStartedWithWriter-img/GS26202-GettingStartedWithWriter-img001.avif",
    alt: "LibreOffice Writer's main window, with menus and two rows of buttons at the top, a page in the middle, and a sidebar on the right",
    caption:
      "A screenshot from the project's own Getting Started Guide for LibreOffice 26.2, from June 2026, licensed CC BY 4.0. The current version is 26.8.",
    credit: {
      name: "Image: LibreOffice Getting Started Guide, CC BY 4.0",
      url: "https://books.libreoffice.org/en/GS262/GS26202-GettingStartedWithWriter.html",
    },
  },
  notes: {
    setup: {
      text: "Download it for Windows, Mac or Linux and install it; the download from its own site is free. LibreOffice opens on a Start Center, with your recent files, your templates and each of its programs. Writer is the one for documents.",
      sources: ["download", "stores", "basics"],
    },
    learning: {
      text: "Writer is built around styles: sets of formatting for paragraphs, pages, lists and more. The sidebar on the right holds them, along with other formatting. If you don't like the rows of buttons, the View menu offers other layouts.",
      sources: ["writer", "basics"],
    },
    daily: {
      text: "Documents are saved as .odt, the OpenDocument format. For a Word file you choose Save As and pick the format, which makes a separate copy. LibreOffice can also save recovery copies as you work; you set how often in its options.",
      sources: ["writer", "basics"],
    },
    phone: {
      text: "The project has no full phone version. It offers a viewer for Android, where editing is still experimental. To edit on Android or iPhone, it points to a separate app from Collabora that is based on LibreOffice.",
      sources: ["stores"],
    },
    accessibility: {
      text: "Its help says that every function can be reached from the keyboard and that assistive tools are supported. Writer can also check your own document for accessibility problems. We found no accessibility report in the pages we read.",
      sources: ["accessibility", "writer"],
    },
  },
  sources: {
    download: { name: "LibreOffice: Download", url: "https://www.libreoffice.org/download/" },
    stores: { name: "LibreOffice: Other ways to get it", url: "https://www.libreoffice.org/download-other/" },
    basics: {
      name: "Getting Started Guide 26.2: LibreOffice basics",
      url: "https://books.libreoffice.org/en/GS262/GS26201-LOBasics.html",
    },
    writer: {
      name: "Getting Started Guide 26.2: Writer",
      url: "https://books.libreoffice.org/en/GS262/GS26202-GettingStartedWithWriter.html",
    },
    accessibility: {
      name: "LibreOffice Help: Accessibility",
      url: "https://help.libreoffice.org/latest/en-US/text/shared/guide/accessibility.html",
    },
  },
  checkedOn: "2026-12-31",
};
