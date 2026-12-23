'use client'

import * as React from 'react'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { SECTIONS } from '@/lib/glyphs'
import { Glyph } from '@/components/micro/dots'
import { Wisp } from '@/components/micro/wisp'
import { NavigationLink } from '@/components/navigation-link'

const ROW =
  'flex h-12 w-full items-center gap-3 px-4 text-left text-[14.5px] transition-colors hover:bg-card focus-visible:outline-offset-[-3px] sm:px-6'

function Icon({ name }) {
  // Too small for the ghost's dots, so it is the solid mark here.
  if (name === 'ghost') {
    return <Wisp className="h-[18px] w-[18px] shrink-0" />
  }

  return <Glyph name={name} grid={false} className="h-[18px] w-[18px] shrink-0" />
}

/** The sections of the documentation, as folders. The one you are in is open. */
export function DocsNavigation({ sections, onNavigate }) {
  const pathname = usePathname()
  const current = Object.keys(sections).find(section => Object.values(sections[section]).includes(pathname))
  const [open, setOpen] = React.useState({})

  return Object.entries(sections).map(([section, links]) => {
    const shown = open[section] ?? section === current

    return (
      <div key={section} className="border-b border-line">
        <button
          type="button"
          aria-expanded={shown}
          onClick={() => setOpen(state => ({ ...state, [section]: !shown }))}
          className={ROW}
        >
          <Icon name={SECTIONS[section]} />
          <span className="min-w-0 flex-1 truncate">{section}</span>
          <svg viewBox="0 0 5 5" aria-hidden="true" className={cn('h-2.5 w-2.5 text-mute transition-transform', shown && 'rotate-90')}>
            <path d="M1.5.5h.01M2.5 1.5h.01M3.5 2.5h.01M2.5 3.5h.01M1.5 4.5h.01" className="stroke-current" strokeLinecap="round" />
          </svg>
        </button>

        {shown && (
          <ul className="px-1 pb-3 sm:px-3">
            {Object.entries(links).map(([name, href]) => (
              <li key={href}>
                <NavigationLink
                  href={href}
                  reveal
                  onClick={onNavigate}
                  className="flex h-8 items-center justify-between gap-2 rounded-lg pl-[42px] pr-3 text-[14px] text-mute after:h-1.5 after:w-1.5 after:rounded-full hover:bg-card hover:text-ink aria-[current]:bg-card aria-[current]:text-ink aria-[current]:after:bg-glow"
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
