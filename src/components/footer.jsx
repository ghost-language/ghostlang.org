import Link from 'next/link'
import { Glyph } from '@/components/micro/dots'

const COLUMNS = [
  {
    name: 'Learn',
    links: [
      ['Getting started', '/docs'],
      ['Syntax', '/docs/syntax'],
      ['Classes', '/docs/classes'],
      ['Modules', '/docs/modules'],
      ['Embedding', '/docs/embedding'],
    ],
  },
  {
    name: 'Get',
    links: [
      ['Download', '/download'],
      ['Lumen', '/docs/lumen'],
      ['VS Code extension', 'https://github.com/ghost-language/vscode'],
    ],
  },
  {
    name: 'Follow',
    links: [
      ['Blog', '/blog'],
      ['GitHub', 'https://github.com/ghost-language'],
    ],
  },
]

export function Footer() {
  return (
    <footer className="mt-24 bg-gradient-to-b from-paper to-[#dcdde0]">
      <div className="page grid gap-12 pb-12 pt-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-24">
        <div className="max-w-md">
          <Glyph name="ghost" grid={false} className="mb-6 h-12 w-12" />
          <blockquote className="text-[15px] leading-relaxed text-mute">
            “[...] I am not an AI. My code name is Project 2501. I am a living, thinking entity that was created in the
            sea of information.”
          </blockquote>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-10 sm:grid-cols-3 lg:gap-x-20">
          {COLUMNS.map(column => (
            <div key={column.name}>
              <h2 className="label mb-3 !text-[#565a61]">{column.name}</h2>
              <ul>
                {column.links.map(([name, href]) => (
                  <li key={href}><Link href={href} className="block py-1 text-[15px] hover:underline hover:underline-offset-4">{name}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </footer>
  )
}
