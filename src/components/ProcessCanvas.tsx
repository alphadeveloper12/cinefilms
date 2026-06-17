import { useEffect, useRef } from 'react'
import { PROCESS } from '../data/site'
import { asset } from '../lib/asset'

const STEP_IMAGES = [
  '/process/step1.webp',
  '/process/step2.webp',
  '/process/step3.webp',
  '/process/step4.webp',
  '/process/step5.webp',
]

/**
 * Scroll-driven canvas timeline for the editing process. A glowing path fills
 * as the section scrolls through view, nodes activate in sequence, particles
 * flow along the filled portion, and a "footage clip" thumbnail travels the
 * timeline — snapping to whichever node the cursor hovers (interactive image).
 * Honors prefers-reduced-motion (static, fully-revealed frame).
 */
export function ProcessCanvas() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const n = PROCESS.length
    let w = 0
    let h = 0
    let dpr = 1
    let raf = 0
    let t = 0
    const progressRef = { v: reduced ? 1 : 0 }
    const hover = { i: -1, x: -9999, y: -9999 }

    const imgs = STEP_IMAGES.map((src) => {
      const im = new Image()
      im.src = asset(src)
      return im
    })

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    // node centers along a horizontal path
    const nodes = () => {
      const padX = Math.max(48, w * 0.08)
      const y = h * 0.62
      return Array.from({ length: n }, (_, i) => ({
        x: padX + (i * (w - padX * 2)) / (n - 1),
        y,
      }))
    }

    const updateProgress = () => {
      if (reduced) return
      const r = wrap.getBoundingClientRect()
      const vh = window.innerHeight
      const p = (vh * 0.82 - r.top) / (r.height + vh * 0.45)
      progressRef.v = Math.max(0, Math.min(1, p))
    }

    const roundedImage = (im: HTMLImageElement, cx: number, cy: number, bw: number, bh: number, glow: number) => {
      ctx.save()
      ctx.shadowColor = 'rgba(168,85,247,0.9)'
      ctx.shadowBlur = glow
      ctx.beginPath()
      ctx.roundRect(cx - bw / 2, cy - bh / 2, bw, bh, 10)
      ctx.fillStyle = '#0b0a12'
      ctx.fill()
      ctx.restore()
      if (im.complete && im.naturalWidth) {
        ctx.save()
        ctx.beginPath()
        ctx.roundRect(cx - bw / 2, cy - bh / 2, bw, bh, 10)
        ctx.clip()
        // cover
        const ar = im.naturalWidth / im.naturalHeight
        let dw = bw
        let dh = bw / ar
        if (dh < bh) {
          dh = bh
          dw = bh * ar
        }
        ctx.drawImage(im, cx - dw / 2, cy - dh / 2, dw, dh)
        ctx.restore()
      }
      ctx.save()
      ctx.beginPath()
      ctx.roundRect(cx - bw / 2, cy - bh / 2, bw, bh, 10)
      ctx.strokeStyle = 'rgba(196,181,253,0.8)'
      ctx.lineWidth = 1.5
      ctx.stroke()
      ctx.restore()
    }

    const draw = () => {
      t += 0.016
      ctx.clearRect(0, 0, w, h)
      const ns = nodes()
      const x0 = ns[0].x
      const x1 = ns[n - 1].x
      const y = ns[0].y
      const prog = progressRef.v

      // base track
      ctx.strokeStyle = 'rgba(255,255,255,0.10)'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(x0, y)
      ctx.lineTo(x1, y)
      ctx.stroke()

      // filled track
      const fillX = x0 + (x1 - x0) * prog
      const grad = ctx.createLinearGradient(x0, 0, x1, 0)
      grad.addColorStop(0, '#7c3aed')
      grad.addColorStop(1, '#d946ef')
      ctx.strokeStyle = grad
      ctx.lineWidth = 3
      ctx.shadowColor = 'rgba(168,85,247,0.9)'
      ctx.shadowBlur = 14
      ctx.beginPath()
      ctx.moveTo(x0, y)
      ctx.lineTo(fillX, y)
      ctx.stroke()
      ctx.shadowBlur = 0

      // particles flowing along filled track
      if (!reduced) {
        for (let k = 0; k < 5; k++) {
          const pp = ((t * 0.18 + k / 5) % 1) * prog
          const px = x0 + (x1 - x0) * pp
          ctx.beginPath()
          ctx.fillStyle = 'rgba(217,70,239,0.9)'
          ctx.shadowColor = '#d946ef'
          ctx.shadowBlur = 10
          ctx.arc(px, y, 2.2, 0, Math.PI * 2)
          ctx.fill()
          ctx.shadowBlur = 0
        }
      }

      // nodes
      ns.forEach((nd, i) => {
        const reach = i / (n - 1)
        const active = prog >= reach - 0.02
        const isHover = hover.i === i
        const r = isHover ? 22 : 18
        // ring
        ctx.beginPath()
        ctx.arc(nd.x, nd.y, r, 0, Math.PI * 2)
        ctx.fillStyle = active ? '#150c28' : '#0e0c18'
        ctx.fill()
        ctx.lineWidth = 2
        ctx.strokeStyle = active ? '#a855f7' : 'rgba(168,85,247,0.35)'
        if (active) {
          ctx.shadowColor = 'rgba(168,85,247,0.9)'
          ctx.shadowBlur = isHover ? 22 : 12
        }
        ctx.stroke()
        ctx.shadowBlur = 0
        // pulse on the leading active node
        if (active && !reduced) {
          const pr = r + 6 + Math.sin(t * 3 + i) * 3
          ctx.beginPath()
          ctx.arc(nd.x, nd.y, pr, 0, Math.PI * 2)
          ctx.strokeStyle = `rgba(168,85,247,${0.25 + 0.15 * Math.sin(t * 3 + i)})`
          ctx.lineWidth = 1
          ctx.stroke()
        }
        // number
        ctx.fillStyle = active ? '#fff' : 'rgba(236,234,246,0.5)'
        ctx.font = '600 13px "Space Grotesk", sans-serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(String(i + 1), nd.x, nd.y + 1)
      })

      // traveling footage clip — follows scroll, or snaps to hovered node
      let clipX = fillX
      let clipIndex = Math.min(n - 1, Math.round(prog * (n - 1)))
      if (hover.i >= 0) {
        clipX = ns[hover.i].x
        clipIndex = hover.i
      }
      const bw = Math.min(150, w * 0.24)
      const bh = bw * 0.66
      const clipY = y - 56 - bh / 2
      // keep the clip fully inside the canvas horizontally
      clipX = Math.max(bw / 2 + 6, Math.min(w - bw / 2 - 6, clipX))
      // connector
      ctx.strokeStyle = 'rgba(196,181,253,0.4)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(clipX, y - 18)
      ctx.lineTo(clipX, clipY + bh / 2)
      ctx.stroke()
      roundedImage(imgs[clipIndex] ?? imgs[0], clipX, clipY, bw, bh, hover.i >= 0 ? 26 : 16)

      raf = requestAnimationFrame(draw)
    }

    const onScroll = () => updateProgress()
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      hover.x = e.clientX - r.left
      hover.y = e.clientY - r.top
      const ns = nodes()
      hover.i = -1
      ns.forEach((nd, i) => {
        if (Math.hypot(nd.x - hover.x, nd.y - hover.y) < 30) hover.i = i
      })
      canvas.style.cursor = hover.i >= 0 ? 'pointer' : 'default'
    }
    const onLeave = () => {
      hover.i = -1
    }

    resize()
    updateProgress()
    window.addEventListener('resize', () => { resize(); updateProgress() })
    window.addEventListener('scroll', onScroll, { passive: true })
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerleave', onLeave)
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div ref={wrapRef} className="relative mt-12 h-[280px] w-full sm:h-[300px]">
      <canvas ref={canvasRef} className="h-full w-full" />
      {/* accessible fallback list */}
      <ol className="sr-only">
        {PROCESS.map((s) => (
          <li key={s.title}>
            {s.title}: {s.desc}
          </li>
        ))}
      </ol>
    </div>
  )
}
