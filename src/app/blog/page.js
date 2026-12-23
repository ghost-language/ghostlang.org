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
    <main className="page pb-24 pt-6 lg:pt-12">
      <h1 className="title text-4xl leading-none sm:text-[44px]">Blog</h1>
      <p className="mb-10 mt-4 max-w-[60ch] text-[17px] text-mute">Releases, and notes on building Ghost.</p>
      <PostList posts={posts} />
    </main>
  )
}
