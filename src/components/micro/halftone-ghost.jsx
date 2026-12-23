'use client'

import * as React from 'react'

const COLUMNS = 48
const ROWS = 56

const clamp = (n, low = 0, high = 1) => Math.min(high, Math.max(low, n))
const smooth = (from, to, n) => {
  const t = clamp((n - from) / (to - from))

  return t * t * (3 - 2 * t)
}

/**
 * How much ink the ghost has at a point, from 0 to 1. `x` runs from -1 to 1
 * across the body and `y` from 0 at the crown to 1 at the hem.
 */
function ink(x, y, time, gazeX, gazeY) {
  const DOME = 0.42
  const sway = Math.sin(time * 0.9 + y * 3) * 0.035 * y
  const across = x - sway

  const width = y < DOME ? Math.sqrt(Math.max(0, 1 - ((DOME - y) / DOME) ** 2)) * 0.9 : 0.9 + (y - DOME) * 0.12
  const hem = 0.93 + Math.sin(across * 8.2 + time * 1.4) * 0.055

  const inside = smooth(0, 0.1, width - Math.abs(across)) * smooth(0, 0.045, hem - y) * (y > 0 ? 1 : 0)

  if (inside === 0) {
    return 0
  }

  // Lit from the upper left, and thinner towards the hem, where it is mostly
  // not there.
  const light = Math.exp(-(((across + 0.4) / 0.42) ** 2 + ((y - 0.24) / 0.24) ** 2)) * 0.72
  const fade = smooth(0.42, 1, y) * (0.74 + 0.22 * Math.sin(across * 8.2 + time * 1.4))

  const eye = side => {
    const dx = (across - side * 0.3 - gazeX * 0.12) / 0.15
    const dy = (y - 0.37 - gazeY * 0.05) / 0.1

    return 1 - smooth(0.75, 1.15, Math.hypot(dx, dy))
  }

  return inside * clamp(1 - light - fade, 0.07) * (1 - Math.max(eye(-1), eye(1)))
}

/**
 * The ghost, and the light it is watching. The light wanders by itself until a
 * pointer comes near, and follows that.
 */
export function HalftoneGhost({ className }) {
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

    const light = { x: 0.86, y: 0.2 }
    let pointer = null
    let frame = 0
    let visible = true
    let last = 0

    function size() {
      const scale = Math.min(2, window.devicePixelRatio || 1)

      canvas.width = Math.round(canvas.clientWidth * scale)
      canvas.height = Math.round(canvas.clientHeight * scale)
    }

    function paint(time) {
      const { width, height } = canvas

      if (width === 0) {
        return
      }

      const cell = width / COLUMNS
      const target = pointer ?? {
        x: 0.5 + Math.cos(time * 0.35 - 0.7) * 0.42,
        y: 0.24 + Math.sin(time * 0.7 - 0.4) * 0.14,
      }
      const pull = still.matches ? 1 : pointer ? 0.12 : 0.03

      light.x += (target.x - light.x) * pull
      light.y += (target.y - light.y) * pull

      const gazeX = clamp((light.x - 0.5) * 2.4, -1, 1)
      const gazeY = clamp((light.y - 0.42) * 2.4, -1, 1)
      const bob = Math.sin(time * 0.8) * 0.012

      context.clearRect(0, 0, width, height)

      const halo = context.createRadialGradient(
        light.x * width, light.y * height, 0,
        light.x * width, light.y * height, cell * 3.1
      )

      halo.addColorStop(0, colors.glow)
      halo.addColorStop(0.45, `${colors.glow}cc`)
      halo.addColorStop(1, `${colors.glow}00`)

      const solid = new Path2D()
      const grid = new Path2D()

      for (let row = 0; row < ROWS; row++) {
        for (let column = 0; column < COLUMNS; column++) {
          const x = (column + 0.5) * cell
          const y = (row + 0.5) * cell
          const u = (column + 0.5) / COLUMNS
          const v = (row + 0.5) / ROWS

          const amount = ink((u - 0.5) / 0.38, (v - 0.09 - bob) / 0.88, time, gazeX, gazeY)
          const near = Math.exp(-(((x - light.x * width) ** 2 + (y - light.y * height) ** 2) / (cell * 4.5) ** 2))

          if (amount > 0.03) {
            const radius = cell * (0.09 + 0.4 * amount ** 0.62) * (1 - near * 0.55)

            solid.moveTo(x + radius, y)
            solid.arc(x, y, radius, 0, Math.PI * 2)
          } else {
            const radius = cell * (0.075 + near * 0.12) * smooth(0, 0.22, u)

            grid.moveTo(x + radius, y)
            grid.arc(x, y, radius, 0, Math.PI * 2)
          }
        }
      }

      context.fillStyle = colors.faint
      context.fill(grid)
      context.fillStyle = colors.ink
      context.fill(solid)
      context.fillStyle = halo
      context.fillRect(0, 0, width, height)
    }

    function tick(now) {
      frame = 0

      if (!visible || still.matches) {
        return
      }

      // Thirty frames a second is enough for something this slow.
      if (now - last > 30) {
        last = now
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
      style={{ aspectRatio: `${COLUMNS} / ${ROWS}` }}
    />
  )
}
