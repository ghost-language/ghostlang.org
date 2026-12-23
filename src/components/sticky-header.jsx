'use client'

import * as React from 'react'

/** A header that stays in view, and draws a line under itself once the page has moved. */
export function StickyHeader({ children }) {
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    const update = () => setScrolled(window.scrollY > 0)

    update()
    window.addEventListener('scroll', update, { passive: true })

    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <header className={`sticky top-0 z-30 border-b bg-paper transition-colors ${scrolled ? 'border-line' : 'border-transparent'}`}>
      {children}
    </header>
  )
}
