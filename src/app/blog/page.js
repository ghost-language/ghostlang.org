import { compareDesc } from 'date-fns'
import { allPosts } from 'contentlayer/generated'
import { PostList } from '@/components/post-list'

export const metadata = {
  title: 'Blog',
  description: 'Releases, and notes on building Ghost.',
}

export default function Blog() {
  const posts = [...allPosts].sort((a, b) => compareDesc(new Date(a.date), new Date(b.date)))

  return (
    <main className="page pt-10 sm:pt-16">
      <h1 className="title text-5xl leading-none sm:text-7xl">Blog</h1>
      <p className="mb-14 mt-5 max-w-[60ch] text-lg text-mute">Releases, and notes on building Ghost.</p>
      <PostList posts={posts} />
    </main>
  )
}
