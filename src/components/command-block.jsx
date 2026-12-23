'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

export function CommandBlock({ commands, className }) {
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    if (!copied) {
      return
    }

    const timeout = setTimeout(() => setCopied(false), 2000)

    return () => clearTimeout(timeout)
  }, [copied])

  async function copy() {
    try {
      await navigator.clipboard.writeText(commands.join('\n'))
      setCopied(true)
    } catch (error) {
      // Clipboard access is refused outside a secure context, and on a browser
      // that asks for permission first. The commands are on screen either way.
    }
  }

  return (
    <div className={cn('flex min-w-0 items-start gap-2 rounded-well bg-card p-1.5 pl-4', className)}>
      <pre className="scrollbar-thin min-w-0 flex-1 overflow-x-auto py-2 font-mono text-[13px] leading-6">
        <code>
          {commands.map(command => (
            <span key={command} className="block whitespace-pre">
              <span className="select-none text-faint">$ </span>
              {command}
            </span>
          ))}
        </code>
      </pre>

      <button
        type="button"
        onClick={copy}
        className="h-9 shrink-0 rounded-lg px-3 text-sm text-mute transition-colors hover:bg-well hover:text-ink"
      >
        <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
      </button>
    </div>
  )
}
