import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../lib/hooks'

type Token = { text: string; kind?: 'key' | 'string' | 'keyword' | 'punct' }

// A small code editor that types its code out when it scrolls into view
const lines: Token[][] = [
  [{ text: 'const ', kind: 'keyword' }, { text: 'faith' }, { text: ' = {', kind: 'punct' }],
  [{ text: '  designsIn' , kind: 'key' }, { text: ': [', kind: 'punct' }, { text: "'Figma'", kind: 'string' }, { text: ', ', kind: 'punct' }, { text: "'FigJam'", kind: 'string' }, { text: '],', kind: 'punct' }],
  [{ text: '  buildsWith', kind: 'key' }, { text: ': [', kind: 'punct' }, { text: "'React'", kind: 'string' }, { text: ', ', kind: 'punct' }, { text: "'TypeScript'", kind: 'string' }, { text: ', ', kind: 'punct' }, { text: "'Tailwind'", kind: 'string' }, { text: '],', kind: 'punct' }],
  [{ text: '  learning', kind: 'key' }, { text: ': [', kind: 'punct' }, { text: "'Node.js'", kind: 'string' }, { text: ', ', kind: 'punct' }, { text: "'AI & LLMs'", kind: 'string' }, { text: '],', kind: 'punct' }],
  [{ text: '  shipsDesignsAsCode', kind: 'key' }, { text: ': ', kind: 'punct' }, { text: 'true', kind: 'keyword' }, { text: ',', kind: 'punct' }],
  [{ text: '}', kind: 'punct' }],
]

const colours = {
  key: 'text-[#ff8fc0]',
  string: 'text-[#f4c869]',
  keyword: 'text-[#b9a3ff]',
  punct: 'text-paper/50',
}

const lengths = lines.map((line) => line.reduce((n, t) => n + t.text.length, 0))
const starts = lengths.map((_, i) => lengths.slice(0, i).reduce((a, b) => a + b, 0))
const total = lengths.reduce((a, b) => a + b, 0)

// Types when it scrolls into view, or, if `play` is given, whenever `play` turns true
export default function TypedCode({ play }: { play?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [typed, setTyped] = useState(0)

  useEffect(() => {
    if (prefersReducedMotion()) {
      setTyped(total)
      return
    }
    let timer = 0
    const start = () => {
      setTyped(0)
      window.clearInterval(timer)
      timer = window.setInterval(() => {
        setTyped((n) => {
          if (n >= total) {
            window.clearInterval(timer)
            return n
          }
          return n + 2
        })
      }, 28)
    }

    if (play !== undefined) {
      if (play) start()
      return () => window.clearInterval(timer)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        start()
      },
      { threshold: 0.4 },
    )
    if (ref.current) observer.observe(ref.current)
    return () => {
      observer.disconnect()
      window.clearInterval(timer)
    }
  }, [play])

  let remaining = typed
  return (
    <div ref={ref} className="overflow-hidden rounded-xl bg-ink text-paper shadow-2xl shadow-burgundy/20">
      <div className="flex items-center gap-2 border-b border-paper/10 px-4 py-3" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-[11px] text-paper/50">faith.ts</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7" aria-label="Code describing Faith: designs in Figma and FigJam, builds with React, TypeScript and Tailwind, learning Node.js and AI">
        <code aria-hidden="true">
          {lines.map((line, i) => (
            <div key={i} className="flex">
              <span className="mr-5 w-4 shrink-0 text-right text-paper/25 select-none">{i + 1}</span>
              <span>
                {line.map((token, j) => {
                  const shown = token.text.slice(0, Math.max(0, remaining))
                  remaining -= token.text.length
                  return (
                    <span key={j} className={token.kind ? colours[token.kind] : ''}>
                      {shown}
                    </span>
                  )
                })}
                {typed < total && typed >= starts[i] && typed < starts[i] + lengths[i] && (
                  <span className="ml-px inline-block h-4 w-2 translate-y-0.5 bg-pink" />
                )}
              </span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  )
}
