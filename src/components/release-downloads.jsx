'use client'

import * as React from 'react'

// Enough to tell the three desktop platforms apart, and no more. Order
// matters: "Macintosh" is checked before Windows because `win` appears inside
// `darwin`, and Linux last because Android reports itself as Linux too.
function detectPlatform() {
  if (typeof navigator === 'undefined') {
    return null
  }

  const agent = [
    navigator.userAgentData?.platform,
    navigator.platform,
    navigator.userAgent,
  ].filter(Boolean).join(' ').toLowerCase()

  if (/mac|iphone|ipad|ipod/.test(agent)) return 'macos'
  if (/windows|win32|win64|wow64/.test(agent)) return 'windows'
  if (/linux|android|cros|x11/.test(agent)) return 'linux'

  return null
}

function AssetLinks({ assets }) {
  return assets.map((asset, idx) => (
    <React.Fragment key={asset.name}>
      {idx > 0 && ', '}
      <a href={asset.url} className="link break-words font-mono text-[13px] hover:text-ink">{asset.name}</a>
    </React.Fragment>
  ))
}

export function ReleaseDownloads({ name, platforms, checksums = [], extras = [], notes = {} }) {
  const [selected, setSelected] = React.useState(platforms[0]?.id ?? null)

  // Detection runs after hydration rather than during render, so the markup
  // the server produced and the markup the first client render produces are
  // the same. The visitor's own platform is selected a moment later.
  React.useEffect(() => {
    const platform = detectPlatform()

    if (platform && platforms.some(candidate => candidate.id === platform)) {
      setSelected(platform)
    }
  }, [platforms])

  if (platforms.length === 0) {
    return null
  }

  const active = platforms.find(platform => platform.id === selected) ?? platforms[0]

  return (
    <div>
      <div className="mb-6 flex w-fit max-w-full rounded-full bg-card p-1" role="group" aria-label={`Platform for ${name}`}>
        {platforms.map(platform => (
          <button
            key={platform.id}
            type="button"
            aria-pressed={platform.id === active.id}
            onClick={() => setSelected(platform.id)}
            className="h-8 rounded-full px-3.5 text-[14px] font-medium text-mute transition-colors hover:text-ink aria-pressed:bg-paper aria-pressed:text-ink aria-pressed:shadow-[0_1px_2px_rgb(16_18_21/0.08)]"
          >
            {platform.name}
          </button>
        ))}
      </div>

      <ul className="-mx-4 divide-y divide-line border-y border-line sm:-mx-8">
        {active.downloads.map(download => (
          <li key={download.name}>
            <a
              href={download.url}
              className="flex items-center justify-between gap-4 px-4 py-3.5 transition-colors hover:bg-card focus-visible:outline-offset-[-3px] sm:px-8"
            >
              <span className="min-w-0">
                <span className="block text-[15px] font-medium">{download.architectureName ?? active.name}</span>
                <span className="block truncate font-mono text-xs leading-5 text-mute">{download.name}</span>
              </span>
              <span className="shrink-0 font-mono text-xs text-mute">
                {download.size ?? download.format}
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-6 space-y-3 text-sm leading-relaxed text-mute">
        {notes[active.id] && <p>{notes[active.id]}</p>}
        {checksums.length > 0 && <p>Verify a download against <AssetLinks assets={checksums} />.</p>}
        {extras.length > 0 && <p>Also in this release: <AssetLinks assets={extras} />.</p>}
      </div>
    </div>
  )
}
