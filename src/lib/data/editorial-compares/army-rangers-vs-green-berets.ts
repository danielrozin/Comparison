import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Army Rangers vs Green Berets, rebuilt 1 January 2027 (hidden-pages list, item 10).
 * Hidden from Google on December 15, 2026 (PR 603); unhidden here.
 * Demand: about 1,000 US searches a month, KD 10 (Semrush, Dec 26 2026).
 * Sources, read 1 January 2027:
 * - army.mil/ranger: "the Army's premier direct-action raid force"; five battalions (1st at Hunter
 *   Army Airfield, 2nd at Joint Base Lewis-McChord, 3rd, Special Troops and Military Intelligence at
 *   Fort Benning); Ranger Tab = Ranger School graduates, kept in any unit; Ranger Scroll = Regiment
 *   unit insignia, earned by RASP and assignment; Ranger School 61 days, volunteered for after RASP;
 *   tan beret; RASP 1 eight weeks (private to sergeant), RASP 2 three weeks (officers, senior NCOs).
 * - goarmy.com Army Rangers: raids, forcible entry, special reconnaissance; active-duty enlisted
 *   soldiers or officers only, no Guard or Reserve; fitness test before RASP.
 * - goarmy.com Special Forces: guerrilla warfare experts; counterinsurgency, direct action, special
 *   reconnaissance, unconventional warfare, foreign internal defense; 18X; prep course 6 weeks,
 *   assessment and selection 24 days, qualification course 53 weeks with language and SERE;
 *   new candidates 18 to 34, secret clearance, TECH 110, active duty or Army National Guard,
 *   Airborne School; serving soldiers 20 to 34, PFC to SSG.
 * The old page said "2026" in its title; nothing from it is kept.
 * winnerName null. No pictures of people (letter tiles).
 */

const PUBLISHED = "2026-05-28T08:00:10.592Z";
const UPDATED = "2027-01-01T00:00:00Z";

const RANGERS = "army-rangers-75th-ranger-regiment";
const SF = "green-berets-u-s-army-special-forces-command";

const SOURCES = [
  {
    name: "U.S. Army: the Rangers",
    url: "https://www.army.mil/ranger/",
    description: "The 75th Ranger Regiment's role, battalions and bases, Ranger Tab and Scroll, Ranger School, tan beret and RASP.",
  },
  {
    name: "GoArmy: Army Rangers",
    url: "https://www.goarmy.com/careers-and-jobs/specialty-careers/special-ops/army-rangers",
    description: "Missions, who can apply, fitness test and selection stages.",
  },
  {
    name: "GoArmy: Special Forces",
    url: "https://www.goarmy.com/careers-and-jobs/specialty-careers/special-ops/special-forces",
    description: "Green Beret missions, the 18X route, training lengths and requirements.",
  },
];

const SHORT_ANSWER =
  "Army Rangers are the Army's raid force: the 75th Ranger Regiment seizes, destroys or captures targets in enemy territory, and you join it through an eight-week selection. Green Berets, the Army's Special Forces, are guerrilla warfare experts who train and fight with foreign forces, after a 24-day selection and a 53-week qualification course that includes a language.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Rangers specialize in raids, forcible entry and special reconnaissance. Green Berets in unconventional warfare, counterinsurgency and training partner forces, as well as raids and reconnaissance.
- Ranger selection (RASP) takes eight weeks for privates through sergeants. Special Forces training takes over a year after a 24-day selection.
- Rangers must be on active duty. Special Forces takes active-duty soldiers and the Army National Guard.
- Rangers wear a tan beret. Special Forces soldiers wear the green beret that gives them their name.
- Ranger School is a separate 61-day course that Regiment soldiers can volunteer for after RASP. Graduating earns the Ranger Tab; serving in the 75th Ranger Regiment earns the Ranger Scroll.

## What each one does

| | Army Rangers | Green Berets |
| --- | --- | --- |
| Unit | 75th Ranger Regiment | U.S. Army Special Forces |
| Known for | Direct-action raids | Unconventional and guerrilla warfare |
| Main missions | Raids, forcible entry, special reconnaissance | Unconventional warfare, foreign internal defense, counterinsurgency, direct action, special reconnaissance |
| Beret | Tan | Green |

*Table: roles as the U.S. Army describes them, January 2027.*

Foreign internal defense means helping another country's military fight insurgency, subversion and terrorism. That's the work that sets Green Berets apart: they're trained to live and operate alongside foreign forces, often in their language.

## How you get in

**Rangers:** enlisted soldiers from private to sergeant go through the Ranger Assessment and Selection Program, RASP 1, in eight weeks. Officers, warrant officers and senior NCOs take RASP 2, in three weeks. You pass a fitness test first, including 41 hand-release push-ups, six pull-ups, a five-mile run in under 40 minutes and a six-mile ruck march. Only active-duty soldiers and officers can apply.

**Green Berets:** civilians can enlist for the job directly as an 18X Special Forces candidate. After basic training, advanced training and Airborne School come a 6-week preparation course, the 24-day Special Forces Assessment and Selection, and the 53-week Special Forces Qualification Course, which includes language training and survival, evasion, resistance and escape.

| | Army Rangers | Green Berets |
| --- | --- | --- |
| Selection | RASP: 8 weeks, or 3 for officers and senior NCOs | Assessment and Selection: 24 days |
| Training after selection | Ranger School, 61 days, if you volunteer | Qualification Course: 53 weeks |
| Who can apply | Active duty only | Active duty or Army National Guard |
| Age | Not stated | 18 to 34 for new candidates |

*Table: requirements from GoArmy and Army.mil, January 2027.*

## Ranger Tab vs Ranger Scroll

The Ranger Tab is an individual qualification for graduating from Ranger School, and soldiers keep it in whatever unit they serve in later. The Ranger Scroll is the 75th Ranger Regiment's unit insignia: you earn it by finishing RASP and being assigned to the Regiment. A tab alone doesn't make someone a member of the Regiment.

## Where they're based

The Regiment has five battalions: the 1st at Hunter Army Airfield, Georgia, the 2nd at Joint Base Lewis-McChord, Washington, and the 3rd, the Special Troops Battalion and the Military Intelligence Battalion at Fort Benning, Georgia.

## Which fits you

- **Rangers if** you want raid work, a shorter route in, and are going active duty.
- **Green Berets if** you want to work with foreign forces, learn a language, and are ready for more than a year of training.

See also [Marines vs Army](/compare/marines-vs-army) and [Army vs Navy](/compare/army-vs-navy).`;

const BUILT = buildEditorialComparison({
  slug: "army-rangers-vs-green-berets",
  title: "Army Rangers vs Green Berets",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Neither is better: they do different jobs. Rangers are the Army's direct-action raid force, with an eight-week selection and active-duty soldiers only. Green Berets are Special Forces soldiers who fight and train with foreign forces, after a 24-day selection and a 53-week qualification course with a language.\n\nRequirements as of January 2027.",
  category: "military",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: RANGERS,
      slug: RANGERS,
      name: "Army Rangers (75th Ranger Regiment)",
      shortDesc: "The Army's direct-action raid force: five battalions in Georgia and Washington, tan beret.",
      imageUrl: null,
      entityType: "concept",
      position: 0,
      pros: ["Eight-week selection for enlisted soldiers", "Raids, forcible entry and special reconnaissance", "Ranger School open after RASP"],
      cons: ["Active-duty soldiers only", "Fitness test before selection", "Officers must be first lieutenant to major"],
      bestFor: "Soldiers who want raid work and a shorter route in",
    },
    {
      id: SF,
      slug: SF,
      name: "Green Berets (U.S. Army Special Forces Command)",
      shortDesc: "The Army's Special Forces: guerrilla warfare experts who train and fight with foreign forces.",
      imageUrl: null,
      entityType: "concept",
      position: 1,
      pros: ["Civilians can enlist directly as 18X candidates", "Language training included", "Open to the Army National Guard"],
      cons: ["53-week Qualification Course after selection", "Age 18 to 34 for new candidates", "Secret clearance required"],
      bestFor: "Soldiers who want to work with foreign forces",
    },
  ],
  keyDifferences: [
    { label: "Main job", entityAValue: "Direct-action raids", entityBValue: "Unconventional warfare, training foreign forces", winner: "tie" },
    { label: "Selection", entityAValue: "RASP, 8 weeks", entityBValue: "SFAS, 24 days, then 53-week course", winner: "tie" },
    { label: "Who can apply", entityAValue: "Active duty only", entityBValue: "Active duty or Army National Guard", winner: "tie" },
    { label: "Beret", entityAValue: "Tan", entityBValue: "Green", winner: "tie" },
  ],
  attributes: [
    textAttr("unit", "Unit", "Overview", RANGERS, SF, "75th Ranger Regiment", "U.S. Army Special Forces"),
    textAttr("mission", "Main missions", "Overview", RANGERS, SF, "Raids, forcible entry, special reconnaissance", "Unconventional warfare, foreign internal defense, counterinsurgency"),
    textAttr("selection", "Selection", "Training", RANGERS, SF, "RASP, 8 weeks (3 for officers)", "SFAS, 24 days"),
    textAttr("course", "Training after selection", "Training", RANGERS, SF, "Ranger School, 61 days, voluntary", "Qualification Course, 53 weeks"),
    textAttr("apply", "Who can apply", "Requirements", RANGERS, SF, "Active duty only", "Active duty or Army National Guard"),
    textAttr("beret", "Beret", "Insignia", RANGERS, SF, "Tan", "Green"),
  ],
  faqs: [
    {
      question: "What is the difference between Rangers and Green Berets?",
      answer:
        "Rangers are the Army's direct-action raid force, in the 75th Ranger Regiment. Green Berets are Special Forces soldiers who specialize in unconventional warfare and in training and fighting alongside foreign forces.",
    },
    {
      question: "Which is harder to get into?",
      answer:
        "The Green Beret route is longer: a 24-day selection followed by a 53-week qualification course with a language. Ranger selection takes eight weeks for enlisted soldiers.",
    },
    {
      question: "What is the Ranger Tab, and how is it different from the Scroll?",
      answer:
        "The Ranger Tab is an individual qualification from Ranger School that soldiers keep in any unit they serve in later. The Ranger Scroll is only for soldiers assigned to the 75th Ranger Regiment.",
    },
    {
      question: "What color beret do Rangers wear?",
      answer: "Tan. The tan beret is the 75th Ranger Regiment's distinctive headgear. Special Forces soldiers wear the green beret.",
    },
    {
      question: "Can you join the Green Berets straight from civilian life?",
      answer:
        "Yes. You can enlist as an 18X Special Forces candidate, then go through basic training, advanced training, Airborne School, a 6-week preparation course and selection. New candidates must be 18 to 34.",
    },
    {
      question: "Can National Guard soldiers become Rangers?",
      answer:
        "No. The 75th Ranger Regiment takes only active-duty soldiers and officers. Special Forces takes Army National Guard enlistees as well as active duty.",
    },
  ],
  relatedComparisons: [
    { slug: "marines-vs-army", title: "Marines vs Army", category: "military" },
    { slug: "army-vs-navy", title: "Army vs Navy", category: "military" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Rangers for raid work and a shorter route in; Green Berets for working with foreign forces.",
    keyFact: "Rangers: RASP 8 weeks, active duty only, tan beret. Green Berets: SFAS 24 days plus a 53-week course.",
  },
  citationStats: {
    sourceCount: SOURCES.length,
    dataPointCount: 28,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2027-01-01",
    sources: SOURCES.map(({ name, url }) => ({ name, url })),
  },
  resources: SOURCES.map(({ name, url, description }) => ({ type: "external" as const, label: name, url, description })),
  metaTitle: "Army Rangers vs Green Berets: Key Differences",
});

BUILT.metadata.metaDescription =
  "Rangers are the Army's raid force; Green Berets train and fight with foreign forces. Compare missions, selection, training length and who can apply.";

export const ARMY_RANGERS_VS_GREEN_BERETS: EditorialComparison = BUILT;
