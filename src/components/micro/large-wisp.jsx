'use client'

import * as React from 'react'
import { sprite, waving } from '@/lib/glyphs'

// The grid is as many cells across as suits the space, and as high as fills it.
const WIDE = 40
const NARROW = 22

// How far down the sprite stands, and where its eyes are within it.
const TOP = 2
const ACROSS = sprite.body[0].length
const EYES = [7, 10]
const EYE_ROW = 5

// It says hello once, soon after the page opens: seconds until its arm goes up,
// how long the arm stays up or down, and how often it goes up.
const HELLO = { after: 0.7, beat: 0.42, times: 3 }

const clamp = (n, low = 0, high = 1) => Math.min(high, Math.max(low, n))
const smooth = (from, to, n) => {
  const t = clamp((n - from) / (to - from))

  return t * t * (3 - 2 * t)
}

const isEye = (x, y, gazeX, gazeY, blink) =>
  EYES.includes(x - gazeX) && Math.abs(y - gazeY - EYE_ROW) <= (blink ? 0 : 1)

/** Whether its arm is up, this many seconds after it was first seen. */
function isArmUp(seconds) {
  const beat = Math.floor((seconds - HELLO.after) / HELLO.beat)

  return beat >= 0 && beat < HELLO.times * 2 && beat % 2 === 0
}

/** Whether a cell of the sprite is part of the ghost, with its arm and tail as they are. */
function isBody(x, y, upper, tail) {
  const row = y < upper.length ? upper[y] : tail[y - upper.length]

  // The eyes in the drawing look straight ahead. They are cut out separately
  // here, because these ones move.
  return row?.[x] === '#' || isEye(x, y, 0, 0, false)
}

/**
 * The sprite, large, and the light it is watching. The light wanders by itself
 * until a pointer comes near, and follows that. Everything moves a whole cell at
 * a time, and each dot swells or shrinks to its new size.
 */
export function LargeWisp({ className }) {
  const ref = React.useRef(null)

  React.useEffect(() => {
    const canvas = ref.current
    const context = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    const style = getComputedStyle(document.documentElement)
    const colors = {
      ink: style.getPropertyValue('--ink').trim(),
      faint: style.getPropertyValue('--faint').trim(),
      glow: style.getPropertyValue('--glow').trim(),
    }

    const light = { x: 0.82, y: 0.11 }
    let columns = WIDE
    let rows = 0
    let sizes = new Float32Array(0)
    let pointer = null
    let frame = 0
    let visible = true
    let last = 0
    let began = null

    function size() {
      const scale = Math.min(2, window.devicePixelRatio || 1)

      canvas.width = Math.round(canvas.clientWidth * scale)
      canvas.height = Math.round(canvas.clientHeight * scale)
      columns = canvas.clientWidth < 560 ? NARROW : WIDE
      rows = Math.round((canvas.height / canvas.width) * columns) || 0
      sizes = new Float32Array(columns * rows)
    }

    function paint(time) {
      const { width, height } = canvas

      if (width === 0) {
        return
      }

      const cell = width / columns
      const left = Math.floor((columns - ACROSS) / 2)
      const target = pointer ?? {
        x: 0.5 + Math.cos(time * 0.35 - 0.7) * 0.42,
        y: 0.14 + Math.sin(time * 0.7 - 0.4) * 0.08,
      }
      const pull = still.matches ? 1 : pointer ? 0.16 : 0.03
      const ease = still.matches ? 1 : 0.28

      light.x += (target.x - light.x) * pull
      light.y += (target.y - light.y) * pull

      const gazeX = Math.round(clamp((light.x - 0.55) * 4, -1, 1))
      const gazeY = Math.round(clamp((light.y - 0.5) * 3, -1, 1))
      const blink = !still.matches && time % 4.6 > 4.45
      const top = TOP - (time % 3.2 > 1.6 ? 1 : 0)
      const upper = began !== null && !still.matches && isArmUp(time - began) ? waving : sprite.body
      const tail = time % 1.6 < 0.8 ? sprite.up : sprite.down

      context.clearRect(0, 0, width, height)

      const solid = new Path2D()
      const grid = new Path2D()
      const glow = new Path2D()

      for (let row = 0; row < rows; row++) {
        for (let column = 0; column < columns; column++) {
          const x = (column + 0.5) * cell
          const y = (row + 0.5) * cell
          const eye = isEye(column - left, row - top, gazeX, gazeY, blink)
          const body = !eye && isBody(column - left, row - top, upper, tail)
          const far = Math.hypot(column + 0.5 - light.x * columns, row + 0.5 - light.y * rows)
          const lit = eye ? 0 : 1 - smooth(0.9, 2.7, far)

          const index = row * columns + column
          sizes[index] += ((body ? 0.45 : 0.07) - sizes[index]) * ease

          const radius = cell * Math.max(sizes[index], 0.45 * lit)
          const path = lit > 0.25 ? glow : sizes[index] > 0.12 ? solid : grid

          path.moveTo(x + radius, y)
          path.arc(x, y, radius, 0, Math.PI * 2)
        }
      }

      context.fillStyle = colors.faint
      context.fill(grid)
      context.fillStyle = colors.ink
      context.fill(solid)
      context.fillStyle = colors.glow
      context.fill(glow)
    }

    function tick(now) {
      frame = 0

      if (!visible || still.matches) {
        return
      }

      // Thirty frames a second is enough for something this slow.
      if (now - last > 30) {
        last = now
        began ??= now / 1000
        paint(now / 1000)
      }

      frame = requestAnimationFrame(tick)
    }

    function start() {
      if (still.matches) {
        pointer = null
        paint(0)
      } else if (visible && !frame) {
        frame = requestAnimationFrame(tick)
      }
    }

    function move(event) {
      const box = canvas.getBoundingClientRect()
      const x = (event.clientX - box.left) / box.width
      const y = (event.clientY - box.top) / box.height

      pointer = x > -0.35 && x < 1.1 && y > -0.1 && y < 1.1
        ? { x: clamp(x, 0.04, 0.96), y: clamp(y, 0.04, 0.96) }
        : null
    }

    const resizes = new ResizeObserver(() => {
      size()
      paint(still.matches ? 0 : performance.now() / 1000)
    })
    const sightings = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      start()
    })

    resizes.observe(canvas)
    sightings.observe(canvas)
    window.addEventListener('pointermove', move, { passive: true })
    still.addEventListener('change', start)

    return () => {
      cancelAnimationFrame(frame)
      resizes.disconnect()
      sightings.disconnect()
      window.removeEventListener('pointermove', move)
      still.removeEventListener('change', start)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label="A ghost drawn in dots, watching a small light"
      className={className}
    />
  )
}
