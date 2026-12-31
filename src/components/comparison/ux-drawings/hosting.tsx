import type { ReactNode } from "react";
import { bar, button, frame, label, topStrip } from "./parts";

/** A white block with a thin border, or a blue one when it is the chosen one. */
function block(x: number, y: number, width: number, height: number, chosen = false) {
  return (
    <rect
      key={`${x}-${y}`}
      x={x}
      y={y}
      width={width}
      height={height}
      rx="4"
      strokeWidth={chosen ? 1.8 : 1}
      className={chosen ? "fill-white stroke-blue-400" : "fill-white stroke-slate-300"}
    />
  );
}

/** A menu down the side: an icon and a name on each line, one of them open. */
function menu(x: number, y: number, names: number[], open: number, step = 17) {
  return names.map((width, i) => (
    <g key={i}>
      <rect x={x} y={y + i * step} width="7" height="7" rx="2" className={i === open ? "fill-slate-700" : "fill-slate-400"} />
      {bar(x + 12, y + 1 + i * step, width, i === open ? "fill-slate-700" : "fill-slate-400")}
    </g>
  ));
}

/** A small picture of a website: a top line, a photo and some text. */
function website(x: number, y: number, width: number, height: number, photo = "fill-slate-400") {
  return (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={width} height={height} rx="3" className="fill-slate-200" />
      <rect x={x + 4} y={y + 4} width={width * 0.3} height="3" rx="1.5" className="fill-slate-500" />
      <rect x={x + 4} y={y + 10} width={width - 8} height={height * 0.42} rx="2" className={photo} />
      <rect x={x + 4} y={y + height * 0.42 + 14} width={width * 0.62} height="3" rx="1.5" className="fill-white" />
      <rect x={x + 4} y={y + height * 0.42 + 21} width={width * 0.44} height="3" rx="1.5" className="fill-white" />
    </g>
  );
}

/** A globe, for a web address. */
function globe(x: number, y: number, radius = 6) {
  return (
    <g fill="none" strokeWidth="1.3" className="stroke-slate-500">
      <circle cx={x} cy={y} r={radius} />
      <ellipse cx={x} cy={y} rx={radius * 0.45} ry={radius} />
      <path d={`M${x - radius} ${y} H${x + radius}`} />
    </g>
  );
}

/** A server: two flat boxes, each with a light on it. */
function server(x: number, y: number) {
  return [0, 1].map((i) => (
    <g key={i}>
      <rect x={x} y={y + i * 8} width="18" height="7" rx="1.5" className="fill-slate-600" />
      <circle cx={x + 14} cy={y + 3.5 + i * 8} r="1.5" className="fill-emerald-500" />
    </g>
  ));
}

/** An Ask button above a long menu, and one card per domain with a picture of its website. */
function HostMenuAndDomainCards() {
  return (
    <>
      {frame(82)}
      {button(22, 16, 66, "Ask")}
      {menu(23, 42, [36, 44, 30, 40, 34, 46, 28, 38], 0, 16)}
      {label(108, 27, "Domains")}
      {["example.com", "example.org"].map((name, i) => {
        const x = 108 + i * 98;
        return (
          <g key={name}>
            {block(x, 37, 90, 126)}
            {website(x + 7, 44, 76, 62, i ? "fill-emerald-200" : "fill-sky-200")}
            {label(x + 8, 121, name, "fill-slate-700", 9)}
            <circle cx={x + 11} cy="131.5" r="3" className="fill-emerald-500" />
            {bar(x + 18, 129, i ? 38 : 46)}
            {button(x + 7, 142, 40, "Open")}
          </g>
        );
      })}
    </>
  );
}

/** A site picker and two buttons at the top right, and four grades for the chosen website. */
function HostSiteGrades() {
  const grades: [grade: string, shade: string, name: number][] = [
    ["A", "stroke-emerald-500", 34],
    ["B", "stroke-blue-400", 42],
    ["C", "stroke-amber-400", 30],
    ["A", "stroke-emerald-500", 38],
  ];
  return (
    <>
      {frame(62)}
      <circle cx="28" cy="23" r="6" className="fill-slate-500" />
      {menu(22, 42, [28, 34, 24, 32, 28, 34, 26], 0, 18)}
      <rect x="112" y="15" width="92" height="15" rx="4" strokeWidth="1" className="fill-white stroke-slate-400" />
      {label(118, 25.8, "example.com", "fill-slate-700", 9)}
      <path d="M193 20.5 l3 3.5 l3 -3.5" fill="none" strokeWidth="1.4" className="stroke-slate-600" />
      {button(210, 15, 40, "Visit")}
      {button(256, 15, 40, "Edit")}
      <path d="M76 38 H306" strokeWidth="1" className="stroke-slate-200" />
      {grades.map(([grade, shade, name], i) => {
        const x = 88 + (i % 2) * 107;
        const y = 48 + Math.floor(i / 2) * 60;
        return (
          <g key={i}>
            {block(x, y, 101, 54)}
            <circle cx={x + 26} cy={y + 27} r="16" fill="none" strokeWidth="4" className={shade} />
            <text x={x + 26} y={y + 32} fontSize="14" fontWeight="600" textAnchor="middle" className="fill-slate-700">
              {grade}
            </text>
            {bar(x + 51, y + 17, name, "fill-slate-600")}
            {bar(x + 51, y + 28, 40)}
            {bar(x + 51, y + 37, 28)}
          </g>
        );
      })}
    </>
  );
}

/** Tools grouped by theme on the left, a row of pinned tools, a visitor chart and a box about the site. */
function HostPinnedTools() {
  return (
    <>
      {frame(72)}
      {["Site", "Speed", "Email"].map((name, g) => (
        <g key={name}>
          {label(22, 26 + g * 51, name, "fill-slate-700", 10)}
          {[[36, 28], [42, 32], [30, 38]][g].map((width, i) => (
            <g key={i}>
              <rect x="26" y={33 + g * 51 + i * 13} width="6" height="6" rx="1.5" className="fill-slate-400" />
              {bar(37, 33.5 + g * 51 + i * 13, width, "fill-slate-400")}
            </g>
          ))}
        </g>
      ))}
      {label(98, 26, "Pinned tools", "fill-slate-700", 10)}
      {["fill-blue-400", "fill-amber-400", "fill-emerald-500", "fill-red-400"].map((shade, i) => {
        const x = 98 + i * 50;
        return (
          <g key={shade}>
            {block(x, 33, 46, 42)}
            <rect x={x + 16} y="40" width="14" height="14" rx={i % 2 ? 7 : 3} className={shade} />
            {bar(x + 9, 62, 28, "fill-slate-500")}
            <circle cx={x + 40} cy="39" r="2.2" className="fill-slate-500" />
            <path d={`M${x + 40} 40 v5`} strokeWidth="1" className="stroke-slate-500" />
          </g>
        );
      })}
      {block(98, 84, 108, 79)}
      {label(106, 99, "Visitors", "fill-slate-700", 10)}
      <path d="M106 153 V138 L121 130 L136 134 L151 119 L166 124 L181 112 L198 117 V153 Z" className="fill-sky-200" />
      <path d="M106 138 L121 130 L136 134 L151 119 L166 124 L181 112 L198 117" fill="none" strokeWidth="2" className="stroke-blue-400" />
      {block(214, 84, 80, 79)}
      {label(222, 99, "Site info", "fill-slate-700", 10)}
      {[34, 26, 38].map((width, i) => (
        <g key={i}>
          {bar(222, 110 + i * 16, 18, "fill-slate-400")}
          {bar(246, 110 + i * 16, width)}
        </g>
      ))}
    </>
  );
}

/** One hosting plan: the domain name on top, and buttons that open the control panel, the files and the database. */
function HostPlanShortcuts() {
  return (
    <>
      {frame()}
      {topStrip("fill-slate-700")}
      <circle cx="27" cy="19" r="5" className="fill-slate-400" />
      {bar(40, 16.5, 46, "fill-slate-400")}
      <circle cx="292" cy="19" r="5" className="fill-slate-400" />
      {globe(33, 48, 8)}
      {label(49, 53, "example.com", "fill-slate-800", 15)}
      {bar(28, 66, 96)}
      {["Control panel", "Files", "Database"].map((name, i) => (
        <g key={name}>
          <rect x={28 + i * 90} y="81" width="84" height="52" rx="5" className="fill-slate-700" />
          <text x={70 + i * 90} y="123" fontSize="9" fontWeight="600" textAnchor="middle" className="fill-white">
            {name}
          </text>
        </g>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={61 + (i % 2) * 10} y={90 + Math.floor(i / 2) * 10} width="8" height="8" rx="1.5" className="fill-slate-300" />
      ))}
      <path d="M149 92 a2 2 0 0 1 2 -2 h6 l3 3 h9 a2 2 0 0 1 2 2 v11 a2 2 0 0 1 -2 2 h-18 a2 2 0 0 1 -2 -2 z" className="fill-slate-300" />
      <path d="M241 93 V106 A9 3 0 0 0 259 106 V93 Z" className="fill-slate-300" />
      <ellipse cx="250" cy="93" rx="9" ry="3" className="fill-white" />
      <path d="M241 99.5 A9 3 0 0 0 259 99.5" fill="none" strokeWidth="1.3" className="stroke-slate-700" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          {bar(28 + i * 90, 145, 30, "fill-slate-500")}
          {bar(28 + i * 90, 155, [64, 52, 58][i])}
        </g>
      ))}
    </>
  );
}

/** A menu on the left and a plain list of domains, each with its own Manage button. */
function DomainListManage() {
  return (
    <>
      {frame(66)}
      <circle cx="29" cy="24" r="7" className="fill-slate-500" />
      {bar(41, 21.5, 30, "fill-slate-500")}
      {menu(23, 45, [30, 36, 26, 34, 28, 32, 24], 1, 18)}
      {label(94, 28, "Domains")}
      <rect x="226" y="17" width="68" height="14" rx="7" className="fill-slate-200" />
      <path d="M239 23 a3 3 0 1 1 -6 0 a3 3 0 1 1 6 0 M238 25.2 l3 3" fill="none" strokeWidth="1.3" className="stroke-slate-500" />
      {bar(246, 21.5, 34, "fill-slate-300")}
      {["example.com", "example.net", "example.org", "my-site.example"].map((name, i) => {
        const y = 39 + i * 32;
        return (
          <g key={name}>
            <path d={`M94 ${y} H294`} strokeWidth="1" className="stroke-slate-200" />
            {globe(101, y + 16)}
            {label(114, y + 15, name, "fill-slate-700", 9)}
            {bar(114, y + 20, [52, 44, 58, 48][i])}
            {button(242, y + 8.5, 52, "Manage")}
          </g>
        );
      })}
    </>
  );
}

/** A menu from Overview to Backups, the server's details on top, and three charts of what it uses. */
function ServerMenuAndUsage() {
  const charts: [name: string, line: string, shade: string][] = [
    ["Processor", "l14 -8 l14 5 l14 -12 l14 9 l14 -5 l14 7 l14 -11 l14 6", "stroke-blue-400"],
    ["Memory", "l16 -3 l16 -4 l16 1 l16 -5 l16 2 l16 -3 l16 1", "stroke-emerald-500"],
    ["Disk", "l28 -2 l28 -2 l28 -3 l28 -2", "stroke-amber-400"],
  ];
  return (
    <>
      {frame(76)}
      <rect x="18" y="16" width="68" height="17" rx="4" className="fill-white" />
      {label(23, 28, "Overview", "fill-slate-800", 10)}
      {[40, 48, 34, 44, 38].map((width, i) => bar(23, 44 + i * 18, width, "fill-slate-400"))}
      {label(23, 142, "Backups", "fill-slate-600", 10)}
      {block(100, 16, 196, 36)}
      {server(109, 26)}
      {bar(136, 25, 56, "fill-slate-700")}
      {bar(136, 37, 76)}
      <rect x="238" y="26" width="50" height="16" rx="8" className="fill-emerald-500" />
      <text x="263" y="37.3" fontSize="9" fontWeight="600" textAnchor="middle" className="fill-white">
        On
      </text>
      {charts.map(([name, line, shade], i) => {
        const y = 59 + i * 36;
        return (
          <g key={name}>
            {block(100, y, 196, 32)}
            {label(108, y + 14, name, "fill-slate-700", 9)}
            {bar(108, y + 20, [30, 38, 24][i])}
            <path d={`M174 ${y + 26} H288`} strokeWidth="1" className="stroke-slate-200" />
            <path d={`M175 ${y + 22} ${line}`} fill="none" strokeWidth="2" strokeLinejoin="round" className={shade} />
          </g>
        );
      })}
    </>
  );
}

/** One domain's page: its name, tabs under it, and boxes for the expiry date, auto-renew and contact details. */
function DomainDetailsTabs() {
  return (
    <>
      {frame()}
      {globe(36, 28, 8)}
      {label(52, 33.5, "example.com", "fill-slate-800", 15)}
      {["Details", "Settings", "Transfer"].map((name, i) => label([29, 88, 155][i], 57, name, i ? "fill-slate-500" : "fill-slate-800", 10))}
      <path d="M14 65 H306" strokeWidth="1" className="stroke-slate-300" />
      <path d="M28 64.5 H72" strokeWidth="2.5" className="stroke-blue-400" />
      {block(28, 76, 104, 40)}
      {label(37, 90, "Expires", "fill-slate-700", 9)}
      {label(37, 106, "12 May", "fill-slate-600", 10)}
      <rect x="103" y="87" width="20" height="19" rx="2.5" strokeWidth="1.3" className="fill-white stroke-slate-500" />
      <path d="M103 93 H123" strokeWidth="1.3" className="stroke-slate-500" />
      <rect x="112" y="97" width="6" height="5" rx="1" className="fill-red-400" />
      {block(28, 122, 104, 40)}
      {label(37, 136, "Auto-renew", "fill-slate-700", 9)}
      {bar(37, 146, 38)}
      <rect x="98" y="141" width="25" height="13" rx="6.5" className="fill-emerald-500" />
      <circle cx="116.5" cy="147.5" r="4.7" className="fill-white" />
      {block(142, 76, 150, 86)}
      {label(152, 91, "Contact details", "fill-slate-700", 9)}
      <circle cx="166" cy="111" r="6" className="fill-slate-400" />
      <path d="M154 131 a12 11 0 0 1 24 0 z" className="fill-slate-400" />
      {[62, 84, 72, 48].map((width, i) => bar(190, 104 + i * 11, width, i ? "fill-slate-300" : "fill-slate-600"))}
      {button(152, 141, 32, "Edit")}
    </>
  );
}

/** A menu on the left, servers in the middle with the sites on each, and a quick actions button at the top right. */
function HostServersAndApps() {
  return (
    <>
      <rect x="14" y="8" width="292" height="164" rx="6" className="fill-slate-100" />
      <path d="M20 8 H74 V172 H20 A6 6 0 0 1 14 166 V14 A6 6 0 0 1 20 8 Z" className="fill-slate-700" />
      <circle cx="28" cy="23" r="6" className="fill-white" />
      {[30, 24, 32, 26, 28, 22].map((width, i) => (
        <g key={i}>
          <rect x="22" y={43 + i * 19} width="7" height="7" rx="2" className={i ? "fill-slate-400" : "fill-white"} />
          {bar(34, 44 + i * 19, width, i ? "fill-slate-400" : "fill-white")}
        </g>
      ))}
      {label(86, 27, "Servers")}
      {button(206, 15, 90, "Quick actions")}
      {[3, 2].map((sites, s) => {
        const y = 38 + s * 66;
        return (
          <g key={s}>
            {block(86, y, 210, 60)}
            {server(94, y + 7)}
            {label(119, y + 18, `Server ${s + 1}`, "fill-slate-700", 10)}
            {bar(240, y + 12, 46)}
            <path d={`M103 ${y + 25} V${y + 41} H114`} fill="none" strokeWidth="1.3" className="stroke-slate-400" />
            {Array.from({ length: sites }, (_, i) => (
              <g key={i}>
                <rect x={114 + i * 59} y={y + 28} width="54" height="25" rx="3" className="fill-slate-200" />
                {globe(123 + i * 59, y + 40.5, 4.5)}
                {bar(132 + i * 59, y + 38, [30, 24, 28][(i + s) % 3], "fill-slate-500")}
              </g>
            ))}
          </g>
        );
      })}
    </>
  );
}

/** A long form: rows of boxes for region, system and size, and a Create button at the bottom. */
function CloudCreateForm() {
  return (
    <>
      {frame()}
      {["Region", "System", "Size"].map((name, r) => {
        const y = 18 + r * 41;
        return (
          <g key={name}>
            {label(28, y + 19, name)}
            {[0, 1, 2, 3].map((i) => {
              const x = 84 + i * 52;
              const chosen = i === [1, 0, 2][r];
              const shade = chosen ? "fill-blue-400" : "fill-slate-400";
              return (
                <g key={i}>
                  {block(x, y, 47, 34, chosen)}
                  {r === 0 && <path d={`M${x + 23.5} ${y + 20} l-5 -7.5 a5.5 5.5 0 1 1 10 0 z`} className={shade} />}
                  {r === 1 && <rect x={x + 17.5} y={y + 6} width="12" height="12" rx={[6, 2, 4, 6][i]} className={shade} />}
                  {r === 2 && <rect x={x + 9} y={y + 15 - i * 3} width={8 + i * 7} height={4 + i * 3} rx="1.5" className={shade} />}
                  {bar(x + 9, y + 24, [29, 24, 27, 22][(i + r) % 4], chosen ? "fill-slate-600" : "fill-slate-300")}
                </g>
              );
            })}
          </g>
        );
      })}
      <path d="M14 143 H306 V166 A6 6 0 0 1 300 172 H20 A6 6 0 0 1 14 166 Z" className="fill-slate-200" />
      {bar(28, 155, 62, "fill-slate-400")}
      {button(234, 150, 57, "Create")}
    </>
  );
}

/** A narrow menu, a table of server types to choose from, and more choices for the new server below. */
function CloudServerTypeTable() {
  const columns = [66, 126, 176, 242];
  return (
    <>
      {frame()}
      <path d="M20 8 H38 V172 H20 A6 6 0 0 1 14 166 V14 A6 6 0 0 1 20 8 Z" className="fill-slate-700" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="21" y={18 + i * 22} width="10" height="10" rx={i % 2 ? 5 : 2.5} className={i === 1 ? "fill-white" : "fill-slate-400"} />
      ))}
      {label(50, 25, "New server")}
      <rect x="50" y="33" width="246" height="16" className="fill-slate-200" />
      {["Type", "CPU", "Memory", "Price"].map((name, i) => label(columns[i], 44.5, name, "fill-slate-700", 9))}
      <rect x="50" y="65" width="246" height="16" className="fill-sky-200" />
      {[0, 1, 2, 3].map((r) => {
        const y = 49 + r * 16;
        return (
          <g key={r}>
            <circle cx="58" cy={y + 8} r="3.5" strokeWidth={r === 1 ? 2.4 : 1} className={r === 1 ? "fill-white stroke-blue-500" : "fill-white stroke-slate-400"} />
            {bar(66, y + 5.5, [34, 42, 38, 46][r], r === 1 ? "fill-slate-700" : "fill-slate-500")}
            {label(columns[1], y + 11.3, ["2", "4", "8", "16"][r], "fill-slate-600", 9)}
            {bar(columns[2], y + 5.5, [18, 26, 34, 44][r])}
            {bar(columns[3], y + 5.5, [20, 24, 28, 34][r], "fill-slate-400")}
            <path d={`M50 ${y + 16} H296`} strokeWidth="1" className="stroke-slate-200" />
          </g>
        );
      })}
      {["Region", "System"].map((name, r) => (
        <g key={name}>
          {label(50, 134.5 + r * 24, name, "fill-slate-700", 10)}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              {block(102 + i * 66, 122 + r * 24, 61, 18, i === r)}
              <circle cx={112 + i * 66} cy={131 + r * 24} r="3.5" className={i === r ? "fill-blue-400" : "fill-slate-400"} />
              {bar(120 + i * 66, 128.5 + r * 24, [34, 28, 31][(i + r) % 3])}
            </g>
          ))}
        </g>
      ))}
    </>
  );
}

/** One step of an automation: a box with an icon, and its name below. */
function step(x: number, y: number, shade: string, first = false) {
  return (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="34" height="30" rx={first ? 12 : 5} strokeWidth="1.3" className="fill-white stroke-slate-400" />
      <rect x={x + 10.5} y={y + 8.5} width="13" height="13" rx={first ? 6.5 : 3} className={shade} />
      {bar(x + 4, y + 35, 26, "fill-slate-400")}
    </g>
  );
}

/** A menu, steps joined by lines on a wide canvas, a Publish button on top and an Execute button below. */
function WorkflowCanvasNodes() {
  return (
    <>
      {frame(52)}
      <circle cx="28" cy="22" r="6" className="fill-slate-500" />
      {menu(22, 42, [22, 26, 18, 24, 20, 26], 1, 18)}
      <path d="M66 34 H306 V166 A6 6 0 0 1 300 172 H66 Z" className="fill-slate-100" />
      {bar(78, 18.5, 66, "fill-slate-600")}
      {button(244, 13.5, 52, "Publish")}
      {Array.from({ length: 84 }, (_, i) => (
        <circle key={i} cx={76 + (i % 14) * 17} cy={44 + Math.floor(i / 14) * 22} r="0.9" className="fill-slate-300" />
      ))}
      <path d="M112 88 H134 M168 88 C188 88 180 62 200 62 M168 88 C188 88 180 116 200 116 M234 62 H254" fill="none" strokeWidth="1.8" className="stroke-slate-500" />
      {step(78, 73, "fill-amber-400", true)}
      {step(134, 73, "fill-blue-400")}
      {step(200, 47, "fill-emerald-500")}
      {step(254, 47, "fill-slate-500")}
      {step(200, 101, "fill-red-400")}
      {button(154, 150, 64, "Execute")}
    </>
  );
}

export const HOSTING_DRAWINGS = {
  "host-menu-and-domain-cards": HostMenuAndDomainCards,
  "host-site-grades": HostSiteGrades,
  "host-pinned-tools": HostPinnedTools,
  "host-plan-shortcuts": HostPlanShortcuts,
  "domain-list-manage": DomainListManage,
  "server-menu-and-usage": ServerMenuAndUsage,
  "domain-details-tabs": DomainDetailsTabs,
  "host-servers-and-apps": HostServersAndApps,
  "cloud-create-form": CloudCreateForm,
  "cloud-server-type-table": CloudServerTypeTable,
  "workflow-canvas-nodes": WorkflowCanvasNodes,
} satisfies Record<string, () => ReactNode>;
