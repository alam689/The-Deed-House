import { useCallback, useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext'
import { toBengaliDigits } from '../lib/format'

/** Seeded PRNG, so the survey sheet looks the same on every load. */
function mulberry32(a) {
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** A generative cadastral parcel map — the mouza sheet behind the hero. */
export default function ParcelCanvas({ seed = 20250925 }) {
  const canvasRef = useRef(null)
  const { theme } = useTheme()

  const draw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h) return
    canvas.width = w * dpr
    canvas.height = h * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, w, h)

    const cs = getComputedStyle(document.documentElement)
    const line = cs.getPropertyValue('--rule').trim() || '#C3CBBA'
    const accent = cs.getPropertyValue('--accent').trim() || '#5E3B76'
    const mute = cs.getPropertyValue('--ink-mute').trim() || '#6A756E'

    const rnd = mulberry32(seed)
    const cells = []

    /* recursive subdivision -> parcels of uneven size, as a mouza sheet reads */
    ;(function split(x, y, cw, ch, depth) {
      const minSide = 84
      if (depth > 5 || (cw < minSide * 2 && ch < minSide * 2) || (depth > 2 && rnd() < 0.24)) {
        cells.push([x, y, cw, ch])
        return
      }
      const vertical = cw > ch ? rnd() < 0.82 : rnd() < 0.18
      const t = 0.34 + rnd() * 0.32
      if (vertical) {
        const sx = cw * t
        split(x, y, sx, ch, depth + 1)
        split(x + sx, y, cw - sx, ch, depth + 1)
      } else {
        const sy = ch * t
        split(x, y, cw, sy, depth + 1)
        split(x, y + sy, cw, ch - sy, depth + 1)
      }
    })(-w * 0.14, -h * 0.16, w * 1.3, h * 1.34, 0)

    ctx.save()
    ctx.translate(w / 2, h / 2)
    ctx.rotate(-0.035)
    ctx.translate(-w / 2, -h / 2)
    ctx.globalAlpha = 0.5
    ctx.lineWidth = 1
    ctx.lineJoin = 'round'
    ctx.font = '10px ui-monospace, "Cascadia Mono", Consolas, monospace'

    cells.forEach(([x, y, cw, ch], i) => {
      const j = () => (rnd() - 0.5) * 7 /* hand-drawn boundary jitter */
      const p = [
        [x + j(), y + j()],
        [x + cw + j(), y + j()],
        [x + cw + j(), y + ch + j()],
        [x + j(), y + ch + j()],
      ]

      ctx.beginPath()
      ctx.moveTo(p[0][0], p[0][1])
      for (let k = 1; k < 4; k++) ctx.lineTo(p[k][0], p[k][1])
      ctx.closePath()

      if (rnd() < 0.1) {
        ctx.globalAlpha = 0.09
        ctx.fillStyle = accent
        ctx.fill()
        ctx.globalAlpha = 0.5
      }

      ctx.strokeStyle = line
      ctx.stroke()

      if (cw > 108 && ch > 62 && rnd() < 0.5) {
        ctx.globalAlpha = 0.34
        ctx.fillStyle = mute
        ctx.fillText(toBengaliDigits(102 + i * 7), x + 11, y + 21)
        ctx.globalAlpha = 0.5
      }
    })

    ctx.restore()
  }, [seed])

  /* redraw on mount, on resize, and whenever the palette flips */
  useEffect(() => {
    draw()
    let timer
    const onResize = () => {
      clearTimeout(timer)
      timer = setTimeout(draw, 140)
    }
    window.addEventListener('resize', onResize)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('resize', onResize)
    }
  }, [draw, theme])

  return <canvas className="parcels" ref={canvasRef} aria-hidden="true" />
}
