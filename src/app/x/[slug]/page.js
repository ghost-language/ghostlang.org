import { notFound } from 'next/navigation'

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
    <main className="page pb-24 pt-10">
      <div className="card font-mono text-[15px] leading-8">
        <p className="break-words">go get ghostlang.org/x/{slug}</p>
        <a href={repositories[slug]} className="link break-words text-mute">{repositories[slug]}</a>
      </div>
    </main>
  )
}
