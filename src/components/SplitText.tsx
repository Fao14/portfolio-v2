import type { CSSProperties } from 'react'

// Splits text into letters that rise into place one after another when scrolled into view.
// Screen readers get the whole text once, through aria-label.
export default function SplitText({ text, className = '', startDelay = 0 }: { text: string; className?: string; startDelay?: number }) {
  let index = 0
  return (
    <span className={`reveal-split ${className}`} aria-label={text}>
      {text.split(' ').map((word, w) => (
        <span key={w} className="inline-block whitespace-nowrap" aria-hidden="true">
          {word.split('').map((char) => {
            const i = index++
            return (
              <span key={i} className="split-char" style={{ '--i': i, '--start': `${startDelay}ms` } as CSSProperties}>
                {char}
              </span>
            )
          })}
          {w < text.split(' ').length - 1 && ' '}
        </span>
      ))}
    </span>
  )
}
