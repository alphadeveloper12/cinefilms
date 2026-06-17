import { useEffect, useRef } from 'react'

/**
 * Animated <canvas> particle field — drifting glowing dust + a cursor-reactive
 * constellation. Replaces the static CSS streaks with real moving objects.
 * Honors prefers-reduced-motion (renders a single static frame, no loop).
 */
export function CanvasBackground() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const COLORS = ['#8B5CF6', '#A855F7', '#D946EF', '#C4B5FD']
    let w = 0
    let h = 0
    let dpr = 1
    const mouse = { x: -9999, y: -9999 }

    type P = { x: number; y: number; vx: number; vy: number; r: number; c: string }
    let parts: P[] = []

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      // density scales with area, capped for perf
      const count = Math.min(90, Math.round((w * h) / 22000))
      parts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 2.2 + 0.6,
        c: COLORS[(Math.random() * COLORS.length) | 0],
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'

      for (const p of parts) {
        if (!reduced) {
          p.x += p.vx
          p.y += p.vy
          // gentle cursor attraction
          const dx = mouse.x - p.x
          const dy = mouse.y - p.y
          const d2 = dx * dx + dy * dy
          if (d2 < 26000) {
            p.vx += (dx / Math.sqrt(d2 + 1)) * 0.012
            p.vy += (dy / Math.sqrt(d2 + 1)) * 0.012
          }
          p.vx *= 0.99
          p.vy *= 0.99
          if (p.x < -20) p.x = w + 20
          if (p.x > w + 20) p.x = -20
          if (p.y < -20) p.y = h + 20
          if (p.y > h + 20) p.y = -20
        }
        ctx.beginPath()
        ctx.fillStyle = p.c
        ctx.shadowColor = p.c
        ctx.shadowBlur = 12
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // constellation links near the cursor
      ctx.shadowBlur = 0
      ctx.lineWidth = 1
      for (let i = 0; i < parts.length; i++) {
        const a = parts[i]
        const mdx = a.x - mouse.x
        const mdy = a.y - mouse.y
        if (mdx * mdx + mdy * mdy > 40000) continue
        for (let j = i + 1; j < parts.length; j++) {
          const b = parts[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 130) {
            ctx.strokeStyle = `rgba(168,85,247,${0.18 * (1 - dist / 130)})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }
      ctx.globalCompositeOperation = 'source-over'
    }

    let raf = 0
    const loop = () => {
      draw()
      raf = requestAnimationFrame(loop)
    }

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      mouse.x = e.clientX - r.left
      mouse.y = e.clientY - r.top
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerleave', onLeave)

    if (reduced) {
      draw() // single static frame
    } else {
      raf = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-[8] h-full w-full" />
}
