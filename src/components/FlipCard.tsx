import { useState, type ReactNode } from 'react'

// A card that flips over in 3D on hover, or on tap/Enter for touch and keyboard users
export default function FlipCard({
  front,
  back,
  label,
  className = 'min-h-[220px]',
}: {
  front: ReactNode
  back: ReactNode
  label: string
  // Size of the card, e.g. an aspect ratio that matches a certificate image
  className?: string
}) {
  const [flipped, setFlipped] = useState(false)

  return (
    <div className="group/flip h-full [perspective:1200px]">
      <div
        className={`relative grid ${className} transition-transform duration-700 ease-[cubic-bezier(.2,.7,.2,1)] [transform-style:preserve-3d] ${
          flipped ? '[transform:rotateY(180deg)]' : 'group-hover/flip:[transform:rotateY(180deg)]'
        }`}
      >
        {/* Both sides share one grid cell, so the card grows to fit whichever side is taller (e.g. on small phones) */}
        <div className="[grid-area:1/1] [backface-visibility:hidden]">{front}</div>
        <div className="[grid-area:1/1] [transform:rotateY(180deg)] [backface-visibility:hidden]">{back}</div>
      </div>
      <button
        type="button"
        onClick={() => setFlipped(!flipped)}
        className="label mt-3 text-grey hover:text-ink md:sr-only md:focus:not-sr-only"
        aria-pressed={flipped}
      >
        {flipped ? 'Show front' : `Turn over: ${label}`}
      </button>
    </div>
  )
}
