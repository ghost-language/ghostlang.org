import { DotPath } from '@/components/micro/dots'
import { glyphs, sprite, waving } from '@/lib/glyphs'

const area = (points, values, scale) =>
  points.map(([x, y], i) => <circle key={`${x},${y}`} cx={x} cy={y} r={Math.sqrt(values[i]) * scale} />)

/**
 * `[[1, 2, 3], [4, 5, 6]] + [10, 20, 30]`, each number a dot of that area. The
 * second row of the right side is not there: it is the first one, repeated.
 */
export function Broadcast({ className }) {
  const left = [1, 2, 3, 4, 5, 6]
  const right = [10, 20, 30]
  const place = (from, count) => Array.from({ length: count }, (_, i) => [from + (i % 3) * 38, 34 + Math.floor(i / 3) * 40])

  return (
    <svg
      viewBox="0 0 428 108"
      className={className}
      role="img"
      aria-label="Two rows of three numbers plus one row of three, which is repeated to fit"
    >
      <g className="fill-ink">
        {area(place(22, 6), left, 3)}
        {area(place(174, 3), right, 3)}
        {area(place(326, 6), left.map((n, i) => n + right[i % 3]), 3)}
      </g>
      <g className="fill-none stroke-mute" strokeWidth="1.2" strokeDasharray="0.1 3.6" strokeLinecap="round">
        {area(place(174, 6).slice(3), right, 3)}
      </g>
      <g className="stroke-ink" strokeWidth="2.4" strokeLinecap="round">
        <path d="M136 48v12M130 54h12" />
        <path d="M284 51h12M284 57h12" />
      </g>
    </svg>
  )
}

/** Where a script runs when another program embeds Ghost. */
export function Rings({ className }) {
  const center = [170, 118]
  const ring = (radius, count) =>
    Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2

      return [+(center[0] + Math.cos(angle) * radius).toFixed(2), +(center[1] + Math.sin(angle) * radius).toFixed(2)]
    })

  const callouts = [
    { from: [159, 109], elbow: [92, 40], end: 80, text: 'A script', anchor: 'end' },
    { from: [204, 96], elbow: [258, 40], end: 270, text: 'Ghost' },
    { from: [118, 146], elbow: [92, 196], end: 80, text: 'Functions', anchor: 'end', second: 'you add' },
    { from: [240, 164], elbow: [262, 196], end: 274, text: 'Your', second: 'program' },
  ]

  return (
    <svg
      viewBox="0 0 340 236"
      className={className}
      role="img"
      aria-label="Rings around each other: a script runs inside Ghost, which reaches the functions you add, inside your program"
    >
      <defs>
        <radialGradient id="script">
          <stop offset="0" stopColor="var(--glow)" />
          <stop offset="0.5" stopColor="var(--glow)" stopOpacity="0.8" />
          <stop offset="1" stopColor="var(--glow)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <DotPath points={ring(24, 16)} size={3.4} className="stroke-faint" />
      <DotPath points={ring(41, 26)} size={4} />
      <DotPath points={ring(59, 38)} size={3.4} className="stroke-faint" />
      <DotPath points={ring(84, 48)} size={4} />
      <circle cx={center[0]} cy={center[1]} r="14" fill="url(#script)" />
      {callouts.map(({ from, elbow, end, text, second, anchor = 'start' }) => (
        <g key={text}>
          <path d={`M${from}L${elbow}H${end}`} fill="none" strokeWidth="1.1" className="stroke-ink" />
          <circle cx={from[0]} cy={from[1]} r="3" className="fill-ink" />
          <text
            x={anchor === 'end' ? end - 5 : end + 5}
            y={elbow[1] + 4}
            textAnchor={anchor}
            className="fill-ink font-mono text-[11.5px]"
          >
            {text}
            {second && <tspan x={anchor === 'end' ? end - 5 : end + 5} dy="15">{second}</tspan>}
          </text>
        </g>
      ))}
    </svg>
  )
}

/** Wisp in dots, waving: its arm goes up and down a few times, and stays up. */
export function WavingWisp({ className }) {
  const down = glyphs.ghost
  const up = [...waving, ...sprite.up]
  const cells = test => up.flatMap((row, y) => Array.from(row).flatMap((_, x) => (
    test(up[y][x] === '#', down[y][x] === '#') ? [[x + 0.5, y + 0.5]] : []
  )))

  return (
    <svg viewBox={`0 0 ${up[0].length} ${up.length}`} className={className} role="img" aria-label="A ghost, waving">
      <DotPath points={cells((a, b) => !(a && b))} size={0.36} className="stroke-faint" />
      <DotPath points={cells((a, b) => a && b)} size={0.88} className="stroke-current" />
      <DotPath points={cells((a, b) => a && !b)} size={0.88} className="arm-up stroke-current" />
      <DotPath points={cells((a, b) => b && !a)} size={0.88} className="arm-down stroke-current" />
    </svg>
  )
}

/** A small screen with a small game on it. */
export function Screen({ className }) {
  const WIDTH = 60
  const HEIGHT = 34
  const ground = x => 27 + Math.round(Math.sin(x / 5) * 1.2 + Math.sin(x / 2.3) * 0.6)
  const sky = []
  const land = []
  const stars = [[6, 5], [15, 10], [23, 4], [34, 8], [41, 13], [55, 17], [9, 17], [28, 14]]

  for (let y = 0; y < HEIGHT; y++) {
    for (let x = 0; x < WIDTH; x++) {
      (y >= ground(x) ? land : sky).push([x + 0.5, y + 0.5])
    }
  }

  const moon = sky.filter(([x, y]) => Math.hypot(x - 48.5, y - 8.5) < 4.2)
  const part = (rows, top) => rows.flatMap((row, y) =>
    Array.from(row).flatMap((cell, x) => (cell === '#' ? [[x + 0.5, y + top + 11.5]] : []))
  )

  return (
    <svg viewBox={`-2 -2 ${WIDTH + 4} ${HEIGHT + 4}`} className={className} role="img" aria-label="A ghost crossing a hill at night, on a screen made of dots">
      <DotPath points={sky} size={0.24} className="stroke-[#4a4e56]" />
      <DotPath points={land.filter(([x, y]) => y - 0.5 === ground(x - 0.5))} size={0.86} className="stroke-paper" />
      <DotPath points={land.filter(([x, y]) => y - 0.5 !== ground(x - 0.5))} size={0.5} className="stroke-[#8b9099]" />
      <DotPath points={stars.map(([x, y]) => [x + 0.5, y + 0.5])} size={0.6} className="stroke-paper" />
      <DotPath points={moon} size={0.86} className="stroke-glow" />
      <clipPath id="screen"><path d={`M0 0h${WIDTH}v${HEIGHT}h-${WIDTH}z`} /></clipPath>
      <g clipPath="url(#screen)">
        <g className="sprite-drift">
          <g className="sprite-hover">
            <DotPath points={part(sprite.body, 0)} size={0.9} className="stroke-paper" />
            <DotPath points={part(sprite.up, 9)} size={0.9} className="sprite-up stroke-paper" />
            <DotPath points={part(sprite.down, 9)} size={0.9} className="sprite-down stroke-paper" />
            <DotPath points={part(sprite.lids, 4)} size={0.9} className="sprite-lids stroke-paper" />
          </g>
        </g>
      </g>
    </svg>
  )
}
