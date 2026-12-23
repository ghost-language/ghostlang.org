import Link from 'next/link'
import { format, parseISO } from 'date-fns'
import { useMDXComponent } from 'next-contentlayer/hooks'
import { Bars } from '@/components/micro/bars'

function Post({ post }) {
  const Summary = useMDXComponent(post.summary.code)

  return (
    <li>
      <article className="relative grid gap-x-8 gap-y-3 px-4 py-7 transition-colors hover:bg-card sm:px-8 md:grid-cols-[150px_minmax(0,1fr)_260px]">
        <time dateTime={post.date} className="font-mono text-[13px] leading-7 text-mute">
          {format(parseISO(post.date), 'd MMM yyyy')}
        </time>

        <div>
          <h3 className="text-xl font-medium leading-7 tracking-[-0.025em]">
            <Link href={post.url} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-[-3px]">{post.title}</Link>
          </h3>
          <div className="mt-1.5 max-w-[62ch] text-[15px] leading-relaxed text-mute"><Summary /></div>
        </div>

        <Bars paragraphs={post.paragraphs} className="mt-1 md:justify-self-end" />
      </article>
    </li>
  )
}

/** Posts as rows, from one side of the page to the other. */
export function PostList({ posts }) {
  return <ul className="divide-y divide-line">{posts.map(post => <Post key={post.slug} post={post} />)}</ul>
}
