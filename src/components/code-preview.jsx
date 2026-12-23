'use client'

import * as React from 'react'
import Link from 'next/link'
import { Minimap } from '@/components/micro/bars'

/** Programs to read, in the panel on the right that mirrors the navigation. */
export function CodePreview({ projects }) {
  const [projectId, setProjectId] = React.useState(projects[0].id)
  // Each project remembers which of its files was last open, so switching to
  // Lumen and back does not throw away where you were in Ghost.
  const [openFiles, setOpenFiles] = React.useState({})

  const project = projects.find(candidate => candidate.id === projectId) ?? projects[0]
  const file = project.files.find(candidate => candidate.name === openFiles[project.id]) ?? project.files[0]

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="mb-2 flex h-11 items-center justify-between pl-1 pr-2.5">
        <div className="flex rounded-full bg-well p-[3px]" role="group" aria-label="Project">
          {projects.map(candidate => (
            <button
              key={candidate.id}
              type="button"
              aria-pressed={candidate.id === project.id}
              onClick={() => setProjectId(candidate.id)}
              className="h-[30px] rounded-full px-3.5 text-[14px] text-mute transition-colors hover:text-ink aria-pressed:bg-paper aria-pressed:text-ink aria-pressed:shadow-[0_1px_2px_rgb(16_18_21/0.08)]"
            >
              {candidate.name}
            </button>
          ))}
        </div>
        <Link href={project.href} className="link text-[14px]">{project.name} docs</Link>
      </div>

      <div
        className="scrollbar-thin h-[420px] min-w-0 overflow-auto rounded-[14px] border border-line bg-paper xl:h-auto xl:min-h-0 xl:flex-1"
        tabIndex={0}
        role="region"
        aria-label={file.name}
        key={`${project.id}/${file.name}`}
      >
        <pre className="w-fit p-5 font-mono text-[12.5px] leading-[1.7]">
          {/* The HTML is highlight.js output built at build time from the
              literals in `code-examples.js`, never from anything a visitor
              or a request can reach. */}
          <code className="hljs" dangerouslySetInnerHTML={{ __html: file.html }} />
        </pre>
      </div>

      <h2 className="px-2.5 pb-2 pt-4 text-[14.5px] font-medium">{project.tagline}</h2>

      {/* Each file is drawn from its own text, so the picture is the shape of
          the code it opens. */}
      <div className="grid grid-cols-3 gap-1" role="group" aria-label="File">
        {project.files.map(candidate => (
          <button
            key={candidate.name}
            type="button"
            aria-pressed={candidate.name === file.name}
            onClick={() => setOpenFiles(open => ({ ...open, [project.id]: candidate.name }))}
            className="flex min-w-0 flex-col rounded-[14px] border border-transparent p-3 text-left text-faint transition-colors hover:text-mute aria-pressed:border-line aria-pressed:bg-paper aria-pressed:text-ink"
          >
            <span className="mb-2 block h-[84px] w-full overflow-hidden"><Minimap code={candidate.code} className="w-full" /></span>
            <span className={`w-full truncate font-mono text-xs ${candidate.name === file.name ? 'text-ink' : 'text-mute'}`}>{candidate.name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
