import Link from 'next/link'
import { compareDesc, format, parseISO } from 'date-fns'
import { allPosts } from 'contentlayer/generated'
import { CodePreview } from '@/components/code-preview'
import { CommandBlock } from '@/components/command-block'
import { PostList } from '@/components/post-list'
import { Glyph } from '@/components/micro/dots'
import { Broadcast, Rings, Screen } from '@/components/micro/figures'
import { HalftoneGhost } from '@/components/micro/halftone-ghost'
import { Benchmarks, Conformance, Phases, Pipeline } from '@/components/micro/rust'
import { getCodeExamples } from '@/lib/code-examples'
import { fetchLatestRelease } from '@/lib/releases'
import { RECORDED, conformance } from '@/lib/rust-progress'

export const revalidate = 3600

const MODULES = ['console', 'date', 'file', 'ghost', 'http', 'json', 'math', 'os', 'path', 'random']

const PLAN = 'https://github.com/ghost-language/ghost/blob/main/RUST.md'

function Feature({ title, href, link, children, figure, className }) {
  return (
    <article className={`card flex flex-col ${className}`}>
      <div className="flex flex-1 items-center justify-center pb-8">{figure}</div>
      <h3 className="title text-2xl">{title}</h3>
      <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-mute">
        {children} <Link href={href} className="link whitespace-nowrap text-ink">{link}</Link>
      </p>
    </article>
  )
}

export default async function Home() {
  const release = await fetchLatestRelease('ghost')
  const posts = [...allPosts].sort((a, b) => compareDesc(new Date(a.date), new Date(b.date))).slice(0, 3)
  const passing = conformance.reduce((sum, group) => sum + group.passing, 0)
  const total = conformance.reduce((sum, group) => sum + group.total, 0)

  return (
    <main className="page">
      <section className="card relative grid overflow-hidden !pb-0 md:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] md:gap-4 lg:!px-14 lg:!pt-14">
        <div className="flex flex-col md:pb-8 lg:pb-14">
          <h1 className="title text-[44px] leading-[0.98] sm:text-6xl md:text-5xl lg:text-[72px]">
            A small language that’s a joy to use
          </h1>

          <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-mute">
            Ghost is an object-oriented scripting language. Run it on its own, or embed it in a larger program.
          </p>

          <div className="mb-12 mt-8 flex flex-wrap gap-2">
            <Link href="/download" className="button button-ink">Download</Link>
            <Link href="/docs" className="button button-well">Read the docs</Link>
          </div>

          <dl className="specs mt-auto border-t border-line pt-5">
            {release?.version && (
              <>
                <dt>VERSION</dt>
                <dd>{release.version}</dd>
              </>
            )}
            <dt>TYPES</dt>
            <dd>Dynamic, never converted for you</dd>
            <dt>RUNS ON</dt>
            <dd>macOS, Linux, Windows</dd>
            <dt>LICENSE</dt>
            <dd>MIT</dd>
          </dl>
        </div>

        <HalftoneGhost className="-mx-6 mt-2 w-[calc(100%+3rem)] self-end sm:-mx-8 sm:w-[calc(100%+4rem)] md:-mt-8 md:ml-0 md:w-[calc(100%+2rem)] lg:-mr-14 lg:-mt-14 lg:w-[calc(100%+3.5rem)]" />
      </section>

      <section className="mt-4">
        <CodePreview projects={getCodeExamples()} />
      </section>

      <section className="mt-4 grid gap-4 lg:grid-cols-6">
        <Feature
          className="lg:col-span-3"
          title="Arithmetic on whole lists"
          href="/docs/math-arrays"
          link="How shapes line up"
          figure={
            <div className="w-full max-w-[460px]">
              <Broadcast className="w-full" />
              <pre className="scrollbar-thin mt-5 overflow-x-auto font-mono text-[13px] leading-6">
                {'[[1, 2, 3], [4, 5, 6]] + [10, 20, 30]\n'}
                <span className="text-mute">{'// >> [[11, 22, 33], [14, 25, 36]]'}</span>
              </pre>
            </div>
          }
        >
          Operators work element by element, and a short row repeats to fit a longer one.
        </Feature>

        <Feature
          className="lg:col-span-3"
          title="Errors that know what you meant"
          href="/docs/error-handling"
          link="What a report says"
          figure={
            <pre className="scrollbar-thin w-full max-w-[460px] overflow-x-auto rounded-well bg-paper p-5 font-mono text-[13px] leading-6">
              {'name error: `lable` is not defined\n'}
              <span className="text-mute">{' --> main.gs:4:21\n  |\n4 | '}</span>
              {'console.log(total + lable)\n'}
              <span className="text-mute">{'  | '}</span>
              {' '.repeat(20)}
              <span className="font-bold text-[#d94a2b]">^^^^^</span>
              {'\n'}
              <span className="text-mute">{'  = '}</span>
              {'help: did you mean `label`?'}
            </pre>
          }
        >
          Every failure points at the code that caused it and, where there is one, offers the fix.
        </Feature>

        <Feature
          className="lg:col-span-2"
          title="Made to be embedded"
          href="/docs/embedding"
          link="Embed Ghost"
          figure={<Rings className="w-full max-w-[380px]" />}
        >
          Give scripts your own functions and modules. Hosts are written in Go today, and in Rust from 1.0.
        </Feature>

        <Feature
          className="lg:col-span-2"
          title="A library you import by name"
          href="/docs/modules"
          link="How imports work"
          figure={
            <ul className="grid w-full max-w-[360px] grid-cols-5 gap-x-2 gap-y-6">
              {MODULES.map(name => (
                <li key={name}>
                  <Link href={`/docs/${name}`} className="group block text-center font-mono text-xs text-mute transition-colors hover:text-ink">
                    <Glyph name={name} className="mx-auto mb-2 h-10 w-10 text-ink xl:h-11 xl:w-11" />
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          }
        >
          Files, dates, JSON, an HTTP server and a full math module, all in the one binary.
        </Feature>

        <Feature
          className="md:col-span-1 lg:col-span-2"
          title="Lumen, for making games"
          href="/docs/lumen"
          link="Start a game"
          figure={<div className="w-full max-w-[420px] rounded-well bg-ink p-3"><Screen className="w-full" /></div>}
        >
          A 2D game engine with Ghost built in: drawing, sound, input, and a single file to ship.
        </Feature>
      </section>

      <section className="mt-24 sm:mt-36">
        <div className="mb-10 grid items-end gap-6 lg:grid-cols-2">
          <h2 className="title text-4xl leading-none sm:text-6xl">Ghost is moving to Rust</h2>
          <p className="max-w-[56ch] text-[17px] leading-relaxed text-mute lg:justify-self-end">
            The language stays the same. A compiler and a bytecode machine replace the interpreter that walks the syntax
            tree, and 1.0 will be the Rust version. <a href={PLAN} className="link whitespace-nowrap text-ink">Read the plan</a>
          </p>
        </div>

        <div className="space-y-4">
          <div className="card">
            <h3 className="sr-only">Phases</h3>
            <Phases />
          </div>

          <div className="grid gap-4 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
            <div className="card">
              <h3 className="title text-2xl">{passing} of {total.toLocaleString('en')} test programs pass</h3>
              <p className="mb-8 mt-2 text-[15px] leading-relaxed text-mute">
                The same programs run on both versions. Each dot is one, and the small ones wait for a part that is not
                built yet.
              </p>
              <Conformance />
            </div>

            <div className="card flex flex-col">
              <h3 className="title text-2xl">Faster already</h3>
              <p className="mb-8 mt-2 text-[15px] leading-relaxed text-mute">
                The three benchmarks of eight that Rust can run so far, against the Go version.
              </p>
              <Benchmarks />
              <p className="mt-auto pt-8 font-mono text-xs leading-5 text-mute">
                Whole process, best of five. Measured {format(parseISO(RECORDED), 'd MMMM yyyy')}.
              </p>
            </div>
          </div>

          <div className="card">
            <h3 className="title mb-6 text-2xl">One line, on its way to the machine</h3>
            <Pipeline />
          </div>
        </div>
      </section>

      <section className="mt-24 sm:mt-36">
        <div className="mb-6 flex items-baseline justify-between gap-6">
          <h2 className="title text-4xl leading-none">From the blog</h2>
          <Link href="/blog" className="link text-[15px]">All posts</Link>
        </div>
        <PostList posts={posts} />
      </section>

      <section className="card mt-24 grid items-center sm:mt-36 gap-8 lg:grid-cols-2 lg:!p-14">
        <div>
          <h2 className="title text-4xl leading-none">Install it on a Mac</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-mute">
            Linux and Windows builds are on the <Link href="/download" className="link text-ink">download page</Link>.
          </p>
        </div>
        <CommandBlock commands={['brew tap ghost-language/tap', 'brew install --cask ghost-language/tap/ghost']} />
      </section>
    </main>
  )
}
