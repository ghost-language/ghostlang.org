import Link from 'next/link'
import { navigation } from 'contentlayer/generated'
import { Wisp } from '@/components/micro/wisp'
import { MobileMenu } from '@/components/mobile-menu'
import { NavigationLink } from '@/components/navigation-link'

const LINKS = [
  { name: 'Docs', href: '/docs', within: true, except: '/docs/lumen' },
  { name: 'Lumen', href: '/docs/lumen' },
  { name: 'Blog', href: '/blog', within: true },
  { name: 'GitHub', href: 'https://github.com/ghost-language/ghost' },
]

export function Header() {
  return (
    <header className="sticky top-2 z-30 mx-2 mt-2">
      <div className="island grid h-14 grid-cols-[1fr_auto] items-center bg-card/90 pl-4 pr-2 backdrop-blur-md md:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="flex w-fit items-center gap-2.5 text-[17px] font-medium tracking-[-0.03em]">
          <Wisp className="h-7 w-7" />
          Ghost
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {LINKS.map(({ name, ...link }) => (
            <NavigationLink
              key={link.href}
              {...link}
              className="flex h-9 items-center rounded-full px-4 text-[14.5px] text-mute hover:text-ink aria-[current]:bg-paper aria-[current]:text-ink aria-[current]:shadow-[0_1px_2px_rgb(16_18_21/0.08)]"
            >
              {name}
            </NavigationLink>
          ))}
        </nav>

        <Link href="/download" className="button button-ink hidden justify-self-end md:inline-flex">Download</Link>
        <MobileMenu links={[...LINKS, { name: 'Download', href: '/download' }]} sections={navigation.links} />
      </div>
    </header>
  )
}
