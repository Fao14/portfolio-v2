import { useEffect, useRef } from 'react'

// A thin bar at the top that fills as you read. It updates the bar directly
// (no React re-render on every scroll), so scrolling stays smooth.
export default function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      ref={bar}
      className="fixed inset-x-0 top-0 z-[60] h-1 origin-left scale-x-0 bg-[var(--accent)] will-change-transform"
      aria-hidden="true"
    />
  )
}
