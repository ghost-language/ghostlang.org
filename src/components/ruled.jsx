import { cn } from '@/lib/utils'

/** The mark where two lines meet. */
export function Joint({ className }) {
  return <span aria-hidden="true" className={cn('absolute z-10 hidden h-[7px] w-[7px] rounded-full bg-ink ring-4 ring-paper sm:block', className)} />
}

/**
 * A part of a page between two lines. One runs the width of the window above
 * it, and the pair down its sides carries on from the part before. The `last`
 * one marks its lower corners too.
 */
export function Ruled({ id, first = false, last = false, className, children }) {
  return (
    <section id={id} className={first ? '' : 'border-t border-line'}>
      <div className="relative mx-auto w-full max-w-[1120px] border-line sm:w-[calc(100%-32px)] sm:border-x">
        {!first && (
          <>
            <Joint className="-left-1 -top-1" />
            <Joint className="-right-1 -top-1" />
          </>
        )}
        {last && (
          <>
            <Joint className="-bottom-1 -left-1" />
            <Joint className="-bottom-1 -right-1" />
          </>
        )}
        <div className={className}>{children}</div>
      </div>
    </section>
  )
}

/** The top of a page: what it is called, and a line about it. */
export function RuledTitle({ title, children }) {
  return (
    <Ruled first className="px-4 pb-10 pt-8 sm:px-8 lg:pb-14 lg:pt-16">
      <h1 className="title break-words text-4xl leading-none sm:text-[44px]">{title}</h1>
      {children && <p className="mt-4 max-w-[60ch] text-[17px] text-mute">{children}</p>}
    </Ruled>
  )
}
