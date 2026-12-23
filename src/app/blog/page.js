import { compareDesc } from 'date-fns'
import { allPosts } from 'contentlayer/generated'
import { PostList } from '@/components/post-list'
import { Ruled, RuledTitle } from '@/components/ruled'

export const metadata = {
  title: 'Blog',
  description: 'Releases, and notes on building Ghost.',
}

export default function Blog() {
  const posts = [...allPosts].sort((a, b) => compareDesc(new Date(a.date), new Date(b.date)))

  return (
    <main>
      <RuledTitle title="Blog">Releases, and notes on building Ghost.</RuledTitle>
      <Ruled last><PostList posts={posts} /></Ruled>
    </main>
  )
}
