import { notFound } from 'next/navigation'
import { allDocs } from 'contentlayer/generated'
import { DocPage, findDoc } from '@/components/doc-page'

export function generateStaticParams() {
  return allDocs.map(doc => ({ slug: doc.slug }))
}

export function generateMetadata({ params: { slug } }) {
  const page = findDoc(slug)

  // Lumen's pages share names with Ghost's, and `Math` alone says neither.
  return page && { title: page.section === 'Lumen' && page.slug !== 'lumen' ? `${page.title} · Lumen` : page.title }
}

export default function Page({ params: { slug } }) {
  const page = findDoc(slug)

  if (!page) {
    notFound()
  }

  return <DocPage page={page} />
}
