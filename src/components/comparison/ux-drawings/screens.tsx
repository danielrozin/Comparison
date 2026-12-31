import type { ReactNode } from "react";
import { bar, button, frame, label, layerRows } from "./parts";

/** Browsers, maps, phones and computer desktops. */
export const SCREEN_DRAWINGS = {
  "browser-top-tabs": browserTopTabs,
  "browser-side-tabs": browserSideTabs,
  "browser-sidebar-tools": browserSidebarTools,
  "browser-tab-overview": browserTabOverview,
  "browser-blocker-panel": browserBlockerPanel,
  "browser-search-home": browserSearchHome,
  "map-and-route-card": mapAndRouteCard,
  "map-driving-reports": mapDrivingReports,
  "phone-home": phoneHome,
  "phone-app-permissions": phoneAppPermissions,
  "phone-quick-settings": phoneQuickSettings,
  "desktop-side-dock": desktopSideDock,
  "desktop-windows": desktopWindows,
};

/** The darker strip that holds a browser's tabs. */
function tabStrip(shade = "fill-slate-300") {
  return <path d="M20 8 H300 A6 6 0 0 1 306 14 V28 H14 V14 A6 6 0 0 1 20 8 Z" className={shade} />;
}

/** One tab: a small round icon and a name. The open one is white. */
function tab(x: number, width: number, open = false) {
  return (
    <g key={x}>
      <path d={`M${x} 28 V18 A4 4 0 0 1 ${x + 4} 14 H${x + width - 4} A4 4 0 0 1 ${x + width} 18 V28 Z`} className={open ? "fill-white" : "fill-slate-200"} />
      <circle cx={x + 9} cy="21" r="3" className="fill-slate-500" />
      {bar(x + 16, 18.5, width - 24, open ? "fill-slate-500" : "fill-slate-400")}
    </g>
  );
}

/** Back, forward and the address bar. */
function addressBar(y: number, x = 22, right = 298) {
  return (
    <>
      <path d={`M${x + 5} ${y + 3} l-4 4 l4 4 M${x + 15} ${y + 3} l4 4 l-4 4`} fill="none" strokeWidth="1.5" className="stroke-slate-500" />
      <rect x={x + 28} y={y} width={right - x - 28} height="14" rx="7" className="fill-slate-200" />
      {bar(x + 38, y + 4.5, 70, "fill-slate-400")}
    </>
  );
}

/** A web page: a heading, a picture and some text. */
function webPage(x: number, y: number, width: number) {
  return (
    <>
      {bar(x, y, width * 0.45, "fill-slate-600")}
      <rect x={x} y={y + 14} width={width * 0.42} height="50" rx="4" className="fill-slate-200" />
      {[0.5, 0.46, 0.5, 0.36].map((share, i) => bar(x + width * 0.48, y + 17 + i * 12, width * share))}
      {[0.98, 0.9, 0.6].map((share, i) => bar(x, y + 75 + i * 11, width * share))}
    </>
  );
}

/** Tabs along the top, two of them joined in a coloured group. */
function browserTopTabs() {
  return (
    <>
      {frame()}
      {tabStrip()}
      <rect x="22" y="15" width="30" height="11" rx="4" className="fill-sky-200" />
      {label(26, 23.5, "Trip", "fill-slate-700", 8)}
      {tab(55, 58, true)}
      {tab(115, 58)}
      <path d="M22 28 H173" strokeWidth="2" className="stroke-sky-300" />
      {tab(180, 54)}
      {tab(236, 54)}
      {addressBar(34)}
      {webPage(40, 62, 240)}
    </>
  );
}

/** The open tabs as a list down the left edge. */
function browserSideTabs() {
  return (
    <>
      {frame(82)}
      {[48, 40, 52, 36, 46, 42].map((width, i) => (
        <g key={i}>
          {i === 1 && <rect x="19" y="36" width="72" height="17" rx="4" className="fill-white" />}
          <circle cx="28" cy={24.5 + i * 20} r="3.5" className="fill-slate-500" />
          {bar(37, 22 + i * 20, width, i === 1 ? "fill-slate-600" : "fill-slate-400")}
        </g>
      ))}
      {label(23, 158, "+", "fill-slate-500", 13)}
      {addressBar(16, 104)}
      {webPage(112, 46, 178)}
    </>
  );
}

/** Tabs on top, a narrow strip of tool buttons on the left and an open panel of bookmarks. */
function browserSidebarTools() {
  return (
    <>
      {frame()}
      {tabStrip()}
      {tab(22, 62, true)}
      {tab(86, 62)}
      {tab(150, 62)}
      {addressBar(34)}
      <path d="M14 54 H34 V172 H20 A6 6 0 0 1 14 166 Z" className="fill-slate-300" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x="19" y={61 + i * 18} width="10" height="10" rx={i % 2 ? 5 : 2} className={i === 1 ? "fill-slate-800" : "fill-slate-500"} />
      ))}
      <rect x="34" y="54" width="80" height="118" className="fill-slate-100" />
      {label(42, 69, "Bookmarks", "fill-slate-700", 10)}
      {layerRows(42, 78, [[0, 44], [8, 38], [8, 32], [0, 48], [0, 36]])}
      {webPage(128, 64, 166)}
    </>
  );
}

/** Every open page as a small picture in a grid, with named groups on the left. */
function browserTabOverview() {
  return (
    <>
      {frame(78)}
      {label(22, 27, "Tab groups", "fill-slate-600", 10)}
      {["Home", "Trip", "Work"].map((name, i) => (
        <g key={name}>
          {i === 1 && <rect x="19" y="56" width="68" height="17" rx="4" className="fill-white" />}
          <rect x="25" y={41 + i * 20} width="8" height="8" rx="2" className="fill-slate-500" />
          {label(39, 48.5 + i * 20, name, "fill-slate-700", 10)}
        </g>
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 106 + (i % 3) * 65;
        const y = 22 + Math.floor(i / 3) * 72;
        return (
          <g key={i}>
            <rect x={x} y={y} width="57" height="46" rx="4" strokeWidth="1" className="fill-slate-100 stroke-slate-300" />
            {i % 2 ? (
              <rect x={x + 6} y={y + 7} width="45" height="18" rx="2" className="fill-slate-300" />
            ) : (
              [0, 1].map((r) => bar(x + 6, y + 8 + r * 10, 40 - r * 10, "fill-slate-300"))
            )}
            {bar(x + 6, y + 33, 34, "fill-slate-300")}
            {bar(x + 10, y + 52, 37, "fill-slate-500")}
          </g>
        );
      })}
    </>
  );
}

/** A page with a small open panel under a shield button: a count and a switch. */
function browserBlockerPanel() {
  return (
    <>
      {frame()}
      {tabStrip()}
      {tab(22, 62, true)}
      {tab(86, 62)}
      {addressBar(34, 22, 270)}
      <path d="M284 34 l7 2.5 v5 c0 4 -3 6 -7 7.5 c-4 -1.5 -7 -3.5 -7 -7.5 v-5 z" className="fill-slate-700" />
      {webPage(30, 62, 150)}
      <path d="M284 51 l6 7 h-12 z" className="fill-slate-700" />
      <rect x="198" y="57" width="98" height="96" rx="6" className="fill-slate-700" />
      {bar(208, 67, 52, "fill-slate-400")}
      <text x="208" y="98" fontSize="19" fontWeight="600" className="fill-white">
        24
      </text>
      {label(238, 97, "blocked", "fill-slate-200", 9)}
      <path d="M208 110 H286" strokeWidth="1" className="stroke-slate-500" />
      {label(208, 131, "On", "fill-white", 11)}
      <rect x="258" y="120" width="28" height="15" rx="7.5" className="fill-emerald-500" />
      <circle cx="278.5" cy="127.5" r="5.5" className="fill-white" />
    </>
  );
}

/** A new tab with one large search box, and a round clear button beside the address bar. */
function browserSearchHome() {
  return (
    <>
      {frame()}
      {tabStrip()}
      {tab(22, 62, true)}
      {addressBar(34, 22, 270)}
      <circle cx="286" cy="41" r="8" className="fill-slate-700" />
      <path d="M283 38 l6 6 M289 38 l-6 6" strokeWidth="1.5" className="stroke-white" />
      <circle cx="160" cy="80" r="13" className="fill-slate-300" />
      <rect x="70" y="103" width="180" height="24" rx="12" strokeWidth="1.5" className="fill-white stroke-slate-400" />
      {bar(84, 112.5, 84)}
      <circle cx="234" cy="114" r="4" fill="none" strokeWidth="1.5" className="stroke-slate-600" />
      <path d="M237 117 l4 4" strokeWidth="1.5" className="stroke-slate-600" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={98 + i * 34} y="140" width="22" height="16" rx="4" className="fill-slate-200" />
      ))}
    </>
  );
}

/** A phone held upright, with whatever is on its screen. */
function phone(screen: ReactNode, shade = "fill-white") {
  return (
    <>
      <rect x="112" y="6" width="96" height="168" rx="12" className="fill-slate-700" />
      <rect x="116" y="10" width="88" height="160" rx="9" className={shade} />
      {screen}
    </>
  );
}

/** Roads and a park, under a route. */
function mapGround() {
  return (
    <>
      <rect x="122" y="70" width="24" height="26" rx="4" className="fill-emerald-200" />
      <path d="M116 58 H204 M116 106 H204 M150 14 V166 M186 14 V166" strokeWidth="5" className="stroke-white" />
    </>
  );
}

/** A route on a map, and a card with four ways to travel and a start button. */
function mapAndRouteCard() {
  return phone(
    <>
      {mapGround()}
      <path d="M132 106 H150 V58 H186 V34" fill="none" strokeWidth="4" strokeLinejoin="round" className="stroke-blue-500" />
      <circle cx="132" cy="106" r="5" strokeWidth="2" className="fill-blue-500 stroke-white" />
      <circle cx="186" cy="32" r="6" className="fill-red-500" />
      <path d="M116 124 A6 6 0 0 1 122 118 H198 A6 6 0 0 1 204 124 V161 A9 9 0 0 1 195 170 H125 A9 9 0 0 1 116 161 Z" className="fill-white" />
      {/* By car, on foot, by train, by bike */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={122 + i * 19.5} y="124" width="17" height="15" rx="4" className={i ? "fill-slate-200" : "fill-slate-700"} />
      ))}
      <path d="M126 133 v-2 l2 -3 h5 l2 3 v2 z" className="fill-white" />
      <circle cx="150" cy="128" r="1.6" className="fill-slate-600" />
      <path d="M150 130 v3 l-2 3 M150 133 l2 3" strokeWidth="1.3" className="stroke-slate-600" />
      <rect x="166" y="126.5" width="7" height="8" rx="2" className="fill-slate-600" />
      <path d="M167 136.5 h5" strokeWidth="1" className="stroke-slate-600" />
      <path d="M186 133 l3 -4 h3 l3 4" fill="none" strokeWidth="1.2" className="stroke-slate-600" />
      <circle cx="186" cy="133" r="2" fill="none" strokeWidth="1.2" className="stroke-slate-600" />
      <circle cx="195" cy="133" r="2" fill="none" strokeWidth="1.2" className="stroke-slate-600" />
      {bar(123, 146, 30, "fill-slate-600")}
      {bar(123, 156, 24)}
      {button(162, 146, 36, "Start")}
    </>,
    "fill-slate-300",
  );
}

/** A route with two warnings on it, the speed on the left and a report button on the right. */
function mapDrivingReports() {
  const warning = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <path d={`M${x} ${y - 8} l9 15 h-18 z`} className="fill-amber-400" />
      <path d={`M${x} ${y - 3} v5`} strokeWidth="2" className="stroke-slate-800" />
      <circle cx={x} cy={y + 4.5} r="1.1" className="fill-slate-800" />
    </g>
  );
  return phone(
    <>
      {mapGround()}
      <path d="M150 150 V58 H186 V14" fill="none" strokeWidth="6" strokeLinejoin="round" className="stroke-blue-500" />
      <rect x="121" y="16" width="78" height="22" rx="5" className="fill-slate-800" />
      <path d="M130 33 v-7 h7 m-3 -3 l3.5 3 l-3.5 3" fill="none" strokeWidth="1.8" className="stroke-white" />
      {bar(145, 24.5, 44, "fill-slate-300")}
      {warning(150, 104)}
      {warning(172, 58)}
      <path d="M150 138 l7 15 l-7 -4 l-7 4 z" className="fill-slate-800" />
      <circle cx="132" cy="154" r="11" strokeWidth="2" className="fill-white stroke-slate-600" />
      {label(125.5, 157.5, "50", "fill-slate-800", 10)}
      <circle cx="188" cy="154" r="11" className="fill-amber-400" />
      <path d="M188 148 v7" strokeWidth="2.5" className="stroke-slate-800" />
      <circle cx="188" cy="159" r="1.6" className="fill-slate-800" />
    </>,
    "fill-slate-300",
  );
}

/** One app's icon on a phone. */
function appIcon(x: number, y: number, i: number, size = 14) {
  return <rect key={`${x}-${y}`} x={x} y={y} width={size} height={size} rx="4" className={["fill-slate-500", "fill-slate-400", "fill-slate-600"][i % 3]} />;
}

/** The home screen: a search bar, apps, and a row of favourites. */
function phoneHome() {
  return phone(
    <>
      {label(123, 23, "9:41", "fill-slate-600", 8)}
      <rect x="122" y="31" width="76" height="15" rx="7.5" className="fill-white" />
      <circle cx="131" cy="38.5" r="3" fill="none" strokeWidth="1.3" className="stroke-slate-500" />
      {bar(139, 36, 38)}
      {[0, 1, 2].flatMap((row) =>
        [0, 1, 2, 3].map((column) => (
          <g key={`${row}-${column}`}>
            {appIcon(123 + column * 20, 58 + row * 26, row + column * 2)}
            {bar(125 + column * 20, 74.5 + row * 26, 10, "fill-slate-400")}
          </g>
        )),
      )}
      <rect x="119" y="142" width="82" height="22" rx="8" className="fill-white" />
      {[0, 1, 2, 3].map((i) => appIcon(123 + i * 20, 146, i + 1))}
    </>,
    "fill-slate-200",
  );
}

/** A switch, on or off. */
function toggle(x: number, y: number, on: boolean) {
  return (
    <>
      <rect x={x} y={y} width="18" height="10" rx="5" className={on ? "fill-emerald-500" : "fill-slate-300"} />
      <circle cx={x + (on ? 13 : 5)} cy={y + 5} r="3.5" className="fill-white" />
    </>
  );
}

/** One app's settings: what it may use, each with its own switch. */
function phoneAppPermissions() {
  const rows: [string, boolean][] = [
    ["Camera", false],
    ["Location", false],
    ["Network", true],
    ["Sensors", false],
  ];
  return phone(
    <>
      {appIcon(123, 18, 0, 18)}
      {bar(147, 20, 40, "fill-slate-600")}
      {bar(147, 30, 26)}
      <path d="M116 45 H204" strokeWidth="1" className="stroke-slate-300" />
      {label(123, 59, "Permissions", "fill-slate-600", 9)}
      {rows.map(([name, on], i) => (
        <g key={name}>
          <rect x="120" y={66 + i * 24} width="80" height="20" rx="5" className="fill-slate-100" />
          {label(126, 79.5 + i * 24, name, "fill-slate-700", 9)}
          {toggle(177, 71 + i * 24, on)}
        </g>
      ))}
    </>,
  );
}

/** The panel you pull down from the top: brightness, round switches and one notice. */
function phoneQuickSettings() {
  return phone(
    <>
      <path d="M125 10 H195 A9 9 0 0 1 204 19 V108 A8 8 0 0 1 196 116 H124 A8 8 0 0 1 116 108 V19 A9 9 0 0 1 125 10 Z" className="fill-white" />
      {label(123, 24, "9:41", "fill-slate-700", 9)}
      <rect x="123" y="31" width="74" height="11" rx="5.5" className="fill-slate-200" />
      <rect x="123" y="31" width="46" height="11" rx="5.5" className="fill-slate-500" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const on = i === 0 || i === 3 || i === 5;
        const x = 131 + (i % 4) * 19.5;
        const y = 58 + Math.floor(i / 4) * 30;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="8" className={on ? "fill-slate-700" : "fill-slate-300"} />
            <circle cx={x} cy={y} r="2.5" className={on ? "fill-white" : "fill-slate-500"} />
            {bar(x - 6, y + 11, 12, "fill-slate-400")}
          </g>
        );
      })}
      <rect x="120" y="122" width="80" height="28" rx="6" className="fill-white" />
      <circle cx="129" cy="131" r="4" className="fill-slate-500" />
      {bar(138, 128.5, 40, "fill-slate-500")}
      {bar(126, 140, 62)}
    </>,
    "fill-slate-400",
  );
}

/** An open window on a computer's desktop, with a title bar and three round buttons. */
function openWindow(x: number, y: number, width: number, height: number, inside: ReactNode) {
  return (
    <g key={x}>
      <rect x={x} y={y} width={width} height={height} rx="5" className="fill-white" />
      <path d={`M${x + 5} ${y} H${x + width - 5} A5 5 0 0 1 ${x + width} ${y + 5} V${y + 14} H${x} V${y + 5} A5 5 0 0 1 ${x + 5} ${y} Z`} className="fill-slate-200" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + width - 9 - i * 10} cy={y + 7} r="2.5" className="fill-slate-500" />
      ))}
      {inside}
    </g>
  );
}

/** The computer's whole screen. */
function desktop() {
  return <rect x="14" y="8" width="292" height="164" rx="6" className="fill-slate-400" />;
}

/** A thin bar along the top, app icons down the left side and one open window. */
function desktopSideDock() {
  return (
    <>
      {desktop()}
      <path d="M20 8 H300 A6 6 0 0 1 306 14 V20 H14 V14 A6 6 0 0 1 20 8 Z" className="fill-slate-800" />
      {bar(147, 11.5, 28, "fill-slate-300")}
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={278 + i * 9} cy="14" r="2" className="fill-slate-300" />
      ))}
      <path d="M14 20 H40 V172 H20 A6 6 0 0 1 14 166 Z" className="fill-slate-700" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="19" y={27 + i * 22} width="16" height="16" rx="4" className={i === 1 ? "fill-white" : "fill-slate-400"} />
      ))}
      {[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => <circle key={`${r}-${c}`} cx={22 + c * 5} cy={154 + r * 5} r="1.4" className="fill-slate-300" />))}
      {openWindow(
        74,
        36,
        196,
        116,
        <>
          <path d="M74 50 H122 V152 H79 A5 5 0 0 1 74 147 Z" className="fill-slate-100" />
          {[30, 26, 34, 22].map((width, i) => bar(81, 60 + i * 14, width, i ? "fill-slate-400" : "fill-slate-600"))}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i}>
              <rect x={134 + (i % 3) * 44} y={62 + Math.floor(i / 3) * 42} width="26" height="20" rx="3" className="fill-slate-300" />
              {bar(135 + (i % 3) * 44, 86 + Math.floor(i / 3) * 42, 24, "fill-slate-400")}
            </g>
          ))}
        </>,
      )}
    </>
  );
}

/** Two windows side by side, and a bar along the bottom with its buttons in the middle. */
function desktopWindows() {
  return (
    <>
      {desktop()}
      {openWindow(22, 16, 134, 128, <>{[108, 96, 112, 84, 104, 60].map((width, i) => bar(32, 42 + i * 14, width, i ? "fill-slate-300" : "fill-slate-600"))}</>)}
      {openWindow(
        164,
        16,
        134,
        128,
        <>
          <rect x="174" y="40" width="114" height="52" rx="4" className="fill-slate-200" />
          {[104, 92, 64].map((width, i) => bar(174, 102 + i * 13, width))}
        </>,
      )}
      <path d="M14 152 H306 V166 A6 6 0 0 1 300 172 H20 A6 6 0 0 1 14 166 Z" className="fill-slate-100" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={112 + i * 17} y="157" width="11" height="11" rx="3" className={i ? "fill-slate-500" : "fill-slate-800"} />
      ))}
      {bar(272, 160, 24, "fill-slate-400")}
    </>
  );
}
