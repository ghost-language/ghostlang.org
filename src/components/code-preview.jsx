'use client'

import * as React from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { Minimap } from '@/components/micro/bars'

export function CodePreview({ projects }) {
  const [projectId, setProjectId] = React.useState(projects[0].id)
  // Each project remembers which of its files was last open, so switching to
  // Lumen and back does not throw away where you were in Ghost.
  const [openFiles, setOpenFiles] = React.useState({})

  const project = projects.find(candidate => candidate.id === projectId) ?? projects[0]
  const file = project.files.find(candidate => candidate.name === openFiles[project.id]) ?? project.files[0]

  return (
    <div className="card grid gap-6 !p-3 sm:!p-4 lg:grid-cols-[372px_minmax(0,1fr)] lg:gap-4">
      <div className="flex min-w-0 flex-col p-3 sm:p-4">
        <div className="mb-4 flex w-fit rounded-full bg-well p-1" role="group" aria-label="Project">
          {projects.map(candidate => (
            <button
              key={candidate.id}
              type="button"
              aria-pressed={candidate.id === project.id}
              onClick={() => setProjectId(candidate.id)}
              className="h-9 rounded-full px-4 text-[15px] font-medium text-mute transition-colors hover:text-ink aria-pressed:bg-paper aria-pressed:text-ink"
            >
              {candidate.name}
            </button>
          ))}
        </div>

        <h2 className="title mt-2 text-2xl">{project.tagline}</h2>
        <p className="mb-8 mt-2 text-[15px]">
          <Link href={project.href} className="link">{project.name} docs</Link>
        </p>

        {/* Each file is drawn from its own text, so the picture is the shape
            of the code it opens. */}
        <div className="mt-auto grid grid-cols-3 gap-2" role="group" aria-label="File">
          {project.files.map(candidate => (
            <button
              key={candidate.name}
              type="button"
              aria-pressed={candidate.name === file.name}
              onClick={() => setOpenFiles(open => ({ ...open, [project.id]: candidate.name }))}
              className="group flex min-w-0 flex-col rounded-xl p-2 lg:p-3 text-left text-faint transition-colors hover:text-mute aria-pressed:bg-paper aria-pressed:text-ink"
            >
              <span className="mb-2 h-[72px] overflow-hidden lg:h-[208px]">
                <Minimap code={candidate.code} className="w-full" />
              </span>
              <span className={cn('truncate font-mono text-xs text-mute', candidate.name === file.name && 'text-ink')}>
                {candidate.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div
        className="scrollbar-thin h-[460px] min-w-0 overflow-auto rounded-well bg-paper lg:h-[564px]"
        tabIndex={0}
        role="region"
        aria-label={file.name}
        key={`${project.id}/${file.name}`}
      >
        <pre className="w-fit p-6 font-mono text-[13.5px] leading-[1.7] sm:p-8">
          {/* The HTML is highlight.js output built at build time from the
              literals in `code-examples.js`, never from anything a visitor
              or a request can reach. */}
          <code className="hljs" dangerouslySetInnerHTML={{ __html: file.html }} />
        </pre>
      </div>
    </div>
  )
}
