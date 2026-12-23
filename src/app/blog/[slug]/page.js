import { notFound } from 'next/navigation'
import { format, parseISO } from 'date-fns'
import { allPosts } from 'contentlayer/generated'
import { useMDXComponent } from 'next-contentlayer/hooks'
import { components } from '@/components/mdx'
import { Bars } from '@/components/micro/bars'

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

  return (
    <main className="page pt-6">
      <header className="card mb-14 flex min-h-[300px] flex-col justify-between gap-12 lg:!p-12">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <Bars paragraphs={post.paragraphs} count={28} />
          <time dateTime={post.date} className="font-mono text-[13px] leading-6 text-mute">
            {format(parseISO(post.date), 'd MMMM yyyy')}
          </time>
        </div>
        <h1 className="title max-w-[20ch] text-4xl leading-[1.02] sm:text-6xl">{post.title}</h1>
      </header>

      <article className="mx-auto max-w-[46rem]">
        <div className="prose prose-lg">
          <Content components={components} />
        </div>
      </article>
    </main>
  )
}
