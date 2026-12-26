/**
 * Links from a compare page to something the A Versus B founders make.
 *
 * Rules, enforced by own-product-notes.test.ts:
 * - the note sits after the analysis; the product is never scored or ranked
 *   on the page that carries the note;
 * - ownership is stated beside the link, not only on the About page;
 * - the copy names at least one alternative that isn't ours;
 * - one note per slug, one deep link per note, link text says what opens;
 * - keep the list short. This is editorial, not a sitewide placement.
 *
 * Company-software pages use implementation-notes.ts for goldenroz.com. A slug
 * can carry one or the other, never both.
 */
export type OwnProject = "scan2remember" | "cpgsite" | "rookmentor";

export interface OwnProductNote {
  project: OwnProject;
  heading: string;
  /** Sentences before the link. Plain text. */
  body: string;
  /** Link text. Describes the target page. */
  linkText: string;
  /** Absolute https URL of the target page, without tracking parameters. */
  href: string;
  /** Who owns the target, printed beside the link. */
  ownership: string;
}

export const OWN_PRODUCT_NOTES: Record<string, OwnProductNote> = {
  "chess-com-vs-lichess": {
    project: "rookmentor",
    heading: "Playing on either site and stuck at a rating?",
    body:
      "Game analysis tells you what went wrong in one game. To see what keeps going wrong, look across many. On Lichess, Chess Insights does that for free if you like reading your own charts, and Chess.com has Advanced Stats on its Diamond plan. RookMentor reads your recent public games from either site and names the habits that cost you the most rating points, each with a fix to practice. The report is free and needs no signup. Its $6 a month plan mainly raises the AI limits.",
    linkText: "Get a free report on your Chess.com or Lichess games",
    href: "https://rookmentor.com/free-chess-game-analysis",
    ownership: "RookMentor is ours: Daniel Rozin, who runs A Versus B, built it.",
  },
};

export function getOwnProductNote(slug: string | undefined | null): OwnProductNote | null {
  if (!slug || !Object.prototype.hasOwnProperty.call(OWN_PRODUCT_NOTES, slug)) return null;
  return OWN_PRODUCT_NOTES[slug];
}

/** Same page, tagged so the receiving site can tell which comparison sent the visit. */
export function ownProductHref(note: OwnProductNote, slug: string): string {
  const url = new URL(note.href);
  url.searchParams.set("utm_source", "aversusb");
  url.searchParams.set("utm_medium", "referral");
  url.searchParams.set("utm_campaign", slug);
  return url.toString();
}
