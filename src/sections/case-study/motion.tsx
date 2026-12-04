import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { prefersReducedMotion } from '../../lib/hooks'

// True while the element is on screen
export function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return [ref, inView] as const
}

// The challenge, shown: order messages pour in through three channels and some get lost on the way
const channels = [
  {
    name: 'WhatsApp',
    messages: ['Do you have 1kg honey?', 'Still available?', 'I sent the M-Pesa', 'Hello??', 'Price for 500g?'],
  },
  {
    name: 'Facebook',
    messages: ['How much is this?', 'Do you deliver?', 'Is this price current?', 'Ordered yesterday', 'Any beeswax?'],
  },
  {
    name: 'Calls',
    messages: ['Missed call', 'Order for 3 jars', 'Missed call', 'Where is my order?', 'Training dates?'],
  },
]
// Which messages fall through the cracks (by column and position)
const lost = new Set(['0-3', '1-1', '2-0', '2-2'])

export function ChannelChaos() {
  return (
    <div className="grid grid-cols-3 gap-3" aria-hidden="true">
      {channels.map((channel, c) => (
        <div key={channel.name} className="overflow-hidden rounded-sm border border-paper/15 bg-paper/5">
          <p className="label border-b border-paper/15 truncate px-3 py-2.5 text-[10px] text-paper/70">{channel.name}</p>
          <div className="relative h-72 overflow-hidden">
            {channel.messages.map((message, m) => {
              const isLost = lost.has(`${c}-${m}`)
              return (
                <span
                  key={m}
                  className={`chaos-bubble absolute left-2 right-2 rounded-xl px-2.5 py-2 text-[11px] leading-snug sm:text-xs ${
                    isLost ? 'chaos-lost border border-dashed border-paper/40 text-paper/80' : 'bg-paper text-ink'
                  }`}
                  style={{ '--d': `${(m * 1.8 + c * 0.6).toFixed(1)}s` } as CSSProperties}
                >
                  {message}
                  {isLost && <span className="label mt-1 block text-[9px] text-[var(--accent)]">Missed</span>}
                </span>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

// The order and payment flow plays out step by step while it's on screen
export function FlowSteps({
  steps,
  title = 'Order and payment flow',
  done = 'Order complete ✓',
}: {
  steps: string[]
  title?: string
  done?: string
}) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const [current, setCurrent] = useState(-1)
  const last = steps.length - 1

  useEffect(() => {
    if (!inView) return
    if (prefersReducedMotion()) {
      setCurrent(last)
      return
    }
    // Move to the next step; hold on the finished order before starting again
    const wait = current === last ? 2600 : current === -1 ? 300 : 1100
    const timer = window.setTimeout(() => setCurrent((step) => (step >= last ? 0 : step + 1)), wait)
    return () => window.clearTimeout(timer)
  }, [inView, current, last])

  return (
    <div ref={ref} className="reveal rounded-sm bg-[var(--soft)] p-6 sm:p-10">
      <div className="flex items-center justify-between gap-4">
        <p className="label text-grey">{title}</p>
        <p className="label text-[var(--accent-text)]" aria-hidden="true">
          {current === last ? done : `Step ${String(Math.max(current, 0) + 1).padStart(2, '0')} / ${String(steps.length).padStart(2, '0')}`}
        </p>
      </div>

      {/* Progress bar */}
      <div className="mt-5 h-1 overflow-hidden rounded-full bg-[var(--dark)]/10" aria-hidden="true">
        <div
          className="h-full rounded-full bg-[var(--accent)] transition-[width] duration-700 ease-out"
          style={{ width: `${((current + 1) / steps.length) * 100}%` }}
        />
      </div>

      <ol className="mt-6 grid gap-3 sm:grid-cols-3">
        {steps.map((step, i) => {
          const done = i < current || (current === last && i === last)
          const now = i === current && current !== last
          const finished = i === last && current === last
          return (
            <li
              key={step}
              className={`relative flex items-center gap-3 rounded-sm px-4 py-4 text-sm font-medium transition-all duration-500 ${
                finished
                  ? 'scale-[1.03] bg-[var(--dark)] text-paper shadow-xl shadow-black/20'
                  : now
                    ? 'scale-[1.03] bg-paper shadow-lg shadow-black/10 ring-2 ring-[var(--accent)]'
                    : done
                      ? 'bg-paper'
                      : 'bg-paper/50 text-ink/45'
              }`}
            >
              <span
                className={`grid size-7 shrink-0 place-items-center rounded-full text-[11px] transition-colors duration-500 ${
                  done || finished ? 'bg-[var(--accent)] text-ink' : now ? 'bg-ink text-paper' : 'border border-ink/20'
                }`}
              >
                {done || finished ? '✓' : i + 1}
              </span>
              {step}
              {now && <span className="ml-auto size-2 animate-ping rounded-full bg-[var(--accent)]" aria-hidden="true" />}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
