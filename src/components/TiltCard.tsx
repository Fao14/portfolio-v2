import { useRef, type PointerEvent, type ReactNode } from 'react'
import { hasFinePointer, prefersReducedMotion } from '../lib/hooks'

// Tilts its content in 3D towards the mouse, with a soft sheen that follows the cursor
export default function TiltCard({ children, max = 7, className = '' }: { children: ReactNode; max?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el || !hasFinePointer() || prefersReducedMotion()) return
    const box = el.getBoundingClientRect()
    const x = (e.clientX - box.left) / box.width
    const y = (e.clientY - box.top) / box.height
    el.style.transform = `perspective(1100px) rotateX(${((0.5 - y) * max).toFixed(2)}deg) rotateY(${((x - 0.5) * max).toFixed(2)}deg) scale(1.015)`
    el.style.setProperty('--sx', `${(x * 100).toFixed(1)}%`)
    el.style.setProperty('--sy', `${(y * 100).toFixed(1)}%`)
    el.style.setProperty('--sheen', '1')
  }

  const onLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.transform = ''
    el.style.setProperty('--sheen', '0')
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`relative transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: 'var(--sheen, 0)',
          background: 'radial-gradient(circle at var(--sx, 50%) var(--sy, 50%), rgba(255,255,255,0.35), transparent 45%)',
        }}
        aria-hidden="true"
      />
    </div>
  )
}
