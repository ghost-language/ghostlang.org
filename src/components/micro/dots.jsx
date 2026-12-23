import { glyphs } from '@/lib/glyphs'

/**
 * Many dots as one path. A line with no length and round ends is a dot, which
 * keeps two thousand of them to a few kilobytes of markup.
 */
export function dots(points) {
  return points.map(([x, y]) => `M${x} ${y}h.01`).join('')
}

export function DotPath({ points, size, className = 'stroke-ink' }) {
  if (points.length === 0) {
    return null
  }

  return <path d={dots(points)} fill="none" strokeLinecap="round" strokeWidth={size} className={className} />
}

/** A glyph on its grid. */
export function Glyph({ name, className, grid = true }) {
  const rows = glyphs[name]
  const lit = []
  const glowing = []
  const empty = []

  rows.forEach((row, y) => {
    Array.from(row).forEach((cell, x) => {
      (cell === '#' ? lit : cell === 'o' ? glowing : empty).push([x + 0.5, y + 0.5])
    })
  })

  return (
    <svg viewBox={`0 0 ${rows[0].length} ${rows.length}`} className={className} aria-hidden="true">
      {grid && <DotPath points={empty} size={0.36} className="stroke-faint" />}
      <DotPath points={lit} size={0.88} className="stroke-current" />
      <DotPath points={glowing} size={0.88} className="stroke-glow" />
    </svg>
  )
}
