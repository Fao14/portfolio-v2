import { useRef, type PointerEvent, type ReactNode } from 'react'
import { hasFinePointer, prefersReducedMotion } from '../lib/hooks'

// Pulls its content a little towards the cursor on hover
export default function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null)

  const onMove = (e: PointerEvent<HTMLSpanElement>) => {
    if (!ref.current || !hasFinePointer() || prefersReducedMotion()) return
    const box = ref.current.getBoundingClientRect()
    const x = (e.clientX - box.left - box.width / 2) * strength
    const y = (e.clientY - box.top - box.height / 2) * strength
    ref.current.style.transform = `translate(${x}px, ${y}px)`
  }

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = ''
  }

  return (
    <span
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="inline-block transition-transform duration-300 ease-out"
    >
      {children}
    </span>
  )
}
