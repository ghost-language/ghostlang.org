import Link from 'next/link'
import { format, parseISO } from 'date-fns'
import { useMDXComponent } from 'next-contentlayer/hooks'
import { Bars } from '@/components/micro/bars'

function Post({ post }) {
  const Summary = useMDXComponent(post.summary.code)

  return (
    <li className="border-t border-line">
      <article className="relative grid gap-x-8 gap-y-3 py-7 md:grid-cols-[150px_minmax(0,1fr)_260px]">
        <time dateTime={post.date} className="font-mono text-[13px] leading-7 text-mute">
          {format(parseISO(post.date), 'd MMM yyyy')}
        </time>

        <div>
          <h3 className="text-xl font-medium leading-7 tracking-[-0.025em]">
            <Link href={post.url} className="decoration-faint underline-offset-4 after:absolute after:inset-0 hover:underline">{post.title}</Link>
          </h3>
          <div className="mt-1.5 max-w-[62ch] text-[15px] leading-relaxed text-mute"><Summary /></div>
        </div>

        <Bars paragraphs={post.paragraphs} className="mt-1 md:justify-self-end" />
      </article>
    </li>
  )
}

export function PostList({ posts }) {
  return <ul className="border-b border-line">{posts.map(post => <Post key={post.slug} post={post} />)}</ul>
}
