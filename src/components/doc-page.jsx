import Link from 'next/link'
import { allDocs, navigation } from 'contentlayer/generated'
import { useMDXComponent } from 'next-contentlayer/hooks'
import { components } from '@/components/mdx'
import { Bars } from '@/components/micro/bars'
import { Glyph } from '@/components/micro/dots'
import { glyphFor } from '@/lib/glyphs'

const ORDER = Object.values(navigation.links).flatMap(links =>
  Object.entries(links).map(([name, href]) => ({ name, href }))
)

export const findDoc = slug => allDocs.find(doc => doc.slug === slug)

function Neighbour({ page, label, className }) {
  return (
    <Link href={page.href} className={`card block !p-4 transition-colors hover:bg-card ${className}`}>
      <span className="block text-[13px] text-mute">{label}</span>
      <span className="mt-1 block text-[16px] font-medium tracking-[-0.02em]">{page.name}</span>
    </Link>
  )
}

export function DocPage({ page }) {
  const Content = useMDXComponent(page.body.code)
  const at = ORDER.findIndex(({ href }) => href === (page.slug === 'index' ? '/docs' : page.url))
  const previous = at > 0 ? ORDER[at - 1] : null
  const next = at >= 0 ? ORDER[at + 1] : null
  const glyph = glyphFor(page.section, page.slug)
  const headings = page.headings.filter(({ level }) => level <= 3)

  return (
    <div className="xl:flex">
      <main className="page min-w-0 flex-1 pt-6 lg:pt-12">
        <header className="mx-auto mb-12 flex max-w-[46rem] items-end justify-between gap-6">
          <div className="min-w-0">
            <p className="mb-3 text-[15px] text-mute">{page.section}</p>
            <h1 className="title text-4xl leading-none sm:text-[44px]">{page.title}</h1>
          </div>
          <Glyph name={glyph} className="h-14 w-14 shrink-0 xl:hidden" />
        </header>

        <article className="prose mx-auto max-w-[46rem]">
          <Content components={components} />
        </article>

        <nav aria-label="Pages" className="mx-auto mt-16 grid max-w-[46rem] gap-3 sm:grid-cols-2">
          {previous && <Neighbour page={previous} label="Previous" />}
          {next && <Neighbour page={next} label="Next" className="sm:col-start-2 sm:text-right" />}
        </nav>
      </main>

      <aside className="island sticky top-[72px] my-2 mr-2 hidden h-[calc(100vh-80px)] w-[252px] shrink-0 flex-col p-2 xl:flex">
        <div className="rounded-[14px] border border-line bg-paper p-6">
          <Glyph name={glyph} className="mx-auto h-[108px] w-[108px]" />
          <Bars paragraphs={page.paragraphs} count={14} className="mx-auto mt-6" />
        </div>

        {headings.length > 0 && (
          <nav aria-labelledby="on-this-page" className="scrollbar-thin mt-5 min-h-0 flex-1 overflow-y-auto pb-4">
            <h2 id="on-this-page" className="mb-1.5 px-2.5 text-[13px] text-mute">On this page</h2>
            <ul>
              {headings.map(({ slug, text, level }, i) => (
                <li key={`${slug}-${i}`}>
                  <a
                    href={`#${slug}`}
                    className={`block break-words rounded-lg px-2.5 py-1.5 text-[13.5px] leading-5 transition-colors hover:bg-well ${level === 3 ? 'pl-6 text-mute hover:text-ink' : ''}`}
                  >
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </aside>
    </div>
  )
}
