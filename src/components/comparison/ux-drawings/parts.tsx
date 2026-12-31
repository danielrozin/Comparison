// Small pieces that the layout drawings share.

/** A line of text, as a rounded bar. */
export function bar(x: number, y: number, width: number, shade = "fill-slate-300") {
  return <rect key={`${x}-${y}`} x={x} y={y} width={width} height="5" rx="2.5" className={shade} />;
}

/** The outer window, with an optional darker strip on the left. */
export function frame(left = 0) {
  return (
    <>
      <rect x="14" y="8" width="292" height="164" rx="6" className="fill-white" />
      {left > 0 && <path d={`M20 8 H${14 + left} V172 H20 A6 6 0 0 1 14 166 V14 A6 6 0 0 1 20 8 Z`} className="fill-slate-200" />}
    </>
  );
}

/** Rows in a list of layers, some tucked under others. */
export function layerRows(x: number, y: number, rows: [indent: number, width: number][]) {
  return rows.map(([indent, width], i) => (
    <g key={i}>
      <rect x={x + indent} y={y + i * 15} width="7" height="7" rx="1.5" className="fill-slate-400" />
      {bar(x + indent + 11, y + 1 + i * 15, width)}
    </g>
  ));
}

/** A word in a menu, a heading or a tab. */
export function label(x: number, y: number, text: string, shade = "fill-slate-700", size = 11) {
  return (
    <text key={`${x}-${y}`} x={x} y={y} fontSize={size} fontWeight="600" className={shade}>
      {text}
    </text>
  );
}

/** A dark button with a word on it. */
export function button(x: number, y: number, width: number, text: string) {
  return (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={width} height="15" rx="4" className="fill-slate-700" />
      <text x={x + width / 2} y={y + 10.8} fontSize="9" fontWeight="600" textAnchor="middle" className="fill-white">
        {text}
      </text>
    </g>
  );
}

/** The strip along the top of a window. */
export function topStrip(shade = "fill-slate-200") {
  return <path d="M20 8 H300 A6 6 0 0 1 306 14 V30 H14 V14 A6 6 0 0 1 20 8 Z" className={shade} />;
}

/** What you asked for and what came back, with a box to type in below. */
export function chatPanel(width: number) {
  return (
    <>
      <rect x="44" y="20" width={width - 40} height="20" rx="5" className="fill-slate-300" />
      {bar(51, 27.5, width - 62, "fill-slate-500")}
      {[width - 22, width - 34, width - 28].map((w, i) => bar(24, 50 + i * 11, w))}
      <rect x="56" y="88" width={width - 52} height="18" rx="5" className="fill-slate-300" />
      {bar(63, 94.5, width - 72, "fill-slate-500")}
      {[width - 30, width - 22].map((w, i) => bar(24, 116 + i * 11, w))}
      <rect x="22" y="142" width={width - 18} height="22" rx="5" strokeWidth="1" className="fill-white stroke-slate-400" />
    </>
  );
}
