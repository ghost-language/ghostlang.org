import Link from 'next/link'
import { CommandBlock } from '@/components/command-block'
import { Glyph } from '@/components/micro/dots'
import { Ruled } from '@/components/ruled'
import { ReleaseDownloads } from '@/components/release-downloads'
import { fetchLatestRelease, releasesUrl } from '@/lib/releases'

export const metadata = {
  title: 'Download',
  description: 'Install Ghost and Lumen with Homebrew on macOS, or download a build for Linux and Windows.',
}

// The release lists come from GitHub, so the page reads whatever the latest
// release happens to be rather than a version written down here. An hour is
// short enough that a release shows up the same morning it is cut, and long
// enough to stay well inside GitHub's anonymous rate limit.
export const revalidate = 3600

const PROJECTS = [
  {
    repository: 'ghost',
    name: 'Ghost',
    glyph: 'ghost',
    description: 'The language itself: the interpreter, the REPL, and the standard library.',
    cask: 'ghost',
    docs: '/docs',
    notes: {
      macos: 'Downloaded by hand rather than through Homebrew, the archive is quarantined by macOS and the first run is refused. Clear it with xattr -dr com.apple.quarantine ghost, or install the cask, which does it for you.',
    },
  },
  {
    repository: 'lumen',
    name: 'Lumen',
    glyph: 'lumen',
    description: 'The 2D game engine for Ghost. Ghost is built into it, so a game needs nothing else.',
    cask: 'lumen',
    docs: '/docs/lumen',
    notes: {
      macos: 'SDL2 travels inside the archive, so there is nothing else to install. Downloaded by hand rather than through Homebrew it is quarantined by macOS; clear it with xattr -dr com.apple.quarantine on the unpacked folder.',
      linux: 'SDL2 is linked dynamically on Linux and comes from your distribution: install libsdl2-2.0-0, libsdl2-image-2.0-0, libsdl2-ttf-2.0-0, and libsdl2-mixer-2.0-0, or the equivalent for your package manager.',
      windows: 'The SDL2 DLLs are in the archive beside lumen.exe. Keep them together.',
    },
  },
]

const CELL = 'min-w-0 px-4 py-8 sm:p-8'

function Project({ project, release }) {
  return (
    <section className={`${CELL} border-line max-lg:[&:not(:first-child)]:border-t lg:[&:not(:first-child)]:border-l`}>
      <div className="mb-10 flex items-start justify-between">
        <Glyph name={project.glyph} className="h-14 w-14" />
        <a href={releasesUrl(project.repository)} className="link font-mono text-[13px] leading-6 text-mute hover:text-ink">
          {release?.tag ?? 'All releases'}
        </a>
      </div>

      <h2 className="title text-[28px] leading-none">{project.name}</h2>
      <p className="mb-8 mt-3 text-[15px] leading-relaxed text-mute">
        {project.description} <Link href={project.docs} className="link whitespace-nowrap text-ink">Read the docs</Link>
      </p>

      {release && release.platforms.length > 0 ? (
        <ReleaseDownloads
          name={project.name}
          platforms={release.platforms}
          checksums={release.checksums}
          extras={release.extras}
          notes={project.notes}
        />
      ) : (
        <p className="rounded-well bg-card p-5 text-[15px] leading-relaxed text-mute">
          The list of builds could not be loaded just now.{' '}
          <a href={releasesUrl(project.repository)} className="link text-ink">Download {project.name} from GitHub</a>{' '}
          instead.
        </p>
      )}
    </section>
  )
}

export default async function Download() {
  const releases = await Promise.all(PROJECTS.map(project => fetchLatestRelease(project.repository)))

  return (
    <main>
      <Ruled first className="px-4 pb-10 pt-8 sm:px-8 lg:pb-14 lg:pt-16">
        <h1 className="title text-4xl leading-none sm:text-[44px]">Download</h1>
        <p className="mt-4 max-w-[60ch] text-[17px] text-mute">Ghost and Lumen, for macOS, Linux, and Windows.</p>
      </Ruled>

      <Ruled className="grid lg:grid-cols-2">
        {PROJECTS.map((project, idx) => (
          <Project key={project.repository} project={project} release={releases[idx]} />
        ))}
      </Ruled>

      <Ruled className="grid lg:grid-cols-2">
        <div className={CELL}>
          <h2 className="title text-2xl leading-tight">With Homebrew, on a Mac</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-mute">
            <p>
              Both projects live in the same tap, so tapping it once covers Ghost, Lumen, and anything else the project
              ships later.
            </p>
            <p>
              Homebrew asks you to trust a tap outside its own before it will load anything from it. Trusting this one
              covers every cask in it, now and later.
            </p>
            <p>
              Both are casks rather than formulae because they ship pre-built binaries. Casks are macOS-only; on Linux
              and Windows, take the archives above.
            </p>
          </div>
        </div>

        <div className={`${CELL} space-y-6 border-line max-lg:border-t lg:border-l`}>
          {[
            ['Add the tap', ['brew tap ghost-language/tap', 'brew trust --tap ghost-language/tap']],
            ['Install', PROJECTS.map(({ cask }) => `brew install --cask ghost-language/tap/${cask}`)],
            ['Upgrade later', PROJECTS.map(({ cask }) => `brew upgrade --cask ${cask}`)],
          ].map(([name, commands]) => (
            <div key={name}>
              <h3 className="mb-2 text-[15px] font-medium">{name}</h3>
              <CommandBlock commands={commands} />
            </div>
          ))}
        </div>
      </Ruled>

      <Ruled last className="grid lg:grid-cols-2">
        <div className={CELL}>
          <h2 className="title text-2xl leading-tight">From source</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-mute">
            Ghost needs Go and nothing else. Lumen links SDL2 through cgo, so it needs the SDL development libraries
            first; see <Link href="/docs/lumen" className="link text-ink">Lumen’s getting started guide</Link>.
          </p>
        </div>
        <div className={`${CELL} border-line max-lg:border-t lg:border-l`}>
          <CommandBlock commands={['git clone https://github.com/ghost-language/ghost', 'cd ghost', 'make']} />
        </div>
      </Ruled>
    </main>
  )
}
