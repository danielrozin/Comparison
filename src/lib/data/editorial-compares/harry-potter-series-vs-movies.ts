import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Harry Potter HBO series vs the movies, opened 26 December 2026 (daily build 7, trending).
 * Why now: the series premiered on December 25, 2026; "harry potter" 1M+ searches on Google Trends,
 * "nick frost" (Hagrid) 50K+, December 25-26. "harry potter hbo cast" 5,400 US searches a month
 * (Semrush, December 2026).
 * Sources, read 25-26 December 2026:
 * - help.hbomax.com Harry Potter article: first 2 episodes Christmas 2026, 3am ET; new episodes Sundays
 *   from January 3 at 8pm ET through February 7, 2027; all HBO Max plans include it.
 * - harrypotter.com premiere-times news (December 1, 2026): two-episode premiere on December 25,
 *   simultaneously worldwide on HBO Max; season adapts Harry Potter and the Philosopher's Stone.
 * - harrypotter.com "every actor confirmed" (September 24, 2026): series cast and roles; Kit Harington
 *   and Rafe Spall join for season two.
 * - harrypotter.com "everything we know": Francesca Gardiner showrunner, Mark Mylod directs, J.K.
 *   Rowling executive producer, filmed at Warner Bros. Studios Leavesden, a decade-long series that
 *   goes through each book, season two on its way; premieres on HBO and HBO Max.
 * - bfi.org.uk: Harry Potter and the Sorcerer's Stone (2001), 152 minutes, directed by Chris Columbus,
 *   written by Steve Kloves.
 * - en.wikipedia.org film article: November 16, 2001 release; film cast and roles; first of eight
 *   films, last in 2011; Peeves cut (Rik Mayall's scenes never released); filmed at Leavesden.
 * Episode count: two on December 25 plus one each Sunday, January 3 to February 7, is eight.
 * Pictures: no photos of the cast; many of the series cast are children. Entity names are chosen so
 * the automatic picture lookup finds no actor photo (checked on the preview).
 * winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-12-26T00:00:00Z";

const HBO_HELP = "https://help.hbomax.com/VC/Answer/Detail/000002823";
const HP_PREMIERE = "https://www.harrypotter.com/news/the-exact-time-the-hbo-original-harry-potter-television-series-premieres-around-the-world";
const HP_CAST = "https://www.harrypotter.com/features/every-actor-confirmed-for-hbo-original-series-harry-potter";
const HP_KNOW = "https://www.harrypotter.com/features/everything-we-know-about-the-harry-potter-tv-series-so-far";
const BFI_FILM = "https://www.bfi.org.uk/film/d18fa0be-c74c-5a88-92fe-179d3d69e268/harry-potter-and-the-sorcerers-stone";
const WIKI_FILM = "https://en.wikipedia.org/wiki/Harry_Potter_and_the_Philosopher%27s_Stone_(film)";

const SHORT_ANSWER =
  "The HBO series tells the first book over eight episodes, where the 2001 film told it in 152 minutes, so it has room for more of the story, including Peeves, who was cut from the film. The cast is all new except Warwick Davis, who plays Professor Flitwick again. Watch the film for the version you know in one sitting. Watch the series on HBO or HBO Max, where new episodes come out on Sundays until February 7, 2027.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- The series, Harry Potter and the Philosopher's Stone, premiered with two episodes on December 25, 2026.
- New episodes come out each Sunday at 8pm ET from January 3 to February 7, 2027, which makes eight in all.
- The film, Harry Potter and the Sorcerer's Stone, came out on November 16, 2001 and runs 152 minutes.
- The series is planned to run for about a decade, going through each book. The films told all seven books in eight films, the last in 2011.
- Every HBO Max plan includes the series.

## Series vs film at a glance

| | HBO series (season one) | 2001 film |
| --- | --- | --- |
| Book | Philosopher's Stone | Philosopher's Stone (US title: Sorcerer's Stone) |
| Length | Eight episodes | 152 minutes |
| Released | December 25, 2026 to February 7, 2027 | November 16, 2001 |
| Led by | Francesca Gardiner (showrunner), Mark Mylod (director) | Chris Columbus (director), Steve Kloves (writer) |
| Filmed at | Warner Bros. Studios Leavesden | Leavesden Film Studios |

*Table: dates and credits from HBO Max, Harry Potter's official site and the BFI.*

## Who plays whom

| Role | HBO series | 2001 film |
| --- | --- | --- |
| Harry Potter | Dominic McLaughlin | Daniel Radcliffe |
| Hermione Granger | Arabella Stanton | Emma Watson |
| Ron Weasley | Alastair Stout | Rupert Grint |
| Albus Dumbledore | John Lithgow | Richard Harris |
| Minerva McGonagall | Janet McTeer | Maggie Smith |
| Severus Snape | Paapa Essiedu | Alan Rickman |
| Rubeus Hagrid | Nick Frost | Robbie Coltrane |
| Quirinus Quirrell | Luke Thallon | Ian Hart |
| Draco Malfoy | Lox Pratt | Tom Felton |
| Molly Weasley | Katherine Parkinson | Julie Walters |
| Petunia and Vernon Dursley | Bel Powley, Daniel Rigby | Fiona Shaw, Richard Griffiths |
| Garrick Ollivander | Anton Lesser | John Hurt |
| Filius Flitwick | Warwick Davis | Warwick Davis |

Season two adds Kit Harington as Gilderoy Lockhart and Rafe Spall as Arthur Weasley.

## What changed

The biggest change is length. The film had to fit the book into one sitting, so it dropped scenes and characters. Peeves the poltergeist was the most prominent cut: Rik Mayall was cast, but his scenes were never released. The series casts Peter Serafinowicz as Peeves.

The film also left out the book's opening chapter from the Dursleys' side, Harry's first meeting with Draco at Madam Malkin's and the midnight duel. With eight episodes, the series has room for scenes like these.

The series casts many Hogwarts students and ghosts by name, from Neville Longbottom to Nearly Headless Nick and the Bloody Baron. J.K. Rowling is an executive producer.

## Which to watch

- **Watch the series if** you want the book's story in more detail, a week at a time.
- **Watch the film if** you want the familiar version in one evening, or to compare the two after each episode.

See also [HBO Max vs Netflix](/compare/hbo-max-vs-netflix) and [YouTube TV vs Hulu + Live TV](/compare/youtube-tv-vs-hulu-live).`;

const BUILT = buildEditorialComparison({
  slug: "harry-potter-series-vs-movies",
  title: "Harry Potter Series vs Movies",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "The HBO series suits viewers who want the first book told in full over eight weekly episodes, with a new cast and characters the film cut, like Peeves. The 2001 film suits viewers who want the familiar version in 152 minutes. Warwick Davis is the one actor in both.\n\nSchedule as of December 2026: new episodes on Sundays until February 7, 2027.",
  category: "entertainment",
  publishedAt: PUBLISHED,
  updatedAt: PUBLISHED,
  entities: [
    {
      id: "harry-potter-hbo-series",
      slug: "harry-potter-hbo-series",
      name: "Harry Potter HBO series",
      shortDesc: "HBO's series, one book per season; season one adapts Philosopher's Stone in eight episodes from December 25, 2026.",
      imageUrl: null,
      entityType: "event",
      position: 0,
      pros: [
        "Eight episodes for the first book",
        "Characters the film cut, like Peeves",
        "Included in every HBO Max plan",
      ],
      cons: [
        "Weekly episodes until February 7, 2027",
        "Needs HBO or HBO Max",
        "Only the first book so far",
      ],
      bestFor: "Viewers who want the whole first book on screen",
    },
    {
      id: "harry-potter-movies",
      slug: "harry-potter-movies",
      name: "Harry Potter movies",
      shortDesc: "Warner Bros.' eight films, 2001 to 2011; the first, Sorcerer's Stone, runs 152 minutes.",
      imageUrl: null,
      entityType: "event",
      position: 1,
      pros: [
        "The first book in 152 minutes",
        "All seven books on screen, in eight films",
        "The cast most viewers know",
      ],
      cons: [
        "Scenes and characters cut, including Peeves",
        "The book's opening chapter left out",
        "Less time for the book's minor characters",
      ],
      bestFor: "Watching the familiar version in one sitting",
    },
  ],
  keyDifferences: [
    { label: "Length of book one", entityAValue: "Eight episodes", entityBValue: "152 minutes", winner: "tie" },
    { label: "Released", entityAValue: "December 25, 2026 to February 7, 2027", entityBValue: "November 16, 2001", winner: "tie" },
    { label: "Harry", entityAValue: "Dominic McLaughlin", entityBValue: "Daniel Radcliffe", winner: "tie" },
    { label: "Hagrid", entityAValue: "Nick Frost", entityBValue: "Robbie Coltrane", winner: "tie" },
  ],
  attributes: [
    textAttr("length", "Length of book one", "Format", "harry-potter-hbo-series", "harry-potter-movies", "Eight episodes", "152 minutes"),
    textAttr("released", "Released", "Format", "harry-potter-hbo-series", "harry-potter-movies", "December 25, 2026, weekly to February 7, 2027", "November 16, 2001"),
    textAttr("dumbledore", "Dumbledore", "Cast", "harry-potter-hbo-series", "harry-potter-movies", "John Lithgow", "Richard Harris"),
    textAttr("snape", "Snape", "Cast", "harry-potter-hbo-series", "harry-potter-movies", "Paapa Essiedu", "Alan Rickman"),
    textAttr("peeves", "Peeves", "Story", "harry-potter-hbo-series", "harry-potter-movies", "Peter Serafinowicz", "Cut from the film"),
    textAttr("director", "Director", "Crew", "harry-potter-hbo-series", "harry-potter-movies", "Mark Mylod, multiple episodes", "Chris Columbus"),
  ],
  faqs: [
    {
      question: "When do new Harry Potter episodes come out?",
      answer:
        "The first two episodes came out on December 25, 2026. New episodes come out each Sunday at 8pm ET from January 3 to February 7, 2027, which makes eight episodes in season one.",
    },
    {
      question: "Where can I watch the new Harry Potter series?",
      answer:
        "On HBO and HBO Max. Every HBO Max plan includes the series, and the Premium plan streams it in 4K on supported devices.",
    },
    {
      question: "Who plays Hagrid in the HBO Harry Potter series?",
      answer:
        "Nick Frost plays Rubeus Hagrid. In the films, Hagrid was played by Robbie Coltrane.",
    },
    {
      question: "Is anyone from the Harry Potter movies in the HBO series?",
      answer:
        "Yes, Warwick Davis. He played Professor Flitwick in the films and plays him again in the series. The rest of the cast is new.",
    },
    {
      question: "Is the Harry Potter series closer to the book than the movie?",
      answer:
        "It has more room to be. The 2001 film told the first book in 152 minutes and cut Peeves, the opening Dursley chapter and the midnight duel. The series tells the same book over eight episodes and casts Peeves.",
    },
    {
      question: "How many seasons will the Harry Potter series have?",
      answer:
        "Harry Potter's official site calls it a decade-long series that goes through each book. Season two is on its way, with Kit Harington as Gilderoy Lockhart.",
    },
  ],
  relatedComparisons: [
    { slug: "hbo-max-vs-netflix", title: "HBO Max vs Netflix", category: "entertainment" },
    { slug: "youtube-tv-vs-hulu-live", title: "YouTube TV vs Hulu + Live TV", category: "entertainment" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "The series for the whole first book over eight episodes; the film for the familiar version in 152 minutes.",
    keyFact: "Season one has eight episodes, December 25, 2026 to February 7, 2027; the 2001 film runs 152 minutes.",
  },
  citationStats: {
    sourceCount: 6,
    dataPointCount: 40,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-26",
    sources: [
      { name: "HBO Max Help: Harry Potter on HBO Max", url: HBO_HELP },
      { name: "Harry Potter: Premiere times around the world (December 1, 2026)", url: HP_PREMIERE },
      { name: "Harry Potter: Every actor confirmed for the HBO series", url: HP_CAST },
      { name: "Harry Potter: Everything we know about the TV series", url: HP_KNOW },
      { name: "BFI: Harry Potter and the Sorcerer's Stone (2001)", url: BFI_FILM },
      { name: "Wikipedia: Harry Potter and the Philosopher's Stone (film)", url: WIKI_FILM },
    ],
  },
  resources: [
    { type: "external", label: "HBO Max Help: Harry Potter on HBO Max", url: HBO_HELP, description: "Two episodes on December 25, 2026, then Sundays from January 3 to February 7, 2027; every plan included." },
    { type: "external", label: "Harry Potter: Premiere times around the world (December 1, 2026)", url: HP_PREMIERE, description: "Two-episode premiere worldwide on HBO Max; season one adapts Philosopher's Stone." },
    { type: "external", label: "Harry Potter: Every actor confirmed for the HBO series", url: HP_CAST, description: "Series cast and roles, including season two additions." },
    { type: "external", label: "Harry Potter: Everything we know about the TV series", url: HP_KNOW, description: "Showrunner, director, executive producers, Leavesden filming and the decade-long plan." },
    { type: "external", label: "BFI: Harry Potter and the Sorcerer's Stone (2001)", url: BFI_FILM, description: "2001 film, 152 minutes, directed by Chris Columbus, written by Steve Kloves." },
    { type: "external", label: "Wikipedia: Harry Potter and the Philosopher's Stone (film)", url: WIKI_FILM, description: "Release date, film cast, and scenes and characters cut from the book." },
  ],
  metaTitle: "Harry Potter Series vs Movies: Cast & Changes",
});

BUILT.metadata.metaDescription =
  "HBO's Harry Potter series vs the movies: eight episodes vs a 152-minute film, who plays whom, what the film cut and when new episodes come out.";

export const HARRY_POTTER_SERIES_VS_MOVIES: EditorialComparison = BUILT;
