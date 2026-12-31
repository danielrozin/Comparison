import { bar, button, frame, label, layerRows, topStrip } from "./parts";

/** AI assistants, picture and voice makers, and coding helpers. */
export const AI_DRAWINGS = {
  "assistant-chat-list": assistantChatList,
  "assistant-sources-panel": assistantSourcesPanel,
  "assistant-home-modes": assistantHomeModes,
  "assistant-chat-and-document": assistantChatAndDocument,
  "answer-with-citations": answerWithCitations,
  "prompt-and-image-feed": promptAndImageFeed,
  "voice-text-box": voiceTextBox,
  "voice-script-timeline": voiceScriptTimeline,
  "agents-window": agentsWindow,
  "editor-and-chat": editorAndChat,
  "terminal-agent": terminalAgent,
  "ide-tool-windows": ideToolWindows,
  "chat-and-picture": chatAndPicture,
};

/** A question on the right in a bubble, and the answer under it as lines of text. */
function exchange(x: number, y: number, width: number, lines: number[]) {
  return (
    <>
      <rect x={x + width * 0.4} y={y} width={width * 0.6} height="18" rx="7" className="fill-slate-200" />
      {bar(x + width * 0.4 + 9, y + 6.5, width * 0.6 - 26, "fill-slate-500")}
      {lines.map((share, i) => bar(x, y + 29 + i * 11, width * share))}
    </>
  );
}

/** A box to type in, with a round send button. */
function askBox(x: number, y: number, width: number, height = 20) {
  return (
    <>
      <rect x={x} y={y} width={width} height={height} rx="8" strokeWidth="1" className="fill-white stroke-slate-400" />
      <circle cx={x + width - 11} cy={y + height - 10} r="6" className="fill-slate-700" />
    </>
  );
}

/** Lines of code, some indented. */
function code(x: number, y: number, rows: [indent: number, width: number, shade?: string][], step = 11) {
  return rows.map(([indent, width, shade], i) => (
    <g key={i}>
      <text x={x} y={y + 5 + i * step} fontSize="7" className="fill-slate-400">
        {i + 1}
      </text>
      {bar(x + 14 + indent, y + i * step, width, shade ?? (i % 3 ? "fill-slate-400" : "fill-slate-500"))}
    </g>
  ));
}

/** Projects and earlier chats on the left, one conversation on the right. */
function assistantChatList() {
  return (
    <>
      {frame(86)}
      {button(22, 16, 62, "New chat")}
      {label(22, 50, "Projects", "fill-slate-600", 10)}
      {layerRows(22, 58, [[0, 38], [0, 30]])}
      {label(22, 100, "Recent", "fill-slate-600", 10)}
      {[54, 44, 58, 38].map((width, i) => bar(22, 109 + i * 14, width))}
      {exchange(116, 22, 174, [0.92, 0.8, 0.88, 0.5])}
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={119 + i * 13} cy="103" r="3.5" className="fill-slate-300" />
      ))}
      {askBox(116, 142, 174)}
    </>
  );
}

/** An answer in the middle, a text box below it and a panel of source links on the right. */
function assistantSourcesPanel() {
  return (
    <>
      {frame(24)}
      {[0, 1, 2].map((i) => (
        <rect key={i} x="21" y={18 + i * 18} width="10" height="10" rx={i ? 5 : 2} className={i ? "fill-slate-400" : "fill-slate-700"} />
      ))}
      {exchange(52, 20, 142, [0.95, 0.82, 0.9, 0.6, 0.86, 0.4])}
      {askBox(48, 142, 150)}
      <path d="M210 8 H300 A6 6 0 0 1 306 14 V166 A6 6 0 0 1 300 172 H210 Z" className="fill-slate-100" />
      {label(220, 27, "Sources")}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="220" y={36 + i * 33} width="76" height="27" rx="4" className="fill-white" />
          <circle cx="229" cy={44.5 + i * 33} r="4" className="fill-slate-400" />
          {bar(238, 42 + i * 33, 44 - (i % 2) * 12, "fill-slate-500")}
          {bar(226, 53 + i * 33, 58 - (i % 3) * 8)}
        </g>
      ))}
    </>
  );
}

/** A start screen: a menu on the left and one large box, with two ways of working to choose from. */
function assistantHomeModes() {
  return (
    <>
      {frame(62)}
      {[34, 28, 36, 24, 30].map((width, i) => (
        <g key={i}>
          <rect x="21" y={20 + i * 19} width="9" height="9" rx="2" className={i === 0 ? "fill-slate-700" : "fill-slate-400"} />
          {bar(35, 22 + i * 19, width)}
        </g>
      ))}
      <rect x="140" y="22" width="104" height="19" rx="9.5" className="fill-slate-200" />
      <rect x="142" y="24" width="46" height="15" rx="7.5" className="fill-white" />
      {label(154, 35, "Chat", "fill-slate-800", 10)}
      {label(195, 35, "Cowork", "fill-slate-500", 10)}
      {bar(144, 52, 96, "fill-slate-500")}
      {askBox(98, 112, 188, 46)}
      {bar(110, 122, 74)}
      <text x="112" y="150" fontSize="14" className="fill-slate-500">
        +
      </text>
    </>
  );
}

/** A chat on the left and a finished document in its own window on the right. */
function assistantChatAndDocument() {
  return (
    <>
      {frame()}
      {exchange(24, 20, 106, [0.95, 0.8, 0.9])}
      <rect x="24" y="86" width="106" height="26" rx="5" strokeWidth="1" className="fill-white stroke-slate-300" />
      <rect x="30" y="92" width="12" height="14" rx="2" className="fill-slate-400" />
      {bar(48, 96.5, 58, "fill-slate-500")}
      {askBox(22, 142, 110)}
      <path d="M142 8 H300 A6 6 0 0 1 306 14 V166 A6 6 0 0 1 300 172 H142 Z" className="fill-slate-200" />
      <rect x="152" y="18" width="144" height="144" rx="4" className="fill-white" />
      <text x="164" y="40" fontSize="13" fontWeight="700" className="fill-slate-700">
        Trip plan
      </text>
      {[118, 104, 112].map((width, i) => bar(164, 50 + i * 11, width))}
      {[34, 52, 24, 44, 60].map((height, i) => (
        <rect key={i} x={168 + i * 23} y={150 - height} width="15" height={height} rx="1.5" className={i === 4 ? "fill-slate-600" : "fill-slate-400"} />
      ))}
    </>
  );
}

/** A question as the heading, source cards under it, and an answer with small numbers. */
function answerWithCitations() {
  return (
    <>
      {frame(24)}
      {[0, 1, 2].map((i) => (
        <rect key={i} x="21" y={18 + i * 18} width="10" height="10" rx={i ? 2 : 5} className={i ? "fill-slate-400" : "fill-slate-700"} />
      ))}
      <text x="58" y="32" fontSize="13" fontWeight="700" className="fill-slate-700">
        Which train is fastest?
      </text>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={58 + i * 59} y="42" width="53" height="26" rx="4" className="fill-slate-100" />
          <circle cx={66 + i * 59} cy="50" r="3.5" className="fill-slate-400" />
          {bar(73 + i * 59, 47.5, 30 - (i % 2) * 8, "fill-slate-500")}
          {bar(64 + i * 59, 58, 38 - (i % 3) * 6)}
        </g>
      ))}
      {[196, 178, 204, 120].map((width, i) => (
        <g key={i}>
          {bar(58, 82 + i * 14, width)}
          <circle cx={58 + width + 10} cy={84.5 + i * 14} r="5.5" className="fill-slate-200" />
          <text x={58 + width + 10} y={87.4 + i * 14} fontSize="8" fontWeight="600" textAnchor="middle" className="fill-slate-600">
            {i + 1}
          </text>
        </g>
      ))}
      {askBox(56, 144, 232)}
    </>
  );
}

/** A text bar on top, and rows of four pictures with the words they came from beside them. */
function promptAndImageFeed() {
  const shades = ["fill-slate-300", "fill-slate-400", "fill-slate-300", "fill-slate-200"];
  return (
    <>
      {frame(24)}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x="21" y={18 + i * 18} width="10" height="10" rx="2" className={i === 1 ? "fill-slate-700" : "fill-slate-400"} />
      ))}
      <rect x="50" y="15" width="244" height="18" rx="9" className="fill-slate-200" />
      <text x="62" y="27.5" fontSize="10" className="fill-slate-600">
        A lighthouse in the snow
      </text>
      {[0, 1].map((row) => (
        <g key={row}>
          {[0, 1, 2, 3].map((i) => {
            const x = 50 + i * 46;
            const y = 42 + row * 64;
            return (
              <g key={i}>
                <rect x={x} y={y} width="43" height="57" rx="2" className={shades[(i + row) % 4]} />
                <circle cx={x + 32} cy={y + 12} r="5" className="fill-white" />
                <path d={`M${x} ${y + 57} V${y + 44} L${x + 14 + i * 2} ${y + 30} L${x + 28} ${y + 42} L${x + 43} ${y + 34 - row * 4} V${y + 57} Z`} className="fill-slate-500" />
              </g>
            );
          })}
          {[52, 46, 30].map((width, i) => bar(240, 46 + row * 64 + i * 11, width, i ? "fill-slate-300" : "fill-slate-400"))}
        </g>
      ))}
    </>
  );
}

/** One large text box, a voice to pick under it, and settings with sliders on the right. */
function voiceTextBox() {
  return (
    <>
      {frame()}
      {[176, 160, 170, 96].map((width, i) => bar(28, 26 + i * 13, width, "fill-slate-400"))}
      <line x1="206" x2="206" y1="8" y2="172" className="stroke-slate-300" />
      <rect x="24" y="140" width="66" height="20" rx="10" strokeWidth="1" className="fill-white stroke-slate-300" />
      <circle cx="35" cy="150" r="6" className="fill-slate-500" />
      {label(46, 153.5, "Voice", "fill-slate-700", 10)}
      {button(142, 142.5, 54, "Generate")}
      {label(214, 27, "Settings", "fill-slate-800", 9)}
      {label(262, 27, "History", "fill-slate-500", 9)}
      {[0.35, 0.7, 0.5].map((share, i) => (
        <g key={i}>
          {bar(218, 44 + i * 34, 30, "fill-slate-400")}
          <rect x="218" y={58 + i * 34} width="78" height="3" rx="1.5" className="fill-slate-300" />
          <circle cx={218 + 78 * share} cy={59.5 + i * 34} r="5" className="fill-slate-700" />
        </g>
      ))}
    </>
  );
}

/** A script in paragraphs, each with its voice, above a timeline of voice, picture and music. */
function voiceScriptTimeline() {
  return (
    <>
      {frame()}
      {[0, 1].map((i) => (
        <g key={i}>
          <rect x="24" y={18 + i * 38} width="272" height="32" rx="4" className="fill-slate-100" />
          <circle cx="37" cy={34 + i * 38} r="7" className="fill-slate-400" />
          {bar(52, 26 + i * 38, 210 - i * 34, "fill-slate-400")}
          {bar(52, 38 + i * 38, 172 + i * 22)}
        </g>
      ))}
      <path d="M14 104 H306 V166 A6 6 0 0 1 300 172 H20 A6 6 0 0 1 14 166 Z" className="fill-slate-200" />
      {["Voice", "Picture", "Music"].map((text, t) => (
        <g key={text}>
          <text x="21" y={121.5 + t * 19} fontSize="9" fontWeight="600" className="fill-slate-600">
            {text}
          </text>
          <rect x="60" y={111 + t * 19} width="238" height="15" className="fill-white" />
          {[[[60, 92], [156, 104]], [[60, 58], [122, 70], [196, 64]], [[60, 200]]][t].map(([x, width]) => (
            <rect key={x} x={x} y={111 + t * 19} width={width} height="15" rx="2" className={["fill-slate-500", "fill-slate-400", "fill-slate-300"][t]} />
          ))}
        </g>
      ))}
      <line x1="132" x2="132" y1="106" y2="168" strokeWidth="1.5" className="stroke-red-500" />
    </>
  );
}

/** Projects on the left, a chat with an agent in the middle and the changed files on the right. */
function agentsWindow() {
  return (
    <>
      {frame(66)}
      {label(22, 27, "Projects", "fill-slate-700", 10)}
      {layerRows(22, 38, [[0, 32], [8, 28], [8, 22], [0, 30], [8, 24]])}
      {exchange(90, 20, 118, [0.94, 0.78, 0.88, 0.5])}
      {askBox(88, 142, 122)}
      <path d="M220 8 H300 A6 6 0 0 1 306 14 V166 A6 6 0 0 1 300 172 H220 Z" className="fill-slate-100" />
      {label(228, 27, "Changes", "fill-slate-700", 10)}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          {bar(228, 38 + i * 43, 40 - i * 6, "fill-slate-500")}
          <rect x="226" y={49 + i * 43} width="74" height="9" className="fill-red-200" />
          {bar(231, 51 + i * 43, 46 - i * 7, "fill-slate-400")}
          <rect x="226" y={59 + i * 43} width="74" height="9" className="fill-emerald-200" />
          {bar(231, 61 + i * 43, 56 - i * 9, "fill-slate-400")}
        </g>
      ))}
    </>
  );
}

/** Code with one suggested line in light grey, and a chat beside it. */
function editorAndChat() {
  return (
    <>
      {frame(50)}
      {layerRows(21, 20, [[0, 24], [6, 18], [6, 22], [0, 20], [6, 16], [6, 20]])}
      <rect x="64" y="8" width="148" height="164" className="fill-white" />
      {code(71, 22, [[0, 70], [10, 92], [10, 78], [20, 64], [20, 88], [10, 40], [0, 24], [0, 82]])}
      <rect x="84" y="107" width="122" height="13" rx="2" className="fill-slate-100" />
      {bar(89, 111, 96, "fill-slate-300")}
      {label(89, 134, "Tab to accept", "fill-slate-500", 8)}
      <path d="M212 8 H300 A6 6 0 0 1 306 14 V166 A6 6 0 0 1 300 172 H212 Z" className="fill-slate-200" />
      {label(220, 27, "Chat")}
      <rect x="238" y="38" width="60" height="17" rx="5" className="fill-slate-300" />
      {bar(245, 44, 42, "fill-slate-500")}
      {[74, 62, 70, 40].map((width, i) => bar(220, 66 + i * 11, width))}
      <rect x="219" y="144" width="80" height="20" rx="5" strokeWidth="1" className="fill-white stroke-slate-400" />
    </>
  );
}

/** A dark terminal: the task, the steps taken, the changed lines and a line to type on. */
function terminalAgent() {
  return (
    <>
      <rect x="14" y="8" width="292" height="164" rx="6" className="fill-slate-700" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={24 + i * 10} cy="17" r="3" className="fill-slate-500" />
      ))}
      <text x="24" y="41" fontSize="11" fontWeight="600" className="fill-white">
        {"> fix the login error"}
      </text>
      {[112, 146, 90].map((width, i) => (
        <g key={i}>
          <circle cx="28" cy={54.5 + i * 13} r="3" className="fill-emerald-200" />
          {bar(38, 52 + i * 13, width, "fill-slate-400")}
        </g>
      ))}
      <rect x="38" y="92" width="256" height="12" className="fill-red-500" fillOpacity="0.35" />
      {bar(46, 95.5, 116, "fill-slate-300")}
      <rect x="38" y="105" width="256" height="12" className="fill-emerald-200" fillOpacity="0.35" />
      {bar(46, 108.5, 148, "fill-slate-300")}
      <rect x="22" y="136" width="276" height="24" rx="4" strokeWidth="1" className="fill-slate-700 stroke-slate-400" />
      <text x="31" y="152" fontSize="12" fontWeight="600" className="fill-white">
        {">"}
      </text>
      <rect x="42" y="141" width="6" height="14" className="fill-slate-300" />
    </>
  );
}

/** Folders on the left, code in the middle and a panel of results along the bottom. */
function ideToolWindows() {
  return (
    <>
      {frame(82)}
      {topStrip("fill-slate-300")}
      <path d="M258 14 l9 5 -9 5 Z" className="fill-emerald-500" />
      <rect x="278" y="14.5" width="9" height="9" rx="1.5" className="fill-slate-500" />
      {label(22, 45, "Project", "fill-slate-700", 10)}
      {layerRows(22, 53, [[0, 36], [8, 30], [16, 26], [16, 32]])}
      {code(104, 41, [[0, 104], [10, 132], [10, 96], [20, 118], [10, 64], [0, 28]])}
      <path d="M14 118 H306 V166 A6 6 0 0 1 300 172 H20 A6 6 0 0 1 14 166 Z" className="fill-slate-100" />
      <line x1="14" x2="306" y1="118" y2="118" className="stroke-slate-300" />
      {label(22, 132, "Run", "fill-slate-800", 10)}
      {label(50, 132, "Problems", "fill-slate-500", 10)}
      {[168, 132, 150].map((width, i) => (
        <g key={i}>
          <circle cx="26" cy={143.5 + i * 11} r="3" className={i === 1 ? "fill-red-500" : "fill-emerald-500"} />
          {bar(35, 141 + i * 11, width)}
        </g>
      ))}
    </>
  );
}

/** One request, one large picture as the answer, and a box for the next change. */
function chatAndPicture() {
  return (
    <>
      {frame(24)}
      {[0, 1, 2].map((i) => (
        <rect key={i} x="21" y={18 + i * 18} width="10" height="10" rx={i ? 5 : 2} className={i ? "fill-slate-400" : "fill-slate-700"} />
      ))}
      <rect x="172" y="16" width="120" height="18" rx="7" className="fill-slate-200" />
      {bar(182, 22.5, 94, "fill-slate-500")}
      <rect x="52" y="42" width="152" height="92" rx="6" className="fill-sky-200" />
      <circle cx="172" cy="62" r="9" className="fill-amber-400" />
      <path d="M52 128 V112 L88 78 L122 112 L142 96 L176 128 Z" className="fill-slate-500" />
      <path d="M52 122 H204 V128 A6 6 0 0 1 198 134 H58 A6 6 0 0 1 52 128 Z" className="fill-emerald-500" />
      {askBox(52, 144, 240)}
      {bar(64, 151.5, 92)}
    </>
  );
}
