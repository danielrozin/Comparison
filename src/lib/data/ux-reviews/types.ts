/**
 * User experience notes for software products.
 *
 * One profile per product, reused on every comparison that product appears in,
 * so a fact is checked and corrected in one place. A comparison shows the
 * section only when it is listed in `pairs.ts` and both products have a profile.
 */

export interface UxSource {
  name: string;
  url: string;
}

/** The rows of the section, in the order they are shown. */
export const UX_TOPICS = [
  { key: "setup", label: "Getting set up" },
  { key: "learning", label: "Learning curve" },
  { key: "daily", label: "Daily use" },
  { key: "phone", label: "Phone app" },
  { key: "accessibility", label: "Accessibility" },
] as const;

export type UxTopicKey = (typeof UX_TOPICS)[number]["key"];

export interface UxNote {
  text: string;
  /** Keys into the profile's `sources`. At least one. */
  sources: string[];
}

interface UxMediaBase {
  alt: string;
  /** What the reader is looking at, including its date when it has one. */
  caption: string;
  credit: UxSource;
}

/** A picture the maker offers for publication, such as a press kit image. */
export interface UxImage extends UxMediaBase {
  kind: "image";
  /** Full size: the page shows a smaller copy and links to this one. */
  src: string;
  /** Show the whole picture, with bars beside it, instead of filling the frame. */
  whole?: boolean;
}

/** Plain layouts we draw ourselves. Generic on purpose: they copy no product's screen. */
export type UxDrawing =
  | "columns-board"
  | "task-list"
  | "sidebar-list"
  | "sheet"
  | "page-and-table"
  | "chat-channels"
  | "chat-apps"
  | "chat-threads"
  | "chat-voice"
  | "video-call"
  | "design-side-panel"
  | "design-two-panels"
  | "photo-editor"
  | "canvas-panels"
  | "canvas-minimap"
  | "timeline-editor"
  | "timeline-pages"
  | "diagram-canvas"
  | "whiteboard";

/**
 * For makers that don't clear their screenshots: our own plain drawing of the
 * layout, with the maker's own video one press away.
 */
export interface UxDrawingWithVideo extends UxMediaBase {
  kind: "drawing-video";
  drawing: UxDrawing;
  youtubeId: string;
  videoTitle: string;
}

export type UxMedia = UxImage | UxDrawingWithVideo;

export interface UxProfile {
  /** Entity slug, as on the comparison page. */
  slug: string;
  /** Other entity slugs that older pages use for the same product. */
  aliases?: string[];
  name: string;
  /** How it feels to use, in one sentence. */
  feel: string;
  media: UxMedia;
  notes: Record<UxTopicKey, UxNote>;
  sources: Record<string, UxSource>;
  /** The date of the oldest copy read of any source above (YYYY-MM-DD). */
  checkedOn: string;
}

export interface UxPair {
  /** Two or three sentences: who will find which one easier, and why. */
  summary: string;
  /** What published user reviews say, in words. No scores: see pairs.ts. */
  reviewers?: { text: string; source: UxSource };
  /**
   * Only for pages kept in the database: the two products' slugs, so the tests
   * can check both have a profile. Pages in editorial-compares/ don't need it.
   */
  databaseProducts?: [string, string];
}

export interface UxReview extends UxPair {
  /** In the same order as the entities on the page. */
  products: [UxProfile, UxProfile];
  /** The older of the two profiles' dates. */
  checkedOn: string;
}
