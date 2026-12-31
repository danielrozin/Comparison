import type { ReactNode } from "react";
import { bar, button, frame, label, topStrip } from "./parts";

/** A made-up map: a few soft shapes on a plain ground, about 200 wide and 104 high before scaling. */
function softMap(x: number, y: number, scale: number, shade: string) {
  const shapes = [
    "M8 22 C14 6 44 2 58 12 C70 20 58 34 48 40 C40 46 44 56 34 56 C22 56 4 38 8 22 Z",
    "M46 66 C56 58 72 64 72 76 C72 90 60 106 54 104 C46 100 40 74 46 66 Z",
    "M92 14 C104 4 130 8 134 16 C138 26 120 30 122 38 C132 40 138 52 130 68 C124 82 112 88 108 78 C104 66 92 62 92 50 C92 40 86 22 92 14 Z",
    "M144 12 C158 2 196 6 198 22 C200 36 184 40 180 52 C176 62 160 62 156 50 C150 42 136 26 144 12 Z",
    "M168 78 C176 70 194 74 194 84 C192 96 172 98 166 90 C164 86 164 82 168 78 Z",
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} className={shade}>
      {shapes.map((d) => (
        <path key={d} d={d} />
      ))}
    </g>
  );
}

/** A pin on a map, its tip at the given point. */
function pin(x: number, y: number) {
  return (
    <>
      <path d={`M${x} ${y} c-3 -6 -8 -9 -8 -15 a8 8 0 0 1 16 0 c0 6 -5 9 -8 15 z`} className="fill-blue-500" />
      <circle cx={x} cy={y - 15} r="3" className="fill-white" />
    </>
  );
}

/** A search box with a magnifying glass. */
function searchBox(x: number, y: number, width: number, shade: string) {
  return (
    <>
      <rect x={x} y={y} width={width} height="17" rx="8.5" className={shade} />
      <path d={`M${x + 15} ${y + 8} a3 3 0 1 1 -6 0 a3 3 0 1 1 6 0 M${x + 14.2} ${y + 10.2} l3 3`} fill="none" strokeWidth="1.3" className="stroke-slate-500" />
      {label(x + 23, y + 12, "Search", "fill-slate-500", 9)}
    </>
  );
}

/** The sign on a power button. */
function powerSign(x: number, y: number, size: number) {
  return (
    <path
      d={`M${x - size * 0.6} ${y - size * 0.6} a${size * 0.85} ${size * 0.85} 0 1 0 ${size * 1.2} 0 M${x} ${y - size * 1.1} v${size * 0.95}`}
      fill="none"
      strokeWidth={size / 4}
      strokeLinecap="round"
      className="stroke-white"
    />
  );
}

/** A white block with a thin border. */
function block(x: number, y: number, width: number, height: number) {
  return <rect x={x} y={y} width={width} height={height} rx="5" strokeWidth="1" className="fill-white stroke-slate-300" />;
}

/** A search box over a wide map with a pin, a card to connect, and a strip of tabs on the left. */
function VpnMapAndSearch() {
  return (
    <>
      <rect x="14" y="8" width="292" height="164" rx="6" className="fill-slate-200" />
      {softMap(66, 40, 1.14, "fill-slate-400")}
      <path d="M20 8 H46 V172 H20 A6 6 0 0 1 14 166 V14 A6 6 0 0 1 20 8 Z" className="fill-white" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          {i === 0 && <rect x="19" y="16" width="22" height="22" rx="5" className="fill-slate-300" />}
          <rect x="25" y={22 + i * 27} width="10" height="10" rx={i % 2 ? 5 : 2.5} className={i ? "fill-slate-400" : "fill-slate-700"} />
        </g>
      ))}
      {searchBox(96, 15, 160, "fill-white")}
      {pin(259, 84)}
      <rect x="56" y="78" width="112" height="85" rx="6" strokeWidth="1" className="fill-white stroke-slate-300" />
      <rect x="64" y="86" width="96" height="19" rx="5" className="fill-blue-500" />
      <text x="112" y="99" fontSize="10" fontWeight="600" textAnchor="middle" className="fill-white">
        Connect
      </text>
      {label(64, 120, "Recent", "fill-slate-600", 9)}
      {[46, 58].map((width, i) => (
        <g key={i}>
          <circle cx="69" cy={131 + i * 16} r="4.5" className="fill-slate-400" />
          {bar(80, 128.5 + i * 16, width)}
        </g>
      ))}
    </>
  );
}

/** Icons on the left, one wide button to connect, then a search bar and a list of places. */
function VpnButtonAndLocations() {
  return (
    <>
      {frame()}
      <path d="M20 8 H46 V172 H20 A6 6 0 0 1 14 166 V14 A6 6 0 0 1 20 8 Z" className="fill-slate-700" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="24" y={20 + i * 24} width="12" height="12" rx={i % 2 ? 6 : 3} className={i ? "fill-slate-400" : "fill-white"} />
      ))}
      <rect x="60" y="18" width="232" height="30" rx="6" className="fill-emerald-500" />
      <text x="176" y="37" fontSize="11" fontWeight="600" textAnchor="middle" className="fill-white">
        Connect
      </text>
      {searchBox(60, 57, 232, "fill-slate-200")}
      {label(60, 90, "Locations", "fill-slate-700", 10)}
      {[74, 58, 86, 66].map((width, i) => (
        <g key={i}>
          <circle cx="67" cy={103.5 + i * 18} r="5" className={["fill-blue-400", "fill-slate-400", "fill-amber-400", "fill-slate-400"][i]} />
          {bar(80, 101 + i * 18, width, "fill-slate-400")}
          <path d={`M284 ${100 + i * 18} l3.5 3.5 l-3.5 3.5`} fill="none" strokeWidth="1.5" className="stroke-slate-400" />
          {i < 3 && <path d={`M60 ${112.5 + i * 18} H292`} strokeWidth="1" className="stroke-slate-200" />}
        </g>
      ))}
    </>
  );
}

/** A small window: a big round power button, the chosen place, two shortcuts, and four tabs at the side. */
function VpnPowerButton() {
  return (
    <>
      <rect x="68" y="8" width="184" height="164" rx="8" className="fill-white" />
      <path d="M76 8 H102 V172 H76 A8 8 0 0 1 68 164 V16 A8 8 0 0 1 76 8 Z" className="fill-slate-200" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          {i === 0 && <rect x="72" y="18" width="26" height="26" rx="5" className="fill-white" />}
          <rect x="80" y={26 + i * 36} width="10" height="10" rx={i % 2 ? 5 : 2.5} className={i ? "fill-slate-400" : "fill-slate-700"} />
        </g>
      ))}
      <circle cx="177" cy="54" r="36" className="fill-slate-200" />
      <circle cx="177" cy="54" r="28" className="fill-emerald-500" />
      {powerSign(177, 54, 13)}
      <rect x="114" y="100" width="126" height="30" rx="6" strokeWidth="1" className="fill-white stroke-slate-400" />
      <circle cx="129" cy="115" r="7" className="fill-blue-400" />
      {bar(143, 107.5, 56, "fill-slate-600")}
      {bar(143, 117.5, 38)}
      <path d="M226 111 l4 4 l-4 4" fill="none" strokeWidth="1.5" className="stroke-slate-500" />
      {[0, 1].map((i) => (
        <g key={i}>
          <rect x={114 + i * 65} y="138" width="61" height="22" rx="6" className="fill-slate-200" />
          <circle cx={126 + i * 65} cy="149" r="4.5" className={i ? "fill-amber-400" : "fill-slate-400"} />
          {bar(136 + i * 65, 146.5, i ? 26 : 30, "fill-slate-500")}
        </g>
      ))}
    </>
  );
}

/** Recent and pinned countries in a wide list, beside a map with the connection's details under it. */
function VpnListAndMap() {
  const groups = [
    { name: "Recent", y: 24, widths: [48, 36, 54] },
    { name: "Pinned", y: 102, widths: [42, 52, 34] },
  ];
  return (
    <>
      {frame()}
      <path d="M126 8 H300 A6 6 0 0 1 306 14 V166 A6 6 0 0 1 300 172 H126 Z" className="fill-slate-300" />
      {softMap(135, 20, 0.82, "fill-slate-100")}
      {groups.map((group, g) => (
        <g key={group.name}>
          {label(24, group.y + 3, group.name, "fill-slate-700", 10)}
          {group.widths.map((width, i) => (
            <g key={i}>
              {g === 0 && i === 0 && <rect x="19" y="33" width="101" height="19" rx="4" className="fill-slate-200" />}
              <rect x="25" y={group.y + 14 + i * 19} width="13" height="9" rx="2" className={g === 0 && i === 0 ? "fill-emerald-500" : "fill-slate-400"} />
              {bar(45, group.y + 16 + i * 19, width, g === 0 && i === 0 ? "fill-slate-700" : "fill-slate-400")}
            </g>
          ))}
        </g>
      ))}
      <circle cx="225" cy="52" r="9" fill="none" strokeWidth="2" className="stroke-emerald-500" />
      <circle cx="225" cy="52" r="4.5" className="fill-emerald-500" />
      <rect x="136" y="112" width="160" height="50" rx="6" className="fill-white" />
      {label(146, 127, "Connected", "fill-slate-700", 10)}
      {bar(146, 136, 48)}
      {bar(146, 148, 36)}
      <path d="M216 120 V154" strokeWidth="1" className="stroke-slate-300" />
      <path d="M226 150 L236 140 L245 145 L256 128 L266 136 L276 124 L286 130" fill="none" strokeWidth="2" strokeLinejoin="round" className="stroke-blue-400" />
    </>
  );
}

/** A phone: a few alerts, then tiles for a credit lock, a VPN, passwords and data removal. */
function ProtectionAppTiles() {
  const tiles = [
    { name: "Credit", sign: <path d="M-3.5 -1 v-2.5 a3.5 3.5 0 0 1 7 0 v2.5 M-5.5 -1 h11 v7.5 h-11 z" /> },
    { name: "VPN", sign: <path d="M0 -7 l6 2.2 v4 c0 4 -2.6 6 -6 7.4 c-3.4 -1.4 -6 -3.4 -6 -7.4 v-4 z" /> },
    { name: "Logins", sign: <path d="M-1.5 0 a3 3 0 1 1 -6 0 a3 3 0 1 1 6 0 h9 v3.5 M4 0 v3" /> },
    { name: "Data", sign: <path d="M-6 -4 h12 M-2 -4 v-2.5 h4 v2.5 M-4.5 -4 l0.8 10.5 h7.4 l0.8 -10.5 M0 -1 v4.5" /> },
  ];
  return (
    <>
      <rect x="98" y="6" width="124" height="168" rx="13" className="fill-slate-700" />
      <rect x="102" y="10" width="116" height="160" rx="10" className="fill-white" />
      {label(110, 25, "Alerts", "fill-slate-700", 10)}
      {[62, 74].map((width, i) => (
        <g key={i}>
          <rect x="108" y={31 + i * 20} width="104" height="17" rx="4" className="fill-slate-100" />
          <circle cx="117" cy={39.5 + i * 20} r="4" className={i ? "fill-amber-400" : "fill-red-400"} />
          {bar(127, 37 + i * 20, width, "fill-slate-400")}
        </g>
      ))}
      {tiles.map((tile, i) => {
        const x = 108 + (i % 2) * 54;
        const y = 76 + Math.floor(i / 2) * 45;
        return (
          <g key={tile.name}>
            <rect x={x} y={y} width="50" height="41" rx="6" className="fill-slate-200" />
            <g transform={`translate(${x + 25} ${y + 14})`} fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="stroke-slate-700">
              {tile.sign}
            </g>
            <text x={x + 25} y={y + 34} fontSize="9" fontWeight="600" textAnchor="middle" className="fill-slate-700">
              {tile.name}
            </text>
          </g>
        );
      })}
    </>
  );
}

/** A web page with tabs, and three blocks of things to watch, each with its own Add button. */
function MonitoredInfoSections() {
  const blocks: [string, number[]][] = [
    ["Personal details", [54, 70, 38]],
    ["Dark web", [66, 46, 58]],
    ["Transactions", [48, 62, 52]],
  ];
  return (
    <>
      {frame()}
      {topStrip()}
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={25 + i * 8} cy="19" r="2.5" className="fill-slate-400" />
      ))}
      <rect x="56" y="12.5" width="160" height="13" rx="6.5" className="fill-white" />
      {[34, 42, 30, 38].map((width, i) => bar(26 + i * 62, 38, width, i === 1 ? "fill-slate-700" : "fill-slate-400"))}
      <path d="M14 49.5 H306" strokeWidth="1" className="stroke-slate-300" />
      <path d="M84 48.5 H134" strokeWidth="3" className="stroke-slate-700" />
      {blocks.map(([name, widths], i) => {
        const y = 57 + i * 37;
        return (
          <g key={name}>
            {block(24, y, 272, 32)}
            {label(34, y + 13.5, name, "fill-slate-700", 10)}
            {widths.map((width, w) => bar(34 + widths.slice(0, w).reduce((sum, each) => sum + each + 6, 0), y + 20, width))}
            {button(251, y + 8.5, 35, "Add")}
          </g>
        );
      })}
    </>
  );
}

/** Four figures in cards, a rising chart of requests, and bars that sort data brokers by their answer. */
function RemovalProgressDashboard() {
  return (
    <>
      <rect x="14" y="8" width="292" height="164" rx="6" className="fill-slate-200" />
      {["96", "31", "58", "7"].map((figure, i) => (
        <g key={figure}>
          {block(24 + i * 69, 18, 65, 42)}
          {label(33 + i * 69, 38, figure, "fill-slate-800", 14)}
          {bar(33 + i * 69, 46, [40, 46, 36, 42][i], ["fill-slate-400", "fill-amber-400", "fill-emerald-500", "fill-blue-400"][i])}
        </g>
      ))}
      {block(24, 68, 150, 95)}
      {label(33, 83, "Requests", "fill-slate-700", 10)}
      {[98, 116, 134].map((y) => (
        <path key={y} d={`M33 ${y} H165`} strokeWidth="1" className="stroke-slate-200" />
      ))}
      <path d="M33 152 V143 L55 136 L77 138 L99 122 L121 116 L143 104 L165 97 V152 Z" className="fill-sky-200" />
      <path d="M33 143 L55 136 L77 138 L99 122 L121 116 L143 104 L165 97" fill="none" strokeWidth="2" strokeLinejoin="round" className="stroke-blue-400" />
      <path d="M33 152.5 H165" strokeWidth="1" className="stroke-slate-400" />
      {block(182, 68, 114, 95)}
      {label(191, 83, "Data brokers", "fill-slate-700", 10)}
      {[92, 64, 40, 22].map((width, i) => (
        <g key={i}>
          <rect x="191" y={92 + i * 17} width="96" height="10" rx="2" className="fill-slate-200" />
          <rect x="191" y={92 + i * 17} width={width} height="10" rx="2" className={["fill-emerald-500", "fill-blue-400", "fill-amber-400", "fill-red-400"][i]} />
        </g>
      ))}
    </>
  );
}

/** A report with a menu beside it: four totals in one bar, then websites marked as removed or in progress. */
function PrivacyReportBySite() {
  const totals = ["240", "18", "12", "6"];
  return (
    <>
      {frame(50)}
      <circle cx="39" cy="25" r="7" className="fill-slate-500" />
      {[30, 24, 32, 26].map((width, i) => bar(23, 46 + i * 16, width, i === 1 ? "fill-slate-700" : "fill-slate-400"))}
      <rect x="76" y="17" width="218" height="34" rx="5" className="fill-slate-700" />
      {totals.map((total, i) => (
        <g key={total}>
          {label(86 + i * 54, 33, total, "fill-white", 11)}
          {bar(86 + i * 54, 39, [34, 28, 36, 30][i], "fill-slate-400")}
        </g>
      ))}
      {label(76, 68, "Websites", "fill-slate-700", 10)}
      {[64, 82, 54, 74, 60].map((width, i) => {
        const removed = i !== 1 && i !== 3;
        return (
          <g key={i}>
            <path d={`M76 ${73.5 + i * 19} H294`} strokeWidth="1" className="stroke-slate-200" />
            <circle cx="82" cy={83 + i * 19} r="4.5" className="fill-slate-300" />
            {bar(93, 80.5 + i * 19, width, "fill-slate-400")}
            <circle cx="220" cy={83 + i * 19} r="3" className={removed ? "fill-emerald-500" : "fill-amber-400"} />
            {label(228, 86.3 + i * 19, removed ? "Removed" : "In progress", "fill-slate-600", 9)}
          </g>
        );
      })}
    </>
  );
}

export const VPN_AND_IDENTITY_DRAWINGS = {
  "vpn-map-and-search": VpnMapAndSearch,
  "vpn-button-and-locations": VpnButtonAndLocations,
  "vpn-power-button": VpnPowerButton,
  "vpn-list-and-map": VpnListAndMap,
  "protection-app-tiles": ProtectionAppTiles,
  "monitored-info-sections": MonitoredInfoSections,
  "removal-progress-dashboard": RemovalProgressDashboard,
  "privacy-report-by-site": PrivacyReportBySite,
} satisfies Record<string, () => ReactNode>;
