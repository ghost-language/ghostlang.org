import { DotPath } from '@/components/micro/dots'
import { benchmarks, conformance, phases } from '@/lib/rust-progress'

const COLUMNS = 76

/** Every case in the conformance suite: a full dot passes, a small one waits. */
export function Conformance() {
  return (
    <div className="space-y-4">
      {conformance.map(({ name, passing, total }) => {
        const points = Array.from({ length: total }, (_, i) => [(i % COLUMNS) + 0.5, Math.floor(i / COLUMNS) + 0.5])

        return (
          <div key={name}>
            <div className="mb-1.5 flex justify-between gap-4 font-mono text-xs leading-5">
              <span>{name}</span>
              <span className="whitespace-nowrap text-mute">{passing} / {total}</span>
            </div>

            <svg viewBox={`0 0 ${COLUMNS} ${Math.ceil(total / COLUMNS)}`} className="block w-full" aria-hidden="true">
              <DotPath points={points.slice(passing)} size={0.3} className="stroke-faint" />
              <DotPath points={points.slice(0, passing)} size={0.78} />
            </svg>
          </div>
        )
      })}
    </div>
  )
}

export function Phases() {
  return (
    <ol className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-4 lg:grid-cols-[repeat(11,minmax(0,1fr))] lg:gap-x-2">
      {phases.map(({ name, state }) => (
        <li key={name} className="min-w-0">
          <span
            aria-hidden="true"
            className={`block h-3 rounded-full ${
              state === 'done' ? 'bg-ink' : state === 'next' ? 'bg-glow' : 'border border-faint'
            }`}
          />
          <span className={`mt-2 block text-[13px] leading-tight ${state ? 'text-ink' : 'text-mute'}`}>
            {name}
            <span className="sr-only">{state === 'done' ? ' (done)' : state === 'next' ? ' (next)' : ' (to come)'}</span>
          </span>
        </li>
      ))}
    </ol>
  )
}

export function Benchmarks() {
  return (
    <dl className="flex flex-1 flex-col justify-between gap-6">
      {benchmarks.map(({ name, go, rust }) => (
        <div key={name}>
          <dt className="mb-2 flex items-baseline justify-between">
            <span className="font-mono text-xs">{name}</span>
            <span className="text-2xl font-medium tracking-tight">{Math.round(go / rust)}×</span>
          </dt>
          {[['Go', go, 'bg-faint'], ['Rust', rust, 'bg-ink']].map(([label, ms, color]) => (
            <dd key={label} className="grid grid-cols-[34px_minmax(0,1fr)_64px] items-center gap-2 font-mono text-xs leading-5 text-mute">
              <span>{label}</span>
              <span className={`h-2 rounded-full ${color}`} style={{ width: `max(8px, ${(ms / go) * 100}%)` }} />
              <span className="text-right">{ms.toLocaleString('en')} ms</span>
            </dd>
          ))}
        </div>
      ))}
    </dl>
  )
}

const TOKENS = ['return', 'w', '*', 'h', '+', '4']

// What the compiler makes of `return w * h + 4` in a function of `w` and `h`:
// the parameters are in registers 1 and 2, and 3 is for working values.
const CODE = [
  ['multiply', 'r3', 'r1', 'r2'],
  ['add', 'r3', 'r3', '4'],
  ['return', 'r3'],
]

function Stage({ name, children }) {
  return (
    <li className="flex min-w-0 flex-col border-t border-line px-4 py-6 sm:p-8 sm:even:border-l lg:[&:not(:first-child)]:border-l">
      <span className="text-[13px] text-mute">{name}</span>
      <div className="flex flex-1 items-center pt-4 sm:min-h-[132px] sm:pt-0">{children}</div>
    </li>
  )
}

/** One line of Ghost at each step on its way to the machine. */
export function Pipeline() {
  const nodes = [[90, 14, '+'], [52, 56, '*'], [128, 56, '4'], [24, 98, 'w'], [80, 98, 'h']]

  return (
    <ol className="grid sm:grid-cols-2 lg:grid-cols-4">
      <Stage name="Source">
        <code className="font-mono text-[15px]">return w * h + 4</code>
      </Stage>

      <Stage name="Tokens">
        <span className="flex flex-wrap gap-1.5 font-mono text-[13px]">
          {TOKENS.map(token => <span key={token} className="rounded-full bg-ink px-2 leading-6 text-paper">{token}</span>)}
        </span>
      </Stage>

      <Stage name="Tree">
        <svg viewBox="0 0 150 112" className="h-[116px]" role="img" aria-label="Plus, over times and 4, with times over w and h">
          <path d="M90 14L52 56M90 14L128 56M52 56L24 98M52 56L80 98" className="stroke-ink" strokeWidth="1.2" strokeDasharray="0.1 4" strokeLinecap="round" />
          {nodes.map(([x, y, text]) => (
            <g key={text}>
              <circle cx={x} cy={y} r="13" className="fill-ink" />
              <text x={x} y={y + 4.5} textAnchor="middle" className="fill-paper font-mono text-[13px]">{text}</text>
            </g>
          ))}
        </svg>
      </Stage>

      <Stage name="Bytecode">
        <span className="grid grid-cols-[auto_auto_auto_auto] gap-x-3 font-mono text-[13px] leading-7">
          {CODE.flatMap((row, y) =>
            Array.from({ length: 4 }, (_, x) => (
              <span key={`${y},${x}`} className={x === 1 ? 'text-mute' : ''}>{row[x]}</span>
            ))
          )}
        </span>
      </Stage>
    </ol>
  )
}
