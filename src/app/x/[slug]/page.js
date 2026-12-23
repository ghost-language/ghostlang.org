import { notFound } from 'next/navigation'
import { CommandBlock } from '@/components/command-block'
import { Ruled, RuledTitle } from '@/components/ruled'

const repositories = {
  ghost: 'https://github.com/ghost-language/ghost',
}

// `go get` reads this tag, and stops looking at the end of the head.
export function generateMetadata({ params: { slug } }) {
  return repositories[slug] && {
    title: `ghostlang.org/x/${slug}`,
    other: { 'go-import': `ghostlang.org/x/${slug} git ${repositories[slug]}` },
  }
}

export default function Page({ params: { slug } }) {
  if (!repositories[slug]) {
    notFound()
  }

  return (
    <main>
      <RuledTitle title={`ghostlang.org/x/${slug}`} />
      <Ruled last className="min-h-[50vh] px-4 py-8 sm:p-8">
        <CommandBlock commands={[`go get ghostlang.org/x/${slug}`]} />
        <p className="mt-6 text-[15px]"><a href={repositories[slug]} className="link">Source on GitHub</a></p>
      </Ruled>
    </main>
  )
}
