import { DotPath } from '@/components/micro/dots'
import { sprite } from '@/lib/glyphs'

/** The Ghost mark: solid, for the logo and anywhere too small for dots. */
export function Wisp({ className }) {
  return (
    <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M53 7.25C76 7.25 88.75 25 88.75 47C88.75 75 68 91.75 42 91.75C27 91.75 13.5 90.7 3.4 86.65A1.75 1.75 0 0 1 2.9 83.65C10.4 77 13.3 67.5 14.8 57.8C15.5 53 16.25 49 16.25 45C16.25 24 31 7.25 53 7.25ZM48 32.5A5 5 0 0 0 43 37.5V46.5A5 5 0 0 0 53 46.5V37.5A5 5 0 0 0 48 32.5ZM70 32.5A5 5 0 0 0 65 37.5V46.5A5 5 0 0 0 75 46.5V37.5A5 5 0 0 0 70 32.5Z"
        className="fill-current"
      />
    </svg>
  )
}

/** The same ghost at low resolution, standing still. */
export function Sprite({ className }) {
  const cells = [...sprite.body, ...sprite.up].flatMap((row, y) =>
    Array.from(row).map((cell, x) => ({ lit: cell === '#', at: [x + 0.5, y + 0.5] }))
  )

  return (
    <svg viewBox="0 0 13 12" className={className} aria-hidden="true">
      <DotPath points={cells.filter(cell => !cell.lit).map(cell => cell.at)} size={0.3} className="stroke-faint" />
      <DotPath points={cells.filter(cell => cell.lit).map(cell => cell.at)} size={0.9} className="stroke-current" />
    </svg>
  )
}
