import { bar, button, frame, label, topStrip } from "./parts";

/** Staff tools and email marketing. */
export const PEOPLE_AND_MAIL_DRAWINGS = {
  "hr-home-widgets": hrHomeWidgets,
  "hiring-tiles-and-rail": hiringTilesAndRail,
  "payroll-home": payrollHome,
  "hr-menu-and-banner": hrMenuAndBanner,
  "performance-home": performanceHome,
  "icon-strip-and-panel": iconStripAndPanel,
  "menu-and-launch-checklist": menuAndLaunchChecklist,
  "workflow-yes-no": workflowYesNo,
  "suite-menu-and-usage": suiteMenuAndUsage,
  "store-goals-and-live-view": storeGoalsAndLiveView,
  "marketing-home": marketingHome,
  "message-flow-chart": messageFlowChart,
  "email-block-builder": emailBlockBuilder,
  "newsletter-table": newsletterTable,
  "email-with-ai-tabs": emailWithAiTabs,
};

/** A white panel with a thin edge and, if given, a heading. */
function panel(x: number, y: number, width: number, height: number, title?: string) {
  return (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={width} height={height} rx="5" strokeWidth="1" className="fill-white stroke-slate-300" />
      {title && label(x + 9, y + 15, title, "fill-slate-700", 10)}
    </g>
  );
}

/** Names down the side menu, one of them open. */
function menu(x: number, y: number, names: number[], step = 18, open = 0) {
  return names.map((width, i) => (
    <g key={i}>
      <rect x={x} y={y + i * step} width="8" height="8" rx="2" className={i === open ? "fill-slate-700" : "fill-slate-400"} />
      {bar(x + 13, y + 1.5 + i * step, width, i === open ? "fill-slate-700" : "fill-slate-400")}
    </g>
  ));
}

/** A circle to tick, or a ticked one. */
function tick(x: number, y: number, done = false) {
  return (
    <g key={`${x}-${y}`}>
      <circle cx={x} cy={y} r="5" strokeWidth="1.2" className={done ? "fill-emerald-500 stroke-emerald-500" : "fill-white stroke-slate-400"} />
      {done && <path d={`M${x - 2.3} ${y} l1.8 1.8 l3 -3.4`} fill="none" strokeWidth="1.3" className="stroke-white" />}
    </g>
  );
}

/** How far along something is. */
function progress(x: number, y: number, width: number, share: number, shade = "fill-emerald-500") {
  return (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={width} height="7" rx="3.5" className="fill-slate-200" />
      <rect x={x} y={y} width={width * share} height="7" rx="3.5" className={shade} />
    </g>
  );
}

/** A person: a head and shoulders in a circle. */
function person(x: number, y: number, r = 7) {
  return (
    <g key={`${x}-${y}`}>
      <circle cx={x} cy={y} r={r} className="fill-slate-300" />
      <circle cx={x} cy={y - r * 0.22} r={r * 0.36} className="fill-slate-500" />
      <path d={`M${x - r * 0.62} ${y + r * 0.72} a${r * 0.62} ${r * 0.55} 0 0 1 ${r * 1.24} 0 z`} className="fill-slate-500" />
    </g>
  );
}

/** A four-pointed star, the usual sign for AI. */
function sparkle(x: number, y: number, r = 6, shade = "fill-blue-500") {
  const q = r * 0.25;
  return <path key={`${x}-${y}`} d={`M${x} ${y - r} L${x + q} ${y - q} L${x + r} ${y} L${x + q} ${y + q} L${x} ${y + r} L${x - q} ${y + q} L${x - r} ${y} L${x - q} ${y - q} Z`} className={shade} />;
}

/** A picture: a sun over hills. */
function picture(x: number, y: number, width: number, height: number) {
  const base = y + height;
  return (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={width} height={height} rx="3" className="fill-slate-300" />
      <circle cx={x + width * 0.78} cy={y + height * 0.32} r={height * 0.13} className="fill-white" />
      <path d={`M${x + 3} ${base} L${x + width * 0.32} ${y + height * 0.4} L${x + width * 0.52} ${y + height * 0.72} L${x + width * 0.66} ${y + height * 0.55} L${x + width - 3} ${base} Z`} className="fill-slate-400" />
    </g>
  );
}

/** A line across. */
function rule(x: number, y: number, right: number) {
  return <path key={`${x}-${y}`} d={`M${x} ${y} H${right}`} strokeWidth="1" className="stroke-slate-200" />;
}

/** A menu on the left and a home page of small panels: time off, who is out, celebrations. */
function hrHomeWidgets() {
  return (
    <>
      {frame(64)}
      {menu(23, 22, [32, 26, 34, 24, 30])}
      {label(90, 28, "Home")}
      {panel(90, 38, 98, 124, "Time off")}
      <circle cx="139" cy="86" r="21" fill="none" strokeWidth="7" className="stroke-slate-200" />
      <path d="M139 65 A21 21 0 1 1 118 86" fill="none" strokeWidth="7" className="stroke-emerald-500" />
      {label(131.5, 90, "12", "fill-slate-700", 11)}
      {bar(117, 119, 44)}
      {button(100, 136, 78, "Ask for days")}
      {panel(198, 38, 98, 57, "Who is out")}
      {[0, 1, 2, 3].map((i) => person(214 + i * 21, 74, 8))}
      {panel(198, 105, 98, 57, "Celebrations")}
      {/* A cake with three candles */}
      <path d="M212 141 V134 M218 141 V134 M224 141 V134" strokeWidth="1.5" className="stroke-slate-500" />
      {[212, 218, 224].map((x) => (
        <circle key={x} cx={x} cy="132" r="1.8" className="fill-amber-400" />
      ))}
      <rect x="207" y="141" width="22" height="12" rx="2" className="fill-slate-400" />
      {bar(238, 137, 46, "fill-slate-500")}
      {bar(238, 147, 34)}
    </>
  );
}

/** A wide column of tiles with interviews and applications, and a narrow column of tasks and approvals. */
function hiringTilesAndRail() {
  return (
    <>
      {frame()}
      {topStrip("fill-slate-700")}
      {[30, 24, 34].map((width, i) => bar(26 + i * 44, 16.5, width, i ? "fill-slate-400" : "fill-white"))}
      {panel(24, 40, 180, 56, "Interviews")}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={33 + i * 56} y="62" width="50" height="26" rx="3" className="fill-slate-100" />
          <rect x={33 + i * 56} y="62" width="3" height="26" className="fill-blue-400" />
          {bar(41 + i * 56, 67, 24, "fill-slate-500")}
          {bar(41 + i * 56, 77, 34)}
        </g>
      ))}
      {panel(24, 104, 180, 60, "Applications to review")}
      {[0, 1].map((i) => (
        <g key={i}>
          {person(40, 131.5 + i * 19)}
          {bar(53, 129 + i * 19, 56 - i * 12, "fill-slate-500")}
          {bar(122, 129 + i * 19, 34)}
          <rect x="172" y={125.5 + i * 19} width="23" height="12" rx="3" className="fill-slate-400" />
        </g>
      ))}
      <path d="M214 30 H306 V166 A6 6 0 0 1 300 172 H214 Z" className="fill-slate-100" />
      {label(224, 49, "Tasks", "fill-slate-700", 10)}
      {[48, 38, 52].map((width, i) => (
        <g key={i}>
          {tick(229, 63 + i * 16)}
          {bar(240, 60.5 + i * 16, width, "fill-slate-400")}
        </g>
      ))}
      {rule(224, 110, 296)}
      {label(224, 127, "Approvals", "fill-slate-700", 10)}
      {[44, 50].map((width, i) => (
        <g key={i}>
          <circle cx="229" cy={140.5 + i * 16} r="5" className="fill-amber-400" />
          {bar(240, 138 + i * 16, width, "fill-slate-400")}
        </g>
      ))}
    </>
  );
}

/** A row of buttons for common actions, a list of tasks, and the payments in progress. */
function payrollHome() {
  return (
    <>
      {frame()}
      {topStrip()}
      {bar(26, 16.5, 46, "fill-slate-600")}
      {person(290, 19)}
      {button(26, 40, 74, "Run payroll")}
      {["Add a person", "See reports"].map((name, i) => (
        <g key={name}>
          <rect x={108 + i * 89} y="40.5" width="81" height="14" rx="4" strokeWidth="1" className="fill-white stroke-slate-400" />
          <text x={148.5 + i * 89} y="50.8" fontSize="9" fontWeight="600" textAnchor="middle" className="fill-slate-700">
            {name}
          </text>
        </g>
      ))}
      {panel(26, 66, 126, 96, "To do")}
      {[74, 58, 80, 50].map((width, i) => (
        <g key={i}>
          {tick(41, 94 + i * 17, i === 0)}
          {bar(53, 91.5 + i * 17, width, i ? "fill-slate-500" : "fill-slate-300")}
        </g>
      ))}
      {panel(162, 66, 132, 96, "Payments")}
      {[0.75, 0.4].map((share, i) => (
        <g key={i}>
          <circle cx="179" cy={99 + i * 36} r="7" className="fill-slate-700" />
          <text x="179" y={102.5 + i * 36} fontSize="9" fontWeight="600" textAnchor="middle" className="fill-white">
            $
          </text>
          {bar(193, 91 + i * 36, 52 - i * 10, "fill-slate-500")}
          {bar(262, 91 + i * 36, 22, "fill-slate-400")}
          {progress(193, 102 + i * 36, 91, share)}
        </g>
      ))}
    </>
  );
}

/** Named modules down the left; a company banner above posts that people react to. */
function hrMenuAndBanner() {
  return (
    <>
      {frame(82)}
      <rect x="19" y="17" width="72" height="17" rx="4" className="fill-white" />
      {["Home", "People", "Time off", "Hiring", "Surveys"].map((name, i) => (
        <g key={name}>
          <circle cx="29" cy={25.5 + i * 21} r="4" className={i ? "fill-slate-400" : "fill-slate-700"} />
          {label(39, 29 + i * 21, name, i ? "fill-slate-600" : "fill-slate-800", 10)}
        </g>
      ))}
      {person(29, 156)}
      {bar(41, 153.5, 34, "fill-slate-400")}
      <rect x="106" y="17" width="190" height="50" rx="5" className="fill-blue-400" />
      <path d="M214 67 L240 38 L256 54 L268 44 L291 67 Z" className="fill-blue-500" />
      <circle cx="220" cy="32" r="6" className="fill-white" />
      {label(118, 40, "Welcome", "fill-white", 11)}
      {bar(118, 49, 58, "fill-white")}
      {[0, 1].map((i) => {
        const y = 75 + i * 46;
        return (
          <g key={i}>
            {panel(106, y, 190, 40)}
            {person(120, y + 13)}
            {bar(133, y + 7, 44, "fill-slate-500")}
            {bar(133, y + 17, 136 - i * 26)}
            {/* A heart and a comment */}
            <path d={`M136 ${y + 34} l-3.6 -3.4 a2.1 2.1 0 0 1 3.6 -2.2 a2.1 2.1 0 0 1 3.6 2.2 z`} className="fill-red-400" />
            {bar(143, y + 28.5, 10, "fill-slate-400")}
            <path d={`M164 ${y + 27} h9 v5.5 h-5 l-2.5 2.5 v-2.5 h-1.5 z`} className="fill-slate-400" />
            {bar(177, y + 28.5, 10, "fill-slate-400")}
          </g>
        );
      })}
    </>
  );
}

/** Buttons for feedback and goals, then meetings, tasks and progress on goals. */
function performanceHome() {
  return (
    <>
      {frame()}
      {label(26, 31, "Home")}
      {button(134, 20, 84, "Give feedback")}
      {button(226, 20, 68, "Add a goal")}
      {rule(14, 43, 306)}
      {label(26, 60, "Meetings", "fill-slate-700", 10)}
      {[62, 48].map((width, i) => (
        <g key={i}>
          <rect x="26" y={68 + i * 23} width="16" height="17" rx="3" className="fill-slate-300" />
          <path d={`M26 ${74 + i * 23} v-3 a3 3 0 0 1 3 -3 h10 a3 3 0 0 1 3 3 v3 z`} className="fill-slate-600" />
          {person(56, 76.5 + i * 23)}
          {bar(69, 70 + i * 23, width, "fill-slate-500")}
          {bar(69, 79 + i * 23, 34)}
        </g>
      ))}
      <path d="M160 52 V108" strokeWidth="1" className="stroke-slate-200" />
      {label(174, 60, "Tasks", "fill-slate-700", 10)}
      {[88, 70, 96].map((width, i) => (
        <g key={i}>
          {tick(179, 72 + i * 16)}
          {bar(191, 69.5 + i * 16, width, "fill-slate-400")}
        </g>
      ))}
      {rule(26, 116, 294)}
      {label(26, 132, "Goals", "fill-slate-700", 10)}
      {[0.8, 0.45].map((share, i) => (
        <g key={i}>
          {bar(26, 140 + i * 15, 64 - i * 12, "fill-slate-500")}
          {progress(104, 139 + i * 15, 162, share)}
          {bar(276, 140 + i * 15, 18, "fill-slate-400")}
        </g>
      ))}
    </>
  );
}

/** Icons on the far left, the open menu beside them, a bar on top, and suggestions from the AI. */
function iconStripAndPanel() {
  return (
    <>
      {frame(98)}
      <path d="M20 8 H40 V172 H20 A6 6 0 0 1 14 166 V14 A6 6 0 0 1 20 8 Z" className="fill-slate-700" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}>
          {i === 1 && <rect x="17" y="37" width="20" height="20" rx="4" className="fill-slate-500" />}
          <rect x="21" y={18 + i * 23} width="12" height="12" rx={i % 2 ? 6 : 3} className={i === 1 ? "fill-white" : "fill-slate-400"} />
        </g>
      ))}
      {label(49, 27, "Contacts", "fill-slate-700", 10)}
      {[46, 36, 50, 40, 32].map((width, i) => bar(49, 42 + i * 17, width, i ? "fill-slate-400" : "fill-slate-700"))}
      <path d="M112 8 H300 A6 6 0 0 1 306 14 V32 H112 Z" className="fill-slate-300" />
      <rect x="122" y="13" width="132" height="14" rx="7" className="fill-white" />
      {sparkle(132, 20, 4.5)}
      {bar(141, 17.5, 62)}
      <circle cx="290" cy="20" r="7" className="fill-slate-500" />
      {label(124, 51, "Ideas for you", "fill-slate-700", 11)}
      {[0, 1].map((i) => (
        <g key={i}>
          {panel(124, 60 + i * 52, 170, 44)}
          {sparkle(138, 74 + i * 52, 7)}
          {bar(152, 70 + i * 52, 84 - i * 14, "fill-slate-600")}
          {bar(152, 80 + i * 52, 72 + i * 8)}
          {bar(152, 90 + i * 52, 50)}
          {button(242, 82 + i * 52, 44, i ? "Send" : "Create")}
        </g>
      ))}
    </>
  );
}

/** A menu whose items drop down, one of them open, and a checklist of first steps. */
function menuAndLaunchChecklist() {
  const items = [
    { name: "Home", y: 28 },
    { name: "Contacts", y: 48, arrow: true },
    { name: "Emails", y: 68, arrow: true, open: true },
    { name: "Files", y: 124, arrow: true },
    { name: "Reports", y: 144, arrow: true },
  ];
  return (
    <>
      {frame(84)}
      <rect x="19" y="57" width="74" height="54" rx="4" className="fill-white" />
      {items.map(({ name, y, arrow, open }) => (
        <g key={name}>
          {label(26, y, name, "fill-slate-700", 10)}
          {arrow && <path d={`M82 ${open ? y - 2 : y - 5} l3 ${open ? -3 : 3} l3 ${open ? 3 : -3}`} fill="none" strokeWidth="1.5" className="stroke-slate-500" />}
        </g>
      ))}
      {[38, 30, 42].map((width, i) => bar(34, 76 + i * 11, width, "fill-slate-400"))}
      {panel(116, 22, 172, 136)}
      {label(128, 42, "First steps", "fill-slate-700", 12)}
      {progress(128, 51, 148, 0.4)}
      {[80, 94, 72, 88].map((width, i) => (
        <g key={i}>
          {tick(134, 75 + i * 21, i < 2)}
          {bar(147, 72.5 + i * 21, width, i < 2 ? "fill-slate-300" : "fill-slate-600")}
          {i < 3 && rule(128, 85.5 + i * 21, 276)}
          {i > 1 && <path d={`M270 ${71.5 + i * 21} l3.5 3.5 l-3.5 3.5`} fill="none" strokeWidth="1.5" className="stroke-slate-500" />}
        </g>
      ))}
    </>
  );
}

/** One step in a workflow, with its name in the middle. */
function step(x: number, y: number, width: number, name: string, dark = false) {
  return (
    <g key={`${x}-${y}`}>
      <rect x={x - width / 2} y={y} width={width} height="19" rx="5" strokeWidth="1" className={dark ? "fill-slate-700 stroke-slate-700" : "fill-white stroke-slate-400"} />
      <text x={x} y={y + 13} fontSize="9.5" fontWeight="600" textAnchor="middle" className={dark ? "fill-white" : "fill-slate-700"}>
        {name}
      </text>
    </g>
  );
}

/** A workflow from top to bottom: a start, a wait, a choice of Yes or No, and a goal. */
function workflowYesNo() {
  return (
    <>
      {frame()}
      <rect x="20" y="14" width="280" height="152" rx="4" className="fill-slate-100" />
      <path d="M160 30 V70 M126 82 H88 V130 A6 6 0 0 0 94 136 H154 A6 6 0 0 1 160 142 V150 M194 82 H232 V130 A6 6 0 0 1 226 136 H166 A6 6 0 0 0 160 142" fill="none" strokeWidth="1.5" className="stroke-slate-400" />
      {step(160, 18, 92, "Signs up", true)}
      {step(160, 44, 92, "Wait 1 day")}
      <path d="M160 67 L204 82 L160 97 L116 82 Z" strokeWidth="1" strokeLinejoin="round" className="fill-amber-200 stroke-slate-400" />
      <text x="160" y="85.3" fontSize="9" fontWeight="600" textAnchor="middle" className="fill-slate-700">
        Bought?
      </text>
      {label(92, 78, "Yes", "fill-slate-600", 9)}
      {label(212, 78, "No", "fill-slate-600", 9)}
      {step(88, 103, 92, "Say thanks")}
      {step(232, 103, 92, "Send offer")}
      <rect x="114" y="144" width="92" height="19" rx="9.5" className="fill-emerald-500" />
      <text x="160" y="157" fontSize="9.5" fontWeight="600" textAnchor="middle" className="fill-white">
        Goal
      </text>
    </>
  );
}

/** Tools down the left, shortcuts and a planning card in the middle, and how much of the plan is used. */
function suiteMenuAndUsage() {
  return (
    <>
      {frame(74)}
      <rect x="19" y="17" width="64" height="17" rx="4" className="fill-white" />
      {["Home", "Email", "Chat", "Sales", "Shop"].map((name, i) => (
        <g key={name}>
          <rect x="25" y={21.5 + i * 22} width="8" height="8" rx={i % 2 ? 4 : 2} className={i ? "fill-slate-400" : "fill-slate-700"} />
          {label(39, 29 + i * 22, name, i ? "fill-slate-600" : "fill-slate-800", 10)}
        </g>
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          {panel(100 + i * 67, 18, 61, 34)}
          <circle cx={113 + i * 67} cy="35" r="7" className="fill-slate-700" />
          <path d={`M${109.5 + i * 67} 35 h7 M${113 + i * 67} 31.5 v7`} strokeWidth="1.5" className="stroke-white" />
          {bar(125 + i * 67, 28, 28, "fill-slate-500")}
          {bar(125 + i * 67, 38, 20)}
        </g>
      ))}
      {panel(100, 61, 195, 62, "This week")}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <g key={i}>
          <rect x={109 + i * 25.6} y="84" width="22" height="31" rx="3" className="fill-slate-100" />
          {bar(113 + i * 25.6, 88, 8, "fill-slate-400")}
          {(i === 1 || i === 4) && <rect x={112 + i * 25.6} y="100" width="16" height="9" rx="2" className={i === 1 ? "fill-blue-400" : "fill-amber-400"} />}
        </g>
      ))}
      {panel(100, 132, 195, 32, "Plan used")}
      {bar(262, 141.5, 24, "fill-slate-400")}
      {progress(109, 152, 177, 0.62, "fill-blue-500")}
    </>
  );
}

/** Goals to tick off on top, a chart of sales, a chart of new subscribers, and visitors live. */
function storeGoalsAndLiveView() {
  return (
    <>
      {frame()}
      {panel(24, 18, 272, 42, "Goals")}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          {tick(39 + i * 86, 46, i < 2)}
          {bar(50 + i * 86, 43.5, [52, 44, 56][i], i < 2 ? "fill-slate-300" : "fill-slate-600")}
        </g>
      ))}
      {panel(24, 68, 86, 95, "Sales")}
      <path d="M32 152 V140 L46 130 L59 135 L73 116 L87 121 L102 101 V152 Z" className="fill-emerald-200" />
      <path d="M32 140 L46 130 L59 135 L73 116 L87 121 L102 101" fill="none" strokeWidth="2" strokeLinejoin="round" className="stroke-emerald-500" />
      <path d="M32 152.5 H102" strokeWidth="1" className="stroke-slate-300" />
      {panel(118, 68, 86, 95, "Sign-ups")}
      {[18, 26, 22, 35, 44].map((height, i) => (
        <rect key={i} x={127 + i * 14} y={152 - height} width="10" height={height} rx="1.5" className={i === 4 ? "fill-blue-500" : "fill-blue-400"} />
      ))}
      <path d="M126 152.5 H196" strokeWidth="1" className="stroke-slate-300" />
      {panel(212, 68, 84, 95, "Live")}
      <circle cx="285" cy="79.5" r="3.5" className="fill-emerald-500" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          {person(226, 96.5 + i * 18, 6)}
          {bar(237, 91 + i * 18, [34, 42, 28, 38][i], "fill-slate-500")}
          {bar(237, 99 + i * 18, [48, 36, 46, 30][i])}
        </g>
      ))}
    </>
  );
}

/** Sales on top, split by channel, above a table of automatic messages and one of campaigns. */
function marketingHome() {
  return (
    <>
      {frame()}
      {panel(24, 18, 272, 62, "Sales")}
      <text x="33" y="57" fontSize="17" fontWeight="700" className="fill-slate-700">
        $8,200
      </text>
      {bar(33, 66, 44, "fill-emerald-500")}
      <path d="M125 31 H209 V44 H125 A3 3 0 0 1 122 41 V34 A3 3 0 0 1 125 31 Z" className="fill-blue-500" />
      <rect x="209" y="31" width="44" height="13" className="fill-emerald-500" />
      <path d="M253 31 H283 A3 3 0 0 1 286 34 V41 A3 3 0 0 1 283 44 H253 Z" className="fill-slate-300" />
      {["Email", "Texts", "Other"].map((name, i) => (
        <g key={name}>
          <circle cx={126 + i * 56} cy="60.5" r="3.5" className={["fill-blue-500", "fill-emerald-500", "fill-slate-300"][i]} />
          {label(133 + i * 56, 64, name, "fill-slate-600", 10)}
        </g>
      ))}
      {["Automatic", "Campaigns"].map((name, t) => {
        const x = 24 + t * 140;
        return (
          <g key={name}>
            {panel(x, 89, 132, 74, name)}
            <rect x={x + 0.5} y="110" width="131" height="11" className="fill-slate-200" />
            {[8, 72, 102].map((column) => bar(x + column, 113, 20, "fill-slate-400"))}
            {[0, 1, 2].map((i) => (
              <g key={i}>
                {bar(x + 8, 125 + i * 13, [48, 38, 54][(i + t) % 3], "fill-slate-500")}
                {bar(x + 72, 125 + i * 13, 16)}
                {bar(x + 102, 125 + i * 13, 22 - i * 3)}
                {i < 2 && rule(x + 8, 134 + i * 13, x + 124)}
              </g>
            ))}
          </g>
        );
      })}
    </>
  );
}

/** A text message as a step in a chart. */
function messageStep(x: number, y: number) {
  return (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="70" height="40" rx="6" strokeWidth="1" className="fill-white stroke-slate-400" />
      <path d={`M${x + 8} ${y + 9} h13 a2 2 0 0 1 2 2 v6 a2 2 0 0 1 -2 2 h-8 l-4 4 v-4 h-1 a2 2 0 0 1 -2 -2 v-6 a2 2 0 0 1 2 -2 z`} className="fill-blue-500" />
      {bar(x + 29, y + 11, 32, "fill-slate-500")}
      {bar(x + 8, y + 28, 50)}
    </g>
  );
}

/** Message steps joined by lines, an empty bubble for the next one, and the flow's name and buttons on top. */
function messageFlowChart() {
  return (
    <>
      {frame()}
      {label(26, 25, "Spring sale", "fill-slate-700", 11)}
      {button(206, 13, 40, "Save")}
      {button(252, 13, 44, "Start")}
      <path d="M14 34 H306 V166 A6 6 0 0 1 300 172 H20 A6 6 0 0 1 14 166 Z" className="fill-slate-100" />
      {Array.from({ length: 60 }, (_, i) => (
        <circle key={i} cx={27 + (i % 12) * 24} cy={47 + Math.floor(i / 12) * 28} r="0.9" className="fill-slate-300" />
      ))}
      <path d="M96 103 H124 M194 103 H200 A8 8 0 0 0 208 95 V79 A8 8 0 0 1 216 71 H222 M200 103 A8 8 0 0 1 208 111 V127 A8 8 0 0 0 216 135 H222" fill="none" strokeWidth="1.5" className="stroke-slate-500" />
      {messageStep(26, 83)}
      {messageStep(124, 83)}
      {messageStep(222, 51)}
      <rect x="222" y="115" width="70" height="40" rx="20" strokeWidth="1.5" strokeDasharray="4 3" className="fill-white stroke-slate-400" />
      <path d="M252 135 h10 M257 130 v10" strokeWidth="1.8" className="stroke-slate-500" />
    </>
  );
}

/** Blocks and styles to pick from on the left; the email, made of stacked blocks, on the right. */
function emailBlockBuilder() {
  const blocks = ["Picture", "Text", "Button", "Line"];
  return (
    <>
      {frame(116)}
      {label(26, 27, "Blocks", "fill-slate-800", 10)}
      {label(78, 27, "Styles", "fill-slate-500", 10)}
      <path d="M14 34.5 H130" strokeWidth="1" className="stroke-slate-300" />
      <path d="M26 34 H64" strokeWidth="2" className="stroke-slate-700" />
      {blocks.map((name, i) => {
        const x = 23 + (i % 2) * 51;
        const y = 43 + Math.floor(i / 2) * 47;
        return (
          <g key={name}>
            <rect x={x} y={y} width="47" height="41" rx="4" className="fill-white" />
            {i === 0 && picture(x + 14, y + 7, 19, 14)}
            {i === 1 && [0, 1, 2].map((r) => <path key={r} d={`M${x + 14} ${y + 9 + r * 5} h${r === 2 ? 12 : 19}`} strokeWidth="2" className="stroke-slate-400" />)}
            {i === 2 && <rect x={x + 12} y={y + 10} width="23" height="9" rx="3" className="fill-slate-600" />}
            {i === 3 && <path d={`M${x + 12} ${y + 14} h23`} strokeWidth="1.5" className="stroke-slate-500" />}
            <text x={x + 23.5} y={y + 34} fontSize="9" fontWeight="600" textAnchor="middle" className="fill-slate-600">
              {name}
            </text>
          </g>
        );
      })}
      {["fill-slate-700", "fill-blue-500", "fill-emerald-500", "fill-amber-400"].map((shade, i) => (
        <circle key={shade} cx={34 + i * 25} cy="153" r="7" className={shade} />
      ))}
      <path d="M130 8 H300 A6 6 0 0 1 306 14 V166 A6 6 0 0 1 300 172 H130 Z" className="fill-slate-100" />
      <rect x="160" y="20" width="116" height="140" rx="3" className="fill-white" />
      {picture(168, 28, 100, 50)}
      <rect x="164" y="84" width="108" height="33" rx="3" strokeWidth="1.5" className="fill-white stroke-blue-500" />
      {bar(172, 91, 92, "fill-slate-400")}
      {bar(172, 103, 70, "fill-slate-400")}
      {button(186, 128, 64, "Shop now")}
    </>
  );
}

/** A menu on the left and a table of newsletters: date, readers and how many opened each one. */
function newsletterTable() {
  return (
    <>
      {frame(60)}
      {menu(22, 24, [24, 28, 20, 26], 19, 1)}
      {label(86, 30, "Newsletters", "fill-slate-700", 11)}
      {button(252, 19, 42, "New")}
      <rect x="74" y="42" width="232" height="19" className="fill-slate-100" />
      {["Name", "Date", "Readers", "Opened"].map((name, i) => label([86, 156, 198, 252][i], 55, name, "fill-slate-600", 9))}
      {[52, 44, 56, 38, 48].map((width, i) => {
        const y = 68 + i * 21;
        return (
          <g key={i}>
            {bar(86, y + 1, width, "fill-slate-600")}
            {bar(156, y + 1, 26)}
            {bar(198, y + 1, 32 - (i % 3) * 5, "fill-slate-400")}
            {label(252, y + 7, `${[48, 52, 41, 45, 50][i]}%`, "fill-slate-700", 9)}
            {i < 4 && rule(86, y + 14, 294)}
          </g>
        );
      })}
    </>
  );
}

/** The email on the left; beside it a panel of three tabs, with the chat open. */
function emailWithAiTabs() {
  return (
    <>
      {frame()}
      <path d="M20 8 H172 V172 H20 A6 6 0 0 1 14 166 V14 A6 6 0 0 1 20 8 Z" className="fill-slate-300" />
      <path d="M38 20 H148 V172 H38 Z" className="fill-white" />
      <circle cx="93" cy="34" r="6" className="fill-slate-400" />
      {bar(58, 48, 70, "fill-slate-700")}
      {[86, 78, 84].map((width, i) => bar(50, 62 + i * 11, width))}
      {button(60, 99, 66, "Read more")}
      {picture(50, 124, 86, 38)}
      {["Chat", "Edit", "Code"].map((name, i) => label([184, 226, 264][i], 26, name, i ? "fill-slate-500" : "fill-slate-800", 10))}
      <path d="M172 34.5 H306" strokeWidth="1" className="stroke-slate-300" />
      <path d="M184 34 H210" strokeWidth="2" className="stroke-slate-700" />
      <rect x="206" y="44" width="90" height="28" rx="6" className="fill-slate-700" />
      {[72, 50].map((width, i) => bar(215, 51 + i * 10, width, "fill-slate-300"))}
      {sparkle(189, 88, 6)}
      <rect x="200" y="80" width="88" height="38" rx="6" className="fill-slate-100" />
      {[70, 62, 44].map((width, i) => bar(208, 87 + i * 10, width, "fill-slate-400"))}
      <rect x="182" y="142" width="114" height="20" rx="6" strokeWidth="1" className="fill-white stroke-slate-400" />
      {bar(191, 149.5, 58)}
      <circle cx="284" cy="152" r="6" className="fill-blue-500" />
      <path d="M284 155 v-6 M281.3 151.5 l2.7 -2.7 l2.7 2.7" fill="none" strokeWidth="1.3" className="stroke-white" />
    </>
  );
}
