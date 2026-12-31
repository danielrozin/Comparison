"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LayoutDrawing = LayoutDrawing;
const jsx_runtime_1 = require("react/jsx-runtime");
const DRAWINGS = {
    "columns-board": columnsBoard,
    "task-list": taskList,
    "sidebar-list": sidebarList,
    sheet: sheet,
    "page-and-table": pageAndTable,
    "chat-channels": () => chatWindow({ lists: ["Channels", "Messages"], foldedReplies: [2] }),
    "chat-apps": () => chatWindow({ edge: "apps", lists: ["Chats", "Channels"] }),
    "chat-threads": () => chatWindow({ lists: ["Favorites", "Channels"], foldedReplies: [0, 2] }),
    "chat-voice": () => chatWindow({ edge: "servers", lists: ["Text", "Voice"] }),
    "video-call": videoCall,
    "design-side-panel": designSidePanel,
    "design-two-panels": designTwoPanels,
    "photo-editor": photoEditor,
    "canvas-panels": canvasPanels,
    "canvas-minimap": canvasMinimap,
    "timeline-editor": timelineEditor,
    "timeline-pages": timelinePages,
    "diagram-canvas": diagramCanvas,
    whiteboard: whiteboard,
    "site-top-bar": siteTopBar,
    "site-block-grid": siteBlockGrid,
    "site-style-panel": siteStylePanel,
    "site-canvas-toolbar": siteCanvasToolbar,
    "store-admin": storeAdmin,
    "product-form": productForm,
    "store-three-menus": storeThreeMenus,
    "seller-workspaces": sellerWorkspaces,
    "chat-and-preview": chatAndPreview,
    "chat-and-dashboard": chatAndDashboard,
};
/** Our own plain layouts for the user experience section. Generic on purpose: they copy no product's screen. */
function LayoutDrawing({ drawing, label }) {
    return ((0, jsx_runtime_1.jsx)("svg", { viewBox: "0 0 320 180", role: "img", "aria-label": label, className: "absolute inset-0 h-full w-full", children: DRAWINGS[drawing]() }));
}
function columnsBoard() {
    const columns = [
        { title: "To do", cards: 3 },
        { title: "In progress", cards: 2 },
        { title: "Done", cards: 3 },
    ];
    return columns.map((column, c) => {
        const x = 14 + c * 99;
        return ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("rect", { x: x, y: "14", width: "94", height: "152", rx: "6", className: "fill-slate-200" }), (0, jsx_runtime_1.jsx)("text", { x: x + 8, y: "31", fontSize: "11", fontWeight: "600", className: "fill-slate-700", children: column.title }), Array.from({ length: column.cards }, (_, i) => ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("rect", { x: x + 6, y: 40 + i * 41, width: "82", height: "35", rx: "4", className: "fill-white" }), (0, jsx_runtime_1.jsx)("rect", { x: x + 12, y: 47 + i * 41, width: i % 2 ? 48 : 62, height: "5", rx: "2.5", className: "fill-slate-400" }), (0, jsx_runtime_1.jsx)("rect", { x: x + 12, y: 59 + i * 41, width: "24", height: "8", rx: "2", className: "fill-slate-300" }), (0, jsx_runtime_1.jsx)("circle", { cx: x + 79, cy: 64 + i * 41, r: "5", className: "fill-slate-400" })] }, i)))] }, column.title));
    });
}
/** Rows of work under two headings, each row with a tick circle, an owner and a date. */
function taskList() {
    const groups = [
        { title: "This week", y: 14, widths: [118, 92, 134] },
        { title: "Later", y: 98, widths: [104, 126] },
    ];
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("rect", { x: "14", y: "8", width: "292", height: "164", rx: "6", className: "fill-white" }), groups.map((group) => ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("text", { x: "26", y: group.y + 14, fontSize: "11", fontWeight: "600", className: "fill-slate-700", children: group.title }), group.widths.map((width, i) => {
                        const y = group.y + 32 + i * 20;
                        return ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("circle", { cx: "31", cy: y, r: "4.5", strokeWidth: "1.5", className: "fill-white stroke-slate-400" }), (0, jsx_runtime_1.jsx)("rect", { x: "44", y: y - 2.5, width: width, height: "5", rx: "2.5", className: "fill-slate-400" }), (0, jsx_runtime_1.jsx)("circle", { cx: "226", cy: y, r: "5", className: "fill-slate-300" }), (0, jsx_runtime_1.jsx)("rect", { x: "250", y: y - 4, width: "42", height: "8", rx: "2", className: "fill-slate-200" }), (0, jsx_runtime_1.jsx)("line", { x1: "26", x2: "294", y1: y + 10, y2: y + 10, className: "stroke-slate-200" })] }, i));
                    })] }, group.title)))] }));
}
/** A sidebar of Spaces and Lists, with view tabs above a list of tasks. */
function sidebarList() {
    const sidebar = [
        { indent: 0, width: 44 },
        { indent: 12, width: 40 },
        { indent: 12, width: 34 },
        { indent: 0, width: 50 },
        { indent: 12, width: 30 },
        { indent: 12, width: 42 },
        { indent: 0, width: 38 },
    ];
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("rect", { x: "14", y: "8", width: "292", height: "164", rx: "6", className: "fill-white" }), (0, jsx_runtime_1.jsx)("path", { d: "M20 8 H104 V172 H20 A6 6 0 0 1 14 166 V14 A6 6 0 0 1 20 8 Z", className: "fill-slate-200" }), (0, jsx_runtime_1.jsx)("text", { x: "24", y: "27", fontSize: "11", fontWeight: "600", className: "fill-slate-700", children: "Spaces" }), sidebar.map((row, i) => ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("rect", { x: 24 + row.indent, y: 38 + i * 18, width: "8", height: "8", rx: "2", className: "fill-slate-400" }), (0, jsx_runtime_1.jsx)("rect", { x: 36 + row.indent, y: 39.5 + i * 18, width: row.width - 6, height: "5", rx: "2.5", className: "fill-slate-300" })] }, i))), ["List", "Board", "Docs"].map((tab, i) => ((0, jsx_runtime_1.jsx)("text", { x: 116 + i * 42, y: "27", fontSize: "11", fontWeight: "600", className: i === 0 ? "fill-slate-700" : "fill-slate-500", children: tab }, tab))), (0, jsx_runtime_1.jsx)("line", { x1: "104", x2: "306", y1: "36", y2: "36", className: "stroke-slate-200" }), (0, jsx_runtime_1.jsx)("line", { x1: "116", x2: "136", y1: "36", y2: "36", strokeWidth: "2", className: "stroke-slate-700" }), [92, 74, 104, 66, 96, 82, 58].map((width, i) => {
                const y = 48 + i * 18;
                return ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("circle", { cx: "121", cy: y, r: "4", strokeWidth: "1.5", className: "fill-white stroke-slate-400" }), (0, jsx_runtime_1.jsx)("rect", { x: "132", y: y - 2.5, width: width, height: "5", rx: "2.5", className: "fill-slate-400" }), (0, jsx_runtime_1.jsx)("circle", { cx: "253", cy: y, r: "4.5", className: "fill-slate-300" }), (0, jsx_runtime_1.jsx)("rect", { x: "266", y: y - 4, width: "30", height: "8", rx: "2", className: "fill-slate-200" }), (0, jsx_runtime_1.jsx)("line", { x1: "116", x2: "296", y1: y + 9, y2: y + 9, className: "stroke-slate-200" })] }, i));
            })] }));
}
/** A grid of numbered rows and named columns. */
function sheet() {
    const columns = [
        { title: "Task", x: 34, width: 106 },
        { title: "Owner", x: 140, width: 52 },
        { title: "Start", x: 192, width: 54 },
        { title: "Status", x: 246, width: 60 },
    ];
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("rect", { x: "14", y: "14", width: "292", height: "152", className: "fill-white" }), (0, jsx_runtime_1.jsx)("rect", { x: "14", y: "14", width: "292", height: "22", className: "fill-slate-200" }), columns.map((column) => ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("line", { x1: column.x, x2: column.x, y1: "14", y2: "166", className: "stroke-slate-300" }), (0, jsx_runtime_1.jsx)("text", { x: column.x + 6, y: "29", fontSize: "11", fontWeight: "600", className: "fill-slate-700", children: column.title })] }, column.title))), [1, 2, 3, 4, 5, 6].map((row) => {
                const y = 14 + row * 21.7;
                return ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("line", { x1: "14", x2: "306", y1: y + 21.7, y2: y + 21.7, className: "stroke-slate-300" }), (0, jsx_runtime_1.jsx)("text", { x: "24", y: y + 15, fontSize: "9", textAnchor: "middle", className: "fill-slate-500", children: row }), columns.map((column, c) => ((0, jsx_runtime_1.jsx)("rect", { x: column.x + (c === 0 && row % 3 !== 1 ? 14 : 6), y: y + 9, width: column.width - 20 - ((row * 7 + c * 5) % 12), height: "5", rx: "2.5", className: c === 0 ? "fill-slate-400" : "fill-slate-300" }, column.title)))] }, row));
            })] }));
}
/** A document with a heading and text, and a small table inside it. */
function pageAndTable() {
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("rect", { x: "14", y: "8", width: "292", height: "164", rx: "6", className: "fill-white" }), (0, jsx_runtime_1.jsx)("text", { x: "34", y: "34", fontSize: "15", fontWeight: "700", className: "fill-slate-700", children: "Team plan" }), [238, 206].map((width, i) => ((0, jsx_runtime_1.jsx)("rect", { x: "34", y: 46 + i * 12, width: width, height: "5", rx: "2.5", className: "fill-slate-300" }, width))), (0, jsx_runtime_1.jsx)("rect", { x: "34", y: "78", width: "252", height: "80", strokeWidth: "1", className: "fill-white stroke-slate-300" }), (0, jsx_runtime_1.jsx)("rect", { x: "34", y: "78", width: "252", height: "20", className: "fill-slate-200" }), [
                { title: "Name", x: 34 },
                { title: "Date", x: 186 },
                { title: "Status", x: 234 },
            ].map((column) => ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("line", { x1: column.x, x2: column.x, y1: "78", y2: "158", className: "stroke-slate-300" }), (0, jsx_runtime_1.jsx)("text", { x: column.x + 6, y: "92", fontSize: "11", fontWeight: "600", className: "fill-slate-700", children: column.title }), [0, 1, 2].map((row) => ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("line", { x1: "34", x2: "286", y1: 98 + row * 20, y2: 98 + row * 20, className: "stroke-slate-300" }), (0, jsx_runtime_1.jsx)("rect", { x: column.x + 6, y: 106 + row * 20, width: column.x === 34 ? 88 - row * 14 : 34, height: "5", rx: "2.5", className: "fill-slate-400" })] }, row)))] }, column.title)))] }));
}
/**
 * A chat app: lists on the left, a conversation on the right. `edge` adds a
 * narrow strip of apps or servers, `foldedReplies` marks the messages that have
 * their replies tucked under them.
 */
function chatWindow({ edge, lists, foldedReplies = [], }) {
    const left = edge ? 42 : 14;
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("rect", { x: "14", y: "8", width: "292", height: "164", rx: "6", className: "fill-white" }), (0, jsx_runtime_1.jsx)("rect", { x: "14", y: "8", width: left + 78, height: "164", rx: "6", className: "fill-slate-200" }), (0, jsx_runtime_1.jsx)("rect", { x: left + 82, y: "8", width: "10", height: "164", className: "fill-white" }), edge && (0, jsx_runtime_1.jsx)("rect", { x: "14", y: "8", width: "28", height: "164", rx: "6", className: "fill-slate-300" }), edge === "servers" &&
                [0, 1, 2, 3].map((i) => (0, jsx_runtime_1.jsx)("circle", { cx: "28", cy: 27 + i * 26, r: "9", className: i === 0 ? "fill-slate-700" : "fill-slate-400" }, i)), edge === "apps" && ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("path", { d: "M20 20 h16 v11 h-9 l-4 5 v-5 h-3 Z", className: "fill-slate-700" }), (0, jsx_runtime_1.jsx)("rect", { x: "20", y: "52", width: "16", height: "14", rx: "2", className: "fill-slate-400" }), (0, jsx_runtime_1.jsx)("rect", { x: "22", y: "57", width: "12", height: "7", className: "fill-slate-300" }), (0, jsx_runtime_1.jsx)("path", { d: "M21 84 l4 -3 4 5 -2 3 q2 4 6 5 l3 -2 4 4 -3 4 Q23 99 21 84 Z", className: "fill-slate-400" })] })), lists.map((title, l) => ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("text", { x: left + 10, y: 27 + l * 76, fontSize: "11", fontWeight: "600", className: "fill-slate-700", children: title }), [46, 34, 52].map((width, i) => ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("rect", { x: left + 10, y: 36 + l * 76 + i * 16, width: "7", height: "7", rx: "2", className: "fill-slate-400" }), (0, jsx_runtime_1.jsx)("rect", { x: left + 21, y: 37 + l * 76 + i * 16, width: width, height: "5", rx: "2.5", className: "fill-slate-300" })] }, i)))] }, title))), [0.62, 0.8, 0.5].map((share, i) => {
                const x = left + 94;
                const room = 296 - x - 20;
                const y = 24 + i * 43;
                return ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("circle", { cx: x + 7, cy: y + 5, r: "7", className: "fill-slate-300" }), (0, jsx_runtime_1.jsx)("rect", { x: x + 20, y: y - 1, width: "34", height: "5", rx: "2.5", className: "fill-slate-400" }), (0, jsx_runtime_1.jsx)("rect", { x: x + 20, y: y + 8, width: room * share, height: "5", rx: "2.5", className: "fill-slate-300" }), foldedReplies.includes(i) && ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("circle", { cx: x + 24, cy: y + 22, r: "4", className: "fill-slate-400" }), (0, jsx_runtime_1.jsx)("circle", { cx: x + 32, cy: y + 22, r: "4", className: "fill-slate-300" }), (0, jsx_runtime_1.jsxs)("text", { x: x + 41, y: y + 25.5, fontSize: "9", fontWeight: "600", className: "fill-slate-600", children: [i + 2, " replies"] })] }))] }, i));
            }), (0, jsx_runtime_1.jsx)("rect", { x: left + 94, y: "148", width: 296 - left - 94, height: "16", rx: "4", strokeWidth: "1", className: "fill-white stroke-slate-300" })] }));
}
/** Four people in a grid, with a bar of round buttons below. */
function videoCall() {
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("rect", { x: "14", y: "8", width: "292", height: "164", rx: "6", className: "fill-slate-700" }), [0, 1, 2, 3].map((i) => {
                const x = 24 + (i % 2) * 139;
                const y = 16 + Math.floor(i / 2) * 62;
                return ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("rect", { x: x, y: y, width: "133", height: "57", rx: "4", className: "fill-slate-300" }), (0, jsx_runtime_1.jsx)("circle", { cx: x + 66.5, cy: y + 22, r: "10", className: "fill-slate-500" }), (0, jsx_runtime_1.jsx)("path", { d: `M${x + 46} ${y + 57} a20.5 20 0 0 1 41 0 Z`, className: "fill-slate-500" })] }, i));
            }), [0, 1, 2, 3, 4].map((i) => ((0, jsx_runtime_1.jsx)("rect", { x: 93 + i * 28, y: "147", width: "20", height: "18", rx: "9", className: i === 4 ? "fill-red-500" : "fill-slate-500" }, i)))] }));
}
/** A line of text, as a rounded bar. */
function bar(x, y, width, shade = "fill-slate-300") {
    return (0, jsx_runtime_1.jsx)("rect", { x: x, y: y, width: width, height: "5", rx: "2.5", className: shade }, `${x}-${y}`);
}
/** The outer window, with an optional darker strip on the left. */
function frame(left = 0) {
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("rect", { x: "14", y: "8", width: "292", height: "164", rx: "6", className: "fill-white" }), left > 0 && (0, jsx_runtime_1.jsx)("path", { d: `M20 8 H${14 + left} V172 H20 A6 6 0 0 1 14 166 V14 A6 6 0 0 1 20 8 Z`, className: "fill-slate-200" })] }));
}
/** One page being designed, with a panel of things to add beside it. */
function designSidePanel() {
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [frame(118), (0, jsx_runtime_1.jsx)("rect", { x: "132", y: "8", width: "174", height: "164", className: "fill-slate-100" }), (0, jsx_runtime_1.jsx)("path", { d: "M20 8 H40 V172 H20 A6 6 0 0 1 14 166 V14 A6 6 0 0 1 20 8 Z", className: "fill-slate-300" }), [0, 1, 2, 3].map((i) => ((0, jsx_runtime_1.jsx)("rect", { x: "20", y: 20 + i * 24, width: "14", height: "14", rx: "3", className: i === 0 ? "fill-slate-700" : "fill-slate-400" }, i))), (0, jsx_runtime_1.jsx)("text", { x: "48", y: "27", fontSize: "11", fontWeight: "600", className: "fill-slate-700", children: "Templates" }), [0, 1, 2, 3, 4, 5].map((i) => ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("rect", { x: 48 + (i % 2) * 40, y: 36 + Math.floor(i / 2) * 44, width: "35", height: "38", rx: "3", className: "fill-white" }), (0, jsx_runtime_1.jsx)("rect", { x: 52 + (i % 2) * 40, y: 40 + Math.floor(i / 2) * 44, width: "27", height: i % 3 === 0 ? 18 : 12, rx: "2", className: "fill-slate-400" }), bar(52 + (i % 2) * 40, 64 + Math.floor(i / 2) * 44, 20)] }, i))), (0, jsx_runtime_1.jsx)("rect", { x: "166", y: "22", width: "106", height: "136", rx: "2", className: "fill-white" }), (0, jsx_runtime_1.jsx)("rect", { x: "166", y: "22", width: "106", height: "44", className: "fill-slate-400" }), (0, jsx_runtime_1.jsx)("text", { x: "219", y: "136", fontSize: "13", fontWeight: "700", textAnchor: "middle", className: "fill-slate-700", children: "Summer sale" }), bar(191, 144, 56)] }));
}
/** One page between a panel of things to add and a list of its layers. */
function designTwoPanels() {
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [frame(66), (0, jsx_runtime_1.jsx)("rect", { x: "80", y: "8", width: "160", height: "164", className: "fill-slate-100" }), (0, jsx_runtime_1.jsx)("text", { x: "22", y: "27", fontSize: "11", fontWeight: "600", className: "fill-slate-700", children: "Add" }), ["Text", "Graphics", "Icons"].map((label, i) => ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("rect", { x: "22", y: 38 + i * 42, width: "50", height: "34", rx: "4", className: "fill-white" }), (0, jsx_runtime_1.jsx)("text", { x: "47", y: 59 + i * 42, fontSize: "10", textAnchor: "middle", className: "fill-slate-600", children: label })] }, label))), (0, jsx_runtime_1.jsx)("rect", { x: "98", y: "34", width: "124", height: "112", rx: "2", className: "fill-white" }), (0, jsx_runtime_1.jsx)("circle", { cx: "124", cy: "60", r: "14", className: "fill-slate-400" }), (0, jsx_runtime_1.jsx)("rect", { x: "180", y: "46", width: "30", height: "24", rx: "2", className: "fill-slate-300" }), bar(118, 124, 84, "fill-slate-400"), bar(134, 134, 52), (0, jsx_runtime_1.jsx)("text", { x: "250", y: "27", fontSize: "11", fontWeight: "600", className: "fill-slate-700", children: "Layers" }), [30, 24, 34, 20].map((width, i) => ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("rect", { x: "250", y: 38 + i * 22, width: "10", height: "10", rx: "2", className: "fill-slate-400" }), bar(264, 40.5 + i * 22, width)] }, i)))] }));
}
/** A picture with a column of tools, a strip of settings on top and a stack of layers. */
function photoEditor() {
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("rect", { x: "14", y: "8", width: "292", height: "164", rx: "6", className: "fill-slate-700" }), [0, 1, 2].map((i) => ((0, jsx_runtime_1.jsx)("rect", { x: 46 + i * 34, y: "13", width: "26", height: "8", rx: "2", className: "fill-slate-500" }, i))), Array.from({ length: 12 }, (_, i) => ((0, jsx_runtime_1.jsx)("rect", { x: 19 + (i % 2) * 11, y: 28 + Math.floor(i / 2) * 14, width: "8", height: "9", rx: "1.5", className: i === 3 ? "fill-white" : "fill-slate-400" }, i))), (0, jsx_runtime_1.jsx)("rect", { x: "46", y: "28", width: "178", height: "138", className: "fill-slate-300" }), (0, jsx_runtime_1.jsx)("circle", { cx: "198", cy: "50", r: "10", className: "fill-white" }), (0, jsx_runtime_1.jsx)("path", { d: "M46 166 V132 L84 92 L112 128 L134 140 L168 126 L224 150 V166 Z", className: "fill-slate-500" }), (0, jsx_runtime_1.jsx)("text", { x: "234", y: "27", fontSize: "11", fontWeight: "600", className: "fill-white", children: "Layers" }), [34, 26, 38, 22].map((width, i) => ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("rect", { x: "230", y: 36 + i * 27, width: "72", height: "23", rx: "2", className: i === 1 ? "fill-slate-400" : "fill-slate-600" }), (0, jsx_runtime_1.jsx)("rect", { x: "234", y: 40 + i * 27, width: "19", height: "15", className: "fill-white" }), bar(258, 45 + i * 27, width)] }, i)))] }));
}
/** Rows in a list of layers, some tucked under others. */
function layerRows(x, y, rows) {
    return rows.map(([indent, width], i) => ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("rect", { x: x + indent, y: y + i * 15, width: "7", height: "7", rx: "1.5", className: "fill-slate-400" }), bar(x + indent + 11, y + 1 + i * 15, width)] }, i)));
}
/** Pairs of number boxes under short headings, for the selected item. */
function settingRows(x, headings) {
    return Array.from({ length: headings }, (_, i) => ((0, jsx_runtime_1.jsxs)("g", { children: [bar(x, 24 + i * 46, 26, "fill-slate-400"), [0, 1].map((c) => ((0, jsx_runtime_1.jsx)("rect", { x: x + c * 25, y: 35 + i * 46, width: "21", height: "12", rx: "2", strokeWidth: "1", className: "fill-white stroke-slate-300" }, c)))] }, i)));
}
/** A phone-sized screen on a canvas. */
function screen(x, y, scale = 1) {
    return ((0, jsx_runtime_1.jsxs)("g", { transform: `translate(${x} ${y}) scale(${scale})`, children: [(0, jsx_runtime_1.jsx)("rect", { width: "42", height: "84", rx: "4", strokeWidth: "1", className: "fill-white stroke-slate-300" }), (0, jsx_runtime_1.jsx)("rect", { x: "6", y: "8", width: "30", height: "24", rx: "2", className: "fill-slate-300" }), bar(6, 39, 30, "fill-slate-400"), bar(6, 49, 22), (0, jsx_runtime_1.jsx)("rect", { x: "6", y: "65", width: "30", height: "11", rx: "5.5", className: "fill-slate-500" })] }, `${x}-${y}`));
}
/** Several screens on one canvas, layers on the left, settings on the right. */
function canvasPanels() {
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [frame(66), (0, jsx_runtime_1.jsx)("rect", { x: "80", y: "8", width: "162", height: "164", className: "fill-slate-100" }), (0, jsx_runtime_1.jsx)("text", { x: "22", y: "27", fontSize: "11", fontWeight: "600", className: "fill-slate-700", children: "Layers" }), layerRows(22, 38, [[0, 26], [8, 22], [8, 28], [8, 18], [0, 30], [8, 24], [8, 20], [0, 22]]), [0, 1, 2].map((i) => screen(90 + i * 50, 48)), [0, 1, 2].map((i) => bar(90 + i * 50, 38, 24, "fill-slate-400")), settingRows(250, 3)] }));
}
/** A desktop window: one screen on a wide canvas, with a small map of the whole canvas. */
function canvasMinimap() {
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [frame(), (0, jsx_runtime_1.jsx)("path", { d: "M20 8 H300 A6 6 0 0 1 306 14 V26 H14 V14 A6 6 0 0 1 20 8 Z", className: "fill-slate-200" }), [0, 1, 2].map((i) => ((0, jsx_runtime_1.jsx)("circle", { cx: 24 + i * 10, cy: "17", r: "3", className: "fill-slate-400" }, i))), (0, jsx_runtime_1.jsx)("text", { x: "22", y: "43", fontSize: "11", fontWeight: "600", className: "fill-slate-700", children: "Pages" }), layerRows(22, 52, [[0, 28], [0, 22]]), (0, jsx_runtime_1.jsx)("text", { x: "22", y: "97", fontSize: "11", fontWeight: "600", className: "fill-slate-700", children: "Layers" }), layerRows(22, 106, [[0, 26], [8, 22], [8, 26], [0, 24]]), (0, jsx_runtime_1.jsx)("rect", { x: "80", y: "26", width: "162", height: "146", className: "fill-slate-100" }), screen(100, 40, 1.35), (0, jsx_runtime_1.jsx)("rect", { x: "188", y: "128", width: "48", height: "38", rx: "3", strokeWidth: "1", className: "fill-white stroke-slate-300" }), [0, 1, 2].map((i) => ((0, jsx_runtime_1.jsx)("rect", { x: 194 + i * 13, y: "136", width: "9", height: "17", rx: "1", className: i === 0 ? "fill-slate-500" : "fill-slate-300" }, i))), bar(250, 38, 26, "fill-slate-400"), [0, 1, 2, 3, 4].map((i) => ((0, jsx_runtime_1.jsxs)("g", { children: [bar(250, 54 + i * 21, 14), (0, jsx_runtime_1.jsx)("rect", { x: "270", y: 50 + i * 21, width: "28", height: "12", rx: "2", strokeWidth: "1", className: "fill-white stroke-slate-300" })] }, i)))] }));
}
/** Tracks of clips under a ruler. The upright line marks the moment shown in the preview. */
function timeline(top, tracks, height) {
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("rect", { x: "20", y: top, width: "280", height: tracks.length * (height + 4) + 12, rx: "2", className: "fill-slate-200" }), Array.from({ length: 12 }, (_, i) => ((0, jsx_runtime_1.jsx)("line", { x1: 52 + i * 21, x2: 52 + i * 21, y1: top + 2, y2: top + 6, className: "stroke-slate-400" }, i))), tracks.map((track, t) => {
                const y = top + 9 + t * (height + 4);
                return ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("text", { x: "25", y: y + height / 2 + 3.5, fontSize: "9", fontWeight: "600", className: "fill-slate-600", children: track.label }), (0, jsx_runtime_1.jsx)("rect", { x: "46", y: y, width: "250", height: height, className: "fill-white" }), track.clips.map(([x, width]) => ((0, jsx_runtime_1.jsx)("rect", { x: x, y: y, width: width, height: height, rx: "2", className: track.label.startsWith("V") ? "fill-slate-500" : "fill-slate-400" }, x)))] }, track.label));
            }), (0, jsx_runtime_1.jsx)("line", { x1: "136", x2: "136", y1: top, y2: top + tracks.length * (height + 4) + 10, strokeWidth: "1.5", className: "stroke-red-500" })] }));
}
/** A picture in a preview screen. */
function preview(x, y, width, height) {
    return ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("rect", { x: x, y: y, width: width, height: height, rx: "2", className: "fill-slate-700" }), (0, jsx_runtime_1.jsx)("path", { d: `M${x} ${y + height} V${y + height * 0.72} L${x + width * 0.25} ${y + height * 0.42} L${x + width * 0.45} ${y + height * 0.75} L${x + width * 0.72} ${y + height * 0.55} L${x + width} ${y + height * 0.8} V${y + height} Z`, className: "fill-slate-500" })] }, x));
}
/** A list of files, one preview beside it and a timeline along the bottom. */
function timelineEditor() {
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [frame(), (0, jsx_runtime_1.jsx)("text", { x: "24", y: "26", fontSize: "11", fontWeight: "600", className: "fill-slate-700", children: "Playlist" }), [40, 32, 46, 28].map((width, i) => ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("rect", { x: "24", y: 34 + i * 16, width: "16", height: "11", rx: "1.5", className: "fill-slate-400" }), bar(45, 37 + i * 16, width)] }, i))), preview(112, 16, 188, 86), timeline(110, [{ label: "V1", clips: [[46, 66], [114, 84], [202, 50]] }, { label: "A1", clips: [[46, 152], [206, 70]] }], 18)] }));
}
/** Clips and two previews above a timeline, with a row of page buttons along the bottom. */
function timelinePages() {
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [frame(), [0, 1, 2, 3, 4, 5].map((i) => ((0, jsx_runtime_1.jsx)("rect", { x: 20 + (i % 3) * 22, y: 16 + Math.floor(i / 3) * 24, width: "18", height: "13", rx: "1.5", className: "fill-slate-400" }, i))), [0, 1, 2, 3, 4, 5].map((i) => bar(20 + (i % 3) * 22, 31 + Math.floor(i / 3) * 24, 14)), [92, 199].map((x) => preview(x, 14, 101, 56)), timeline(78, [{ label: "V2", clips: [[150, 58]] }, { label: "V1", clips: [[46, 88], [138, 70], [212, 62]] }, { label: "A1", clips: [[46, 88], [138, 136]] }], 14), (0, jsx_runtime_1.jsx)("path", { d: "M14 152 H306 V166 A6 6 0 0 1 300 172 H20 A6 6 0 0 1 14 166 Z", className: "fill-slate-300" }), ["Media", "Cut", "Edit", "Color", "Sound"].map((page, i) => ((0, jsx_runtime_1.jsx)("text", { x: 48 + i * 56, y: "165.5", fontSize: "10", fontWeight: "600", textAnchor: "middle", className: page === "Edit" ? "fill-slate-900" : "fill-slate-600", children: page }, page)))] }));
}
/** A small flowchart, with shapes to drag in on the left and styles on the right. */
function diagramCanvas() {
    const line = "stroke-slate-500";
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [frame(62), (0, jsx_runtime_1.jsx)("rect", { x: "76", y: "8", width: "172", height: "164", className: "fill-slate-100" }), (0, jsx_runtime_1.jsx)("text", { x: "22", y: "27", fontSize: "11", fontWeight: "600", className: "fill-slate-700", children: "Shapes" }), (0, jsx_runtime_1.jsxs)("g", { strokeWidth: "1.5", className: "fill-white stroke-slate-500", children: [(0, jsx_runtime_1.jsx)("rect", { x: "22", y: "38", width: "20", height: "13" }), (0, jsx_runtime_1.jsx)("rect", { x: "49", y: "38", width: "20", height: "13", rx: "6.5" }), (0, jsx_runtime_1.jsx)("path", { d: "M32 60 l11 8 -11 8 -11 -8 Z" }), (0, jsx_runtime_1.jsx)("path", { d: "M53 61 h17 l-4 14 h-17 Z" }), (0, jsx_runtime_1.jsx)("circle", { cx: "32", cy: "93", r: "7.5" }), (0, jsx_runtime_1.jsx)("path", { d: "M49 87 h20 v10 q-5 -4 -10 0 t-10 0 Z" })] }), (0, jsx_runtime_1.jsxs)("g", { strokeWidth: "1.5", fill: "none", className: line, children: [(0, jsx_runtime_1.jsx)("path", { d: "M132 40 H178" }), (0, jsx_runtime_1.jsx)("path", { d: "M208 52 V74" }), (0, jsx_runtime_1.jsx)("path", { d: "M178 100 H132" }), (0, jsx_runtime_1.jsx)("path", { d: "M208 126 V138" }), (0, jsx_runtime_1.jsx)("path", { d: "M102 112 V146 H178" })] }), (0, jsx_runtime_1.jsxs)("g", { strokeWidth: "1.5", className: "fill-white stroke-slate-500", children: [(0, jsx_runtime_1.jsx)("rect", { x: "84", y: "28", width: "48", height: "24", rx: "12" }), (0, jsx_runtime_1.jsx)("rect", { x: "178", y: "28", width: "60", height: "24" }), (0, jsx_runtime_1.jsx)("path", { d: "M208 74 l30 26 -30 26 -30 -26 Z" }), (0, jsx_runtime_1.jsx)("rect", { x: "84", y: "88", width: "48", height: "24" }), (0, jsx_runtime_1.jsx)("rect", { x: "178", y: "138", width: "60", height: "22", rx: "11" })] }), ["Start", "Review", "OK?", "Fix", "Done"].map((label, i) => ((0, jsx_runtime_1.jsx)("text", { x: [108, 208, 208, 108, 208][i], y: [43.5, 43.5, 103.5, 103.5, 152.5][i], fontSize: "10", textAnchor: "middle", className: "fill-slate-700", children: label }, label))), (0, jsx_runtime_1.jsx)("text", { x: "256", y: "27", fontSize: "11", fontWeight: "600", className: "fill-slate-700", children: "Style" }), [0, 1, 2, 3, 4, 5].map((i) => ((0, jsx_runtime_1.jsx)("rect", { x: 256 + (i % 3) * 15, y: 38 + Math.floor(i / 3) * 15, width: "11", height: "11", rx: "2", className: ["fill-slate-700", "fill-slate-500", "fill-slate-400", "fill-slate-300", "fill-slate-200", "fill-slate-600"][i] }, i))), bar(256, 78, 38), bar(256, 90, 28), bar(256, 102, 34)] }));
}
/** Sticky notes grouped on a large board, with a narrow bar of tools. */
function whiteboard() {
    const notes = [
        [64, 52, "fill-amber-200"],
        [100, 52, "fill-amber-200"],
        [64, 88, "fill-sky-200"],
        [100, 88, "fill-amber-200"],
        [64, 124, "fill-sky-200"],
        [216, 46, "fill-emerald-200"],
        [252, 58, "fill-emerald-200"],
        [228, 88, "fill-sky-200"],
        [212, 128, "fill-amber-200"],
        [250, 122, "fill-emerald-200"],
    ];
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("rect", { x: "14", y: "8", width: "292", height: "164", rx: "6", className: "fill-slate-100" }), (0, jsx_runtime_1.jsx)("rect", { x: "20", y: "38", width: "20", height: "104", rx: "5", className: "fill-white" }), [0, 1, 2, 3, 4].map((i) => ((0, jsx_runtime_1.jsx)("rect", { x: "25", y: 45 + i * 19, width: "10", height: "10", rx: i % 2 ? 5 : 2, className: i === 0 ? "fill-slate-700" : "fill-slate-400" }, i))), (0, jsx_runtime_1.jsx)("rect", { x: "54", y: "42", width: "86", height: "118", rx: "2", strokeWidth: "1", className: "fill-white stroke-slate-300" }), (0, jsx_runtime_1.jsx)("text", { x: "54", y: "36", fontSize: "10", fontWeight: "600", className: "fill-slate-600", children: "Ideas" }), notes.map(([x, y, shade]) => ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("rect", { x: x, y: y, width: "30", height: "30", rx: "1", className: shade }), (0, jsx_runtime_1.jsx)("rect", { x: x + 5, y: y + 9, width: "20", height: "3.5", rx: "1.75", className: "fill-slate-500" }), (0, jsx_runtime_1.jsx)("rect", { x: x + 5, y: y + 17, width: "13", height: "3.5", rx: "1.75", className: "fill-slate-500" })] }, `${x}-${y}`))), (0, jsx_runtime_1.jsx)("rect", { x: "258", y: "14", width: "42", height: "17", rx: "4", className: "fill-slate-700" }), (0, jsx_runtime_1.jsx)("text", { x: "279", y: "26", fontSize: "10", fontWeight: "600", textAnchor: "middle", className: "fill-white", children: "Share" })] }));
}
/** A word in a menu, a heading or a tab. */
function label(x, y, text, shade = "fill-slate-700", size = 11) {
    return ((0, jsx_runtime_1.jsx)("text", { x: x, y: y, fontSize: size, fontWeight: "600", className: shade, children: text }, `${x}-${y}`));
}
/** A dark button with a word on it. */
function button(x, y, width, text) {
    return ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("rect", { x: x, y: y, width: width, height: "15", rx: "4", className: "fill-slate-700" }), (0, jsx_runtime_1.jsx)("text", { x: x + width / 2, y: y + 10.8, fontSize: "9", fontWeight: "600", textAnchor: "middle", className: "fill-white", children: text })] }, `${x}-${y}`));
}
/** The strip along the top of a window. */
function topStrip(shade = "fill-slate-200") {
    return (0, jsx_runtime_1.jsx)("path", { d: "M20 8 H300 A6 6 0 0 1 306 14 V30 H14 V14 A6 6 0 0 1 20 8 Z", className: shade });
}
/** A small web page: a picture, a heading, two lines and a button. */
function webPage(x, y, width, height) {
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("rect", { x: x, y: y, width: width, height: height, rx: "2", strokeWidth: "1", className: "fill-white stroke-slate-300" }), (0, jsx_runtime_1.jsx)("rect", { x: x, y: y, width: width, height: height * 0.5, className: "fill-slate-300" }), bar(x + 10, y + height * 0.5 + 10, width * 0.5, "fill-slate-500"), bar(x + 10, y + height * 0.5 + 21, width * 0.7), (0, jsx_runtime_1.jsx)("rect", { x: x + 10, y: y + height * 0.5 + 33, width: "32", height: "10", rx: "5", className: "fill-slate-400" })] }));
}
/** A chart line over a pale box. */
function chart(x, y, width, height) {
    const points = [0.75, 0.55, 0.65, 0.35, 0.45, 0.18].map((v, i) => `${x + 6 + (i * (width - 12)) / 5} ${y + height * v + 2}`);
    return ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("rect", { x: x, y: y, width: width, height: height, rx: "3", strokeWidth: "1", className: "fill-white stroke-slate-300" }), (0, jsx_runtime_1.jsx)("path", { d: `M${points.join(" L")}`, fill: "none", strokeWidth: "2", className: "stroke-slate-500" })] }, `${x}-${y}`));
}
/** One wide web page with no side panels: a bar on top, a small bar by the selected text and a round chat button. */
function siteTopBar() {
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [frame(), topStrip(), label(24, 23, "Add"), label(142, 23, "Home", "fill-slate-600", 10), button(254, 11.5, 44, "Publish"), (0, jsx_runtime_1.jsx)("rect", { x: "14", y: "30", width: "292", height: "78", className: "fill-slate-300" }), (0, jsx_runtime_1.jsx)("rect", { x: "40", y: "62", width: "122", height: "30", strokeWidth: "1.5", className: "fill-white stroke-slate-600" }), bar(48, 69, 88, "fill-slate-500"), bar(48, 80, 64), (0, jsx_runtime_1.jsx)("rect", { x: "40", y: "42", width: "66", height: "15", rx: "4", className: "fill-white" }), [0, 1, 2, 3].map((i) => ((0, jsx_runtime_1.jsx)("rect", { x: 46 + i * 15, y: "46", width: "8", height: "7", rx: "1.5", className: "fill-slate-500" }, i))), [0, 1, 2].map((i) => ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("rect", { x: 40 + i * 82, y: "118", width: "72", height: "26", rx: "2", className: "fill-slate-200" }), bar(40 + i * 82, 151, 48)] }, i))), (0, jsx_runtime_1.jsx)("circle", { cx: "289", cy: "155", r: "11", className: "fill-slate-700" }), (0, jsx_runtime_1.jsx)("path", { d: "M283.5 150.5 h11 v7 h-6 l-3 3 v-3 h-2 Z", className: "fill-white" })] }));
}
/** One section of a page with a faint grid, and blocks lined up on it. */
function siteBlockGrid() {
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [frame(), topStrip(), label(24, 23, "Save"), label(62, 23, "Exit", "fill-slate-500"), (0, jsx_runtime_1.jsx)("rect", { x: "14", y: "40", width: "292", height: "104", className: "fill-slate-100" }), Array.from({ length: 13 }, (_, i) => ((0, jsx_runtime_1.jsx)("line", { x1: 26 + i * 22.3, x2: 26 + i * 22.3, y1: "40", y2: "144", className: "stroke-slate-300" }, `v${i}`))), [0, 1, 2, 3, 4].map((i) => ((0, jsx_runtime_1.jsx)("line", { x1: "14", x2: "306", y1: 48 + i * 22, y2: 48 + i * 22, className: "stroke-slate-300" }, `h${i}`))), (0, jsx_runtime_1.jsx)("rect", { x: "26", y: "70", width: "111.5", height: "66", className: "fill-slate-400" }), (0, jsx_runtime_1.jsx)("path", { d: "M26 136 V116 L56 90 L78 114 L104 100 L137.5 124 V136 Z", className: "fill-slate-500" }), (0, jsx_runtime_1.jsx)("rect", { x: "182", y: "70", width: "111.5", height: "44", strokeWidth: "1.5", className: "fill-white stroke-slate-600" }), bar(190, 78, 78, "fill-slate-500"), bar(190, 90, 92), bar(190, 101, 70), (0, jsx_runtime_1.jsx)("rect", { x: "182", y: "120", width: "44.6", height: "16", className: "fill-slate-600" }), button(20, 44, 58, "Add block"), bar(26, 154, 90), bar(182, 154, 70)] }));
}
/** A page between a nested list of its parts and a panel of spacing and styles. */
function siteStylePanel() {
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [frame(92), (0, jsx_runtime_1.jsx)("path", { d: "M20 8 H32 V172 H20 A6 6 0 0 1 14 166 V14 A6 6 0 0 1 20 8 Z", className: "fill-slate-300" }), [0, 1, 2, 3, 4].map((i) => ((0, jsx_runtime_1.jsx)("rect", { x: "19", y: 20 + i * 20, width: "8", height: "8", rx: "2", className: i === 1 ? "fill-slate-700" : "fill-slate-400" }, i))), label(38, 27, "Body"), layerRows(40, 38, [[0, 30], [8, 24], [16, 18], [16, 22], [8, 26], [16, 16], [0, 28], [8, 20]]), (0, jsx_runtime_1.jsx)("rect", { x: "106", y: "8", width: "118", height: "164", className: "fill-slate-100" }), webPage(116, 22, 98, 136), label(234, 27, "Style"), (0, jsx_runtime_1.jsx)("rect", { x: "234", y: "36", width: "64", height: "48", rx: "2", className: "fill-slate-300" }), (0, jsx_runtime_1.jsx)("rect", { x: "243", y: "44", width: "46", height: "32", rx: "2", className: "fill-slate-100" }), (0, jsx_runtime_1.jsx)("rect", { x: "253", y: "53", width: "26", height: "14", rx: "1", className: "fill-slate-500" }), [0, 1, 2].map((i) => ((0, jsx_runtime_1.jsxs)("g", { children: [bar(234, 98 + i * 23, 20, "fill-slate-400"), (0, jsx_runtime_1.jsx)("rect", { x: "262", y: 94 + i * 23, width: "36", height: "13", rx: "2", strokeWidth: "1", className: "fill-white stroke-slate-300" })] }, i)))] }));
}
/** A narrow column of tools beside a page, with a bar on top. */
function siteCanvasToolbar() {
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [frame(), topStrip(), [0, 1].map((i) => ((0, jsx_runtime_1.jsx)("circle", { cx: 128 + i * 16, cy: "19", r: "4.5", className: "fill-slate-400" }, i))), label(204, 23, "Preview", "fill-slate-600", 10), button(254, 11.5, 44, "Publish"), (0, jsx_runtime_1.jsx)("rect", { x: "14", y: "30", width: "54", height: "142", className: "fill-white" }), (0, jsx_runtime_1.jsx)("line", { x1: "68", x2: "68", y1: "30", y2: "172", className: "stroke-slate-300" }), ["Add", "Pages", "Styles", "Store"].map((text, i) => ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("rect", { x: "34", y: 39 + i * 33, width: "14", height: "12", rx: "3", className: i === 0 ? "fill-slate-700" : "fill-slate-400" }), (0, jsx_runtime_1.jsx)("text", { x: "41", y: 61 + i * 33, fontSize: "9", textAnchor: "middle", className: "fill-slate-600", children: text })] }, text))), (0, jsx_runtime_1.jsx)("rect", { x: "69", y: "30", width: "237", height: "142", className: "fill-slate-100" }), webPage(98, 42, 178, 122)] }));
}
/** A shop's back office: a long menu, sales figures on top and a list of reminders. */
function storeAdmin() {
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [frame(82), ["Home", "Orders", "Products", "Customers"].map((text, i) => ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("rect", { x: "22", y: 19 + i * 19, width: "8", height: "8", rx: "2", className: i === 0 ? "fill-slate-700" : "fill-slate-400" }), label(35, 27 + i * 19, text, i === 0 ? "fill-slate-800" : "fill-slate-600", 10)] }, text))), label(22, 118, "Online store", "fill-slate-600", 10), bar(22, 128, 40), (0, jsx_runtime_1.jsx)("rect", { x: "110", y: "16", width: "182", height: "12", rx: "6", className: "fill-slate-200" }), ["Sales", "Visits"].map((text, i) => ((0, jsx_runtime_1.jsxs)("g", { children: [label(110 + i * 94, 45, text, "fill-slate-600", 10), chart(110 + i * 94, 51, 88, 40)] }, text))), [104, 86, 96].map((width, i) => ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("rect", { x: "110", y: 102 + i * 22, width: "182", height: "17", rx: "3", className: "fill-slate-100" }), (0, jsx_runtime_1.jsx)("circle", { cx: "121", cy: 110.5 + i * 22, r: "3.5", className: "fill-slate-400" }), bar(131, 108 + i * 22, width)] }, i)))] }));
}
/** One product being edited: a long menu, its name, a box with tabs and a publish box. */
function productForm() {
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("rect", { x: "14", y: "8", width: "292", height: "164", rx: "6", className: "fill-slate-100" }), (0, jsx_runtime_1.jsx)("path", { d: "M20 8 H76 V172 H20 A6 6 0 0 1 14 166 V14 A6 6 0 0 1 20 8 Z", className: "fill-slate-700" }), [38, 30, 42, 34, 28, 40, 32, 36, 26, 38].map((width, i) => ((0, jsx_runtime_1.jsx)("rect", { x: "22", y: 18 + i * 15, width: width, height: "5", rx: "2.5", className: i === 5 ? "fill-white" : "fill-slate-400" }, i))), (0, jsx_runtime_1.jsx)("rect", { x: "86", y: "16", width: "140", height: "19", rx: "2", strokeWidth: "1", className: "fill-white stroke-slate-300" }), label(92, 29, "Product name", "fill-slate-600", 10), (0, jsx_runtime_1.jsx)("rect", { x: "86", y: "42", width: "140", height: "122", rx: "2", strokeWidth: "1", className: "fill-white stroke-slate-300" }), label(92, 55, "Product data", "fill-slate-700", 10), (0, jsx_runtime_1.jsx)("line", { x1: "86", x2: "226", y1: "61", y2: "61", className: "stroke-slate-300" }), (0, jsx_runtime_1.jsx)("rect", { x: "86.5", y: "61.5", width: "45", height: "102", className: "fill-slate-200" }), (0, jsx_runtime_1.jsx)("rect", { x: "86.5", y: "61.5", width: "45", height: "20", className: "fill-white" }), ["General", "Stock", "Shipping"].map((text, i) => label(90, 75 + i * 20, text, i === 0 ? "fill-slate-800" : "fill-slate-500", 9)), ["Price", "Sale"].map((text, i) => ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("text", { x: "139", y: 80 + i * 25, fontSize: "9", className: "fill-slate-600", children: text }), (0, jsx_runtime_1.jsx)("rect", { x: "166", y: 70 + i * 25, width: "52", height: "14", rx: "2", strokeWidth: "1", className: "fill-white stroke-slate-300" })] }, text))), (0, jsx_runtime_1.jsx)("rect", { x: "234", y: "16", width: "64", height: "62", rx: "2", strokeWidth: "1", className: "fill-white stroke-slate-300" }), bar(241, 25, 40), bar(241, 36, 30), button(248, 54, 44, "Publish"), (0, jsx_runtime_1.jsx)("rect", { x: "234", y: "86", width: "64", height: "50", rx: "2", className: "fill-slate-300" })] }));
}
/** A shop's dashboard: three named menus, a bar of dates, activity figures and a graph. */
function storeThreeMenus() {
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [frame(82), ["Sell", "Improve", "Configure"].map((text, l) => ((0, jsx_runtime_1.jsxs)("g", { children: [label(22, 27 + l * 50, text), [44, 36].map((width, i) => bar(30, 35 + l * 50 + i * 11, width))] }, text))), (0, jsx_runtime_1.jsx)("rect", { x: "104", y: "16", width: "194", height: "16", rx: "3", className: "fill-slate-100" }), ["Day", "Month", "Year"].map((text, i) => label(112 + i * 36, 28, text, i === 1 ? "fill-slate-800" : "fill-slate-500", 10)), (0, jsx_runtime_1.jsx)("rect", { x: "104", y: "40", width: "62", height: "124", rx: "3", strokeWidth: "1", className: "fill-white stroke-slate-300" }), [0, 1, 2, 3].map((i) => ((0, jsx_runtime_1.jsxs)("g", { children: [bar(111, 50 + i * 29, 28), (0, jsx_runtime_1.jsx)("rect", { x: "146", y: 48 + i * 29, width: "13", height: "9", rx: "2", className: "fill-slate-400" }), (0, jsx_runtime_1.jsx)("line", { x1: "104", x2: "166", y1: 67 + i * 29, y2: 67 + i * 29, className: "stroke-slate-200" })] }, i))), chart(174, 40, 124, 72), [0, 1, 2].map((i) => ((0, jsx_runtime_1.jsxs)("g", { children: [bar(176, 124 + i * 14, 58 - i * 9), bar(270, 124 + i * 14, 22, "fill-slate-400")] }, i)))] }));
}
/** A seller's home page: a search bar, a row of tabs, alerts on the left and small charts. */
function sellerWorkspaces() {
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [frame(), topStrip("fill-slate-700"), [0, 1, 2].map((i) => ((0, jsx_runtime_1.jsx)("rect", { x: "22", y: 14 + i * 4, width: "11", height: "2", className: "fill-white" }, i))), (0, jsx_runtime_1.jsx)("rect", { x: "92", y: "13", width: "136", height: "12", rx: "6", className: "fill-white" }), ["Home", "Products", "Orders", "Payments", "Ads"].map((text, i) => label([24, 66, 123, 170, 230][i], 45, text, i === 0 ? "fill-slate-800" : "fill-slate-500", 10)), (0, jsx_runtime_1.jsx)("line", { x1: "14", x2: "306", y1: "52", y2: "52", className: "stroke-slate-300" }), (0, jsx_runtime_1.jsx)("line", { x1: "24", x2: "52", y1: "52", y2: "52", strokeWidth: "2", className: "stroke-slate-700" }), (0, jsx_runtime_1.jsx)("rect", { x: "22", y: "60", width: "82", height: "104", rx: "3", className: "fill-slate-100" }), label(29, 74, "Alerts", "fill-slate-700", 10), [52, 40, 48, 36].map((width, i) => ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("circle", { cx: "33", cy: 87 + i * 20, r: "3.5", className: i === 0 ? "fill-red-500" : "fill-slate-400" }), bar(42, 84.5 + i * 20, width)] }, i))), [0, 1, 2, 3].map((i) => chart(112 + (i % 2) * 95, 60 + Math.floor(i / 2) * 54, 89, 48))] }));
}
/** What you asked for and what came back, with a box to type in below. */
function chatPanel(width) {
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("rect", { x: "44", y: "20", width: width - 40, height: "20", rx: "5", className: "fill-slate-300" }), bar(51, 27.5, width - 62, "fill-slate-500"), [width - 22, width - 34, width - 28].map((w, i) => bar(24, 50 + i * 11, w)), (0, jsx_runtime_1.jsx)("rect", { x: "56", y: "88", width: width - 52, height: "18", rx: "5", className: "fill-slate-300" }), bar(63, 94.5, width - 72, "fill-slate-500"), [width - 30, width - 22].map((w, i) => bar(24, 116 + i * 11, w)), (0, jsx_runtime_1.jsx)("rect", { x: "22", y: "142", width: width - 18, height: "22", rx: "5", strokeWidth: "1", className: "fill-white stroke-slate-400" })] }));
}
/** A chat on the left and the app being built, running, on the right. */
function chatAndPreview() {
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [frame(104), chatPanel(104), ["Preview", "Files", "Code"].map((text, i) => label([128, 180, 216][i], 24, text, i === 0 ? "fill-slate-800" : "fill-slate-500", 10)), button(256, 11, 44, "Publish"), (0, jsx_runtime_1.jsx)("rect", { x: "118", y: "31", width: "188", height: "135", className: "fill-slate-100" }), (0, jsx_runtime_1.jsx)("rect", { x: "130", y: "40", width: "164", height: "118", rx: "3", strokeWidth: "1", className: "fill-white stroke-slate-300" }), label(140, 57, "Book a table", "fill-slate-700", 10), Array.from({ length: 15 }, (_, i) => ((0, jsx_runtime_1.jsx)("rect", { x: 140 + (i % 5) * 17, y: 65 + Math.floor(i / 5) * 17, width: "13", height: "13", rx: "2", className: i === 7 ? "fill-slate-700" : "fill-slate-200" }, i))), [0, 1, 2].map((i) => ((0, jsx_runtime_1.jsx)("rect", { x: "238", y: 65 + i * 17, width: "46", height: "13", rx: "2", strokeWidth: "1", className: "fill-white stroke-slate-300" }, i))), (0, jsx_runtime_1.jsx)("rect", { x: "140", y: "128", width: "144", height: "18", rx: "4", className: "fill-slate-500" })] }));
}
/** A chat on the left and, on the right, the app's dashboard with a list of its own. */
function chatAndDashboard() {
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [frame(104), chatPanel(104), (0, jsx_runtime_1.jsx)("rect", { x: "26", y: "146.5", width: "30", height: "13", rx: "3", className: "fill-slate-700" }), (0, jsx_runtime_1.jsx)("text", { x: "41", y: "156", fontSize: "9", fontWeight: "600", textAnchor: "middle", className: "fill-white", children: "Build" }), label(62, 156, "Discuss", "fill-slate-500", 9), label(128, 26, "Dashboard"), (0, jsx_runtime_1.jsx)("line", { x1: "118", x2: "306", y1: "34", y2: "34", className: "stroke-slate-300" }), ["Overview", "Users", "Data", "Domains", "Settings"].map((text, i) => label(128, 51 + i * 22, text, i === 0 ? "fill-slate-800" : "fill-slate-500", 9.5)), (0, jsx_runtime_1.jsx)("line", { x1: "180", x2: "180", y1: "34", y2: "172", className: "stroke-slate-200" }), [0, 1].map((i) => ((0, jsx_runtime_1.jsxs)("g", { children: [(0, jsx_runtime_1.jsx)("rect", { x: 190 + i * 56, y: "44", width: "50", height: "34", rx: "3", className: "fill-slate-100" }), bar(197 + i * 56, 51, 24), (0, jsx_runtime_1.jsx)("rect", { x: 197 + i * 56, y: "62", width: "18", height: "9", rx: "2", className: "fill-slate-500" })] }, i))), [0, 1, 2, 3, 4].map((i) => ((0, jsx_runtime_1.jsxs)("g", { children: [bar(192, 92 + i * 16, 44 - (i % 3) * 7), bar(262, 92 + i * 16, 32, "fill-slate-400"), (0, jsx_runtime_1.jsx)("line", { x1: "190", x2: "298", y1: 102.5 + i * 16, y2: 102.5 + i * 16, className: "stroke-slate-200" })] }, i)))] }));
}
