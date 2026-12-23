'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { SECTIONS } from '@/lib/glyphs'
import { Glyph } from '@/components/micro/dots'
import { Wisp } from '@/components/micro/wisp'
import { NavigationLink } from '@/components/navigation-link'

export const LINKS = [
  { name: 'Home', href: '/', glyph: 'ghost' },
  { name: 'Docs', href: '/docs', glyph: 'docs', within: true },
  { name: 'Download', href: '/download', glyph: 'download' },
  { name: 'Blog', href: '/blog', glyph: 'blog', within: true },
  { name: 'GitHub', href: 'https://github.com/ghost-language/ghost', glyph: 'github' },
]

const ROW =
  'flex h-9 w-full items-center gap-3 rounded-[10px] px-2.5 text-left text-[14.5px] transition-colors hover:bg-well aria-[current]:bg-paper aria-[current]:shadow-[0_1px_2px_rgb(16_18_21/0.08)]'

function Icon({ name }) {
  return <Glyph name={name} grid={false} className="h-[18px] w-[18px] shrink-0" />
}

/** The sections of the documentation, as folders. The one you are in is open. */
export function Sections({ sections, onNavigate }) {
  const pathname = usePathname()
  const current = Object.keys(sections).find(section => Object.values(sections[section]).includes(pathname))
  const [open, setOpen] = React.useState({})

  return Object.entries(sections).map(([section, links]) => {
    const shown = open[section] ?? section === current

    return (
      <div key={section}>
        <button
          type="button"
          aria-expanded={shown}
          onClick={() => setOpen(state => ({ ...state, [section]: !shown }))}
          className={cn(ROW, 'group')}
        >
          <Icon name={SECTIONS[section]} />
          <span className="min-w-0 flex-1 truncate">{section}</span>
          <svg viewBox="0 0 5 5" aria-hidden="true" className={cn('h-2.5 w-2.5 text-mute transition-transform', shown && 'rotate-90')}>
            <path d="M1.5.5h.01M2.5 1.5h.01M3.5 2.5h.01M2.5 3.5h.01M1.5 4.5h.01" className="stroke-current" strokeLinecap="round" />
          </svg>
        </button>

        {shown && (
          <ul className="my-1 ml-[18px] border-l border-line pl-2">
            {Object.entries(links).map(([name, href]) => (
              <li key={href}>
                <NavigationLink
                  href={href}
                  reveal
                  onClick={onNavigate}
                  className="flex h-8 items-center justify-between gap-2 rounded-lg px-3 text-[14px] text-mute after:h-1.5 after:w-1.5 after:rounded-full hover:bg-well hover:text-ink aria-[current]:bg-paper aria-[current]:text-ink aria-[current]:shadow-[0_1px_2px_rgb(16_18_21/0.08)] aria-[current]:after:bg-glow"
                >
                  {name}
                </NavigationLink>
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  })
}

export function MainLinks({ rail = false, onNavigate }) {
  return (
    <ul className="space-y-0.5">
      {LINKS.map(({ name, href, glyph, within }) => (
        <li key={href}>
          <NavigationLink
            href={href}
            within={within}
            onClick={onNavigate}
            title={rail ? name : undefined}
            className={cn(ROW, rail && 'justify-center px-0')}
          >
            <Icon name={glyph} />
            <span className={rail ? 'sr-only' : ''}>{name}</span>
          </NavigationLink>
        </li>
      ))}
    </ul>
  )
}

/** How much of the test suite the Rust version passes, as twenty dots. */
export function Progress({ passing, total, onNavigate }) {
  const full = Math.round((passing / total) * 20)

  return (
    <Link href="/#rust" onClick={onNavigate} className="block rounded-[14px] border border-line bg-paper p-3.5 transition-colors hover:border-faint">
      <span className="flex items-baseline justify-between gap-2">
        <span className="text-[13.5px] font-medium">Moving to Rust</span>
        <span className="font-mono text-xs text-mute">{Math.round((passing / total) * 100)}%</span>
      </span>
      <svg viewBox="0 0 20 1" aria-hidden="true" className="mt-2.5 block w-full">
        {Array.from({ length: 20 }, (_, i) => (
          <circle key={i} cx={i + 0.5} cy="0.5" r={i <= full ? 0.38 : 0.16} className={i < full ? 'fill-ink' : i === full ? 'fill-glow' : 'fill-faint'} />
        ))}
      </svg>
    </Link>
  )
}

export function Sidebar({ sections, passing, total }) {
  const [rail, setRail] = React.useState(false)

  return (
    <aside
      className={cn(
        'island sticky top-2 my-2 ml-2 hidden h-[calc(100vh-16px)] shrink-0 flex-col p-2 transition-[width] duration-200 motion-reduce:transition-none lg:flex',
        rail ? 'w-[56px]' : 'w-[252px]'
      )}
    >
      <div className={cn('mb-3 flex h-11 items-center', rail ? 'justify-center' : 'justify-between pl-2')}>
        {!rail && (
          <Link href="/" className="flex items-center gap-2.5 text-[17px] font-medium tracking-[-0.03em]">
            <Wisp className="h-7 w-7" />
            Ghost
          </Link>
        )}
        <button
          type="button"
          aria-expanded={!rail}
          aria-label={rail ? 'Open the sidebar' : 'Close the sidebar'}
          onClick={() => setRail(!rail)}
          className="grid h-9 w-9 place-items-center rounded-[10px] text-mute transition-colors hover:bg-well hover:text-ink"
        >
          <Icon name="panel" />
        </button>
      </div>

      <nav aria-label="Main"><MainLinks rail={rail} /></nav>

      {!rail && (
        <>
          <nav aria-label="Documentation" data-scroll className="scrollbar-thin -mr-1 mt-6 min-h-0 flex-1 overflow-y-auto pb-4 pr-1">
            <h2 className="mb-1.5 px-2.5 text-[13px] text-mute">Documentation</h2>
            <Sections sections={sections} />
          </nav>
          <Progress passing={passing} total={total} />
        </>
      )}
    </aside>
  )
}
