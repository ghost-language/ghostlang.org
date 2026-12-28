import { cn } from '@/lib/utils'

/**
 * A document as a row of bars, one for each paragraph and as wide as the
 * paragraph is long. Of a long document, only every so many are drawn.
 */
export function Bars({ paragraphs, count = 18, className }) {
  const step = Math.max(1, paragraphs.length / count)
  const widths = Array.from(
    { length: Math.min(count, paragraphs.length) },
    (_, i) => 2 + Math.min(12, paragraphs[Math.floor(i * step)] / 4)
  )

  let x = 0
  const bars = widths.map(width => {
    const at = x

    x += width + 3.5

    return <rect key={at} x={at} width={width} height="22" rx={Math.min(width / 2, 5)} />
  })

  return (
    <svg
      viewBox={`0 0 ${Math.max(1, x - 3.5)} 22`}
      style={{ width: Math.max(1, x - 3.5) }}
      className={cn('h-[22px] max-w-full fill-ink', className)}
      preserveAspectRatio="xMinYMid meet"
      aria-hidden="true"
    >
      {bars}
    </svg>
  )
}

/** A file seen from far away: a pill for every run of characters. */
export function Minimap({ code, className }) {
  const lines = code.split('\n')
  const runs = lines.flatMap((line, y) =>
    Array.from(line.matchAll(/\S+/g)).map(match => {
      const from = match.index + 0.5
      const length = Math.max(0.01, match[0].length - 1)

      return `M${from} ${y * 2.4 + 1}h${length}`
    })
  )

  return (
    <svg
      viewBox={`0 0 64 ${lines.length * 2.4}`}
      className={className}
      preserveAspectRatio="xMinYMin meet"
      aria-hidden="true"
    >
      <path d={runs.join('')} fill="none" strokeWidth="1.3" strokeLinecap="round" className="stroke-current" />
    </svg>
  )
}
