import { CanvasBackground } from './CanvasBackground'

/**
 * Fixed global background: deep purple radial glows, faint grid, slow floating
 * glow blobs (CSS) + an animated <canvas> particle/constellation layer on top.
 */
export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* base gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_-10%,#140a26_0%,#080411_45%,#05030A_100%)]" />

      {/* grid texture, masked toward the top */}
      <div
        className="absolute inset-0 bg-grid opacity-60"
        style={{ maskImage: 'radial-gradient(circle at 50% 25%, black, transparent 70%)' }}
      />

      {/* floating glow blobs */}
      <div className="absolute -left-20 top-[6%] h-[44vh] w-[44vh] rounded-full bg-pur-violet/25 blur-[130px] animate-float-slow" />
      <div className="absolute right-[-8%] top-[28%] h-[40vh] w-[40vh] rounded-full bg-pur-neon/20 blur-[150px] animate-float" />
      <div className="absolute bottom-[8%] left-1/3 h-[38vh] w-[38vh] rounded-full bg-pur/15 blur-[140px] animate-float-slow" />

      {/* animated canvas particle + constellation layer */}
      <CanvasBackground />
    </div>
  )
}
