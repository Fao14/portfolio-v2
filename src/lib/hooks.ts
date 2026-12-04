import { useEffect, useState } from 'react'

// Adds .is-visible to .reveal and .reveal-mask elements as they scroll into view.
export function useScrollReveal(key: string) {
  useEffect(() => {
    const targets = new Map<Element, Element[]>()
    document.querySelectorAll('.reveal, .reveal-mask, .reveal-grow, .reveal-fill, .reveal-pop, .reveal-circle, .reveal-split, .reveal-lines, .reveal-flip').forEach((el) => {
      // Something that starts clipped (or sits inside something clipped) can't be seen by the
      // observer, so watch the nearest container outside every clipped element instead
      let watched: Element = el
      if (el.closest('.reveal-mask, .reveal-circle')) {
        while (watched.parentElement && watched.closest('.reveal-mask, .reveal-circle')) watched = watched.parentElement
      }
      targets.set(watched, [...(targets.get(watched) ?? []), el])
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          targets.get(entry.target)?.forEach((el) => el.classList.add('is-visible'))
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )
    targets.forEach((_, el) => observer.observe(el))
    return () => observer.disconnect()
  }, [key])
}

// Returns the id of the section currently in the middle of the screen
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids.join(',')])

  return active
}

export function useScrolled(offset = 24) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [offset])

  return scrolled
}

// How far the page has been scrolled, from 0 to 1
export function useScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return progress
}

export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
}

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const hasFinePointer = () => window.matchMedia('(pointer: fine)').matches

// Moves elements with a data-speed attribute at a different pace from the page while scrolling.
// data-speed="0.1" drifts slowly, negative values move the other way.
export function useParallax(key: string) {
  useEffect(() => {
    if (prefersReducedMotion()) return
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-speed]'))
    let frame = 0

    const update = () => {
      const middle = window.innerHeight / 2
      elements.forEach((el) => {
        const box = el.parentElement?.getBoundingClientRect()
        if (!box) return
        const offset = box.top + box.height / 2 - middle
        el.style.transform = `translate3d(0, ${(offset * Number(el.dataset.speed)).toFixed(1)}px, 0)`
      })
      frame = 0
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
  }, [key])
}
