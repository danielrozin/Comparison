import { bar, button, frame, label, topStrip } from "./parts";

/** Mail programs, file storage and office apps. */
export const MAIL_AND_FILE_DRAWINGS = {
  "mail-list": mailList,
  "mail-three-panes": mailThreePanes,
  "mail-folders-and-labels": mailFoldersAndLabels,
  "mail-apps-and-tabs": mailAppsAndTabs,
  "app-launcher": appLauncher,
  "folder-and-phone": folderAndPhone,
  "folder-with-cloud-icons": folderWithCloudIcons,
  "virtual-drive": virtualDrive,
  "file-list": fileList,
  "document-ribbon": documentRibbon,
};

/** A search box with a magnifying glass. */
function searchBox(x: number, y: number, width: number) {
  return (
    <>
      <rect x={x} y={y} width={width} height="16" rx="8" className="fill-slate-200" />
      <circle cx={x + 11} cy={y + 7.5} r="3" fill="none" strokeWidth="1.3" className="stroke-slate-500" />
      <path d={`M${x + 13} ${y + 9.5} l3 3`} strokeWidth="1.3" className="stroke-slate-500" />
      {bar(x + 21, y + 5.5, Math.min(60, width - 34), "fill-slate-400")}
    </>
  );
}

/** Folder names down the side, the first one open. */
function folders(x: number, y: number, names: number[], step = 16) {
  return names.map((width, i) => (
    <g key={i}>
      <rect x={x} y={y + i * step} width="8" height="7" rx="1.5" className={i ? "fill-slate-400" : "fill-slate-700"} />
      {bar(x + 13, y + 1 + i * step, width, i ? "fill-slate-400" : "fill-slate-700")}
    </g>
  ));
}

/** A small folder. */
function folder(x: number, y: number, shade = "fill-slate-500") {
  return <path key={`${x}-${y}`} d={`M${x} ${y + 1.5} a1.5 1.5 0 0 1 1.5 -1.5 h3.5 l2 2 h5 a1.5 1.5 0 0 1 1.5 1.5 v6 a1.5 1.5 0 0 1 -1.5 1.5 h-10.5 a1.5 1.5 0 0 1 -1.5 -1.5 z`} className={shade} />;
}

/** A small cloud. */
function cloud(x: number, y: number, shade = "fill-slate-400") {
  return (
    <g key={`${x}-${y}`} className={shade}>
      <circle cx={x + 4} cy={y + 6} r="3" />
      <circle cx={x + 8} cy={y + 4} r="4" />
      <circle cx={x + 12} cy={y + 6} r="3" />
      <rect x={x + 4} y={y + 5} width="8" height="4" />
    </g>
  );
}

/** A check mark in a circle. */
function checked(x: number, y: number) {
  return (
    <g key={`${x}-${y}`}>
      <circle cx={x} cy={y} r="5" className="fill-emerald-500" />
      <path d={`M${x - 2.3} ${y} l1.8 1.8 l3 -3.4`} fill="none" strokeWidth="1.3" className="stroke-white" />
    </g>
  );
}

/** A narrow menu, a search box, and one wide list of messages. */
function mailList() {
  const rows = [118, 92, 128, 104, 84, 122, 96];
  return (
    <>
      {frame(66)}
      {button(21, 16, 52, "New")}
      {folders(22, 43, [26, 22, 30, 20])}
      {searchBox(92, 15, 150)}
      {rows.map((width, i) => (
        <g key={i}>
          <path d={`M80 ${40 + i * 18.5} H306`} strokeWidth="1" className="stroke-slate-200" />
          <rect x="90" y={46 + i * 18.5} width="7" height="7" rx="1.5" fill="none" strokeWidth="1" className="stroke-slate-400" />
          {bar(104, 47 + i * 18.5, 34, i < 2 ? "fill-slate-700" : "fill-slate-400")}
          {bar(146, 47 + i * 18.5, width, i < 2 ? "fill-slate-500" : "fill-slate-300")}
          {bar(282, 47 + i * 18.5, 16, "fill-slate-400")}
        </g>
      ))}
    </>
  );
}

/** One message in a list: who, about what, and the first words. */
function messageCard(x: number, y: number, width: number, open = false) {
  return (
    <g key={y}>
      {open && <rect x={x} y={y - 6} width={width} height="28" className="fill-slate-200" />}
      {bar(x + 8, y - 1, width * 0.42, "fill-slate-600")}
      {bar(x + 8, y + 9, width * 0.7, "fill-slate-400")}
      <path d={`M${x} ${y + 22} H${x + width}`} strokeWidth="1" className="stroke-slate-200" />
    </g>
  );
}

/** Folders, the list of messages and the open message, side by side. */
function mailThreePanes() {
  return (
    <>
      {frame(62)}
      {button(20, 16, 50, "New")}
      {folders(21, 43, [26, 20, 28, 18, 24])}
      {[0, 1, 2, 3, 4].map((i) => messageCard(76, 22 + i * 28, 84, i === 1))}
      <path d="M160 8 V172" strokeWidth="1" className="stroke-slate-300" />
      {bar(172, 20, 84, "fill-slate-700")}
      <circle cx="179" cy="42" r="7" className="fill-slate-400" />
      {bar(191, 36, 44, "fill-slate-500")}
      {bar(191, 45, 30)}
      {[118, 108, 122, 96, 114, 60].map((width, i) => bar(172, 62 + i * 12, width))}
      {button(172, 146, 40, "Reply")}
    </>
  );
}

/** Folders and coloured labels on the left; the open message has a padlock. */
function mailFoldersAndLabels() {
  return (
    <>
      {frame(84)}
      {label(22, 27, "Folders", "fill-slate-600", 10)}
      {[42, 34, 46].map((width, i) => (
        <g key={i}>
          {folder(23, 34 + i * 16)}
          {bar(41, 37 + i * 16, width, "fill-slate-500")}
        </g>
      ))}
      {label(22, 102, "Labels", "fill-slate-600", 10)}
      {["fill-red-400", "fill-blue-400", "fill-amber-400"].map((shade, i) => (
        <g key={shade}>
          <circle cx="28" cy={114.5 + i * 16} r="4" className={shade} />
          {bar(41, 112 + i * 16, [38, 46, 32][i], "fill-slate-500")}
        </g>
      ))}
      {bar(114, 22, 104, "fill-slate-700")}
      <circle cx="122" cy="46" r="8" className="fill-slate-400" />
      {/* The padlock beside the sender */}
      <path d="M139 43 v-3 a3.5 3.5 0 0 1 7 0 v3" fill="none" strokeWidth="1.6" className="stroke-emerald-500" />
      <rect x="137" y="43" width="11" height="9" rx="2" className="fill-emerald-500" />
      {bar(154, 43, 62, "fill-slate-500")}
      <rect x="252" y="40" width="38" height="12" rx="6" className="fill-blue-400" />
      {[172, 158, 176, 140, 166, 96].map((width, i) => bar(114, 68 + i * 13, width))}
      {button(114, 149, 40, "Reply")}
    </>
  );
}

/** App icons on the far left, folders beside them, and tabs above the messages. */
function mailAppsAndTabs() {
  return (
    <>
      {frame()}
      <path d="M20 8 H38 V172 H20 A6 6 0 0 1 14 166 V14 A6 6 0 0 1 20 8 Z" className="fill-slate-700" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="20" y={18 + i * 21} width="12" height="12" rx={i % 2 ? 6 : 3} className={i ? "fill-slate-400" : "fill-white"} />
      ))}
      <rect x="38" y="8" width="62" height="164" className="fill-slate-100" />
      {button(45, 16, 48, "New")}
      {folders(46, 43, [26, 20, 28, 18])}
      <path d="M100 8 H300 A6 6 0 0 1 306 14 V30 H100 Z" className="fill-slate-300" />
      <path d="M106 30 V18 A4 4 0 0 1 110 14 H158 A4 4 0 0 1 162 18 V30 Z" className="fill-white" />
      {bar(115, 20, 34, "fill-slate-600")}
      {bar(173, 20, 34, "fill-slate-500")}
      {bar(227, 20, 34, "fill-slate-500")}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <circle cx="116" cy={45 + i * 26} r="6" className="fill-slate-400" />
          {bar(130, 38 + i * 26, 46, i ? "fill-slate-400" : "fill-slate-700")}
          {bar(130, 48 + i * 26, [142, 118, 150, 126, 108][i])}
          <path d={`M100 ${58 + i * 26} H306`} strokeWidth="1" className="stroke-slate-200" />
        </g>
      ))}
    </>
  );
}

/** A menu of app buttons, open over a page of recent files. */
function appLauncher() {
  return (
    <>
      {frame()}
      {topStrip("fill-slate-700")}
      {[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => <circle key={`${r}-${c}`} cx={23 + c * 4.5} cy={14.5 + r * 4.5} r="1.5" className="fill-white" />))}
      <rect x="104" y="12" width="120" height="13" rx="6.5" className="fill-slate-500" />
      {label(146, 48, "Recent files", "fill-slate-700", 10)}
      {[88, 70, 96, 78, 62].map((width, i) => (
        <g key={i}>
          <rect x="146" y={58 + i * 21} width="10" height="13" rx="2" className="fill-slate-400" />
          {bar(164, 62 + i * 21, width)}
          <path d={`M146 ${75 + i * 21} H294`} strokeWidth="1" className="stroke-slate-200" />
        </g>
      ))}
      <rect x="20" y="34" width="112" height="130" rx="6" strokeWidth="1" className="fill-slate-100 stroke-slate-300" />
      {label(30, 50, "Apps", "fill-slate-700", 10)}
      {Array.from({ length: 9 }, (_, i) => {
        const x = 32 + (i % 3) * 33;
        const y = 58 + Math.floor(i / 3) * 34;
        return (
          <g key={i}>
            <rect x={x} y={y} width="21" height="19" rx="5" className={["fill-slate-600", "fill-slate-400", "fill-slate-500", "fill-slate-400"][i % 4]} />
            {bar(x + 1, y + 23, 19)}
          </g>
        );
      })}
    </>
  );
}

/** A folder on a computer, and the same files on a phone beside it. */
function folderAndPhone() {
  const files = [58, 44, 66, 50];
  return (
    <>
      <rect x="14" y="16" width="190" height="142" rx="6" className="fill-white" />
      <path d="M20 16 H198 A6 6 0 0 1 204 22 V36 H14 V22 A6 6 0 0 1 20 16 Z" className="fill-slate-300" />
      {folder(23, 21, "fill-slate-600")}
      {bar(43, 24, 50, "fill-slate-600")}
      {files.map((width, i) => (
        <g key={i}>
          {i === 0 ? folder(29, 48) : <rect x="30" y={46 + i * 27} width="11" height="14" rx="2" className="fill-slate-400" />}
          {bar(52, 51 + i * 27, width, "fill-slate-500")}
          {checked(184, 53.5 + i * 27)}
          <path d={`M24 ${66 + i * 27} H194`} strokeWidth="1" className="stroke-slate-200" />
        </g>
      ))}
      <rect x="222" y="16" width="78" height="142" rx="11" className="fill-slate-700" />
      <rect x="226" y="20" width="70" height="134" rx="8" className="fill-white" />
      {bar(234, 29, 34, "fill-slate-600")}
      {files.map((width, i) => (
        <g key={i}>
          {i === 0 ? folder(232, 47) : <rect x="234" y={45 + i * 24} width="10" height="13" rx="2" className="fill-slate-400" />}
          {bar(251, 50 + i * 24, width * 0.6, "fill-slate-500")}
        </g>
      ))}
    </>
  );
}

/** A file window: places on the left and files on the right. */
function fileWindow(places: number[]) {
  return (
    <>
      {frame()}
      {topStrip()}
      {bar(24, 16.5, 60, "fill-slate-500")}
      <path d="M14 30 H102 V172 H20 A6 6 0 0 1 14 166 Z" className="fill-slate-100" />
      {folders(23, 42, places)}
    </>
  );
}

/** Files in a folder: some are only online, marked with a cloud, and some are on the computer, marked with a check. */
function folderWithCloudIcons() {
  return (
    <>
      {fileWindow([40, 32, 46, 36])}
      {label(114, 47, "Name", "fill-slate-600", 10)}
      {label(246, 47, "Status", "fill-slate-600", 10)}
      {[74, 60, 86, 68, 78].map((width, i) => (
        <g key={i}>
          <path d={`M102 ${53 + i * 23} H306`} strokeWidth="1" className="stroke-slate-200" />
          {i < 2 ? folder(112, 59 + i * 23) : <rect x="114" y={58 + i * 23} width="11" height="13" rx="2" className="fill-slate-400" />}
          {bar(136, 62 + i * 23, width, "fill-slate-400")}
          {i === 1 || i === 3 ? checked(262, 64.5 + i * 23) : cloud(254, 60 + i * 23, "fill-blue-400")}
        </g>
      ))}
    </>
  );
}

/** The list on the left has one more drive, marked with a cloud, and it is open. */
function virtualDrive() {
  return (
    <>
      {fileWindow([40, 32, 46])}
      {label(23, 104, "Drives", "fill-slate-600", 10)}
      <rect x="23" y="112" width="13" height="8" rx="2" className="fill-slate-400" />
      {bar(42, 113.5, 38, "fill-slate-400")}
      <rect x="18" y="125" width="80" height="18" rx="4" className="fill-slate-300" />
      {cloud(21, 129, "fill-blue-400")}
      {bar(42, 131.5, 44, "fill-slate-700")}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 122 + (i % 3) * 62;
        const y = 46 + Math.floor(i / 3) * 60;
        return (
          <g key={i}>
            <path d={`M${x} ${y + 4} a3 3 0 0 1 3 -3 h11 l4 5 h17 a3 3 0 0 1 3 3 v19 a3 3 0 0 1 -3 3 h-32 a3 3 0 0 1 -3 -3 z`} className="fill-slate-400" />
            {bar(x + 3, y + 37, 32, "fill-slate-500")}
          </g>
        );
      })}
    </>
  );
}

/** Files in a web page: a short menu, a search box and one list. */
function fileList() {
  return (
    <>
      {frame()}
      {topStrip("fill-slate-700")}
      <circle cx="26" cy="19" r="5" className="fill-white" />
      <rect x="92" y="12" width="136" height="14" rx="7" className="fill-slate-500" />
      {bar(102, 16.5, 50, "fill-slate-300")}
      <circle cx="292" cy="19" r="6" className="fill-slate-400" />
      <path d="M14 30 H76 V172 H20 A6 6 0 0 1 14 166 Z" className="fill-slate-100" />
      {folders(22, 43, [32, 26, 34, 22], 18)}
      {button(88, 38, 40, "New")}
      {button(134, 38, 46, "Upload")}
      {[84, 66, 96, 72, 88].map((width, i) => (
        <g key={i}>
          {i < 3 ? folder(90, 66 + i * 20) : <rect x="92" y={64 + i * 20} width="11" height="13" rx="2" className="fill-slate-400" />}
          {bar(114, 69 + i * 20, width, "fill-slate-500")}
          {bar(226, 69 + i * 20, 22)}
          {bar(264, 69 + i * 20, 28)}
          <path d={`M88 ${80 + i * 20} H298`} strokeWidth="1" className="stroke-slate-200" />
        </g>
      ))}
    </>
  );
}

/** Tabs, then a wide strip of buttons in groups, then the page. */
function documentRibbon() {
  return (
    <>
      <rect x="14" y="8" width="292" height="164" rx="6" className="fill-slate-300" />
      {topStrip("fill-slate-700")}
      {["File", "Home", "Insert", "Layout", "Review"].map((name, i) => (
        <g key={name}>
          {i === 1 && <rect x="54" y="13" width="38" height="17" rx="3" className="fill-slate-100" />}
          {label([26, 60, 100, 140, 186][i], 25, name, i === 1 ? "fill-slate-800" : "fill-slate-200", 10)}
        </g>
      ))}
      <rect x="14" y="30" width="292" height="36" className="fill-slate-100" />
      {[78, 158, 228].map((x) => (
        <path key={x} d={`M${x} 35 V61`} strokeWidth="1" className="stroke-slate-300" />
      ))}
      <rect x="24" y="36" width="18" height="22" rx="3" className="fill-slate-500" />
      {[0, 1].map((i) => bar(48, 39 + i * 11, 22, "fill-slate-400"))}
      <rect x="86" y="36" width="64" height="9" rx="2" className="fill-white" />
      {["B", "I", "U"].map((letter, i) => label(88 + i * 14, 58.5, letter, "fill-slate-700", 10))}
      {[0, 1].map((i) => (
        <rect key={i} x={132 + i * 10} y="50" width="7" height="8" rx="1.5" className={i ? "fill-amber-400" : "fill-red-400"} />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          {[12, 8, 12].map((width, row) => (
            <path key={row} d={`M${168 + i * 19} ${39 + row * 4} h${width}`} strokeWidth="1.5" className="stroke-slate-500" />
          ))}
          {bar(168 + i * 19, 53, 12, "fill-slate-400")}
        </g>
      ))}
      {[0, 1, 2].map((i) => (
        <rect key={i} x={236 + i * 22} y="36" width="18" height="22" rx="3" className="fill-slate-300" />
      ))}
      <path d="M82 76 H238 V172 H82 Z" className="fill-white" />
      {bar(98, 90, 76, "fill-slate-700")}
      {[122, 112, 124, 98, 118].map((width, i) => bar(98, 106 + i * 12, width))}
    </>
  );
}
