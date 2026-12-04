import { useEffect, useRef, useState } from 'react'
import { hasFinePointer, prefersReducedMotion } from '../lib/hooks'
import { useRouter } from '../lib/router'

// A round label that follows the mouse over anything with a data-cursor attribute,
// e.g. <a data-cursor="View case study">. Mouse only: touch screens never see it.
export default function CursorLabel() {
  const ref = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')
  const { path } = useRouter()

  // A new page has opened: hide the label until the mouse is over something labelled again
  useEffect(() => setLabel(''), [path])

  useEffect(() => {
    if (!hasFinePointer()) return
    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }
    const smooth = !prefersReducedMotion()
    let frame = 0

    const tick = () => {
      current.x += (target.x - current.x) * (smooth ? 0.18 : 1)
      current.y += (target.y - current.y) * (smooth ? 0.18 : 1)
      if (ref.current) ref.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`
      frame = requestAnimationFrame(tick)
    }

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX
      target.y = e.clientY
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]')
      setLabel(el?.dataset.cursor ?? '')
    }

    // Check what is under the mouse now (used after scrolling, when the page moves but the mouse doesn't)
    const recheck = () => {
      const el = document.elementFromPoint(target.x, target.y)?.closest<HTMLElement>('[data-cursor]')
      setLabel(el?.dataset.cursor ?? '')
    }
    // Clicking opens the link, so the label's job is done
    const hide = () => setLabel('')

    window.addEventListener('pointermove', onMove)
    window.addEventListener('click', hide)
    window.addEventListener('scroll', recheck, { passive: true })
    document.documentElement.addEventListener('pointerleave', hide)
    frame = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('click', hide)
      window.removeEventListener('scroll', recheck)
      document.documentElement.removeEventListener('pointerleave', hide)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div ref={ref} className="pointer-events-none fixed top-0 left-0 z-[90] hidden md:block" aria-hidden="true">
      <div
        className={`label -translate-x-1/2 -translate-y-1/2 grid size-28 place-items-center rounded-full bg-pink p-3 text-center leading-tight text-ink transition-all duration-300 ${
          label ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
        }`}
      >
        {label}
      </div>
    </div>
  )
}
