import Link from 'next/link'
import { compareDesc, format, parseISO } from 'date-fns'
import { allPosts } from 'contentlayer/generated'
import { CodePreview } from '@/components/code-preview'
import { CommandBlock } from '@/components/command-block'
import { PostList } from '@/components/post-list'
import { Glyph } from '@/components/micro/dots'
import { Broadcast, Rings, Screen } from '@/components/micro/figures'
import { LargeWisp } from '@/components/micro/large-wisp'
import { Benchmarks, Conformance, Phases, Pipeline } from '@/components/micro/rust'
import { Ruled } from '@/components/ruled'
import { getCodeExamples } from '@/lib/code-examples'
import { fetchLatestRelease } from '@/lib/releases'
import { RECORDED, benchmarks, conformance } from '@/lib/rust-progress'

export const revalidate = 3600

const MODULES = ['console', 'date', 'file', 'ghost', 'http', 'json', 'math', 'os', 'path', 'random']

const PLAN = 'https://github.com/ghost-language/ghost/blob/main/RUST.md'

const CELL = 'min-w-0 px-4 py-8 sm:p-8'

function Feature({ title, href, link, children, figure, className }) {
  return (
    <article className={`${CELL} flex flex-col border-line ${className}`}>
      <div className="flex flex-1 items-center justify-center pb-8">{figure}</div>
      <h3 className="title text-xl">{title}</h3>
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

  const speedups = benchmarks.map(({ go, rust }) => Math.round(go / rust))
  const [slowest, fastest] = [Math.min(...speedups), Math.max(...speedups)]

  return (
    <main>
      <Ruled first className="flex flex-col items-center pb-16 sm:pb-20">
        <LargeWisp className="aspect-[22/15] w-full sm:aspect-[40/15]" />

        <div className="flex w-full flex-col items-center px-4 pt-10">
          <h1 className="title text-center text-[38px] leading-[1.04] sm:text-[56px]">
            A small language that’s a joy to use
          </h1>
          <p className="mt-4 max-w-[46ch] text-center text-[17px] leading-relaxed text-mute">
            Ghost is an object-oriented scripting language. Run it on its own, or embed it in a larger program.
          </p>

          <CommandBlock
            className="mt-8 w-full max-w-[560px]"
            commands={['brew tap ghost-language/tap', 'brew install --cask ghost-language/tap/ghost']}
          />

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Link href="/download" className="button button-ink">Download</Link>
            <Link href="/docs" className="button button-well">Read the docs</Link>
          </div>

          <dl className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-1 font-mono text-xs leading-5 [&_dt]:sr-only">
            {release?.version && <div><dt>Version</dt><dd>{release.version}</dd></div>}
            <div className="text-mute"><dt>Runs on</dt><dd>macOS, Linux, Windows</dd></div>
            <div className="text-mute"><dt>License</dt><dd>MIT license</dd></div>
          </dl>
        </div>
      </Ruled>

      <Ruled>
        <CodePreview projects={getCodeExamples()} />
      </Ruled>

      <Ruled className="grid lg:grid-cols-6">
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
          Operators work element by element. A single row repeats for every row of a table.
        </Feature>

        <Feature
          className="border-t lg:col-span-3 lg:border-l lg:border-t-0"
          title="Errors that suggest a fix"
          href="/docs/error-handling"
          link="Read about errors"
          figure={
            <pre className="scrollbar-thin w-full max-w-[460px] overflow-x-auto rounded-well bg-card p-5 font-mono text-[13px] leading-6">
              {'name error: `lable` is not defined\n'}
              <span className="text-mute">{' --> main.gs:4:21\n  |\n4 | '}</span>
              {'console.log(total + lable)\n'}
              <span className="text-mute">{'  | '}</span>
              {' '.repeat(20)}
              <span className="font-bold text-[var(--glow-ink)]">^^^^^</span>
              {'\n'}
              <span className="text-mute">{'  = '}</span>
              {'help: did you mean `label`?'}
            </pre>
          }
        >
          Each error quotes the line that failed and marks the part that went wrong.
        </Feature>

        <Feature
          className="border-t lg:col-span-2"
          title="Ghost inside your program"
          href="/docs/embedding"
          link="Embed Ghost"
          figure={<Rings className="w-full max-w-[380px]" />}
        >
          Run scripts from your own code, and give them your functions and modules. Go works today, and Rust will from 1.0.
        </Feature>

        <Feature
          className="border-t lg:col-span-2 lg:border-l"
          title="A standard library"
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
          Files, dates, JSON, math, and an HTTP server, all built into one binary.
        </Feature>

        <Feature
          className="border-t lg:col-span-2 lg:border-l"
          title="Lumen, a 2D game engine"
          href="/docs/lumen"
          link="Get started"
          figure={<div className="w-full max-w-[420px] rounded-well bg-ink p-3"><Screen className="w-full" /></div>}
        >
          Write games in Ghost, with drawing, sound, and input. A finished game can ship as a single file.
        </Feature>
      </Ruled>

      <Ruled id="rust" className={`${CELL} grid items-end gap-6 sm:!py-16 lg:grid-cols-2`}>
        <h2 className="title text-[34px] leading-none">Ghost is moving to Rust</h2>
        <p className="max-w-[56ch] text-[15px] leading-relaxed text-mute lg:justify-self-end">
          The language stays the same. Ghost 1.0 will run on a new compiler and bytecode machine written in Rust, in
          place of today’s Go interpreter. <a href={PLAN} className="link whitespace-nowrap text-ink">Read the plan</a>
        </p>
      </Ruled>

      <Ruled className={CELL}>
        <h3 className="sr-only">Phases</h3>
        <Phases />
      </Ruled>

      <Ruled className="grid lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
        <div className={CELL}>
          <h3 className="title text-xl">{passing} of {total.toLocaleString('en')} test programs pass</h3>
          <p className="mb-8 mt-2 text-[15px] leading-relaxed text-mute">
            The same programs run on both versions. A large dot is a program that passes in Rust, and a small dot is
            one that doesn’t yet.
          </p>
          <Conformance />
        </div>

        <div className={`${CELL} flex flex-col border-t border-line lg:border-l lg:border-t-0`}>
          <h3 className="title text-xl">{slowest} to {fastest} times faster</h3>
          <p className="mb-8 mt-2 text-[15px] leading-relaxed text-mute">
            Compared with the Go version, on the three of eight benchmarks that Rust can run so far.
          </p>
          <Benchmarks />
          <p className="mt-auto pt-8 font-mono text-xs leading-5 text-mute">
            Whole process, best of five. Measured {format(parseISO(RECORDED), 'd MMMM yyyy')}.
          </p>
        </div>
      </Ruled>

      <Ruled>
        <h3 className="title px-4 py-7 text-xl sm:px-8">How a line of Ghost runs</h3>
        <Pipeline />
      </Ruled>

      <Ruled last>
        <div className="flex items-baseline justify-between gap-6 border-b border-line px-4 pb-8 pt-12 sm:px-8 sm:pt-16">
          <h2 className="title text-[34px] leading-none">From the blog</h2>
          <Link href="/blog" className="link text-[15px]">All posts</Link>
        </div>
        <PostList posts={posts} />
      </Ruled>
    </main>
  )
}
