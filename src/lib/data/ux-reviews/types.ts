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
  | "whiteboard"
  | "site-top-bar"
  | "site-block-grid"
  | "site-style-panel"
  | "site-canvas-toolbar"
  | "store-admin"
  | "product-form"
  | "store-three-menus"
  | "seller-workspaces"
  | "chat-and-preview"
  | "chat-and-dashboard"
  | "assistant-chat-list"
  | "assistant-sources-panel"
  | "assistant-home-modes"
  | "assistant-chat-and-document"
  | "answer-with-citations"
  | "prompt-and-image-feed"
  | "voice-text-box"
  | "voice-script-timeline"
  | "agents-window"
  | "editor-and-chat"
  | "terminal-agent"
  | "ide-tool-windows"
  | "gantt-chart"
  | "doc-with-page-list"
  | "doc-and-conversation"
  | "document-editor"
  | "mail-and-side-panel"
  | "wiki-page-tree"
  | "notes-and-links"
  | "lists-and-task-detail"
  | "projects-and-sections"
  | "project-tool-cards"
  | "work-and-code-menu"
  | "canvas-mode-tabs"
  | "chat-and-picture"
  | "browser-top-tabs"
  | "browser-side-tabs"
  | "browser-sidebar-tools"
  | "browser-tab-overview"
  | "browser-blocker-panel"
  | "browser-search-home"
  | "map-and-route-card"
  | "map-driving-reports"
  | "phone-home"
  | "phone-app-permissions"
  | "phone-quick-settings"
  | "desktop-side-dock"
  | "desktop-windows"
  | "mail-list"
  | "mail-three-panes"
  | "mail-folders-and-labels"
  | "mail-apps-and-tabs"
  | "app-launcher"
  | "folder-and-phone"
  | "folder-with-cloud-icons"
  | "virtual-drive"
  | "file-list"
  | "document-ribbon"
  | "invoice-dashboard"
  | "books-widgets-and-apps"
  | "assistant-and-overview"
  | "books-side-menu"
  | "books-widgets-and-tasks"
  | "pos-checkout-tabs"
  | "payments-dashboard"
  | "pos-two-screens"
  | "crm-icon-bar-deals"
  | "support-inbox"
  | "crm-sidebar-records"
  | "crm-top-tabs"
  | "deal-pipeline"
  | "report-canvas-panes"
  | "workbook-formula-bar"
  | "hr-home-widgets"
  | "hiring-tiles-and-rail"
  | "payroll-home"
  | "hr-menu-and-banner"
  | "performance-home"
  | "icon-strip-and-panel"
  | "menu-and-launch-checklist"
  | "workflow-yes-no"
  | "suite-menu-and-usage"
  | "store-goals-and-live-view"
  | "marketing-home"
  | "message-flow-chart"
  | "email-block-builder"
  | "newsletter-table"
  | "email-with-ai-tabs"
  | "publisher-profile"
  | "story-page"
  | "newsletter-steps"
  | "editor-card-menu"
  | "course-dashboard-checklist"
  | "course-outline"
  | "course-site-admin"
  | "stats-numbers-and-boxes"
  | "stats-graph-and-bar-lists"
  | "analytics-menu-and-cards"
  | "recording-list-and-player"
  | "chart-with-three-modules"
  | "guide-over-your-app"
  | "seo-lookup-and-history"
  | "seo-dashboard-setup-buttons"
  | "vault-three-columns"
  | "protection-app-tiles"
  | "security-app-switchboard"
  | "security-hub-cards"
  | "vault-list-and-folders"
  | "host-site-grades"
  | "domain-details-tabs"
  | "host-servers-and-apps"
  | "vault-menu-and-action-bar"
  | "privacy-report-by-site"
  | "cloud-create-form"
  | "security-left-menu"
  | "vpn-power-button"
  | "host-plan-shortcuts"
  | "cloud-server-type-table"
  | "host-menu-and-domain-cards"
  | "server-menu-and-usage"
  | "removal-progress-dashboard"
  | "security-scan-and-sections"
  | "vault-groups-table"
  | "vault-popup-on-login"
  | "monitored-info-sections"
  | "security-tray-panel"
  | "security-score-and-steps"
  | "workflow-canvas-nodes"
  | "domain-list-manage"
  | "vault-table-with-tabs"
  | "vpn-map-and-search"
  | "security-tool-groups"
  | "vpn-list-and-map"
  | "host-pinned-tools"
  | "vpn-button-and-locations";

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

/** Our drawing alone, for a maker with no fitting video: the credit links to its own page that shows the real screen. */
export interface UxDrawingOnly extends UxMediaBase {
  kind: "drawing";
  drawing: UxDrawing;
}

export type UxMedia = UxImage | UxDrawingWithVideo | UxDrawingOnly;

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
  /**
   * The page's product slug -> the profile to show, when one name stands for
   * several products: Hostinger is a site builder, web hosting and a VPS.
   */
  profileFor?: Readonly<Record<string, string>>;
}

export interface UxReview extends UxPair {
  /** In the same order as the entities on the page. */
  products: [UxProfile, UxProfile];
  /** The older of the two profiles' dates. */
  checkedOn: string;
}
