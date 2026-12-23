import Link from 'next/link'
import { allDocs, navigation } from 'contentlayer/generated'
import { useMDXComponent } from 'next-contentlayer/hooks'
import { components } from '@/components/mdx'
import { Bars } from '@/components/micro/bars'
import { Glyph } from '@/components/micro/dots'
import { Joint } from '@/components/ruled'
import { cn } from '@/lib/utils'
import { glyphFor } from '@/lib/glyphs'

const ORDER = Object.values(navigation.links).flatMap(links =>
  Object.entries(links).map(([name, href]) => ({ name, href }))
)

export const findDoc = slug => allDocs.find(doc => doc.slug === slug)

/** Dots where a line across the page meets the ones beside it. */
function Joints({ className }) {
  return (
    <>
      <Joint className={cn('-left-1 sm:hidden md:block', className)} />
      <Joint className={cn('-right-1 sm:hidden xl:block', className)} />
    </>
  )
}

function Neighbour({ page, label, className }) {
  return (
    <Link
      href={page.href}
      className={cn('block border-line px-4 py-6 transition-colors hover:bg-card focus-visible:outline-offset-[-3px] sm:p-8', className)}
    >
      <span className="block text-[13px] text-mute">{label}</span>
      <span className="mt-1 block text-[18px] font-medium tracking-[-0.02em]">{page.name}</span>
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
      <main className="flex min-h-[calc(100vh-64px)] min-w-0 flex-1 flex-col border-line md:border-l xl:border-r">
        <header className="flex border-b border-line px-4 py-8 sm:px-8 xl:h-[204px]">
          <div className="mx-auto flex w-full max-w-[46rem] items-end justify-between gap-6">
            <div className="min-w-0">
              <p className="mb-3 text-[15px] text-mute">{page.section}</p>
              <h1 className="title text-4xl leading-none sm:text-[44px]">{page.title}</h1>
            </div>
            <Glyph name={glyph} className="h-14 w-14 shrink-0 xl:hidden" />
          </div>
        </header>

        <div className="relative flex-1 px-4 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-12">
          <Joints className="-top-1" />
          <article className="prose mx-auto max-w-[46rem]">
            <Content components={components} />
          </article>
        </div>

        <nav aria-label="Pages" className="relative grid border-t border-line sm:grid-cols-2">
          <Joints className="-top-1" />
          <Joints className="-bottom-1" />
          {previous && <Neighbour page={previous} label="Previous" />}
          {next && (
            <Neighbour
              page={next}
              label="Next"
              className={cn('sm:col-start-2 sm:border-l sm:text-right', previous && 'max-sm:border-t')}
            />
          )}
        </nav>
      </main>

      <aside className="sticky top-16 hidden h-[calc(100vh-64px)] w-[264px] shrink-0 flex-col xl:flex">
        {/* As high as the title beside it, so that one line runs under both. */}
        <div className="flex h-[204px] shrink-0 flex-col items-center justify-center gap-6 border-b border-line">
          <Glyph name={glyph} className="h-[100px] w-[100px]" />
          <Bars paragraphs={page.paragraphs} count={14} />
        </div>

        {headings.length > 0 && (
          <nav aria-labelledby="on-this-page" className="scrollbar-thin min-h-0 flex-1 overflow-y-auto px-3.5 py-6">
            <h2 id="on-this-page" className="mb-1.5 px-2.5 text-[13px] text-mute">On this page</h2>
            <ul>
              {headings.map(({ slug, text, level }, i) => (
                <li key={`${slug}-${i}`}>
                  <a
                    href={`#${slug}`}
                    className={`block break-words rounded-lg px-2.5 py-1.5 text-[13.5px] leading-5 transition-colors hover:bg-card ${level === 3 ? 'pl-6 text-mute hover:text-ink' : ''}`}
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
