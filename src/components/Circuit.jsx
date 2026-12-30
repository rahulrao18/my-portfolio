// Decorative circuit lines and code bars behind the hero photo.
// Coordinates match a 320x396 card at (0, 0); the SVG extends 80px past its sides and 50px above and below.
const wires = [
  'M357 -14 V92 H320',
  'M320 272 H372 V335 H320',
  'M110 396 V428 H-22 V228 H0', // runs up through the highlight labels in Hero
]

const nodes = [[285, -34], [350, -28], [364, 290], [-30, 420]]
const dots = [[357, 42], [34, 428]]

// [x, y, width] of each bar, laid out like lines of code.
const bars = [
  [-70, -18, 38], [-28, -18, 26], [2, -18, 70],
  [-62, -8, 48], [-10, -8, 34],
  [-54, 2, 20], [-30, 2, 44],
  [-62, 26, 56], [-2, 26, 22],
  [-54, 36, 30], [-20, 36, 40],
  [-54, 46, 46], [-70, 56, 52],
  [292, 372, 34], [330, 372, 52],
  [272, 388, 50], [326, 388, 18],
  [254, 420, 16], [274, 420, 30], [308, 420, 24],
  [268, 434, 22], [294, 434, 26],
]

export default function Circuit() {
  return (
    <svg aria-hidden="true" viewBox="-80 -50 480 496" preserveAspectRatio="none" fill="none" className="dark-fx pointer-events-none absolute -left-1/4 -top-[12.6%] h-[125.2%] w-[150%]">
      <g fill="rgba(255,255,255,.18)">
        {/* The bars type out one after another. The two blocks (left of x = 0, and the rest) run side by side. */}
        {bars.map(([x, y, width], i) => {
          const line = x < 0 ? i : i - bars.findIndex(([left]) => left > 0)
          return <rect key={`${x} ${y}`} x={x} y={y} width={width} height="4" rx="2" className="origin-left animate-type [transform-box:fill-box]" style={{ animationDelay: `${line * 0.3}s` }} />
        })}
        <rect x="-64" y="67" width="4" height="9" fill="#fb7185" className="animate-blink" />
        <rect x="324" y="432" width="4" height="8" fill="#fb7185" className="animate-blink" />
      </g>
      <g fill="rgba(255,255,255,.35)" fontSize="9" className="font-mono">
        <text x="-72" y="-28">src {'{'}</text>
        <text x="-66" y="16">{'}'}</text>
        <text x="-72" y="74">{'}'}</text>
      </g>
      <path d="M215 -28 H285" stroke="rgba(255,255,255,.3)" strokeDasharray="4 4" />
      {wires.map((d, i) => (
        <g key={d}>
          <path d={d} stroke="rgba(255,255,255,.28)" />
          {/* A short red pulse that travels along the wire. */}
          <path d={d} pathLength="100" stroke="#fb7185" strokeWidth="2" strokeLinecap="round" strokeDasharray="10 90" className="animate-flow" style={{ animationDelay: `${i * -1}s` }} />
        </g>
      ))}
      {nodes.map(([x, y]) => <rect key={`${x} ${y}`} x={x} y={y} width="14" height="14" rx="3" fill="#3f0d14" stroke="#e11d48" />)}
      {dots.map(([x, y]) => <circle key={`${x} ${y}`} cx={x} cy={y} r="3.5" fill="#fb7185" className="animate-pulse" />)}
    </svg>
  )
}
