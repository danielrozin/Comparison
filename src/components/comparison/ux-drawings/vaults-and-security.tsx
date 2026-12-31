import type { ReactNode } from "react";
import { bar, button, frame, label, topStrip } from "./parts";

/** A key: what a saved login looks like in a list. */
function loginIcon(x: number, y: number, shade = "stroke-slate-500") {
  return (
    <g key={`${x}-${y}`} fill="none" strokeWidth="1.8" className={shade}>
      <circle cx={x + 3.5} cy={y + 5} r="2.8" />
      <path d={`M${x + 6.3} ${y + 5} h7 v3 m-3 -3 v2.4`} />
    </g>
  );
}

/** A payment card. */
function cardIcon(x: number, y: number) {
  return (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y + 0.5} width="13" height="9" rx="2" className="fill-slate-500" />
      <rect x={x} y={y + 3} width="13" height="1.8" className="fill-white" />
    </g>
  );
}

/** A sheet of notes. */
function noteIcon(x: number, y: number) {
  return (
    <g key={`${x}-${y}`}>
      <rect x={x + 2} y={y - 1} width="9.5" height="12" rx="1.5" className="fill-slate-500" />
      <path d={`M${x + 4} ${y + 2.5} h5.5 M${x + 4} ${y + 5} h5.5 M${x + 4} ${y + 7.5} h3`} strokeWidth="1" className="stroke-white" />
    </g>
  );
}

/** A small folder. */
function folder(x: number, y: number, shade = "fill-slate-500") {
  return <path key={`${x}-${y}`} d={`M${x} ${y + 1.5} a1.5 1.5 0 0 1 1.5 -1.5 h3 l1.7 2 h4 a1.5 1.5 0 0 1 1.5 1.5 v5 a1.5 1.5 0 0 1 -1.5 1.5 h-8.7 a1.5 1.5 0 0 1 -1.5 -1.5 z`} className={shade} />;
}

/** A star, 10 wide, for favorites. */
function star(x: number, y: number, shade = "fill-amber-400") {
  return <path d={`M${x + 5} ${y} l1.5 3.3 l3.5 .4 l-2.6 2.4 l.7 3.6 l-3.1 -1.8 l-3.1 1.8 l.7 -3.6 l-2.6 -2.4 l3.5 -.4 z`} className={shade} />;
}

/** A search box with a magnifying glass. */
function searchBox(x: number, y: number, width: number) {
  return (
    <>
      <rect x={x} y={y} width={width} height="15" rx="4" className="fill-slate-200" />
      <circle cx={x + 9} cy={y + 7} r="2.8" fill="none" strokeWidth="1.3" className="stroke-slate-500" />
      <path d={`M${x + 11} ${y + 9} l2.8 2.8`} strokeWidth="1.3" className="stroke-slate-500" />
      {bar(x + 18, y + 5, Math.min(60, width - 28), "fill-slate-400")}
    </>
  );
}

/** The hidden letters of a password. */
function dots(x: number, y: number, count: number) {
  return Array.from({ length: count }, (_, i) => <circle key={`${x}-${y}-${i}`} cx={x + i * 6} cy={y} r="1.8" className="fill-slate-500" />);
}

/** A browser: a tab, the arrows and the address bar. */
function browserTop(right = 298) {
  return (
    <>
      {topStrip("fill-slate-300")}
      <rect x="14" y="26" width="292" height="22" className="fill-white" />
      <path d="M22 26 V17 A4 4 0 0 1 26 13 H82 A4 4 0 0 1 86 17 V26 Z" className="fill-white" />
      {bar(32, 17.5, 38, "fill-slate-500")}
      <path d="M28 33 l-4 4 l4 4 M38 33 l4 4 l-4 4" fill="none" strokeWidth="1.5" className="stroke-slate-500" />
      <rect x="52" y="30" width={right - 52} height="14" rx="7" className="fill-slate-200" />
      {bar(62, 34.5, 70, "fill-slate-400")}
      <path d="M14 48 H306" strokeWidth="1" className="stroke-slate-200" />
    </>
  );
}

/** A light button with a word on it. */
function lightButton(x: number, y: number, width: number, text: string) {
  return (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={width} height="15" rx="4" strokeWidth="1" className="fill-white stroke-slate-400" />
      <text x={x + width / 2} y={y + 10.8} fontSize="9" fontWeight="600" textAnchor="middle" className="fill-slate-700">
        {text}
      </text>
    </g>
  );
}

/** A shield, `size` wide, with a check mark on it. */
function shield(x: number, y: number, size: number, shade = "fill-emerald-500") {
  return (
    <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${size / 20})`}>
      <path d="M10 0 L20 3.6 V11 C20 17.5 15.5 21.5 10 24 C4.5 21.5 0 17.5 0 11 V3.6 Z" className={shade} />
      <path d="M5.5 11.5 l3.4 3.4 l6 -6.6" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="stroke-white" />
    </g>
  );
}

/** A switch, on or off. */
function toggle(x: number, y: number, on = true) {
  return (
    <>
      <rect x={x} y={y} width="24" height="13" rx="6.5" className={on ? "fill-emerald-500" : "fill-slate-300"} />
      <circle cx={x + (on ? 17.5 : 6.5)} cy={y + 6.5} r="4.8" className="fill-white" />
    </>
  );
}

/** Small signs for a security app's tools: scan, wall, cloud, clean, speed, start, VPN, eye. */
const TOOL_SIGNS = {
  scan: "M6.5 1.5 a5 5 0 1 0 .01 0 M10.2 10.2 L14 14",
  wall: "M1 2 H14 V13 H1 Z M1 7.5 H14 M7.5 2 V7.5 M4.5 7.5 V13 M10.5 7.5 V13",
  cloud: "M4 12.5 a3 3 0 0 1 0 -6 a4 4 0 0 1 7.6 0 a3 3 0 0 1 0 6 z",
  clean: "M2 4 H13 M5.5 4 V2 H9.5 V4 M3.5 4 L4.3 13.5 H10.7 L11.5 4",
  speed: "M1.5 12 a6.2 6.2 0 1 1 12 0 M7.5 10.5 L10.5 6",
  start: "M7.5 1 V7 M4 3.5 a5.5 5.5 0 1 0 7 0",
  vpn: "M7.5 1 a6.5 6.5 0 1 0 .01 0 M1 7.5 H14 M7.5 1 c-4 4 -4 9 0 13 c4 -4 4 -9 0 -13",
  eye: "M0.5 7.5 c4 -6 10 -6 14 0 c-4 6 -10 6 -14 0 M7.5 5.6 a1.9 1.9 0 1 0 .01 0",
  lock: "M4.5 7 V4.5 a3 3 0 0 1 6 0 V7 M2.5 7 H12.5 V14 H2.5 Z",
};

function sign(x: number, y: number, name: keyof typeof TOOL_SIGNS, shade = "stroke-slate-600", scale = 1) {
  return <path key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${scale})`} d={TOOL_SIGNS[name]} fill="none" strokeWidth="1.5" strokeLinejoin="round" className={shade} />;
}

/** Favorites and alerts on the left, the saved items in the middle, one login on the right. */
function VaultThreeColumns() {
  return (
    <>
      {frame(82)}
      {bar(24, 20, 46, "fill-slate-700")}
      {star(23, 37)}
      {label(38, 46, "Favorites", "fill-slate-700", 9)}
      <path d="M28 55 l5.5 9.5 h-11 z" className="fill-amber-400" />
      <path d="M28 58.5 v3" strokeWidth="1.3" className="stroke-white" />
      {label(38, 64, "Alerts", "fill-slate-700", 9)}
      <path d="M22 76 H88" strokeWidth="1" className="stroke-slate-300" />
      {[36, 28, 40, 30].map((width, i) => (
        <g key={i}>
          <rect x="24" y={86 + i * 17} width="8" height="8" rx="2" className="fill-slate-400" />
          {bar(38, 87.5 + i * 17, width, "fill-slate-400")}
        </g>
      ))}
      {searchBox(103, 15, 80)}
      {[44, 36, 48, 32, 42].map((width, i) => (
        <g key={i}>
          {i === 1 && <rect x="99" y="62" width="88" height="25" rx="4" className="fill-slate-200" />}
          <rect x="104" y={41 + i * 25.5} width="15" height="15" rx="4" className={["fill-slate-400", "fill-blue-500", "fill-slate-500", "fill-slate-400", "fill-slate-500"][i]} />
          {bar(125, 42 + i * 25.5, width, "fill-slate-500")}
          {bar(125, 50.5 + i * 25.5, width - 10, i === 1 ? "fill-slate-400" : "fill-slate-300")}
        </g>
      ))}
      <path d="M192 8 V172" strokeWidth="1" className="stroke-slate-300" />
      <rect x="203" y="19" width="24" height="24" rx="6" className="fill-blue-500" />
      {bar(235, 23, 50, "fill-slate-700")}
      {bar(235, 34, 34)}
      <rect x="203" y="54" width="92" height="78" rx="5" strokeWidth="1" className="fill-white stroke-slate-300" />
      <path d="M203 80 H295 M203 106 H295" strokeWidth="1" className="stroke-slate-300" />
      {bar(210, 60, 28)}
      {bar(210, 69.5, 58, "fill-slate-500")}
      {bar(210, 86, 34)}
      {dots(212, 97.5, 9)}
      {bar(210, 112, 24)}
      {bar(210, 121.5, 66, "fill-blue-400")}
      {[70, 48].map((width, i) => bar(203, 143 + i * 11, width))}
    </>
  );
}

/** Filters for favorites and folders on the left, one long list of logins, cards and notes on the right. */
function VaultListAndFolders() {
  const rows: [string, number][] = [
    ["Login", 74],
    ["Login", 58],
    ["Card", 66],
    ["Login", 82],
    ["Note", 52],
    ["Login", 70],
  ];
  return (
    <>
      {frame()}
      {topStrip("fill-slate-700")}
      <circle cx="28" cy="19" r="5" className="fill-white" />
      {[96, 142, 188].map((x, i) => bar(x, 16.5, 32, i ? "fill-slate-400" : "fill-white"))}
      <circle cx="290" cy="19" r="6" className="fill-slate-400" />
      <rect x="22" y="39" width="88" height="124" rx="5" strokeWidth="1" className="fill-slate-100 stroke-slate-300" />
      {label(30, 54, "Filters", "fill-slate-500", 9)}
      {star(30, 63, "fill-slate-500")}
      {label(46, 72, "Favorites", "fill-slate-700", 9)}
      <path d="M22 82 H110" strokeWidth="1" className="stroke-slate-300" />
      {label(30, 97, "Folders", "fill-slate-700", 9)}
      {[38, 46, 32, 42].map((width, i) => (
        <g key={i}>
          {folder(34, 105 + i * 14)}
          {bar(51, 107.5 + i * 14, width, "fill-slate-400")}
        </g>
      ))}
      {bar(122, 42, 60, "fill-slate-700")}
      {button(260, 37, 36, "New")}
      {rows.map(([kind, width], i) => (
        <g key={i}>
          <path d={`M122 ${57 + i * 18} H296`} strokeWidth="1" className="stroke-slate-200" />
          {kind === "Login" ? loginIcon(125, 61 + i * 18) : kind === "Card" ? cardIcon(125, 61 + i * 18) : noteIcon(125, 61 + i * 18)}
          {bar(147, 63.5 + i * 18, width, "fill-slate-400")}
          {label(262, 69.5 + i * 18, kind, "fill-slate-500", 9)}
        </g>
      ))}
    </>
  );
}

/** A classic window: a row of toolbar buttons, a tree of groups and a table of entries. */
function VaultGroupsTable() {
  const signs = ["lock", "cloud", "eye", "scan", "clean", "start"] as const;
  return (
    <>
      <rect x="14" y="8" width="292" height="164" rx="2" className="fill-slate-200" />
      <path d="M14 10 a2 2 0 0 1 2 -2 H304 a2 2 0 0 1 2 2 V24 H14 Z" className="fill-slate-600" />
      {bar(22, 13.5, 64, "fill-white")}
      <path d="M264 19 h7 M278 12.5 h7 v7 h-7 z M292 12.5 l7 7 M299 12.5 l-7 7" fill="none" strokeWidth="1.4" className="stroke-white" />
      {signs.map((name, i) => (
        <g key={name}>
          <rect x={20 + i * 24 + (i > 2 ? 8 : 0)} y="28" width="21" height="19" rx="2" strokeWidth="1" className="fill-white stroke-slate-300" />
          {sign(23.5 + i * 24 + (i > 2 ? 8 : 0), 30.5, name, "stroke-slate-600", 0.93)}
        </g>
      ))}
      <path d="M95.5 28 V47" strokeWidth="1" className="stroke-slate-400" />
      <rect x="18" y="51" width="82" height="108" strokeWidth="1" className="fill-white stroke-slate-300" />
      <path d="M29.5 69 V144 M29.5 80 H37 M29.5 96 H37 M29.5 112 H37 M29.5 144 H37 M43 118 V128 H50" fill="none" strokeWidth="1" className="stroke-slate-400" />
      {folder(24, 59, "fill-slate-600")}
      {bar(40, 61.5, 40, "fill-slate-600")}
      {[80, 96, 112, 144].map((y, i) => (
        <g key={y}>
          {folder(37, y - 5, "fill-amber-400")}
          {bar(53, y - 2.5, [34, 28, 38, 24][i], "fill-slate-400")}
        </g>
      ))}
      {folder(50, 123, "fill-amber-400")}
      {bar(66, 125.5, 24)}
      <rect x="104" y="51" width="198" height="108" strokeWidth="1" className="fill-white stroke-slate-300" />
      <rect x="104.5" y="51.5" width="197" height="16" className="fill-slate-300" />
      {label(110, 63, "Title", "fill-slate-700", 9)}
      {label(172, 63, "User name", "fill-slate-700", 9)}
      {label(240, 63, "Password", "fill-slate-700", 9)}
      {[42, 34, 46, 30, 38, 44].map((width, i) => (
        <g key={i}>
          {i === 1 && <rect x="104.5" y="83" width="197" height="15" className="fill-slate-200" />}
          <path d={`M104 ${83 + i * 15} H302`} strokeWidth="1" className="stroke-slate-200" />
          {bar(110, 73 + i * 15, width, "fill-slate-500")}
          {bar(172, 73 + i * 15, [48, 40, 52, 44, 36, 50][i], i === 1 ? "fill-slate-400" : "fill-slate-300")}
          {dots(243, 75.5 + i * 15, 7)}
        </g>
      ))}
      <path d="M166 51 V159 M234 51 V159" strokeWidth="1" className="stroke-slate-300" />
      {bar(20, 163.5, 60, "fill-slate-400")}
    </>
  );
}

/** A sign-in form in a browser, and the password manager's small window with saved logins. */
function VaultPopupOnLogin() {
  return (
    <>
      {frame()}
      {browserTop(272)}
      <rect x="281" y="29.5" width="16" height="15" rx="4" className="fill-slate-700" />
      {sign(284.4, 32.4, "lock", "stroke-white", 0.62)}
      <rect x="34" y="60" width="130" height="100" rx="6" strokeWidth="1" className="fill-slate-100 stroke-slate-300" />
      {label(46, 78, "Sign in", "fill-slate-700", 11)}
      <rect x="46" y="87" width="106" height="17" rx="4" strokeWidth="1" className="fill-white stroke-slate-400" />
      {bar(53, 93, 58, "fill-slate-400")}
      <rect x="46" y="110" width="106" height="17" rx="4" strokeWidth="1" className="fill-white stroke-slate-400" />
      {dots(55, 118.5, 8)}
      {button(46, 135, 106, "Sign in")}
      <path d="M289 48 l7 8 h-14 z" className="fill-slate-700" />
      <rect x="184" y="55" width="114" height="108" rx="6" strokeWidth="1.5" className="fill-white stroke-slate-700" />
      <path d="M184 73 V61 a6 6 0 0 1 6 -6 H292 a6 6 0 0 1 6 6 V73 Z" className="fill-slate-700" />
      {label(192, 67.5, "Saved logins", "fill-white", 9)}
      {[50, 42, 54].map((width, i) => (
        <g key={i}>
          {i === 0 && <rect x="188" y="77" width="106" height="25" rx="4" className="fill-slate-200" />}
          <rect x="193" y={82 + i * 28} width="15" height="15" rx="4" className={i ? "fill-slate-400" : "fill-blue-500"} />
          {bar(215, 83 + i * 28, width, "fill-slate-600")}
          {bar(215, 92 + i * 28, width + 14, i ? "fill-slate-300" : "fill-slate-400")}
          {i > 0 && <path d={`M190 ${76 + i * 28} H292`} strokeWidth="1" className="stroke-slate-200" />}
        </g>
      ))}
    </>
  );
}

/** In a browser: item types and tools down the left, and a bar of buttons above the logins. */
function VaultMenuAndActionBar() {
  return (
    <>
      {frame()}
      {browserTop()}
      <path d="M14 48 H86 V172 H20 A6 6 0 0 1 14 166 Z" className="fill-slate-700" />
      {label(22, 62, "Items", "fill-slate-300", 9)}
      {[34, 28, 38].map((width, i) => (
        <g key={i}>
          {i === 0 && <rect x="18" y="66" width="64" height="15" rx="3" className="fill-slate-500" />}
          <rect x="23" y={70 + i * 15} width="8" height="7" rx="1.5" className={i ? "fill-slate-400" : "fill-white"} />
          {bar(37, 71 + i * 15, width, i ? "fill-slate-400" : "fill-white")}
        </g>
      ))}
      {label(22, 126, "Tools", "fill-slate-300", 9)}
      {[36, 26].map((width, i) => (
        <g key={i}>
          <circle cx="27" cy={137.5 + i * 15} r="3.8" className="fill-slate-400" />
          {bar(37, 135 + i * 15, width, "fill-slate-400")}
        </g>
      ))}
      <rect x="86" y="48.5" width="220" height="25" className="fill-slate-100" />
      {button(94, 53.5, 36, "Add")}
      {lightButton(136, 53.5, 46, "Share")}
      {lightButton(188, 53.5, 50, "Import")}
      {lightButton(244, 53.5, 54, "History")}
      {[56, 44, 64, 50].map((width, i) => (
        <g key={i}>
          <rect x="96" y={79.5 + i * 23.5} width="22" height="15" rx="3" className={["fill-blue-400", "fill-slate-400", "fill-amber-400", "fill-slate-500"][i]} />
          {bar(126, 81 + i * 23.5, width, "fill-slate-600")}
          {bar(126, 89.5 + i * 23.5, width + 16)}
          {[0, 1, 2].map((d) => (
            <circle key={d} cx={286 + d * 4.5} cy={87 + i * 23.5} r="1.3" className="fill-slate-500" />
          ))}
          {i < 3 && <path d={`M94 ${99 + i * 23.5} H298`} strokeWidth="1" className="stroke-slate-200" />}
        </g>
      ))}
    </>
  );
}

/** Folders on the left; a search box, a create button, three tabs and a table of items. */
function VaultTableWithTabs() {
  return (
    <>
      {frame(66)}
      {label(22, 27, "Folders", "fill-slate-600", 9)}
      {[28, 22, 32, 24, 30].map((width, i) => (
        <g key={i}>
          {i === 0 && <rect x="18" y="35" width="58" height="17" rx="4" className="fill-white" />}
          {folder(23, 39 + i * 18, i ? "fill-slate-400" : "fill-slate-700")}
          {bar(40, 41.5 + i * 18, width, i ? "fill-slate-400" : "fill-slate-700")}
        </g>
      ))}
      {searchBox(90, 16, 124)}
      {button(224, 16, 74, "Create item")}
      {label(92, 50, "Passwords", "fill-slate-800", 9)}
      {label(164, 50, "Passkeys", "fill-slate-500", 9)}
      {label(228, 50, "Notes", "fill-slate-500", 9)}
      <path d="M80 57 H306" strokeWidth="1" className="stroke-slate-300" />
      <path d="M90 57 H148" strokeWidth="2.5" className="stroke-emerald-500" />
      {[26, 34, 30].map((width, i) => bar([112, 178, 252][i], 66, width, "fill-slate-400"))}
      {[44, 36, 50, 40, 46].map((width, i) => (
        <g key={i}>
          <path d={`M90 ${77 + i * 18.5} H298`} strokeWidth="1" className="stroke-slate-200" />
          <circle cx="98" cy={86.5 + i * 18.5} r="5" className={i % 2 ? "fill-slate-400" : "fill-slate-500"} />
          {bar(112, 84 + i * 18.5, width, "fill-slate-600")}
          {bar(178, 84 + i * 18.5, [54, 60, 46, 56, 50][i])}
          {bar(252, 84 + i * 18.5, [34, 28, 38, 30, 34][i])}
        </g>
      ))}
    </>
  );
}

/** A dashboard with three groups below each other, each with its own tool buttons. */
function SecurityToolGroups() {
  const groups: [string, (keyof typeof TOOL_SIGNS)[]][] = [
    ["Security", ["scan", "wall", "cloud", "lock"]],
    ["Performance", ["clean", "speed", "start"]],
    ["Privacy", ["vpn", "eye"]],
  ];
  return (
    <>
      {frame()}
      {groups.map(([name, tools], g) => (
        <g key={name}>
          <rect x="22" y={15 + g * 52} width="276" height="46" rx="5" className="fill-slate-100" />
          <circle cx="33" cy={38 + g * 52} r="4" className={["fill-emerald-500", "fill-blue-500", "fill-amber-400"][g]} />
          {label(42, 41.8 + g * 52, name, "fill-slate-700", 10)}
          {tools.map((tool, i) => (
            <g key={tool}>
              <rect x={122 + i * 43} y={20 + g * 52} width="38" height="36" rx="5" strokeWidth="1" className="fill-white stroke-slate-300" />
              {sign(133.5 + i * 43, 25 + g * 52, tool)}
              {bar(129 + i * 43, 46 + g * 52, 24)}
            </g>
          ))}
        </g>
      ))}
    </>
  );
}

/** One large score in a ring, and a short list of steps to raise it. */
function SecurityScoreAndSteps() {
  return (
    <>
      {frame()}
      <path d="M124 78 A38 38 0 1 1 196 78" fill="none" strokeWidth="9" strokeLinecap="round" className="stroke-slate-200" />
      <path d="M124 78 A38 38 0 0 1 178 32" fill="none" strokeWidth="9" strokeLinecap="round" className="stroke-blue-500" />
      <text x="160" y="74" fontSize="24" fontWeight="600" textAnchor="middle" className="fill-slate-800">
        620
      </text>
      {bar(140, 82, 40, "fill-slate-400")}
      {label(40, 104, "Next steps", "fill-slate-700", 10)}
      {[112, 92, 124].map((width, i) => (
        <g key={i}>
          <rect x="38" y={109 + i * 19} width="244" height="16" rx="4" className="fill-slate-100" />
          <circle cx="48" cy={117 + i * 19} r="4.5" strokeWidth="1.3" className={i ? "fill-white stroke-slate-400" : "fill-emerald-500 stroke-emerald-500"} />
          {i === 0 && <path d="M45.8 117 l1.7 1.8 l2.8 -3.4" fill="none" strokeWidth="1.3" className="stroke-white" />}
          {bar(60, 114.5 + i * 19, width, i ? "fill-slate-500" : "fill-slate-300")}
          {i > 0 && label(238, 120.3 + i * 19, "+40", "fill-blue-500", 9)}
          <path d={`M270 ${113.5 + i * 19} l3.5 3.5 l-3.5 3.5`} fill="none" strokeWidth="1.4" className="stroke-slate-500" />
        </g>
      ))}
    </>
  );
}

/** The protection status, and a row of separate apps: some are on, some can be added. */
function SecurityAppSwitchboard() {
  const apps = ["lock", "vpn", "clean", "eye", "speed"] as const;
  return (
    <>
      {frame()}
      {shield(74, 23, 36)}
      {label(124, 42, "You are protected", "fill-slate-800", 11)}
      {bar(124, 51, 92)}
      {apps.map((name, i) => {
        const x = 24 + i * 55.5;
        const on = i < 2;
        return (
          <g key={name}>
            <rect x={x} y="82" width="50" height="80" rx="6" strokeWidth="1" className={on ? "fill-slate-100 stroke-slate-300" : "fill-white stroke-slate-400"} />
            <rect x={x + 13} y="89" width="24" height="24" rx="6" className={on ? "fill-slate-700" : "fill-slate-300"} />
            {sign(x + 17.5, 93.5, name, on ? "stroke-white" : "stroke-slate-500")}
            {bar(x + 10, 120, 30, on ? "fill-slate-500" : "fill-slate-300")}
            {on ? (
              toggle(x + 13, 138)
            ) : (
              <>
                <circle cx={x + 25} cy="144.5" r="8" className="fill-blue-500" />
                <path d={`M${x + 21} 144.5 h8 M${x + 25} 140.5 v8`} strokeWidth="1.8" className="stroke-white" />
              </>
            )}
          </g>
        );
      })}
    </>
  );
}

/** A small panel in the corner of the computer's screen: two switches and two buttons. */
function SecurityTrayPanel() {
  return (
    <>
      <rect x="14" y="8" width="292" height="164" rx="6" className="fill-slate-300" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="28" y={20 + i * 38} width="20" height="18" rx="4" className={i % 2 ? "fill-slate-400" : "fill-slate-500"} />
          {bar(26, 42 + i * 38, 24, "fill-white")}
        </g>
      ))}
      <path d="M14 154 H306 V166 A6 6 0 0 1 300 172 H20 A6 6 0 0 1 14 166 Z" className="fill-slate-700" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={24 + i * 17} y="158" width="10" height="10" rx="2.5" className={i ? "fill-slate-400" : "fill-white"} />
      ))}
      <rect x="240" y="155.5" width="15" height="15" rx="3" className="fill-slate-500" />
      {shield(243, 157.3, 9.5, "fill-blue-500")}
      {bar(264, 160.5, 32, "fill-slate-400")}
      <path d="M247.5 153 l-6 -6 h12 z" className="fill-white" />
      <rect x="168" y="28" width="130" height="119" rx="7" className="fill-white" />
      {shield(178, 36, 14, "fill-blue-500")}
      {bar(199, 41.5, 54, "fill-slate-600")}
      <path d="M168 60 H298 M178 88 H288 M168 116 H298" strokeWidth="1" className="stroke-slate-200" />
      {label(178, 78, "Protection", "fill-slate-700", 10)}
      {toggle(264, 67.5)}
      {label(178, 106, "VPN", "fill-slate-700", 10)}
      {toggle(264, 95.5, false)}
      {lightButton(177, 124, 53, "Update")}
      {button(236, 124, 53, "Scan")}
    </>
  );
}

/** A menu of seven lines on the left, and a large check mark on the right. */
function SecurityLeftMenu() {
  return (
    <>
      {frame(96)}
      {[46, 54, 38, 50, 42, 56, 44].map((width, i) => (
        <g key={i}>
          {i === 0 && <rect x="14" y="17" width="96" height="20" className="fill-white" />}
          {i === 0 && <rect x="14" y="17" width="3" height="20" className="fill-emerald-500" />}
          <rect x="25" y={22.5 + i * 20.5} width="9" height="9" rx="2.5" className={i ? "fill-slate-400" : "fill-slate-700"} />
          {bar(42, 24.5 + i * 20.5, width, i ? "fill-slate-400" : "fill-slate-700")}
        </g>
      ))}
      <circle cx="208" cy="62" r="32" className="fill-emerald-500" />
      <path d="M193 63 l10.5 10.5 l19 -21" fill="none" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" className="stroke-white" />
      <text x="208" y="115" fontSize="11" fontWeight="600" textAnchor="middle" className="fill-slate-800">
        You are protected
      </text>
      {bar(163, 123, 90)}
      {[0, 1].map((i) => (
        <g key={i}>
          <rect x={122 + i * 89} y="138" width="83" height="24" rx="4" className="fill-slate-100" />
          <rect x={129 + i * 89} y="145" width="10" height="10" rx="2.5" className="fill-slate-400" />
          {bar(146 + i * 89, 147.5, 46, "fill-slate-400")}
        </g>
      ))}
    </>
  );
}

/** A large round scan button in the middle, and a side menu with four named sections. */
function SecurityScanAndSections() {
  return (
    <>
      {frame()}
      <path d="M20 8 H120 V172 H20 A6 6 0 0 1 14 166 V14 A6 6 0 0 1 20 8 Z" className="fill-slate-700" />
      {bar(24, 22, 40, "fill-slate-400")}
      {(
        [
          ["Security", "wall"],
          ["Performance", "speed"],
          ["Privacy", "eye"],
          ["Identity", "lock"],
        ] as const
      ).map(([name, tool], i) => (
        <g key={name}>
          {sign(23, 47 + i * 29, tool, "stroke-slate-300", 0.8)}
          {label(40, 56.5 + i * 29, name, "fill-white", 9)}
        </g>
      ))}
      <circle cx="213" cy="78" r="50" className="fill-slate-200" />
      <circle cx="213" cy="78" r="38" className="fill-blue-500" />
      {sign(202, 53, "scan", "stroke-white", 1.5)}
      <text x="213" y="96" fontSize="11" fontWeight="600" textAnchor="middle" className="fill-white">
        Scan
      </text>
      {bar(165, 140, 96, "fill-slate-500")}
      {bar(181, 151, 64)}
    </>
  );
}

/** A green status bar, a row of quick buttons, then a card with tips and one with recent activity. */
function SecurityHubCards() {
  const actions = ["scan", "vpn", "clean", "lock"] as const;
  return (
    <>
      {frame()}
      <path d="M20 8 H300 A6 6 0 0 1 306 14 V38 H14 V14 A6 6 0 0 1 20 8 Z" className="fill-emerald-500" />
      <circle cx="33" cy="23" r="8" className="fill-white" />
      <path d="M29.3 23 l2.8 2.8 l4.8 -5.4" fill="none" strokeWidth="2" strokeLinecap="round" className="stroke-emerald-500" />
      {label(49, 27, "You are safe", "fill-white", 11)}
      {actions.map((name, i) => (
        <g key={name}>
          <rect x={22 + i * 70} y="46" width="66" height="32" rx="5" strokeWidth="1" className="fill-white stroke-slate-300" />
          {sign(29 + i * 70, 54.5, name)}
          {bar(50 + i * 70, 59.5, 30, "fill-slate-500")}
        </g>
      ))}
      <rect x="22" y="86" width="134" height="78" rx="5" className="fill-slate-100" />
      {label(31, 101, "Tips", "fill-slate-700", 10)}
      <path d="M137 97 a6 6 0 1 1 4 0 v3 h-4 z" transform="translate(4 7)" className="fill-amber-400" />
      {[104, 92, 70].map((width, i) => bar(31, 110 + i * 10, width))}
      <rect x="31" y="144" width="46" height="12" rx="4" className="fill-slate-500" />
      {bar(40, 147.5, 28, "fill-white")}
      <rect x="164" y="86" width="134" height="78" rx="5" className="fill-slate-100" />
      {label(173, 101, "Activity", "fill-slate-700", 10)}
      {[62, 50, 68].map((width, i) => (
        <g key={i}>
          <circle cx="177" cy={114 + i * 17} r="3.5" className={i === 1 ? "fill-blue-400" : "fill-emerald-500"} />
          {bar(187, 111.5 + i * 17, width, "fill-slate-400")}
          {bar(270, 111.5 + i * 17, 18)}
        </g>
      ))}
    </>
  );
}

export const VAULT_AND_SECURITY_DRAWINGS = {
  "vault-three-columns": VaultThreeColumns,
  "vault-list-and-folders": VaultListAndFolders,
  "vault-groups-table": VaultGroupsTable,
  "vault-popup-on-login": VaultPopupOnLogin,
  "vault-menu-and-action-bar": VaultMenuAndActionBar,
  "vault-table-with-tabs": VaultTableWithTabs,
  "security-tool-groups": SecurityToolGroups,
  "security-score-and-steps": SecurityScoreAndSteps,
  "security-app-switchboard": SecurityAppSwitchboard,
  "security-tray-panel": SecurityTrayPanel,
  "security-left-menu": SecurityLeftMenu,
  "security-scan-and-sections": SecurityScanAndSections,
  "security-hub-cards": SecurityHubCards,
} satisfies Record<string, () => ReactNode>;
