import type { ReactNode } from 'react'
import type { Evidence, FeatureStatus, Image, Placeholder } from '../../data/case-studies/types'
import { delay } from '../../lib/motion'

export function Section({
  id,
  number,
  title,
  children,
  className = '',
}: {
  id: string
  number: string
  title: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 md:py-28 ${className}`} aria-labelledby={`${id}-title`}>
      <p className="reveal label text-[var(--accent-text)]">
        {number} — {sectionNames[id]}
      </p>
      <h2
        id={`${id}-title`}
        className="reveal mt-5 max-w-4xl font-serif text-[clamp(2.6rem,5.5vw,5rem)] leading-[0.95] tracking-tight"
        style={delay(100)}
      >
        {title}
      </h2>
      <div className="mt-12">{children}</div>
    </section>
  )
}

export const sectionNames: Record<string, string> = {
  overview: 'Overview',
  challenge: 'The challenge',
  users: 'The users',
  stories: 'User stories',
  solution: 'The solution',
  outcome: 'The outcome',
  showcase: 'Final design',
  reflection: 'Reflection',
}

export function EvidenceTag({ evidence }: { evidence: Evidence }) {
  return evidence === 'confirmed' ? (
    <span className="label inline-flex items-center gap-1.5 text-[10px] text-ink/70" title="Confirmed by the client or real use">
      <span className="size-1.5 rounded-full bg-ink" /> Confirmed
    </span>
  ) : (
    <span className="label inline-flex items-center gap-1.5 text-[10px] text-grey" title="Design assumption">
      <span className="size-1.5 rounded-full border border-grey" /> Assumption
    </span>
  )
}

const statusStyles: Record<FeatureStatus, { label: string; className: string }> = {
  built: { label: 'Built', className: 'bg-ink text-paper' },
  'in-progress': { label: 'In progress', className: 'border border-ink text-ink' },
  confirm: { label: '[Confirm]', className: 'border border-dashed border-pink text-burgundy' },
}

export function StatusChip({ status }: { status: FeatureStatus }) {
  const style = statusStyles[status]
  return <span className={`label shrink-0 rounded-full px-2.5 py-1 text-[10px] ${style.className}`}>{style.label}</span>
}

// Shows any [CONFIRM ...] note in the text as a clearly marked placeholder
export function WithPlaceholders({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[CONFIRM[^\]]*\])/).map((part, i) =>
        part.startsWith('[CONFIRM') ? (
          <mark key={i} className="rounded-sm border border-dashed border-pink bg-blush px-1 text-burgundy">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  )
}

// `tile` gives every screen in a grid the same frame size so rows line up
export function Screen({ image, tall = false, tile = false }: { image: Image; tall?: boolean; tile?: boolean }) {
  return (
    <figure className="group">
      <div className="reveal-mask overflow-hidden rounded-sm bg-[var(--soft)] p-3 sm:p-5">
        <div
          className={`overflow-hidden rounded-sm bg-white shadow-xl shadow-black/10 ${tall ? 'max-h-[620px] overflow-y-auto' : ''} ${
            tile ? 'aspect-[16/10]' : ''
          }`}
        >
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            className={
              tile
                ? 'block h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]'
                : 'block w-full'
            }
          />
        </div>
      </div>
      {image.caption && <figcaption className="label mt-3 text-grey">{image.caption}</figcaption>}
    </figure>
  )
}

export function PlaceholderScreen({ item }: { item: Placeholder }) {
  return (
    <div className="grid aspect-[16/9] place-items-center rounded-sm border border-dashed border-grey/50 bg-paper p-4 text-center">
      <div>
        <p className="label text-grey">Image to add</p>
        <p className="mt-1 font-serif text-2xl">{item.placeholder}</p>
      </div>
    </div>
  )
}
