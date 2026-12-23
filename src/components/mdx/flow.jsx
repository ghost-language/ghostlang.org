/** What something turns into, step by step. */
export function Flow({ steps }) {
  return (
    <ol className="wide not-prose my-8 flex flex-wrap items-center gap-y-3 font-mono text-[13px]">
      {steps.map((step, i) => (
        <li key={step} className="flex items-center">
          {i > 0 && (
            <span aria-hidden="true" className="mx-3 flex gap-1">
              {[0, 1, 2].map(n => <span key={n} className={`h-1.5 w-1.5 rounded-full ${n === 2 ? 'bg-glow' : 'bg-faint'}`} />)}
            </span>
          )}
          <span className="rounded-full bg-ink px-4 leading-8 text-paper">{step}</span>
        </li>
      ))}
    </ol>
  )
}
