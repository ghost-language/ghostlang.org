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
    <Link href={page.href} className={`card block !p-5 transition-colors hover:bg-well ${className}`}>
      <span className="label block">{label}</span>
      <span className="mt-1 block text-lg font-medium tracking-[-0.02em]">{page.name}</span>
    </Link>
  )
}

export function DocPage({ page }) {
  const Content = useMDXComponent(page.body.code)
  const at = ORDER.findIndex(({ href }) => href === (page.slug === 'index' ? '/docs' : page.url))
  const previous = at > 0 ? ORDER[at - 1] : null
  const next = at >= 0 ? ORDER[at + 1] : null
  const headings = page.headings.filter(({ level }) => level <= 3)

  return (
    <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_200px]">
      <main className="min-w-0">
        <header className="card mb-12 flex items-end justify-between gap-6">
          <div className="min-w-0">
            <p className="label mb-10 sm:mb-14">{page.section}</p>
            <h1 className="title text-4xl leading-none sm:text-[56px]">{page.title}</h1>
          </div>
          <div className="flex shrink-0 flex-col items-end justify-between self-stretch">
            <Glyph name={glyphFor(page.section, page.slug)} className="h-16 w-16 sm:h-[88px] sm:w-[88px]" />
            <Bars paragraphs={page.paragraphs} count={14} className="hidden sm:block" />
          </div>
        </header>

        <article className="prose">
          <Content components={components} />
        </article>

        <nav aria-label="Pages" className="mt-16 grid gap-4 sm:grid-cols-2">
          {previous && <Neighbour page={previous} label="Previous" />}
          {next && <Neighbour page={next} label="Next" className="sm:col-start-2 sm:text-right" />}
        </nav>
      </main>

      {headings.length > 0 && (
        <aside className="hidden xl:block">
          <nav
            aria-labelledby="on-this-page"
            className="scrollbar-thin sticky top-[72px] max-h-[calc(100vh-72px)] overflow-y-auto py-2 pb-10"
          >
            <h2 id="on-this-page" className="label mb-3">On this page</h2>
            <ul>
              {headings.map(({ slug, text, level }, i) => (
                <li key={`${slug}-${i}`}>
                  <a href={`#${slug}`} className={`block break-words py-1 text-sm leading-5 text-mute transition-colors hover:text-ink ${level === 3 ? 'pl-4' : ''}`}>
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      )}
    </div>
  )
}
