import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../lib/hooks'

type PhonePreviewProps = {
  // Phone screenshots. 'scroll' stacks them and scrolls down the page like a thumb would;
  // 'slides' shows them one after another, like tapping through screens.
  pages: string[]
  mode?: 'scroll' | 'slides'
  alt: string
}

const HOLD = 1300 // how long the page rests between scrolls (ms)
const MOVE = 1200 // how long each scroll takes (ms)
const SLIDE = 2600 // how long each screen stays in slides mode (ms)

// A phone that plays a preview of a website while it's on screen
export default function PhonePreview({ pages, mode = 'scroll', alt }: PhonePreviewProps) {
  const frameRef = useRef<HTMLDivElement>(null)
  const stripRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [slide, setSlide] = useState(0)

  // Only play while the phone is on screen
  useEffect(() => {
    const frame = frameRef.current
    if (!frame) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(frame)
    return () => observer.disconnect()
  }, [])

  // Scroll mode: move down the stacked screenshots in steps, then glide back to the top
  useEffect(() => {
    if (mode !== 'scroll') return
    const frame = frameRef.current
    const strip = stripRef.current
    if (!frame || !strip || prefersReducedMotion()) return
    let animation: Animation | null = null

    const build = () => {
      animation?.cancel()
      const maxScroll = strip.scrollHeight - frame.clientHeight
      if (maxScroll <= 0) return
      const step = frame.clientHeight * 0.55
      const stops: number[] = []
      for (let y = 0; y < maxScroll; y += step) stops.push(Math.round(y))
      stops.push(maxScroll)
      const total = stops.length * (HOLD + MOVE)
      const frames: Keyframe[] = []
      stops.forEach((stop, i) => {
        const start = i * (HOLD + MOVE)
        frames.push({ transform: `translateY(${-stop}px)`, offset: start / total, easing: 'linear' })
        frames.push({ transform: `translateY(${-stop}px)`, offset: (start + HOLD) / total, easing: 'cubic-bezier(.45,0,.2,1)' })
      })
      frames.push({ transform: 'translateY(0px)', offset: 1 })
      animation = strip.animate(frames, { duration: total, iterations: Infinity })
      if (!frame.dataset.visible) animation.pause()
    }

    const images = Array.from(strip.querySelectorAll('img'))
    images.forEach((img) => img.addEventListener('load', build))
    window.addEventListener('resize', build)
    build()
    const sync = new MutationObserver(() => (frame.dataset.visible ? animation?.play() : animation?.pause()))
    sync.observe(frame, { attributes: true, attributeFilter: ['data-visible'] })

    return () => {
      animation?.cancel()
      sync.disconnect()
      images.forEach((img) => img.removeEventListener('load', build))
      window.removeEventListener('resize', build)
    }
  }, [mode, pages])

  // Slides mode: tap through the screens one by one
  useEffect(() => {
    if (mode !== 'slides' || !visible || prefersReducedMotion()) return
    const timer = window.setTimeout(() => setSlide((s) => (s + 1) % pages.length), SLIDE)
    return () => window.clearTimeout(timer)
  }, [mode, visible, slide, pages.length])

  return (
    <div className="mx-auto w-full max-w-[300px] rounded-[2.6rem] bg-[#0F2433] p-2.5 shadow-[0_30px_70px_rgba(15,36,51,0.35)]">
      <div className="relative aspect-[9/18.5] overflow-hidden rounded-[2.1rem] bg-white">
        {/* Status bar with the camera notch */}
        <div className="absolute inset-x-0 top-0 z-10 h-8 bg-white" aria-hidden="true">
          <span className="absolute left-1/2 top-2 h-5 w-20 -translate-x-1/2 rounded-full bg-[#0F2433]" />
        </div>
        <div ref={frameRef} data-visible={visible ? 'true' : undefined} className="absolute inset-x-0 bottom-0 top-8 overflow-hidden">

        {mode === 'scroll' ? (
          <div ref={stripRef} className="will-change-transform">
            {pages.map((src, i) => (
              <img key={src} src={src} alt={i === 0 ? alt : ''} decoding="async" loading="lazy" className="block w-full" />
            ))}
          </div>
        ) : (
          <>
            {pages.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={i === 0 ? alt : ''}
                decoding="async"
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-700 ease-out ${
                  i === slide ? 'translate-x-0 opacity-100' : i < slide ? '-translate-x-1/3 opacity-0' : 'translate-x-full opacity-100'
                }`}
              />
            ))}
            {/* A finger tap just before each new screen */}
            <span
              key={slide}
              className="phone-tap pointer-events-none absolute bottom-[38%] left-1/2 z-10 size-12 -translate-x-1/2 rounded-full bg-[#0F2433]/25"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center gap-1.5" aria-hidden="true">
              {pages.map((src, i) => (
                <span key={src} className={`h-1.5 rounded-full transition-all duration-500 ${i === slide ? 'w-5 bg-[#0F2433]' : 'w-1.5 bg-[#0F2433]/25'}`} />
              ))}
            </div>
          </>
        )}
        </div>
      </div>
    </div>
  )
}
