'use client'

import * as React from 'react'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

/**
 * A header that stays in view, and draws a line under itself once the page has
 * moved. The documentation fills the window, so there the header does too.
 */
export function StickyHeader({ className, children }) {
  const wide = usePathname().startsWith('/docs')
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const update = () => setScrolled(window.scrollY > 0)

    update()
    window.addEventListener('scroll', update, { passive: true })

    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <header className={`sticky top-0 z-30 border-b bg-paper transition-colors ${scrolled ? 'border-line' : 'border-transparent'}`}>
      <div className={cn('mx-auto w-full px-4', wide ? 'sm:px-6' : 'max-w-[1120px] sm:px-8', className)}>{children}</div>
    </header>
  )
}
