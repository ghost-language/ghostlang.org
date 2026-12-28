import Link from 'next/link'
import { cn } from '@/lib/utils'

function PageLink({ page, label, className }) {
  return (
    <Link
      href={page.href}
      className={cn('block border-line px-4 py-6 transition-colors hover:bg-card focus-visible:outline-offset-[-3px] sm:p-8', className)}
    >
      <span className="block text-[13px] text-mute">{label}</span>
      <span className="mt-1 block text-[17px] font-medium tracking-[-0.02em]">{page.name}</span>
    </Link>
  )
}

/** The pages either side of this one, in two cells that fill the width. */
export function PageLinks({ previous, next, labels = ['Previous', 'Next'] }) {
  return (
    <nav aria-label="Pages" className="grid sm:grid-cols-2">
      {previous && <PageLink page={previous} label={labels[0]} />}
      {next && (
        <PageLink
          page={next}
          label={labels[1]}
          className={cn('sm:col-start-2 sm:border-l sm:text-right', previous && 'max-sm:border-t')}
        />
      )}
    </nav>
  )
}
