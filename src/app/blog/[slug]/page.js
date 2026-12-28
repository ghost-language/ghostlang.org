import { notFound } from 'next/navigation'
import { compareAsc, format, parseISO } from 'date-fns'
import { allPosts } from 'contentlayer/generated'
import { useMDXComponent } from 'next-contentlayer/hooks'
import { components } from '@/components/mdx'
import { Bars } from '@/components/micro/bars'
import { PageLinks } from '@/components/page-links'
import { Ruled } from '@/components/ruled'

const ORDER = [...allPosts]
  .sort((a, b) => compareAsc(new Date(a.date), new Date(b.date)))
  .map(post => ({ name: post.title, href: post.url }))

const find = slug => allPosts.find(post => post.slug === slug)

export function generateStaticParams() {
  return allPosts.map(post => ({ slug: post.slug }))
}

export function generateMetadata({ params: { slug } }) {
  const post = find(slug)

  return post && { title: post.title, description: post.summary.raw }
}

export default function Post({ params: { slug } }) {
  const post = find(slug)

  if (!post) {
    notFound()
  }

  const Content = useMDXComponent(post.body.code)

  const at = ORDER.findIndex(({ href }) => href === post.url)

  return (
    <main>
      <Ruled first className="px-4 pb-10 pt-8 sm:px-8 lg:pb-14 lg:pt-16">
        <header className="mx-auto max-w-[46rem]">
          <div className="mb-8 flex flex-wrap items-start justify-between gap-6">
            <Bars paragraphs={post.paragraphs} count={28} />
            <time dateTime={post.date} className="font-mono text-[13px] leading-6 text-mute">
              {format(parseISO(post.date), 'd MMMM yyyy')}
            </time>
          </div>
          <h1 className="title text-4xl leading-[1.05] sm:text-[44px]">{post.title}</h1>
        </header>
      </Ruled>

      <Ruled className="px-4 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-12">
        <article className="prose mx-auto max-w-[46rem]">
          <Content components={components} />
        </article>
      </Ruled>

      <Ruled last>
        <PageLinks previous={ORDER[at - 1]} next={ORDER[at + 1]} labels={['Older', 'Newer']} />
      </Ruled>
    </main>
  )
}
