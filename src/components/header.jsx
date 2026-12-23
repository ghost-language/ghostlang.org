import Link from 'next/link'
import { Wisp } from '@/components/micro/wisp'
import { MobileMenu } from '@/components/mobile-menu'

/** The bar on small screens, where the sidebar is a drawer. */
export function Header(props) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between bg-paper/90 px-4 backdrop-blur-md sm:px-8 lg:hidden">
      <Link href="/" className="flex items-center gap-2.5 text-[17px] font-medium tracking-[-0.03em]">
        <Wisp className="h-7 w-7" />
        Ghost
      </Link>
      <MobileMenu {...props} />
    </header>
  )
}
