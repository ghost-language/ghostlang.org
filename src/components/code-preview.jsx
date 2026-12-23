'use client'

import * as React from 'react'
import Link from 'next/link'
import { Minimap } from '@/components/micro/bars'

/** Programs to read. */
export function CodePreview({ projects }) {
  const [projectId, setProjectId] = React.useState(projects[0].id)
  // Each project remembers which of its files was last open, so switching to
  // Lumen and back does not throw away where you were in Ghost.
  const [openFiles, setOpenFiles] = React.useState({})

  const project = projects.find(candidate => candidate.id === projectId) ?? projects[0]
  const file = project.files.find(candidate => candidate.name === openFiles[project.id]) ?? project.files[0]

  return (
    <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)]">
      <div className="flex min-w-0 flex-col border-line max-lg:border-b lg:border-r">
        <div className="flex-1 px-4 py-8 sm:p-8">
          <div className="mb-8 flex w-fit rounded-full bg-card p-[3px]" role="group" aria-label="Project">
            {projects.map(candidate => (
              <button
                key={candidate.id}
                type="button"
                aria-pressed={candidate.id === project.id}
                onClick={() => setProjectId(candidate.id)}
                className="h-8 rounded-full px-4 text-[14px] text-mute transition-colors hover:text-ink aria-pressed:bg-paper aria-pressed:text-ink aria-pressed:shadow-[0_1px_2px_rgb(16_18_21/0.08)]"
              >
                {candidate.name}
              </button>
            ))}
          </div>

          <h2 className="title text-[28px] leading-[1.1]">{project.tagline}</h2>
          <p className="mt-4 text-[15px]"><Link href={project.href} className="link">{project.name} docs</Link></p>
        </div>

        {/* Each file is drawn from its own text, so the picture is the shape of
            the code it opens. */}
        <div className="grid grid-cols-3 border-t border-line" role="group" aria-label="File">
          {project.files.map(candidate => (
            <button
              key={candidate.name}
              type="button"
              aria-pressed={candidate.name === file.name}
              onClick={() => setOpenFiles(open => ({ ...open, [project.id]: candidate.name }))}
              className="flex min-w-0 flex-col border-line p-4 text-left text-faint transition-colors hover:text-mute focus-visible:outline-offset-[-3px] aria-pressed:bg-card aria-pressed:text-ink [&:not(:first-child)]:border-l"
            >
              <span className="mb-3 block h-[132px] w-full overflow-hidden"><Minimap code={candidate.code} className="w-full" /></span>
              <span className={`w-full truncate font-mono text-xs ${candidate.name === file.name ? 'text-ink' : 'text-mute'}`}>{candidate.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div
        className="scrollbar-thin h-[440px] min-w-0 overflow-auto focus-visible:outline-offset-[-3px] lg:h-[560px]"
        tabIndex={0}
        role="region"
        aria-label={file.name}
        key={`${project.id}/${file.name}`}
      >
        <pre className="w-fit px-4 py-8 font-mono text-[13px] leading-[1.75] sm:p-8">
          {/* The HTML is highlight.js output built at build time from the
              literals in `code-examples.js`, never from anything a visitor
              or a request can reach. */}
          <code className="hljs" dangerouslySetInnerHTML={{ __html: file.html }} />
        </pre>
      </div>
    </div>
  )
}
