'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

/**
 * A link that knows whether it leads to the page it is on, or `within` it, apart
 * from one page `except`ed because another link leads there. In a
 * list that scrolls, `reveal` brings the current one into view.
 */
export function NavigationLink({ href, within = false, except, reveal = false, className, ...props }) {
  const pathname = usePathname()
  const current = pathname === href || (within && pathname !== except && pathname.startsWith(`${href}/`))

  const ref = React.useRef(null)

  React.useEffect(() => {
    const list = reveal && current && ref.current.closest('[data-scroll]')

    if (list) {
      const offset = ref.current.getBoundingClientRect().top - list.getBoundingClientRect().top

      if (offset < 0 || offset > list.clientHeight - 60) {
        list.scrollTop += offset - list.clientHeight / 2
      }
    }
  }, [current, reveal])

  return (
    <Link
      ref={ref}
      href={href}
      aria-current={current ? 'page' : undefined}
      className={cn('transition-colors', className)}
      {...props}
    />
  )
}
