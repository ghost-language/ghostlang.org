import Link from 'next/link'
import { navigation } from 'contentlayer/generated'
import { Glyph } from '@/components/micro/dots'
import { MobileMenu } from '@/components/mobile-menu'
import { NavigationLink } from '@/components/navigation-link'

const LINKS = [
  { name: 'Docs', href: '/docs' },
  { name: 'Download', href: '/download' },
  { name: 'Blog', href: '/blog' },
]

const GITHUB = 'https://github.com/ghost-language/ghost'

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-paper/90 backdrop-blur-md">
      <div className="page flex h-[72px] items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3 text-[19px] font-medium tracking-[-0.03em]">
          <Glyph name="ghost" grid={false} className="h-7 w-7" />
          Ghost
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 text-[15px] md:flex">
          {LINKS.map(link => (
            <NavigationLink key={link.href} href={link.href} within className="text-mute hover:text-ink aria-[current]:text-ink">
              {link.name}
            </NavigationLink>
          ))}
          <a href={GITHUB} className="text-mute transition-colors hover:text-ink">GitHub</a>
        </nav>

        <MobileMenu links={[...LINKS, { name: 'GitHub', href: GITHUB }]} sections={navigation.links} />
      </div>
    </header>
  )
}
