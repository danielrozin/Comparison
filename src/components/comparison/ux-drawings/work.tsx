import { bar, button, frame, label, layerRows, topStrip } from "./parts";

/** Planning, documents, notes and to-do lists. */
export const WORK_DRAWINGS = {
  "gantt-chart": ganttChart,
  "doc-with-page-list": docWithPageList,
  "doc-and-conversation": docAndConversation,
  "document-editor": documentEditor,
  "mail-and-side-panel": mailAndSidePanel,
  "wiki-page-tree": wikiPageTree,
  "notes-and-links": notesAndLinks,
  "lists-and-task-detail": listsAndTaskDetail,
  "projects-and-sections": projectsAndSections,
  "project-tool-cards": projectToolCards,
  "work-and-code-menu": workAndCodeMenu,
};

/** A round checkbox, filled when the task is done. */
function check(x: number, y: number, done = false) {
  return <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" strokeWidth="1.5" className={done ? "fill-slate-500 stroke-slate-500" : "fill-white stroke-slate-400"} />;
}

/** One person's comment: a picture and two lines. */
function comment(x: number, y: number, width: number) {
  return (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={width} height="32" rx="5" className="fill-white stroke-slate-300" strokeWidth="1" />
      <circle cx={x + 11} cy={y + 11} r="5" className="fill-slate-400" />
      {bar(x + 21, y + 8.5, width - 34, "fill-slate-500")}
      {bar(x + 7, y + 21, width - 20)}
    </g>
  );
}

/** A small table: a darker first row, thin lines between the cells. */
function grid(x: number, y: number, columns: number[], rows: number, height = 14) {
  const width = columns.reduce((sum, column) => sum + column, 0);
  const edges = columns.map((_, i) => x + columns.slice(0, i).reduce((sum, column) => sum + column, 0));
  return (
    <>
      <rect x={x} y={y} width={width} height={height} className="fill-slate-200" />
      {Array.from({ length: rows + 1 }, (_, i) => (
        <path key={`r${i}`} d={`M${x} ${y + i * height} H${x + width}`} strokeWidth="1" className="stroke-slate-300" />
      ))}
      {[...edges, x + width].map((edge) => (
        <path key={`c${edge}`} d={`M${edge} ${y} V${y + rows * height}`} strokeWidth="1" className="stroke-slate-300" />
      ))}
      {Array.from({ length: rows }, (_, r) =>
        columns.map((column, c) => bar(edges[c] + 5, y + 4.5 + r * height, column - 12 - ((r + c) % 3) * 5, r ? "fill-slate-300" : "fill-slate-500")),
      )}
    </>
  );
}

/** Tasks in a table on the left; on the right each one is a bar on a calendar, and arrows join tasks that wait for another. */
function ganttChart() {
  const tasks = [
    { name: 62, from: 0, days: 46 },
    { name: 50, from: 46, days: 38 },
    { name: 58, from: 46, days: 60 },
    { name: 44, from: 106, days: 34 },
    { name: 54, from: 118, days: 48 },
  ];
  const x = (from: number) => 124 + from;
  const y = (row: number) => 42 + row * 25;
  return (
    <>
      {frame()}
      {topStrip()}
      {label(22, 23, "Task")}
      {["Mon", "Tue", "Wed", "Thu"].map((day, i) => label(126 + i * 45, 23, day, "fill-slate-600", 10))}
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${118 + i * 47} ${i ? 30 : 8} V172`} strokeWidth="1" className="stroke-slate-300" />
      ))}
      {tasks.map((task, i) => (
        <g key={i}>
          {bar(22, y(i) + 4, task.name, "fill-slate-400")}
          <rect x={x(task.from)} y={y(i)} width={task.days} height="13" rx="3" className={i % 2 ? "fill-slate-400" : "fill-slate-600"} />
        </g>
      ))}
      {[
        [0, 1],
        [0, 2],
        [2, 3],
      ].map(([before, after]) => {
        const startX = x(tasks[before].from + tasks[before].days) - 5;
        const endY = y(after);
        return (
          <g key={`${before}-${after}`}>
            <path d={`M${startX + 9} ${y(before) + 6.5} V${endY - 4}`} fill="none" strokeWidth="1.5" className="stroke-slate-500" />
            <path d={`M${startX + 4} ${y(before) + 6.5} H${startX + 9.7}`} strokeWidth="1.5" className="stroke-slate-500" />
            <path d={`M${startX + 5.5} ${endY - 5} h7 l-3.5 5 z`} className="fill-slate-500" />
          </g>
        );
      })}
    </>
  );
}

/** Pages on the left; the open one has some text and a table with a button in every row. */
function docWithPageList() {
  return (
    <>
      {frame(74)}
      {label(22, 27, "Pages", "fill-slate-600", 10)}
      {layerRows(22, 38, [[0, 40], [0, 34], [8, 30], [8, 34], [0, 38]])}
      {bar(106, 22, 92, "fill-slate-600")}
      {[176, 160].map((width, i) => bar(106, 38 + i * 11, width))}
      {grid(106, 68, [70, 56, 54], 5, 18)}
      {[1, 2, 3, 4].map((row) => (
        <g key={row}>
          <rect x="234" y={69 + row * 18} width="50" height="16" className="fill-white" />
          {button(238, 69.5 + row * 18, 42, "Done")}
        </g>
      ))}
    </>
  );
}

/** A document with a small spreadsheet in it, and what people say about it beside the text. */
function docAndConversation() {
  return (
    <>
      {frame()}
      <path d="M212 8 H300 A6 6 0 0 1 306 14 V166 A6 6 0 0 1 300 172 H212 Z" className="fill-slate-100" />
      {bar(28, 22, 88, "fill-slate-600")}
      {[166, 152, 160].map((width, i) => bar(28, 38 + i * 11, width))}
      {grid(28, 78, [46, 40, 40, 40], 4)}
      {[158, 120].map((width, i) => bar(28, 146 + i * 11, width))}
      {label(221, 26, "Comments", "fill-slate-600", 10)}
      {[34, 72, 110].map((y) => comment(220, y, 78))}
    </>
  );
}

/** A white page under a row of buttons for the text, with a comment beside one paragraph. */
function documentEditor() {
  return (
    <>
      <rect x="14" y="8" width="292" height="164" rx="6" className="fill-slate-200" />
      <path d="M20 8 H300 A6 6 0 0 1 306 14 V32 H14 V14 A6 6 0 0 1 20 8 Z" className="fill-white" />
      {bar(24, 17.5, 40, "fill-slate-500")}
      <text x="80" y="24.5" fontSize="11" fontWeight="800" className="fill-slate-700">
        B
      </text>
      <text x="96" y="24.5" fontSize="11" fontStyle="italic" fontWeight="600" className="fill-slate-700">
        I
      </text>
      <text x="108" y="23.5" fontSize="11" fontWeight="600" textDecoration="underline" className="fill-slate-700">
        U
      </text>
      {[136, 158, 180].map((x, i) => (
        <g key={x}>
          {[12, i === 1 ? 8 : 12, 9].map((width, line) => (
            <rect key={line} x={x + (i === 1 ? (12 - width) / 2 : i === 2 ? 12 - width : 0)} y={15 + line * 4.5} width={width} height="2" className="fill-slate-600" />
          ))}
        </g>
      ))}
      <rect x="58" y="42" width="156" height="130" className="fill-white" />
      {bar(76, 56, 78, "fill-slate-600")}
      {[118, 110, 72].map((width, i) => bar(76, 72 + i * 11, width))}
      <rect x="73" y="110" width="126" height="21" rx="2" className="fill-slate-200" />
      {[118, 92].map((width, i) => bar(76, 113 + i * 11, width, "fill-slate-400"))}
      {[116, 104, 60].map((width, i) => bar(76, 140 + i * 11, width))}
      {comment(222, 104, 76)}
    </>
  );
}

/** An inbox, with a small calendar open beside it and a strip of buttons for the other apps at the edge. */
function mailAndSidePanel() {
  return (
    <>
      {frame()}
      {label(24, 26, "Inbox")}
      {[0, 1, 2, 3, 4, 5].map((row) => (
        <g key={row}>
          <path d={`M14 ${34 + row * 23} H202`} strokeWidth="1" className="stroke-slate-200" />
          <circle cx="29" cy={45.5 + row * 23} r="5.5" className={row % 3 ? "fill-slate-300" : "fill-slate-400"} />
          {bar(42, 43 + row * 23, 38 - (row % 3) * 6, row < 2 ? "fill-slate-600" : "fill-slate-400")}
          {bar(88, 43 + row * 23, 100 - (row % 4) * 13)}
        </g>
      ))}
      <rect x="202" y="8" width="82" height="164" className="fill-slate-100" />
      {label(210, 26, "Calendar", "fill-slate-700", 10)}
      {[0, 1, 2, 3, 4].map((hour) => (
        <path key={hour} d={`M210 ${42 + hour * 27} H277`} strokeWidth="1" className="stroke-slate-300" />
      ))}
      <rect x="216" y="47" width="58" height="22" rx="3" className="fill-slate-400" />
      <rect x="216" y="100" width="58" height="34" rx="3" className="fill-slate-500" />
      {bar(222, 55, 34, "fill-white")}
      {bar(222, 109, 40, "fill-white")}
      <path d="M284 8 H300 A6 6 0 0 1 306 14 V166 A6 6 0 0 1 300 172 H284 Z" className="fill-slate-200" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x="290" y={20 + i * 20} width="10" height="10" rx={i % 2 ? 5 : 2} className={i ? "fill-slate-400" : "fill-slate-700"} />
      ))}
    </>
  );
}

/** Spaces with pages inside pages on the left, and one page with a comment under it on the right. */
function wikiPageTree() {
  return (
    <>
      {frame(98)}
      {label(22, 26, "Spaces", "fill-slate-600", 10)}
      {layerRows(22, 36, [[0, 46], [9, 48], [18, 40], [18, 46], [9, 42], [0, 52], [9, 38]])}
      <rect x="19" y="62.5" width="87" height="13" rx="3" className="fill-slate-300" />
      {layerRows(40, 65.5, [[0, 40]])}
      {bar(130, 22, 104, "fill-slate-600")}
      <circle cx="134.5" cy="39.5" r="4.5" className="fill-slate-400" />
      {bar(144, 37, 46)}
      {[154, 160, 142, 156, 88].map((width, i) => bar(130, 56 + i * 11, width))}
      {label(130, 126, "Comments", "fill-slate-600", 10)}
      {comment(130, 133, 164)}
    </>
  );
}

/** Files on the left, a note with two links in the middle, and the notes drawn as dots joined by lines on the right. */
function notesAndLinks() {
  const dots: [x: number, y: number, r: number][] = [
    [258, 88, 8],
    [234, 58, 5],
    [284, 62, 5],
    [280, 112, 5],
    [240, 122, 5],
    [226, 94, 4],
    [262, 144, 4],
  ];
  const lines: [from: number, to: number][] = [
    [0, 1],
    [0, 2],
    [0, 3],
    [0, 4],
    [4, 5],
    [4, 6],
  ];
  return (
    <>
      {frame(70)}
      {label(22, 27, "Notes", "fill-slate-600", 10)}
      {layerRows(22, 38, [[0, 36], [8, 32], [8, 28], [0, 38], [0, 30], [8, 34]])}
      {bar(98, 22, 62, "fill-slate-600")}
      {[98, 86, 94].map((width, i) => bar(98, 40 + i * 12, width))}
      {bar(98, 82, 34)}
      {bar(136, 82, 48, "fill-slate-600")}
      <path d="M136 90 H184" strokeWidth="1.5" className="stroke-slate-600" />
      {[92, 100].map((width, i) => bar(98, 98 + i * 12, width))}
      {bar(98, 126, 40, "fill-slate-600")}
      <path d="M98 134 H138" strokeWidth="1.5" className="stroke-slate-600" />
      {bar(142, 126, 46)}
      {bar(98, 142, 70)}
      <path d="M210 8 H300 A6 6 0 0 1 306 14 V166 A6 6 0 0 1 300 172 H210 Z" className="fill-slate-100" />
      {label(219, 27, "Links", "fill-slate-600", 10)}
      {lines.map(([from, to]) => (
        <path key={`${from}-${to}`} d={`M${dots[from][0]} ${dots[from][1]} L${dots[to][0]} ${dots[to][1]}`} strokeWidth="1.5" className="stroke-slate-400" />
      ))}
      {dots.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} className={i ? "fill-slate-500" : "fill-slate-700"} />
      ))}
    </>
  );
}

/** My Day and other lists on the left, tasks in the middle, and the steps of the chosen task on the right. */
function listsAndTaskDetail() {
  return (
    <>
      {frame(76)}
      <rect x="19" y="16" width="66" height="17" rx="4" className="fill-white" />
      {label(26, 28, "My Day", "fill-slate-700", 10)}
      {layerRows(26, 43, [[0, 40], [0, 34]])}
      <path d="M22 78 H82" strokeWidth="1" className="stroke-slate-400" />
      {layerRows(26, 88, [[0, 36], [0, 42], [0, 30]])}
      {label(100, 28, "My Day")}
      {[0, 1, 2, 3, 4].map((row) => (
        <g key={row}>
          <rect x="98" y={38 + row * 25} width="104" height="20" rx="4" className={row === 1 ? "fill-slate-300" : "fill-slate-100"} />
          {check(108, 48 + row * 25, row === 4)}
          {bar(119, 45.5 + row * 25, 68 - (row % 3) * 13, row === 1 ? "fill-slate-600" : "fill-slate-400")}
        </g>
      ))}
      <path d="M212 8 H300 A6 6 0 0 1 306 14 V166 A6 6 0 0 1 300 172 H212 Z" className="fill-slate-100" />
      {bar(222, 21, 62, "fill-slate-600")}
      {label(222, 50, "Steps", "fill-slate-600", 10)}
      {[0, 1, 2].map((row) => (
        <g key={row}>
          {check(227, 63 + row * 18, row === 0)}
          {bar(238, 60.5 + row * 18, 52 - row * 8)}
        </g>
      ))}
      <rect x="221" y="118" width="76" height="17" rx="4" className="fill-white" />
      {label(228, 130, "Due date", "fill-slate-600", 9)}
      <rect x="221" y="140" width="76" height="17" rx="4" className="fill-white" />
      {label(228, 152, "Reminder", "fill-slate-600", 9)}
    </>
  );
}

/** Today, what's coming and your projects on the left; one project's tasks under two headings, some flagged, on the right. */
function projectsAndSections() {
  const flag = (x: number, y: number, shade: string) => <path d={`M${x} ${y} h9 l-2.5 3.5 l2.5 3.5 h-7.5 v5 h-1.5 z`} className={shade} />;
  const groups = [
    { title: "This week", y: 44, rows: [96, 118, 84], flags: ["fill-red-400", "", "fill-amber-400"] },
    { title: "Later", y: 116, rows: [108, 90], flags: ["fill-blue-400", ""] },
  ];
  return (
    <>
      {frame(82)}
      {["Inbox", "Today", "Upcoming"].map((text, i) => label(24, 28 + i * 17, text, i === 1 ? "fill-slate-800" : "fill-slate-600", 10))}
      {label(24, 90, "Projects", "fill-slate-500", 9)}
      {layerRows(24, 99, [[0, 42], [0, 36], [0, 46], [0, 30]])}
      {bar(114, 21, 70, "fill-slate-600")}
      {groups.map((group) => (
        <g key={group.title}>
          {label(114, group.y + 4, group.title, "fill-slate-700", 10)}
          {group.rows.map((width, i) => (
            <g key={i}>
              {check(119, group.y + 17 + i * 18)}
              {bar(131, group.y + 14.5 + i * 18, width)}
              {group.flags[i] && flag(278, group.y + 11 + i * 18, group.flags[i])}
            </g>
          ))}
        </g>
      ))}
    </>
  );
}

/** One project's page: its name, and a card for each tool that was added to it. */
function projectToolCards() {
  const cards = ["Messages", "To-dos", "Files", "Calendar", "Chat", "Card table"];
  return (
    <>
      <rect x="14" y="8" width="292" height="164" rx="6" className="fill-slate-200" />
      <rect x="112" y="18" width="96" height="7" rx="3.5" className="fill-slate-700" />
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={142 + i * 12} cy="35" r="4.5" className={i % 2 ? "fill-slate-400" : "fill-slate-500"} />
      ))}
      {cards.map((title, i) => {
        const x = 24 + (i % 3) * 92;
        const y = 48 + Math.floor(i / 3) * 60;
        return (
          <g key={title}>
            <rect x={x} y={y} width="88" height="54" rx="5" className="fill-white" />
            {label(x + 8, y + 15, title, "fill-slate-700", 10)}
            {title === "To-dos" && [0, 1].map((row) => <g key={row}>{check(x + 13, y + 27 + row * 14, row === 0)}{bar(x + 23, y + 24.5 + row * 14, 50 - row * 12)}</g>)}
            {title === "Card table" &&
              [0, 1, 2].map((column) => <rect key={column} x={x + 8 + column * 25} y={y + 22} width="21" height={column === 1 ? 24 : 16} rx="2" className="fill-slate-300" />)}
            {title === "Calendar" &&
              Array.from({ length: 10 }, (_, day) => (
                <rect key={day} x={x + 8 + (day % 5) * 15} y={y + 22 + Math.floor(day / 5) * 13} width="11" height="9" rx="1.5" className={day === 3 || day === 7 ? "fill-slate-500" : "fill-slate-200"} />
              ))}
            {title === "Files" &&
              [0, 1, 2].map((file) => <rect key={file} x={x + 8 + file * 24} y={y + 22} width="18" height="23" rx="2" className={file === 1 ? "fill-slate-400" : "fill-slate-300"} />)}
            {(title === "Messages" || title === "Chat") &&
              [0, 1].map((row) => (
                <g key={row}>
                  <circle cx={x + 13} cy={y + 27 + row * 14} r="4.5" className="fill-slate-400" />
                  {bar(x + 23, y + 24.5 + row * 14, (title === "Chat" ? 38 : 52) - row * 9)}
                </g>
              ))}
          </g>
        );
      })}
    </>
  );
}

/** A menu with a section for each job, from planning to code and builds, and the list of work items it opened. */
function workAndCodeMenu() {
  const sections = ["Boards", "Repos", "Pipelines", "Test Plans", "Artifacts"];
  return (
    <>
      {frame(92)}
      <rect x="18" y="22" width="84" height="19" rx="4" className="fill-white" />
      {sections.map((section, i) => (
        <g key={section}>
          <rect x="24" y={27 + i * 25} width="9" height="9" rx={i % 2 ? 4.5 : 2} className={i ? "fill-slate-400" : "fill-slate-700"} />
          {label(39, 35.5 + i * 25, section, i ? "fill-slate-600" : "fill-slate-800", 10)}
        </g>
      ))}
      {label(120, 30, "Work items")}
      {button(250, 18, 46, "New")}
      {[0, 1, 2, 3, 4, 5].map((row) => (
        <g key={row}>
          <path d={`M118 ${43 + row * 20} H296`} strokeWidth="1" className="stroke-slate-200" />
          <rect x="121" y={48.5 + row * 20} width="4" height="10" rx="1" className={row % 3 ? "fill-slate-400" : "fill-slate-600"} />
          {bar(132, 51 + row * 20, 92 - (row % 4) * 14)}
          <circle cx="246" cy={53.5 + row * 20} r="4.5" className="fill-slate-400" />
          <rect x="262" y={49 + row * 20} width="32" height="9" rx="4.5" className={row < 2 ? "fill-slate-500" : "fill-slate-300"} />
        </g>
      ))}
    </>
  );
}
