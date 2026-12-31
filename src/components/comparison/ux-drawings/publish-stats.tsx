import { bar, button, frame, label, topStrip } from "./parts";

/** Newsletters, blogs, courses, analytics and search tools. */
export const PUBLISHING_AND_STATS_DRAWINGS = {
  "publisher-profile": publisherProfile,
  "story-page": storyPage,
  "newsletter-steps": newsletterSteps,
  "editor-card-menu": editorCardMenu,
  "course-dashboard-checklist": courseDashboardChecklist,
  "course-outline": courseOutline,
  "course-site-admin": courseSiteAdmin,
  "stats-numbers-and-boxes": statsNumbersAndBoxes,
  "stats-graph-and-bar-lists": statsGraphAndBarLists,
  "analytics-menu-and-cards": analyticsMenuAndCards,
  "recording-list-and-player": recordingListAndPlayer,
  "chart-with-three-modules": chartWithThreeModules,
  "guide-over-your-app": guideOverYourApp,
  "seo-lookup-and-history": seoLookupAndHistory,
  "seo-dashboard-setup-buttons": seoDashboardSetupButtons,
};

/** A light box with a thin edge. */
function box(x: number, y: number, width: number, height: number, shade = "fill-white") {
  return <rect key={`${x}-${y}`} x={x} y={y} width={width} height={height} rx="4" strokeWidth="1" className={`${shade} stroke-slate-300`} />;
}

/** A thin line across. */
function rule(x: number, y: number, width: number) {
  return <path key={`${x}-${y}`} d={`M${x} ${y} h${width}`} strokeWidth="1" className="stroke-slate-200" />;
}

/** A number with a short name under it. */
function figure(x: number, y: number, value: string, width = 26) {
  return (
    <g key={`${x}-${y}`}>
      {label(x, y, value, "fill-slate-800")}
      {bar(x, y + 5, width)}
    </g>
  );
}

/** A line that goes through heights set at equal steps. */
function trend(x: number, y: number, step: number, heights: number[], shade = "stroke-blue-500", width = 2) {
  return <path d={`M${heights.map((height, i) => `${x + i * step} ${y - height}`).join(" L")}`} fill="none" strokeWidth={width} strokeLinejoin="round" strokeLinecap="round" className={shade} />;
}

/** Upright columns side by side. */
function columns(x: number, y: number, step: number, heights: number[], shade = "fill-slate-400") {
  return heights.map((height, i) => <rect key={i} x={x + i * step} y={y - height} width={step * 0.65} height={height} rx="1" className={shade} />);
}

/** Menu items down the side, one of them open. */
function menu(x: number, y: number, names: number[], open: number, step = 18) {
  return names.map((width, i) => (
    <g key={i}>
      <rect x={x} y={y + i * step} width="8" height="8" rx="2" className={i === open ? "fill-slate-700" : "fill-slate-400"} />
      {bar(x + 13, y + 1.5 + i * step, width, i === open ? "fill-slate-700" : "fill-slate-400")}
    </g>
  ));
}

/** A small arrow that says there is more to pick from. */
function chevron(x: number, y: number) {
  return <path d={`M${x} ${y} l3 3 l3 -3`} fill="none" strokeWidth="1.5" className="stroke-slate-600" />;
}

/** A plus sign in a circle. */
function plus(x: number, y: number) {
  return (
    <>
      <circle cx={x} cy={y} r="8" strokeWidth="1.3" className="fill-white stroke-slate-600" />
      <path d={`M${x - 3.5} ${y} h7 M${x} ${y - 3.5} v7`} strokeWidth="1.5" className="stroke-slate-600" />
    </>
  );
}

/** A writer's public page: picture and name, tabs for posts and short notes, and the posts. */
function publisherProfile() {
  return (
    <>
      {frame()}
      <circle cx="48" cy="36" r="16" className="fill-slate-400" />
      <circle cx="48" cy="32" r="5.5" className="fill-white" />
      <path d="M38.5 45 a9.5 7 0 0 1 19 0 z" className="fill-white" />
      {bar(74, 27, 84, "fill-slate-700")}
      {bar(74, 39, 118)}
      {button(226, 28, 64, "Subscribe")}
      {label(32, 73, "Posts", "fill-slate-800", 10)}
      {label(80, 73, "Notes", "fill-slate-500", 10)}
      {rule(14, 80, 292)}
      <path d="M32 79.5 H64" strokeWidth="2" className="stroke-slate-700" />
      {[128, 104, 140].map((width, i) => (
        <g key={i}>
          {bar(32, 90 + i * 28, width, "fill-slate-600")}
          {bar(32, 100 + i * 28, [168, 176, 156][i])}
          <rect x="250" y={86 + i * 28} width="40" height="21" rx="3" className={i % 2 ? "fill-slate-300" : "fill-slate-400"} />
          {i < 2 && rule(32, 111 + i * 28, 258)}
        </g>
      ))}
    </>
  );
}

/** An almost empty page: a large title, some text, a plus at the left of the next line, and Publish. */
function storyPage() {
  return (
    <>
      {frame()}
      {button(242, 16, 52, "Publish")}
      <rect x="78" y="50" width="138" height="13" rx="4" className="fill-slate-700" />
      {[164, 156, 162, 92].map((width, i) => bar(78, 78 + i * 12, width))}
      {plus(56, 139)}
      <path d="M79 131 V147" strokeWidth="1.5" className="stroke-slate-700" />
    </>
  );
}

/** Five steps across the top, the newsletter in the middle, options on the right, and web or email view below. */
function newsletterSteps() {
  return (
    <>
      {frame()}
      <path d="M14 36 H222 V172 H20 A6 6 0 0 1 14 166 Z" className="fill-slate-200" />
      <path d="M36 22 H284" strokeWidth="1.5" className="stroke-slate-300" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <circle cx={36 + i * 62} cy="22" r="8" className={i ? "fill-slate-300" : "fill-slate-700"} />
          <text x={36 + i * 62} y="25.4" fontSize="9" fontWeight="600" textAnchor="middle" className={i ? "fill-slate-700" : "fill-white"}>
            {i + 1}
          </text>
        </g>
      ))}
      <rect x="62" y="44" width="112" height="100" rx="3" className="fill-white" />
      {bar(74, 53, 70, "fill-slate-700")}
      <rect x="74" y="65" width="88" height="34" rx="3" className="fill-slate-300" />
      {[88, 80, 86].map((width, i) => bar(74, 107 + i * 11, width))}
      <rect x="72" y="150" width="92" height="17" rx="8.5" className="fill-white" />
      <rect x="116" y="152" width="46" height="13" rx="6.5" className="fill-slate-700" />
      {label(83, 162, "Web", "fill-slate-600", 9)}
      {label(125, 162, "Email", "fill-white", 9)}
      {label(232, 53, "Options", "fill-slate-700", 10)}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          {bar(232, 66 + i * 26, [36, 28, 40, 32][i], "fill-slate-400")}
          <rect x="280" y={64 + i * 26} width="17" height="9" rx="4.5" className={i % 3 ? "fill-slate-300" : "fill-emerald-500"} />
          <circle cx={i % 3 ? 284.5 : 292.5} cy={68.5 + i * 26} r="3" className="fill-white" />
          {i < 3 && rule(232, 81 + i * 26, 65)}
        </g>
      ))}
    </>
  );
}

/** A plain page with a menu open under a plus sign: an image, a bookmark or an embed. */
function editorCardMenu() {
  return (
    <>
      {frame()}
      <rect x="66" y="20" width="116" height="11" rx="4" className="fill-slate-700" />
      {[212, 196, 148].map((width, i) => bar(66, 42 + i * 11, width))}
      {plus(46, 84)}
      <path d="M66 77 V91" strokeWidth="1.5" className="stroke-slate-700" />
      <rect x="38" y="97" width="122" height="68" rx="5" strokeWidth="1" className="fill-slate-100 stroke-slate-400" />
      <rect x="42" y="101" width="114" height="19" rx="3" className="fill-slate-300" />
      <rect x="49" y="105" width="13" height="11" rx="2" className="fill-slate-600" />
      <path d="M50.5 114 l3.5 -4.5 l2.5 3 l1.5 -1.5 l2.5 3 z" className="fill-white" />
      <path d="M51 125 h9 v12 l-4.5 -3.5 l-4.5 3.5 z" className="fill-slate-600" />
      <path d="M53 147.5 l-4 4 l4 4 M58 147.5 l4 4 l-4 4" fill="none" strokeWidth="1.8" className="stroke-slate-600" />
      {["Image", "Bookmark", "Embed"].map((name, i) => label(72, 114.5 + i * 20.5, name, "fill-slate-700", 10))}
    </>
  );
}

/** A start page: four figures, a checklist of setup steps, and links to help. */
function courseDashboardChecklist() {
  return (
    <>
      {frame()}
      {["120", "48", "16", "9"].map((value, i) => (
        <g key={value}>
          {box(24 + i * 69, 17, 65, 32, "fill-slate-100")}
          {figure(32 + i * 69, 32, value, [36, 28, 40, 32][i])}
        </g>
      ))}
      {box(24, 56, 272, 76)}
      {label(34, 71, "First steps", "fill-slate-700", 10)}
      {[104, 128, 88].map((width, i) => (
        <g key={i}>
          <circle cx="40" cy={84.5 + i * 17} r="5.5" strokeWidth="1.3" className={i ? "fill-white stroke-slate-400" : "fill-emerald-500 stroke-emerald-500"} />
          {!i && <path d="M37.5 84.5 l2 2 l3.2 -3.6" fill="none" strokeWidth="1.4" className="stroke-white" />}
          {bar(53, 82 + i * 17, width, i ? "fill-slate-500" : "fill-slate-300")}
          {bar(256, 82 + i * 17, 28, "fill-slate-300")}
        </g>
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          {box(24 + i * 92, 139, 88, 24, "fill-slate-100")}
          <circle cx={37 + i * 92} cy="151" r="6.5" className="fill-slate-500" />
          <text x={37 + i * 92} y="154.3" fontSize="9" fontWeight="600" textAnchor="middle" className="fill-white">
            ?
          </text>
          {bar(50 + i * 92, 148.5, [46, 52, 40][i], "fill-slate-400")}
        </g>
      ))}
    </>
  );
}

/** A course being built: a menu, sections that hold lessons, and Publish. */
function courseOutline() {
  return (
    <>
      {frame(70)}
      {menu(22, 22, [36, 28, 38, 30, 34], 1)}
      {bar(98, 21, 88, "fill-slate-700")}
      {button(244, 16, 52, "Publish")}
      {[3, 2].map((lessons, section) => {
        const y = 42 + section * 71;
        return (
          <g key={section}>
            {box(98, y, 198, 21 + lessons * 15, "fill-slate-100")}
            {label(108, y + 14, `Section ${section + 1}`, "fill-slate-700", 10)}
            {Array.from({ length: lessons }, (_, i) => (
              <g key={i}>
                <rect x="108" y={y + 20 + i * 15} width="178" height="12" rx="2.5" className="fill-white" />
                <path d={`M114 ${y + 22.5 + i * 15} l5.5 3.5 l-5.5 3.5 z`} className="fill-slate-500" />
                {bar(127, y + 23.5 + i * 15, [82, 104, 68][(i + section) % 3], "fill-slate-400")}
              </g>
            ))}
          </g>
        );
      })}
    </>
  );
}

/** A course site's control page: a menu, three sales figures, and the courses edited last. */
function courseSiteAdmin() {
  return (
    <>
      {frame()}
      <path d="M20 8 H82 V172 H20 A6 6 0 0 1 14 166 V14 A6 6 0 0 1 20 8 Z" className="fill-slate-700" />
      <circle cx="28" cy="24" r="6" className="fill-slate-400" />
      {[34, 40, 28, 36, 32, 38].map((width, i) => bar(22, 44 + i * 18, width, i ? "fill-slate-400" : "fill-white"))}
      {["$840", "$310", "26"].map((value, i) => (
        <g key={value}>
          {box(92 + i * 70, 18, 64, 40, "fill-slate-100")}
          {figure(100 + i * 70, 37, value, [40, 32, 36][i])}
        </g>
      ))}
      {label(92, 79, "Recent courses", "fill-slate-700", 10)}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          {box(92 + i * 70, 88, 64, 72)}
          <path d={`M${92 + i * 70} 126 v-34 a4 4 0 0 1 4 -4 h56 a4 4 0 0 1 4 4 v34 z`} className={["fill-slate-400", "fill-slate-600", "fill-slate-500"][i]} />
          <path d={`M${120 + i * 70} 100 l10 7 l-10 7 z`} className="fill-white" />
          {bar(100 + i * 70, 135, [46, 38, 42][i], "fill-slate-600")}
          {bar(100 + i * 70, 146, 26)}
        </g>
      ))}
    </>
  );
}

/** The site's name, a box of numbers, a chart, and four boxes with lists. */
function statsNumbersAndBoxes() {
  return (
    <>
      <rect x="14" y="8" width="292" height="164" rx="6" className="fill-slate-300" />
      {label(24, 23, "My site", "fill-slate-800")}
      <rect x="24" y="30" width="272" height="31" rx="4" className="fill-slate-700" />
      {["940", "2.1k", "1:24", "38%"].map((value, i) => (
        <g key={value}>
          {label(36 + i * 67, 45, value, "fill-white")}
          {bar(36 + i * 67, 50, [34, 28, 38, 30][i], "fill-slate-400")}
        </g>
      ))}
      <rect x="24" y="66" width="272" height="46" rx="4" className="fill-white" />
      {columns(34, 107, 12.8, [14, 20, 17, 24, 28, 22, 18, 25, 31, 27, 34, 30, 24, 28, 35, 32, 26, 30, 36, 33], "fill-emerald-500")}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={24 + i * 69} y="117" width="65" height="47" rx="4" className="fill-white" />
          {bar(31 + i * 69, 123, [30, 36, 28, 34][i], "fill-slate-600")}
          {[0, 1, 2].map((row) => (
            <g key={row}>
              {bar(31 + i * 69, 134 + row * 9, [32, 26, 20][(row + i) % 3])}
              {bar(74 + i * 69, 134 + row * 9, 9, "fill-slate-400")}
            </g>
          ))}
        </g>
      ))}
    </>
  );
}

/** A date picker, a row of numbers above a line graph, and pairs of lists with bars. */
function statsGraphAndBarLists() {
  return (
    <>
      {frame()}
      {bar(28, 19, 54, "fill-slate-600")}
      <rect x="220" y="14" width="76" height="15" rx="4" strokeWidth="1" className="fill-white stroke-slate-400" />
      {label(227, 25, "30 days", "fill-slate-700", 9)}
      {chevron(284, 20)}
      {["1.2k", "3.4k", "2.8", "41%"].map((value, i) => figure(28 + i * 70, 45, value, [28, 32, 24, 30][i]))}
      {[66, 81, 96].map((y) => rule(28, y, 268))}
      {trend(28, 98, 26.8, [8, 14, 11, 20, 17, 26, 22, 30, 25, 33, 29])}
      {[0, 1, 2, 3].map((i) => {
        const x = 28 + (i % 2) * 140;
        const y = 105 + Math.floor(i / 2) * 33;
        return (
          <g key={i}>
            {bar(x, y, [38, 32, 44, 30][i], "fill-slate-600")}
            {[104, 66].map((width, row) => (
              <g key={row}>
                <rect x={x} y={y + 8 + row * 10} width={width - (i % 3) * 14} height="8" rx="1.5" className="fill-sky-200" />
                {bar(x + 4, y + 9.5 + row * 10, 30 - row * 6, "fill-slate-500")}
                {bar(x + 114, y + 9.5 + row * 10, 14, "fill-slate-400")}
              </g>
            ))}
          </g>
        );
      })}
    </>
  );
}

/** An account switcher and a search bar on top, five menu items, and cards with small charts. */
function analyticsMenuAndCards() {
  return (
    <>
      {frame()}
      {topStrip()}
      <rect x="22" y="12" width="70" height="14" rx="4" className="fill-white" />
      {bar(29, 16.5, 42, "fill-slate-600")}
      {chevron(80, 17.5)}
      <rect x="102" y="12" width="160" height="14" rx="7" className="fill-white" />
      <circle cx="113" cy="18.5" r="3" fill="none" strokeWidth="1.3" className="stroke-slate-500" />
      <path d="M115 20.5 l3 3" strokeWidth="1.3" className="stroke-slate-500" />
      {bar(123, 16.5, 64)}
      <path d="M14 30 H84 V172 H20 A6 6 0 0 1 14 166 Z" className="fill-slate-100" />
      {menu(23, 44, [32, 38, 30, 42, 28], 0, 23)}
      {[0, 1, 2, 3].map((i) => box(94 + (i % 2) * 103, 40 + Math.floor(i / 2) * 63, 97, 57))}
      {bar(102, 48, 44, "fill-slate-600")}
      {trend(102, 90, 13.5, [6, 14, 10, 20, 16, 26, 22])}
      {bar(205, 48, 36, "fill-slate-600")}
      {columns(205, 91, 13, [12, 20, 16, 28, 23, 31], "fill-blue-400")}
      {bar(102, 111, 38, "fill-slate-600")}
      {[80, 58, 40].map((width, i) => (
        <rect key={i} x="102" y={123 + i * 11} width={width} height="7" rx="1.5" className="fill-slate-400" />
      ))}
      {bar(205, 111, 48, "fill-slate-600")}
      <circle cx="221" cy="138" r="11" fill="none" strokeWidth="6" className="stroke-slate-300" />
      <path d="M221 127 a11 11 0 1 1 -10.5 14.3" fill="none" strokeWidth="6" className="stroke-blue-500" />
      {[34, 26].map((width, i) => bar(246, 130 + i * 11, width, "fill-slate-400"))}
    </>
  );
}

/** Recorded visits on the left; on the right a player with a page, a mouse trail and controls. */
function recordingListAndPlayer() {
  return (
    <>
      {frame()}
      <path d="M20 8 H104 V172 H20 A6 6 0 0 1 14 166 V14 A6 6 0 0 1 20 8 Z" className="fill-slate-200" />
      {[44, 36, 48, 40, 32].map((width, i) => (
        <g key={i}>
          <rect x="20" y={16 + i * 30} width="78" height="25" rx="4" className={i === 1 ? "fill-slate-300" : "fill-white"} />
          <circle cx="32" cy={28.5 + i * 30} r="7" className={i === 1 ? "fill-slate-700" : "fill-slate-400"} />
          <path d={`M30 ${25 + i * 30} l5.5 3.5 l-5.5 3.5 z`} className="fill-white" />
          {bar(44, 21.5 + i * 30, width, "fill-slate-500")}
          {bar(44, 30.5 + i * 30, 24, i === 1 ? "fill-slate-400" : "fill-slate-300")}
        </g>
      ))}
      <path d="M104 8 H300 A6 6 0 0 1 306 14 V166 A6 6 0 0 1 300 172 H104 Z" className="fill-slate-700" />
      <rect x="114" y="17" width="182" height="122" rx="3" className="fill-white" />
      {bar(124, 26, 48, "fill-slate-600")}
      {[0, 1, 2].map((i) => bar(220 + i * 24, 26, 18))}
      <rect x="124" y="40" width="78" height="48" rx="3" className="fill-slate-200" />
      {[76, 68, 72].map((width, i) => bar(212, 43 + i * 11, width))}
      <rect x="212" y="76" width="40" height="12" rx="3" className="fill-slate-400" />
      {[160, 148, 110].map((width, i) => bar(124, 98 + i * 12, width))}
      <path d="M138 118 C150 70 176 58 190 78 S214 118 236 84" fill="none" strokeWidth="2" strokeDasharray="4 3" className="stroke-red-500" />
      <circle cx="138" cy="118" r="3.5" className="fill-red-500" />
      <path d="M235 81 l0 14 l3.5 -3 l2.5 5.5 l2.8 -1.3 l-2.5 -5.3 l4.7 -0.4 z" strokeWidth="1" className="fill-slate-800 stroke-white" />
      <path d="M118 150 l9 5.5 l-9 5.5 z" className="fill-white" />
      <rect x="136" y="153.5" width="128" height="4" rx="2" className="fill-slate-500" />
      <rect x="136" y="153.5" width="56" height="4" rx="2" className="fill-white" />
      <circle cx="192" cy="155.5" r="4.5" className="fill-white" />
      {label(273, 158.8, "0:42", "fill-white", 9)}
    </>
  );
}

/** Three boxes for events, how they are measured and which users, beside a line chart. */
function chartWithThreeModules() {
  return (
    <>
      {frame()}
      {["Events", "Measured as", "Users"].map((name, i) => (
        <g key={name}>
          {box(24, 18 + i * 50, 96, 44, "fill-slate-100")}
          {label(32, 32 + i * 50, name, "fill-slate-700", 10)}
          <rect x="32" y={38 + i * 50} width="80" height="17" rx="3" className="fill-white" />
          <circle cx="40" cy={46.5 + i * 50} r="3.5" className={["fill-blue-500", "fill-slate-400", "fill-slate-400"][i]} />
          {bar(48, 44 + i * 50, [44, 36, 40][i], "fill-slate-500")}
          {chevron(101, 45 + i * 50)}
        </g>
      ))}
      {bar(134, 21, 76, "fill-slate-700")}
      {[46, 70, 94, 118].map((y) => rule(148, y, 148))}
      {[46, 70, 94, 118].map((y) => bar(134, y - 2.5, 9))}
      <path d="M148 142 H296" strokeWidth="1.3" className="stroke-slate-400" />
      {trend(150, 142, 24, [22, 38, 32, 56, 50, 78, 88], "stroke-blue-500", 2.5)}
      {trend(150, 142, 24, [12, 16, 26, 24, 34, 32, 44], "stroke-slate-400")}
      {[0, 1, 2, 3].map((i) => bar(152 + i * 38, 150, 22))}
    </>
  );
}

/** An app's screen with a message pointing at one of its buttons, and a toolbar for editing it on top. */
function guideOverYourApp() {
  return (
    <>
      {frame()}
      {topStrip("fill-slate-700")}
      {label(26, 23, "B", "fill-white", 10)}
      <path d="M45 15 h-3 M42 23 h-3 M43.5 15 l-3 8" strokeWidth="1.5" className="stroke-white" />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M56 ${15.5 + i * 3.5} h${[11, 7, 11][i]}`} strokeWidth="1.5" className="stroke-white" />
      ))}
      {["fill-blue-400", "fill-amber-400", "fill-emerald-500"].map((shade, i) => (
        <circle key={shade} cx={86 + i * 15} cy="19" r="4.5" className={shade} />
      ))}
      <rect x="256" y="12" width="42" height="14" rx="4" className="fill-white" />
      {label(265, 22.3, "Save", "fill-slate-700", 9)}
      <path d="M14 30 H76 V172 H20 A6 6 0 0 1 14 166 Z" className="fill-slate-200" />
      {menu(22, 44, [30, 24, 34, 26], 0)}
      {bar(90, 46, 70, "fill-slate-600")}
      {button(248, 41, 46, "Create")}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          {rule(90, 66 + i * 21, 204)}
          <rect x="90" y={72 + i * 21} width="9" height="9" rx="2" className="fill-slate-300" />
          {bar(106, 74 + i * 21, [56, 48, 60, 52, 64][i])}
          {i === 4 && bar(258, 158, 36)}
        </g>
      ))}
      <rect x="244" y="37" width="54" height="23" rx="6" fill="none" strokeWidth="2" className="stroke-blue-500" />
      <path d="M271 64 l8 10 h-16 z" className="fill-blue-500" />
      <rect x="178" y="73" width="118" height="68" rx="6" className="fill-blue-500" />
      {label(189, 90, "Start here", "fill-white", 10)}
      {[94, 78].map((width, i) => bar(189, 98 + i * 10, width, "fill-sky-200"))}
      <rect x="252" y="121" width="34" height="13" rx="4" className="fill-white" />
      {label(257.5, 130.8, "Next", "fill-slate-700", 9)}
    </>
  );
}

/** A search bar with an address and a menu to pick from, a row of numbers, and a history chart with tabs. */
function seoLookupAndHistory() {
  return (
    <>
      {frame()}
      <rect x="24" y="17" width="272" height="20" rx="5" strokeWidth="1.5" className="fill-white stroke-slate-500" />
      {label(33, 30.5, "example.com", "fill-slate-800", 10)}
      <path d="M194 17 V37" strokeWidth="1" className="stroke-slate-300" />
      {bar(203, 24.5, 40, "fill-slate-500")}
      {chevron(252, 25.5)}
      <path d="M268 17 H291 A5 5 0 0 1 296 22 V32 A5 5 0 0 1 291 37 H268 Z" className="fill-slate-700" />
      <circle cx="281" cy="26" r="3.8" fill="none" strokeWidth="1.5" className="stroke-white" />
      <path d="M284 29 l3.5 3.5" strokeWidth="1.5" className="stroke-white" />
      {["62", "8.4k", "510", "2.3k", "17k"].map((value, i) => figure(28 + i * 56, 58, value, [28, 34, 26, 32, 30][i]))}
      {rule(14, 75, 292)}
      <rect x="24" y="82" width="58" height="15" rx="4" className="fill-slate-300" />
      {bar(33, 87, 40, "fill-slate-700")}
      {[34, 42, 30].map((width, i) => bar([94, 142, 198][i], 87, width, "fill-slate-400"))}
      {[112, 130, 148].map((y) => rule(24, y, 272))}
      <path d="M24 163 V146 L58 142 L92 144 L126 132 L160 135 L194 122 L228 126 L262 112 L296 107 V163 Z" className="fill-amber-400" opacity="0.35" />
      {trend(24, 163, 34, [17, 21, 19, 31, 28, 41, 37, 51, 56], "stroke-amber-400")}
      <path d="M24 163 H296" strokeWidth="1.3" className="stroke-slate-400" />
    </>
  );
}

/** A menu and a dashboard of boxes: some have numbers and charts, others only a button to set them up. */
function seoDashboardSetupButtons() {
  const spots = [0, 1, 2, 3, 4, 5].map((i) => ({ x: 88 + (i % 3) * 71, y: 34 + Math.floor(i / 3) * 67 }));
  return (
    <>
      {frame(64)}
      {menu(22, 22, [30, 24, 34, 28, 32, 26], 0)}
      {bar(88, 19, 74, "fill-slate-700")}
      {spots.map(({ x, y }, i) => (
        <g key={i}>
          {box(x, y, 66, 61, [2, 3, 5].includes(i) ? "fill-slate-100" : "fill-white")}
          {bar(x + 8, y + 9, [40, 34, 44, 38, 42, 36][i], "fill-slate-500")}
          {[2, 3, 5].includes(i) ? button(x + 9, y + 29, 48, "Set up") : label(x + 8, y + 30, ["82%", "1.6k", "", "", "240"][i], "fill-slate-800")}
        </g>
      ))}
      {/* A meter, a line and columns */}
      <rect x="96" y="78" width="50" height="6" rx="3" className="fill-slate-300" />
      <rect x="96" y="78" width="41" height="6" rx="3" className="fill-emerald-500" />
      {trend(168, 88, 10, [2, 8, 5, 12, 10, 16])}
      {columns(167, 156, 8.6, [6, 10, 8, 14, 12, 17], "fill-blue-400")}
    </>
  );
}
