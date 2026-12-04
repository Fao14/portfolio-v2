import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/hooks'

type SitePreviewProps = {
  // Shown in the browser tab, e.g. "Pedni Honey — Home"
  title: string
  // Screenshots of the site's sections, top to bottom. They scroll like a screen recording.
  pages: string[]
  // Optional: a real screen recording (MP4). When set, it plays instead of the scrolling screenshots.
  video?: string
  alt: string
}

const HOLD = 1500 // how long each section stays on screen (ms)
const MOVE = 1100 // how long the scroll between sections takes (ms)

// A small browser window that plays a preview of a website while it's on screen
export default function SitePreview({ title, pages, video, alt }: SitePreviewProps) {
  const frameRef = useRef<HTMLDivElement>(null)
  const stripRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const frame = frameRef.current
    if (!frame || prefersReducedMotion()) return

    // A real video: play while visible, pause when scrolled away
    if (video) {
      const el = videoRef.current
      if (!el) return
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {})
        else el.pause()
      })
      observer.observe(frame)
      return () => observer.disconnect()
    }

    const strip = stripRef.current
    if (!strip) return
    let animation: Animation | null = null
    let visible = false

    // Scroll to the top of each section in turn, pause, then loop back to the start
    const build = () => {
      animation?.cancel()
      const images = Array.from(strip.querySelectorAll('img'))
      const maxScroll = strip.scrollHeight - frame.clientHeight
      if (maxScroll <= 0) return
      const stops = [...new Set(images.map((img) => Math.min(img.offsetTop, maxScroll)))]
      const total = stops.length * (HOLD + MOVE)
      const frames: Keyframe[] = []
      stops.forEach((stop, i) => {
        const start = i * (HOLD + MOVE)
        const next = stops[(i + 1) % stops.length]
        frames.push({ transform: `translateY(${-stop}px)`, offset: start / total, easing: 'linear' })
        frames.push({ transform: `translateY(${-stop}px)`, offset: (start + HOLD) / total, easing: 'cubic-bezier(.65,0,.3,1)' })
        if (i === stops.length - 1) frames.push({ transform: `translateY(${-next}px)`, offset: 1 })
      })
      animation = strip.animate(frames, { duration: total, iterations: Infinity })
      if (!visible) animation.pause()
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) animation?.play()
      else animation?.pause()
    })
    observer.observe(frame)

    // Rebuild once the screenshots have loaded, and when the window size changes
    const images = Array.from(strip.querySelectorAll('img'))
    images.forEach((img) => img.addEventListener('load', build))
    window.addEventListener('resize', build)
    build()

    return () => {
      animation?.cancel()
      observer.disconnect()
      images.forEach((img) => img.removeEventListener('load', build))
      window.removeEventListener('resize', build)
    }
  }, [video, pages])

  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-2xl shadow-black/30">
      {/* Browser bar */}
      <div className="flex h-8 items-center gap-3 border-b border-black/5 bg-[#f4f1f2] px-3" aria-hidden="true">
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="truncate rounded-md bg-white px-3 py-0.5 text-[11px] text-grey">{title}</span>
      </div>

      {/* Viewport */}
      <div ref={frameRef} className="relative aspect-[16/10] overflow-hidden bg-white">
        {video ? (
          <video
            ref={videoRef}
            src={video}
            poster={pages[0]}
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover object-top"
            aria-label={alt}
          />
        ) : (
          <div ref={stripRef} className="will-change-transform">
            {pages.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={i === 0 ? alt : ''}
                decoding="async"
                className="block w-full"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
