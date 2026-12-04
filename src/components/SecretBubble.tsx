import { useEffect, useState, type CSSProperties } from 'react'
import { profile } from '../data/profile'

type Stage = 'idle' | 'asking' | 'teasing' | 'popping' | 'revealed'

// A floating bubble that keeps a secret. Click it, confirm you really want to know,
// and it pops to reveal the secret: hire Faith.
export default function SecretBubble() {
  const [stage, setStage] = useState<Stage>('idle')

  // The teasing line shows for a moment, then the question comes back
  useEffect(() => {
    if (stage === 'teasing') {
      const t = window.setTimeout(() => setStage('asking'), 2200)
      return () => window.clearTimeout(t)
    }
    if (stage === 'popping') {
      const t = window.setTimeout(() => setStage('revealed'), 650)
      return () => window.clearTimeout(t)
    }
  }, [stage])

  const particles = Array.from({ length: 14 }, (_, i) => {
    const angle = (i / 14) * Math.PI * 2
    const distance = 120 + (i % 3) * 30
    return {
      '--dx': `${Math.cos(angle) * distance}px`,
      '--dy': `${Math.sin(angle) * distance}px`,
      '--size': `${6 + (i % 4) * 3}px`,
      '--colour': ['#171316', '#fff9f7', '#57152f', '#fce5ef'][i % 4],
    } as CSSProperties
  })

  const showBubble = stage === 'idle' || stage === 'asking' || stage === 'teasing' || stage === 'popping'

  return (
    <div className="relative grid min-h-[340px] place-items-center">
      {/* Burst of dots when the bubble pops */}
      {stage === 'popping' && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center" aria-hidden="true">
          {particles.map((style, i) => (
            <span key={i} className="secret-particle absolute rounded-full" style={style} />
          ))}
        </div>
      )}

      {showBubble && (
        <div className={`flex flex-col items-center ${stage === 'popping' ? 'secret-pop' : ''}`}>
          <div className={stage === 'idle' ? 'animate-float' : ''}>
          <button
            type="button"
            onClick={() => setStage(stage === 'idle' ? 'asking' : stage)}
            className={`secret-bubble relative grid size-56 place-items-center rounded-full p-8 text-center ${stage === 'idle' ? 'cursor-pointer' : 'cursor-default'}`}
            aria-label="A bubble with a secret. Click to find out."
            aria-expanded={stage !== 'idle'}
          >
            <span className="absolute top-7 left-10 h-8 w-14 -rotate-[30deg] rounded-full bg-white/70 blur-[2px]" aria-hidden="true" />
            <span className="relative font-serif text-2xl leading-tight text-ink italic">
              {stage === 'idle' && <>Psst… want to know a secret?</>}
              {stage === 'asking' && <>Are you sure you want to know?</>}
              {stage === 'teasing' && <>Come on… you know you're curious.</>}
              {stage === 'popping' && <>Okay, here goes…</>}
            </span>
          </button>
          </div>

          {/* The question's answers */}
          <div
            className={`mt-6 flex gap-2 transition-all duration-300 ${stage === 'asking' ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'}`}
            aria-hidden={stage !== 'asking'}
          >
            <button
              type="button"
              onClick={() => setStage('popping')}
              tabIndex={stage === 'asking' ? 0 : -1}
              className="label rounded-full bg-ink px-5 py-3 text-paper transition-colors hover:bg-burgundy"
            >
              Yes, tell me
            </button>
            <button
              type="button"
              onClick={() => setStage('teasing')}
              tabIndex={stage === 'asking' ? 0 : -1}
              className="label rounded-full border border-ink px-5 py-3 transition-colors hover:bg-paper/40"
            >
              Hmm, not sure
            </button>
          </div>
        </div>
      )}

      {/* The secret */}
      {stage === 'revealed' && (
        <div className="secret-reveal w-full max-w-sm rounded-3xl bg-ink p-8 text-paper shadow-2xl shadow-burgundy/40">
          <p className="label text-pink">The secret is…</p>
          <p className="mt-4 font-serif text-4xl leading-[1.05]">
            Hire me to make your designs <em className="text-pink">good.</em>
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent('I know the secret')}`}
              className="label rounded-full bg-pink px-5 py-3 text-ink transition-colors hover:bg-paper"
            >
              Let's talk
            </a>
            <button type="button" onClick={() => setStage('idle')} className="label text-paper/70 underline-offset-4 hover:underline">
              Keep it a secret
            </button>
          </div>
        </div>
      )}

      {/* Read the bubble's lines out to screen readers */}
      <p className="sr-only" aria-live="polite">
        {stage === 'asking' && 'Are you sure you want to know?'}
        {stage === 'teasing' && "Come on, you know you're curious."}
        {stage === 'revealed' && 'The secret is: hire me to make your designs good.'}
      </p>
    </div>
  )
}
