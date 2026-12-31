import { bar, button, frame, label, topStrip } from "./parts";

/** Accounting, payments, customer records and reports. */
export const MONEY_AND_SALES_DRAWINGS = {
  "invoice-dashboard": invoiceDashboard,
  "books-widgets-and-apps": booksWidgetsAndApps,
  "assistant-and-overview": assistantAndOverview,
  "books-side-menu": booksSideMenu,
  "books-widgets-and-tasks": booksWidgetsAndTasks,
  "pos-checkout-tabs": posCheckoutTabs,
  "payments-dashboard": paymentsDashboard,
  "pos-two-screens": posTwoScreens,
  "crm-icon-bar-deals": crmIconBarDeals,
  "support-inbox": supportInbox,
  "crm-sidebar-records": crmSidebarRecords,
  "crm-top-tabs": crmTopTabs,
  "deal-pipeline": dealPipeline,
  "report-canvas-panes": reportCanvasPanes,
  "workbook-formula-bar": workbookFormulaBar,
};

/** A white block with a thin border. */
function block(x: number, y: number, width: number, height: number) {
  return <rect key={`${x}-${y}`} x={x} y={y} width={width} height={height} rx="4" strokeWidth="1" className="fill-white stroke-slate-300" />;
}

/** A menu down the side: an icon and a name on each line, one of them open. */
function menu(x: number, y: number, names: number[], open: number, step = 16) {
  return names.map((width, i) => (
    <g key={i}>
      <rect x={x} y={y + i * step} width="7" height="7" rx="2" className={i === open ? "fill-slate-700" : "fill-slate-400"} />
      {bar(x + 12, y + 1 + i * step, width, i === open ? "fill-slate-700" : "fill-slate-400")}
    </g>
  ));
}

/** Upright bars standing on one line. */
function columns(x: number, bottom: number, heights: number[], step: number, width: number, shades: string[]) {
  return heights.map((height, i) => (
    <rect key={i} x={x + i * step} y={bottom - height} width={width} height={height} rx="1" className={shades[i % shades.length]} />
  ));
}

/** A ring with one part in blue. */
function ring(x: number, y: number, radius: number) {
  return (
    <>
      <circle cx={x} cy={y} r={radius} fill="none" strokeWidth="6" className="stroke-slate-300" />
      <path d={`M${x} ${y - radius} A${radius} ${radius} 0 0 1 ${x} ${y + radius}`} fill="none" strokeWidth="6" className="stroke-blue-400" />
    </>
  );
}

/** A magnifying glass. */
function glass(x: number, y: number, shade: string) {
  return <path d={`M${x + 6} ${y + 3} a3 3 0 1 1 -6 0 a3 3 0 1 1 6 0 M${x + 5.2} ${y + 5.2} l3 3`} fill="none" strokeWidth="1.3" className={shade} />;
}

/** Thin lines between the rows of a table. */
function rules(left: number, right: number, top: number, count: number, step: number) {
  return Array.from({ length: count }, (_, i) => (
    <path key={i} d={`M${left} ${top + i * step} H${right}`} strokeWidth="1" className="stroke-slate-200" />
  ));
}

/** A menu on the left, a wide bar for unpaid invoices, and blocks for profit and unbilled hours. */
function invoiceDashboard() {
  return (
    <>
      {frame(62)}
      <circle cx="28" cy="23" r="6" className="fill-slate-500" />
      {menu(22, 42, [28, 34, 24, 30, 26, 32, 28], 0, 18)}
      {label(90, 27, "Unpaid invoices", "fill-slate-700", 10)}
      <path d="M94 37 H176 V55 H94 A4 4 0 0 1 90 51 V41 A4 4 0 0 1 94 37 Z" className="fill-red-400" />
      <path d="M176 37 H290 A4 4 0 0 1 294 41 V51 A4 4 0 0 1 290 55 H176 Z" className="fill-amber-400" />
      {bar(90, 61, 40)}
      {bar(176, 61, 48)}
      {block(90, 76, 98, 86)}
      {label(98, 91, "Profit", "fill-slate-700", 9)}
      {columns(100, 152, [18, 27, 23, 36, 42], 16, 10, ["fill-slate-400", "fill-slate-400", "fill-slate-400", "fill-slate-400", "fill-emerald-500"])}
      <path d="M97 152.5 H181" strokeWidth="1" className="stroke-slate-300" />
      {block(196, 76, 98, 86)}
      {label(204, 91, "Unbilled hours", "fill-slate-700", 9)}
      <circle cx="222" cy="125" r="15" fill="none" strokeWidth="3" className="stroke-slate-400" />
      <path d="M222 116 V125 L228 129" fill="none" strokeWidth="2" className="stroke-slate-600" />
      {[34, 26, 38].map((width, i) => bar(246, 110 + i * 13, width, i ? "fill-slate-300" : "fill-slate-500"))}
    </>
  );
}

/** Apps down the left, a row of shortcut buttons, and small cards that each hold a figure. */
function booksWidgetsAndApps() {
  const figures = ["$840", "$1,260", "$310", "24", "$95", "$2,075"];
  return (
    <>
      {frame(54)}
      {label(26, 25, "Apps", "fill-slate-600", 10)}
      {["fill-blue-400", "fill-emerald-500", "fill-amber-400", "fill-red-400", "fill-slate-500"].map((shade, i) => (
        <g key={shade}>
          <rect x="33" y={32 + i * 27} width="16" height="14" rx="4" className={shade} />
          {bar(29, 49 + i * 27, 24, "fill-slate-400")}
        </g>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={80 + i * 55} y="18" width="49" height="18" rx="9" strokeWidth="1" className="fill-slate-100 stroke-slate-400" />
          <path d={`M${87 + i * 55} 27 h6 M${90 + i * 55} 24 v6`} strokeWidth="1.5" className="stroke-slate-600" />
          {bar(98 + i * 55, 24.5, 24, "fill-slate-500")}
        </g>
      ))}
      {figures.map((figure, i) => {
        const x = 80 + (i % 3) * 73;
        const y = 48 + Math.floor(i / 3) * 59;
        return (
          <g key={figure}>
            {block(x, y, 67, 52)}
            {bar(x + 8, y + 9, [32, 40, 28, 36, 44, 30][i], "fill-slate-400")}
            {label(x + 8, y + 31, figure)}
            {bar(x + 8, y + 39, [48, 36, 42, 50, 34, 46][i], "fill-slate-200")}
          </g>
        );
      })}
    </>
  );
}

/** A chat box, a bar with four figures, then blocks for leads, tasks and a calendar. */
function assistantAndOverview() {
  return (
    <>
      {frame()}
      <rect x="46" y="17" width="228" height="27" rx="8" strokeWidth="1.5" className="fill-slate-100 stroke-slate-400" />
      {label(57, 34.5, "Ask a question", "fill-slate-500", 10)}
      <circle cx="260" cy="30.5" r="8" className="fill-slate-700" />
      <path d="M260 34.5 v-8 M257 29.5 l3 -3 l3 3" fill="none" strokeWidth="1.5" className="stroke-white" />
      <rect x="24" y="53" width="272" height="32" rx="4" className="fill-slate-200" />
      {["12", "5", "$900", "$3,400"].map((figure, i) => (
        <g key={figure}>
          {i > 0 && <path d={`M${24 + i * 68} 58 V80`} strokeWidth="1" className="stroke-slate-400" />}
          {label(34 + i * 68, 68, figure)}
          {bar(34 + i * 68, 74, [36, 28, 40, 34][i], "fill-slate-400")}
        </g>
      ))}
      {["Leads", "Tasks", "Calendar"].map((name, i) => (
        <g key={name}>
          {block(24 + i * 93, 94, 86, 69)}
          {label(32 + i * 93, 108, name, "fill-slate-700", 9)}
        </g>
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx="37" cy={119.5 + i * 15} r="5" className="fill-slate-400" />
          {bar(47, 117 + i * 15, [44, 34, 50][i])}
          <rect x="126" y={115.5 + i * 15} width="8" height="8" rx="2" strokeWidth="1" className={i ? "fill-white stroke-slate-400" : "fill-emerald-500 stroke-emerald-500"} />
          {bar(140, 117 + i * 15, [42, 50, 32][i])}
        </g>
      ))}
      {Array.from({ length: 24 }, (_, i) => (
        <rect key={i} x={219 + (i % 6) * 12} y={115 + Math.floor(i / 6) * 11} width="9" height="8" rx="1.5" className={i === 9 ? "fill-blue-400" : "fill-slate-200"} />
      ))}
    </>
  );
}

/** A Create new button, a long menu under it, and a list of transactions. */
function booksSideMenu() {
  const rows = [70, 54, 82, 62, 76, 48];
  return (
    <>
      {frame(88)}
      {button(22, 16, 72, "Create new")}
      {menu(24, 41, [38, 46, 34, 50, 42, 36, 48, 40], 2, 16)}
      {label(114, 28, "Transactions")}
      {rules(114, 294, 38, 7, 20.5)}
      {rows.map((width, i) => (
        <g key={i}>
          {bar(114, 46 + i * 20.5, 22, "fill-slate-400")}
          {bar(146, 46 + i * 20.5, width, "fill-slate-300")}
          {bar(294 - (i % 3 ? 26 : 34), 46 + i * 20.5, i % 3 ? 26 : 34, i % 3 ? "fill-slate-500" : "fill-emerald-500")}
        </g>
      ))}
    </>
  );
}

/** Six dots that mark a block you can move. */
function grip(x: number, y: number) {
  return [0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={x + (i % 3) * 4} cy={y + Math.floor(i / 3) * 4} r="1.2" className="fill-slate-400" />);
}

/** Blocks you can move: a bank balance, tasks to do, and bars for money in and out. */
function booksWidgetsAndTasks() {
  return (
    <>
      <rect x="14" y="8" width="292" height="164" rx="6" className="fill-slate-100" />
      {topStrip("fill-slate-700")}
      <circle cx="27" cy="19" r="5" className="fill-white" />
      {[30, 38, 26, 34].map((width, i) => bar(42 + i * 48, 16.5, width, i ? "fill-slate-400" : "fill-white"))}
      {block(24, 40, 116, 56)}
      {label(33, 55, "Bank", "fill-slate-600", 10)}
      {grip(122, 48)}
      {label(33, 74, "$4,820", "fill-slate-800", 14)}
      <path d="M33 87 L48 83 L62 88 L78 81 L94 84 L110 79 L130 81" fill="none" strokeWidth="1.5" className="stroke-blue-400" />
      {block(24, 104, 116, 59)}
      {label(33, 119, "Tasks", "fill-slate-600", 10)}
      {grip(122, 112)}
      {[62, 74, 50].map((width, i) => (
        <g key={i}>
          <rect x="33" y={125 + i * 12} width="7" height="7" rx="1.5" fill="none" strokeWidth="1" className="stroke-slate-500" />
          {bar(46, 126 + i * 12, width)}
        </g>
      ))}
      {block(148, 40, 148, 123)}
      {label(158, 55, "Money in and out", "fill-slate-600", 10)}
      {grip(278, 48)}
      {columns(162, 146, [50, 62, 54, 72, 80], 26, 8, ["fill-emerald-500"])}
      {columns(172, 146, [30, 38, 52, 36, 42], 26, 8, ["fill-red-400"])}
      <path d="M157 146.5 H287" strokeWidth="1" className="stroke-slate-400" />
    </>
  );
}

/** A till: three tabs, items to tap, and tools along the bottom. */
function posCheckoutTabs() {
  const shades = ["fill-blue-400", "fill-slate-400", "fill-amber-400", "fill-slate-400", "fill-slate-400", "fill-emerald-500", "fill-slate-400", "fill-red-400"];
  return (
    <>
      {frame()}
      {["Items", "Keypad", "Saved"].map((name, i) => (
        <text key={name} x={62.7 + i * 97.3} y="25" fontSize="11" fontWeight="600" textAnchor="middle" className={i ? "fill-slate-500" : "fill-slate-800"}>
          {name}
        </text>
      ))}
      <path d="M14 34 H306" strokeWidth="1" className="stroke-slate-300" />
      <path d="M24 33 H102" strokeWidth="3" className="stroke-slate-700" />
      {shades.map((shade, i) => {
        const x = 24 + (i % 4) * 69;
        const y = 43 + Math.floor(i / 4) * 50;
        return (
          <g key={i}>
            <rect x={x} y={y} width="65" height="44" rx="5" className="fill-slate-200" />
            <rect x={x + 23.5} y={y + 7} width="18" height="18" rx={i % 3 ? 4 : 9} className={shade} />
            {bar(x + 14, y + 31, 37, "fill-slate-500")}
          </g>
        );
      })}
      <path d="M14 145 H306 V166 A6 6 0 0 1 300 172 H20 A6 6 0 0 1 14 166 Z" className="fill-slate-700" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x={38 + i * 58.5} y="150" width="10" height="9" rx={i % 2 ? 4.5 : 2} className={i ? "fill-slate-400" : "fill-white"} />
          <rect x={33 + i * 58.5} y="163" width="20" height="3" rx="1.5" className={i ? "fill-slate-400" : "fill-white"} />
        </g>
      ))}
    </>
  );
}

/** A web page with sections down the left and charts about payments beside them. */
function paymentsDashboard() {
  return (
    <>
      {frame()}
      {topStrip("fill-slate-300")}
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={24 + i * 8} cy="19" r="2.5" className="fill-slate-500" />
      ))}
      <rect x="54" y="12.5" width="150" height="13" rx="6.5" className="fill-white" />
      {bar(63, 16.5, 64, "fill-slate-400")}
      <path d="M14 30 H84 V172 H20 A6 6 0 0 1 14 166 Z" className="fill-slate-100" />
      {menu(23, 42, [30, 38, 34, 28], 0)}
      {bar(23, 110, 26, "fill-slate-300")}
      {menu(23, 123, [36, 30, 34], -1)}
      {label(96, 47, "Payments")}
      {block(96, 55, 200, 57)}
      <path d="M104 104 L104 90 L132 82 L158 87 L186 74 L214 78 L242 66 L288 62 V104 Z" className="fill-sky-200" />
      <path d="M104 90 L132 82 L158 87 L186 74 L214 78 L242 66 L288 62" fill="none" strokeWidth="2" className="stroke-blue-400" />
      {block(96, 119, 96, 45)}
      {columns(106, 157, [14, 22, 17, 27, 20, 30], 13, 8, ["fill-slate-400"])}
      {block(200, 119, 96, 45)}
      {ring(223, 141.5, 12)}
      {[36, 28, 32].map((width, i) => bar(248, 128 + i * 11, width))}
    </>
  );
}

/** A shop counter: a large screen for the seller, a small one for the customer, and a receipt printer. */
function posTwoScreens() {
  return (
    <>
      <path d="M14 134 H306 V146 H14 Z" className="fill-slate-400" />
      <path d="M22 146 H298 V172 H22 Z" className="fill-slate-300" />
      {label(63, 21, "Seller", "fill-slate-600", 10)}
      <path d="M76 110 H88 L92 134 H72 Z" className="fill-slate-500" />
      <rect x="20" y="28" width="124" height="86" rx="6" className="fill-slate-700" />
      <rect x="25" y="33" width="114" height="76" rx="3" className="fill-white" />
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={30 + (i % 3) * 22} y={39 + Math.floor(i / 3) * 22} width="19" height="19" rx="3" className={i === 4 ? "fill-blue-400" : "fill-slate-300"} />
      ))}
      {[32, 26, 30].map((width, i) => bar(101, 41 + i * 11, width))}
      <rect x="101" y="87" width="32" height="15" rx="3" className="fill-emerald-500" />
      {label(163, 53, "Customer", "fill-slate-600", 10)}
      <path d="M184 112 H194 L198 134 H180 Z" className="fill-slate-500" />
      <rect x="160" y="60" width="58" height="56" rx="6" className="fill-slate-700" />
      <rect x="164" y="64" width="50" height="48" rx="3" className="fill-white" />
      {bar(176, 71, 26, "fill-slate-400")}
      {label(171, 91, "$12.50", "fill-slate-800", 10)}
      <rect x="172" y="98" width="34" height="8" rx="4" className="fill-emerald-500" />
      <path d="M248 74 L252 71 L256 74 L260 71 L264 74 L268 71 L272 74 L276 71 L280 74 V108 H248 Z" strokeWidth="1" className="fill-white stroke-slate-400" />
      {[20, 14, 18].map((width, i) => bar(253, 80 + i * 8, width))}
      <rect x="238" y="104" width="52" height="30" rx="5" className="fill-slate-600" />
      <path d="M244 108 H284" strokeWidth="2" className="stroke-slate-800" />
      <circle cx="281" cy="125" r="2.5" className="fill-emerald-500" />
    </>
  );
}

/** Icons down the left, a search box along the top, and deals in columns by stage. */
function crmIconBarDeals() {
  return (
    <>
      {frame()}
      <path d="M20 8 H38 V172 H20 A6 6 0 0 1 14 166 V14 A6 6 0 0 1 20 8 Z" className="fill-slate-700" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} x="21" y={17 + i * 21} width="10" height="10" rx={i % 2 ? 5 : 2.5} className={i === 2 ? "fill-white" : "fill-slate-400"} />
      ))}
      <path d="M38 8 H300 A6 6 0 0 1 306 14 V32 H38 Z" className="fill-slate-200" />
      <rect x="50" y="13" width="186" height="14" rx="7" className="fill-white" />
      {glass(58, 16, "stroke-slate-500")}
      {bar(71, 17.5, 60, "fill-slate-300")}
      <circle cx="292" cy="20" r="6" className="fill-slate-400" />
      {["New", "Talking", "Won"].map((name, c) => {
        const x = 48 + c * 85;
        return (
          <g key={name}>
            <rect x={x} y="41" width="79" height="123" rx="5" className="fill-slate-200" />
            {label(x + 8, 55, name, "fill-slate-700", 10)}
            {[0, 1, 2].slice(0, 3 - (c % 2)).map((i) => (
              <g key={i}>
                <rect x={x + 6} y={62 + i * 33} width="67" height="28" rx="3" className="fill-white" />
                {bar(x + 12, 68 + i * 33, [40, 50, 34][(i + c) % 3], "fill-slate-500")}
                {bar(x + 12, 79 + i * 33, 24, c === 2 ? "fill-emerald-500" : "fill-slate-300")}
              </g>
            ))}
          </g>
        );
      })}
    </>
  );
}

/** Conversations on the left, the open chat in the middle, and the customer's details on the right. */
function supportInbox() {
  return (
    <>
      {frame()}
      <path d="M20 8 H98 V172 H20 A6 6 0 0 1 14 166 V14 A6 6 0 0 1 20 8 Z" className="fill-slate-100" />
      {label(23, 25, "Inbox")}
      <rect x="14" y="61" width="84" height="28" className="fill-slate-300" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <circle cx="28" cy={47 + i * 28} r="6" className={i === 1 ? "fill-slate-600" : "fill-slate-400"} />
          {bar(40, 40 + i * 28, [32, 40, 28, 36, 30][i], "fill-slate-600")}
          {bar(40, 49 + i * 28, [46, 50, 44, 50, 40][i], i === 1 ? "fill-slate-400" : "fill-slate-300")}
        </g>
      ))}
      {bar(108, 17, 50, "fill-slate-700")}
      <path d="M98 30 H222 M222 8 V172" strokeWidth="1" className="stroke-slate-300" />
      <rect x="108" y="39" width="76" height="27" rx="6" className="fill-slate-200" />
      {[60, 44].map((width, i) => bar(115, 45 + i * 10, width, "fill-slate-400"))}
      <rect x="132" y="73" width="80" height="37" rx="6" className="fill-blue-400" />
      {[64, 56, 38].map((width, i) => bar(140, 79 + i * 10, width, "fill-white"))}
      <rect x="108" y="117" width="58" height="17" rx="6" className="fill-slate-200" />
      {bar(115, 123, 42, "fill-slate-400")}
      <rect x="108" y="143" width="104" height="21" rx="5" strokeWidth="1" className="fill-white stroke-slate-400" />
      {button(174, 146, 34, "Send")}
      {label(233, 25, "Customer", "fill-slate-700", 10)}
      <circle cx="264" cy="50" r="13" className="fill-slate-400" />
      {bar(244, 69, 40, "fill-slate-600")}
      {[44, 58, 36, 52].map((width, i) => (
        <g key={i}>
          {bar(233, 88 + i * 20, 22, "fill-slate-400")}
          {bar(233, 96 + i * 20, width)}
        </g>
      ))}
    </>
  );
}

/** A sidebar of folders, one of them open, and a table of people and their deals. */
function crmSidebarRecords() {
  return (
    <>
      {frame(88)}
      {[40, 46, 34].map((width, i) => {
        const y = [18, 86, 137][i];
        return (
          <g key={i}>
            <path d={`M22 ${y + 1.5} a1.5 1.5 0 0 1 1.5 -1.5 h3.5 l2 2 h5 a1.5 1.5 0 0 1 1.5 1.5 v6 a1.5 1.5 0 0 1 -1.5 1.5 h-10.5 a1.5 1.5 0 0 1 -1.5 -1.5 z`} className="fill-slate-500" />
            {bar(41, y + 3, width, "fill-slate-600")}
          </g>
        );
      })}
      <rect x="30" y="50" width="66" height="14" rx="4" className="fill-white" />
      {[36, 54, 70, 104, 120, 155].map((y, i) => bar(41, y, [34, 42, 28, 38, 30, 40][i], i === 1 ? "fill-slate-700" : "fill-slate-400"))}
      {label(114, 27, "People", "fill-slate-700", 10)}
      {label(196, 27, "Deals", "fill-slate-700", 10)}
      {rules(102, 306, 35, 6, 22.5)}
      {[44, 36, 50, 40, 46, 34].map((width, i) => (
        <g key={i}>
          <circle cx="120" cy={46.5 + i * 22.5} r="6" className="fill-slate-400" />
          {bar(132, 44 + i * 22.5, width, "fill-slate-500")}
          {bar(196, 44 + i * 22.5, [38, 46, 32, 42, 36, 44][i])}
          <rect x="256" y={42 + i * 22.5} width="38" height="9" rx="4.5" className={["fill-blue-400", "fill-amber-400", "fill-emerald-500"][i % 3]} />
        </g>
      ))}
    </>
  );
}

/** A grid button for switching apps, a bar of tabs, and a table of deals. */
function crmTopTabs() {
  return (
    <>
      {frame()}
      {topStrip("fill-slate-700")}
      <rect x="92" y="12.5" width="136" height="13" rx="6.5" className="fill-slate-500" />
      {glass(100, 15, "stroke-slate-200")}
      <circle cx="292" cy="19" r="6" className="fill-slate-400" />
      <path d="M14 30 H306 V54 H14 Z" className="fill-slate-200" />
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={23 + (i % 3) * 5.5} y={35 + Math.floor(i / 3) * 5.5} width="3.5" height="3.5" rx="1" className="fill-slate-700" />
      ))}
      <path d="M48 36 V48" strokeWidth="1" className="stroke-slate-400" />
      <path d="M101 30 H147 V54 H101 Z" className="fill-white" />
      <path d="M101 31 H147" strokeWidth="2" className="stroke-blue-400" />
      {["Home", "Deals", "People", "Reports"].map((name, i) => label([57, 108, 157, 208][i], 46, name, i === 1 ? "fill-slate-800" : "fill-slate-600", 10))}
      {bar(24, 65, 64, "fill-slate-700")}
      {button(260, 60, 36, "New")}
      <rect x="24" y="81" width="272" height="14" rx="2" className="fill-slate-200" />
      {[26, 34, 24, 30].map((width, i) => bar([44, 122, 194, 254][i], 85.5, width, "fill-slate-500"))}
      {rules(24, 296, 113, 3, 18)}
      {[58, 46, 62, 50].map((width, i) => (
        <g key={i}>
          <rect x="29" y={100.5 + i * 18} width="7" height="7" rx="1.5" fill="none" strokeWidth="1" className="stroke-slate-400" />
          {bar(44, 101.5 + i * 18, width, "fill-blue-400")}
          {bar(122, 101.5 + i * 18, [44, 52, 38, 48][i])}
          {bar(194, 101.5 + i * 18, [36, 30, 42, 34][i])}
          {bar(254, 101.5 + i * 18, [30, 36, 26, 32][i], "fill-slate-400")}
        </g>
      ))}
    </>
  );
}

/** A card for one deal: a name, a company and what it is worth. */
function dealCard(x: number, y: number, shade: string) {
  return (
    <g key={y}>
      {block(x, y, 56, 33)}
      {bar(x + 6, y + 6, 36, "fill-slate-600")}
      {bar(x + 6, y + 14, 28)}
      {bar(x + 6, y + 23, 20, "fill-slate-400")}
      <circle cx={x + 47} cy={y + 25.5} r="3.5" className={shade} />
    </g>
  );
}

/** Icons down the left and deal cards under arrows for each stage, one card on its way to the next. */
function dealPipeline() {
  const stages = [["fill-emerald-500", "fill-amber-400", "fill-emerald-500"], ["fill-amber-400", "", "fill-emerald-500"], ["fill-emerald-500"], ["fill-emerald-500", "fill-red-400"]];
  return (
    <>
      {frame(26)}
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx="27" cy={24 + i * 24} r="6" className={i === 1 ? "fill-slate-700" : "fill-slate-400"} />
      ))}
      {bar(50, 17, 60, "fill-slate-700")}
      {button(254, 13, 42, "Deal +")}
      {["Lead", "Call", "Offer", "Close"].map((name, i) => {
        const x = 48 + i * 63;
        return (
          <g key={name}>
            <path d={`M${x} 34 H${x + 55} L${x + 61} 43 L${x + 55} 52 H${x} L${i ? x + 6 : x} 43 Z`} className={i ? "fill-slate-300" : "fill-slate-400"} />
            {label(x + 13, 46.5, name, "fill-slate-800", 10)}
            {stages[i].map((shade, card) => shade && dealCard(x, 59 + card * 37, shade))}
          </g>
        );
      })}
      <rect x="111" y="96" width="56" height="33" rx="4" strokeWidth="1.2" strokeDasharray="3 3" className="fill-slate-100 stroke-slate-400" />
      <g transform="rotate(5 175 121)">{dealCard(147, 104, "fill-blue-400")}</g>
    </>
  );
}

/** A ribbon on top, a report with charts in the middle, and panes for chart types and data fields. */
function reportCanvasPanes() {
  return (
    <>
      <rect x="14" y="8" width="292" height="164" rx="6" className="fill-slate-300" />
      <path d="M20 8 H300 A6 6 0 0 1 306 14 V40 H14 V14 A6 6 0 0 1 20 8 Z" className="fill-slate-100" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <g key={i}>
          <rect x={26 + i * 40 + (i > 2 ? 12 : 0)} y="14" width="14" height="13" rx="3" className={i ? "fill-slate-400" : "fill-slate-600"} />
          {bar(24 + i * 40 + (i > 2 ? 12 : 0), 31, 18)}
        </g>
      ))}
      <path d="M139 14 V35" strokeWidth="1" className="stroke-slate-300" />
      <rect x="21" y="47" width="149" height="118" rx="2" className="fill-white" />
      {bar(30, 55, 54, "fill-slate-600")}
      {columns(31, 112, [20, 32, 26, 40, 34], 11, 7, ["fill-blue-400"])}
      {ring(128, 91, 16)}
      <path d="M30 154 L50 143 L70 148 L92 134 L114 139 L136 127 L160 131" fill="none" strokeWidth="2" className="stroke-emerald-500" />
      <path d="M30 112.5 H86 M30 159 H161" strokeWidth="1" className="stroke-slate-300" />
      <path d="M177 40 H306 V166 A6 6 0 0 1 300 172 H177 Z" className="fill-white" />
      <path d="M241 40 V172" strokeWidth="1" className="stroke-slate-300" />
      {label(185, 55, "Charts", "fill-slate-700", 10)}
      {label(249, 55, "Fields", "fill-slate-700", 10)}
      {Array.from({ length: 12 }, (_, i) => {
        const x = 184 + (i % 3) * 18;
        const y = 64 + Math.floor(i / 3) * 18;
        return (
          <g key={i}>
            <rect x={x} y={y} width="15" height="15" rx="2" className={i ? "fill-slate-200" : "fill-slate-300"} />
            {i % 3 === 0 && columns(x + 3, y + 12, [5, 9, 7], 3.5, 2.5, ["fill-slate-600"])}
            {i % 3 === 1 && <path d={`M${x + 3} ${y + 11} l3 -4 l3 2 l3 -5`} fill="none" strokeWidth="1.3" className="stroke-slate-600" />}
            {i % 3 === 2 && <circle cx={x + 7.5} cy={y + 7.5} r="3.5" fill="none" strokeWidth="2" className="stroke-slate-600" />}
          </g>
        );
      })}
      {[30, 24, 34, 28, 32, 22, 30].map((width, i) => (
        <g key={i}>
          <rect x="249" y={64 + i * 14.5} width="7" height="7" rx="1.5" strokeWidth="1" className={i === 1 || i === 3 ? "fill-slate-600 stroke-slate-600" : "fill-white stroke-slate-400"} />
          {bar(262, 65 + i * 14.5, width, "fill-slate-400")}
        </g>
      ))}
    </>
  );
}

/** A formula bar over a table and a chart, with a bar for adding items and page tabs at the bottom. */
function workbookFormulaBar() {
  return (
    <>
      {frame()}
      {topStrip()}
      {label(24, 23, "fx", "fill-slate-600", 10)}
      <rect x="44" y="12" width="252" height="14" rx="3" className="fill-white" />
      {label(51, 22.5, "Sum(Price)", "fill-slate-700", 9)}
      <rect x="24" y="39" width="138" height="14" className="fill-slate-300" />
      {[0, 1, 2].map((c) => bar(31 + c * 46, 43.5, 26, "fill-slate-600"))}
      <rect x="116" y="53" width="46" height="70" className="fill-sky-200" />
      {[0, 1, 2, 3, 4].flatMap((r) => [0, 1, 2].map((c) => bar(31 + c * 46, 57.5 + r * 14, [30, 22, 26, 18][(r + c * 2) % 4], c === 2 ? "fill-blue-400" : "fill-slate-300")))}
      <path d="M24 39 H162 V123 H24 Z M70 39 V123 M116 39 V123 M24 67 H162 M24 81 H162 M24 95 H162 M24 109 H162" fill="none" strokeWidth="1" className="stroke-slate-300" />
      {block(174, 39, 122, 84)}
      {bar(183, 47, 52, "fill-slate-600")}
      {columns(186, 114, [24, 38, 30, 48, 41, 52], 17, 11, ["fill-slate-400", "fill-blue-400"])}
      <path d="M182 114.5 H288" strokeWidth="1" className="stroke-slate-300" />
      <rect x="82" y="130" width="156" height="18" rx="9" className="fill-slate-700" />
      {label(92, 142.5, "Add", "fill-white", 9)}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={124 + i * 22} y="134.5" width="10" height="9" rx={i % 2 ? 4.5 : 2} className="fill-slate-300" />
      ))}
      <path d="M14 154 H306 V166 A6 6 0 0 1 300 172 H20 A6 6 0 0 1 14 166 Z" className="fill-slate-200" />
      <path d="M24 154 H78 V165 A3 3 0 0 1 75 168 H27 A3 3 0 0 1 24 165 Z" className="fill-white" />
      {label(32, 164.5, "Page 1", "fill-slate-700", 9)}
      {label(90, 164.5, "Page 2", "fill-slate-500", 9)}
    </>
  );
}
