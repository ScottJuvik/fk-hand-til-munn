// Pieces of the "blåtime" twilight sky behind the home page's middle
// sections (the gradient itself is .blatime in globals.css).

// Fixed positions so server and client render the same: [left %, top %, size px, delay s]
const STARS: [number, number, number, number][] = [
  [4, 3, 2, 0], [11, 9, 1.5, 1.2], [19, 2, 2.5, 2.4], [27, 12, 1.5, 0.6], [36, 5, 2, 3.1],
  [44, 14, 1.5, 1.8], [53, 3, 2, 0.9], [61, 10, 1.5, 2.7], [69, 4, 2.5, 1.5], [77, 13, 1.5, 0.3],
  [85, 6, 2, 2.1], [93, 11, 1.5, 3.4], [8, 18, 1.5, 2.9], [31, 21, 2, 1.1], [57, 19, 1.5, 0.4],
  [73, 22, 2, 2.6], [96, 20, 1.5, 1.7], [15, 27, 1.5, 3.6], [48, 26, 1.5, 2.2], [88, 29, 1.5, 0.8],
]

// Stars twinkling in the dark upper part of the sky.
export function TwilightStars() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {STARS.map(([left, top, size, delay], i) => (
        <span
          key={i}
          className="twilight-star absolute rounded-full bg-white"
          style={{ left: `${left}%`, top: `${top}%`, width: size, height: size, animationDelay: `${delay}s` }}
        />
      ))}
    </div>
  )
}

// A row of snowy pine trees against the horizon. The trees are the same
// green as the Values section below, so the sky runs straight into it.
export function Treeline() {
  // Each tree: [x, height, width]
  const trees: [number, number, number][] = [
    [10, 70, 40], [44, 96, 50], [80, 62, 36], [112, 84, 44], [150, 110, 56], [192, 74, 40],
    [226, 92, 48], [262, 66, 36], [296, 104, 54], [338, 78, 42], [372, 90, 46], [410, 64, 36],
    [444, 100, 52], [486, 72, 40], [520, 88, 46], [556, 112, 58], [598, 70, 38], [632, 94, 50],
    [670, 66, 36], [704, 102, 54], [746, 80, 42], [782, 92, 48], [820, 68, 36], [854, 108, 56],
    [896, 76, 40], [930, 96, 50], [968, 64, 36], [1002, 90, 46], [1040, 114, 58], [1082, 72, 40],
    [1116, 98, 50], [1154, 70, 38], [1188, 86, 44],
  ]
  // Phones get only the first stretch of trees, in a viewBox about as wide as the
  // screen, so the trees keep their shape instead of being squeezed together.
  const phoneTrees = trees.filter(([x]) => x < 400)
  return (
    <div aria-hidden="true" className="relative -mt-4 h-24 md:h-32">
      <TreeSvg trees={phoneTrees} width={400} className="md:hidden" />
      <TreeSvg trees={trees} width={1200} className="hidden md:block" />
    </div>
  )
}

function TreeSvg({ trees, width, className }: { trees: [number, number, number][]; width: number; className: string }) {
  return (
    <svg viewBox={`0 0 ${width} 130`} preserveAspectRatio="none" className={`absolute inset-0 h-full w-full ${className}`}>
      <g fill="#0f271c">
        {trees.map(([x, h, w], i) => (
          <path
            key={i}
            d={`M${x} ${130 - h} L${x + w * 0.32} ${130 - h * 0.62} L${x + w * 0.16} ${130 - h * 0.62} L${x + w / 2} ${130 - h * 0.3} L${x + w * 0.3} ${130 - h * 0.3} L${x + w * 0.6} 130 L${x - w * 0.6} 130 L${x - w * 0.3} ${130 - h * 0.3} L${x - w / 2} ${130 - h * 0.3} L${x - w * 0.16} ${130 - h * 0.62} L${x - w * 0.32} ${130 - h * 0.62} Z`}
          />
        ))}
        <rect x="0" y="118" width={width} height="12" />
      </g>
      {/* Snow on the tips */}
      <g fill="#dfe9f5" opacity="0.85">
        {trees.map(([x, h, w], i) => (
          <path key={i} d={`M${x} ${130 - h} L${x + w * 0.12} ${130 - h * 0.86} L${x - w * 0.12} ${130 - h * 0.86} Z`} />
        ))}
      </g>
    </svg>
  )
}
