type MarqueeProps = {
  text: string
  className?: string
  reverse?: boolean
}

// A line of text that scrolls sideways forever. The text is repeated so the loop is seamless.
export default function Marquee({ text, className = '', reverse = false }: MarqueeProps) {
  const items = Array.from({ length: 6 })

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`} aria-label={text} role="marquee">
      <div className={`flex w-max animate-marquee ${reverse ? '[animation-direction:reverse]' : ''}`} aria-hidden="true">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {items.map((_, i) => (
              <span key={i} className="flex items-center gap-8 pr-8">
                {text}
                <span className="text-[0.6em]">✺</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
