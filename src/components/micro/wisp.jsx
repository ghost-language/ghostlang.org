/**
 * The Ghost mark: solid, for the logo and anywhere too small for dots. Where
 * there is room for dots, use the `ghost` glyph. `app/icon.svg` has a copy of
 * this path, and the two have to stay the same.
 */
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

/** The mark and the name. */
export function Logo() {
  return (
    <span className="flex w-fit items-center gap-2.5 text-[17px] font-medium tracking-[-0.03em]">
      <Wisp className="h-7 w-7" />
      Ghost
    </span>
  )
}
