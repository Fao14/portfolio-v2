import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import AthleteArt from '../components/AthleteArt'
import FlipCard from '../components/FlipCard'
import { ArrowLeft, ArrowUpRight, Plus } from '../components/Icons'
import Magnetic from '../components/Magnetic'
import SitePreview from '../components/SitePreview'
import SplitText from '../components/SplitText'
import type { CaseStudy, Image, Placeholder } from '../data/case-studies/types'
import { prefersReducedMotion, usePageMeta, useScrollProgress } from '../lib/hooks'
import { delay } from '../lib/motion'
import { Link } from '../lib/router'
import { EvidenceTag, PlaceholderScreen, Screen, StatusChip } from '../sections/case-study/parts'
import { FlowSteps, useInView } from '../sections/case-study/motion'
import { NextProject } from './CaseStudyPage'

// A sporty case study layout: floodlit hero, a moving ticker, a scoreboard,
// and each part of the story run as a lane on a track.

const NAVY = 'bg-[#0F172A] text-[#FAFAF8]'
const IVORY = 'bg-[#FAFAF8] text-ink'

export default function StadiumCaseStudy({ study }: { study: CaseStudy }) {
  usePageMeta(`${study.name} case study | Faith Ouma`, study.intro)
  const progress = useScrollProgress()

  const theme = {
    '--accent': study.theme.accent,
    '--soft': study.theme.soft,
    '--dark': study.theme.dark,
    '--accent-text': '#7a6410',
  } as CSSProperties

  return (
    <article style={theme}>
      <div className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-[var(--accent)]" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />

      <Hero study={study} />

      <Scoreboard study={study} />

      <Lane number="01" label="The brief" title="Setting up the race" tone="ivory">
        <Brief study={study} />
      </Lane>
      <Lane number="02" label="The challenge" title="The hurdles" tone="navy">
        <Challenge study={study} />
      </Lane>
      <Lane number="03" label="The users" title="Meet the players" tone="ivory">
        <Players study={study} />
      </Lane>
      <Lane number="04" label="User stories" title="The playbook" tone="navy">
        <Playbook study={study} />
      </Lane>
      <Lane number="05" label="The process" title="The game plan" tone="ivory">
        <GamePlan study={study} />
      </Lane>
      <Lane number="06" label="The outcome" title="Final score" tone="navy">
        <FinalScore study={study} />
      </Lane>
      <Lane number="07" label="The final design" title="Highlights" tone="ivory">
        <Highlights study={study} />
      </Lane>
      <Lane number="08" label="Reflection" title="Post-match" tone="navy">
        <PostMatch study={study} />
      </Lane>

      <NextProject study={study} />
    </article>
  )
}

function Hero({ study }: { study: CaseStudy }) {
  return (
    <header className={`${NAVY} relative isolate overflow-hidden`}>
      {/* Floodlights */}
      <div className="pointer-events-none absolute -left-40 -top-40 size-[640px] rounded-full bg-[radial-gradient(circle,rgba(208,178,48,0.28),transparent_65%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 -top-48 size-[700px] rounded-full bg-[radial-gradient(circle,rgba(250,250,248,0.12),transparent_65%)]" aria-hidden="true" />

      {/* Giant outlined letters */}
      <p
        className="pointer-events-none absolute -bottom-[0.18em] right-[-0.04em] select-none font-serif text-[clamp(14rem,38vw,34rem)] leading-none text-transparent [-webkit-text-stroke:1px_rgba(250,250,248,0.12)]"
        data-speed="0.12"
        aria-hidden="true"
      >
        GMA
      </p>

      {/* Running track in perspective */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] overflow-hidden [perspective:500px]" aria-hidden="true">
        <div className="track-floor absolute -inset-x-1/2 bottom-[-40%] top-0 origin-bottom [transform:rotateX(64deg)]" />
      </div>

      <div className="relative mx-auto grid min-h-[100svh] w-full max-w-[1400px] items-center gap-10 px-5 pb-40 pt-32 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-7">
          <Link to="/#work" className="fade-in label group inline-flex items-center gap-2 text-[#FAFAF8]/60 hover:text-[#FAFAF8]">
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" /> All work
          </Link>
          <p className="fade-in label mt-10 text-[var(--accent)]" style={delay(100)}>
            Case study {study.number} · {study.category}
          </p>
          <h1 className="mt-6 font-serif text-[clamp(3.4rem,8.5vw,8rem)] leading-[0.9] tracking-tight">
            <SplitText text={study.name} startDelay={150} />
          </h1>
          <p className="fade-in mt-8 max-w-xl font-serif text-3xl leading-tight italic text-[#FAFAF8]/90" style={delay(600)}>
            {study.headline}
          </p>
          <p className="fade-in mt-6 max-w-lg leading-relaxed text-[#FAFAF8]/65" style={delay(750)}>
            {study.intro}
          </p>
          {study.liveUrl && (
            <div className="fade-in mt-10" style={delay(900)}>
              <Magnetic>
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="Visit"
                  className="group inline-flex items-center gap-3 rounded-full bg-[var(--accent)] px-7 py-4 font-medium text-[#0F172A] transition-colors hover:bg-[#FAFAF8]"
                >
                  See the live site
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
            </div>
          )}
        </div>

        <div className="relative lg:col-span-5">
          <div className="fade-in relative mx-auto aspect-square w-full max-w-[460px]" style={delay(400)}>
            <div className="logo-ring absolute inset-[2%] rounded-full border border-dashed border-[var(--accent)]/40" aria-hidden="true" />
            <div className="absolute inset-[9%] rounded-full border border-[var(--accent)]/25" aria-hidden="true" />
            <div className="absolute inset-[16%] rounded-full bg-[radial-gradient(circle,rgba(208,178,48,0.16),transparent_70%)]" aria-hidden="true" />
            <img
              src="/images/gma-logo-light.png"
              alt="GMA Sports and Business logo, designed by me"
              className="logo-float absolute inset-[18%] h-[64%] w-[64%] object-contain drop-shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
            />
          </div>
        </div>
      </div>
    </header>
  )
}

// Counts up to a number when it scrolls into view
function CountUp({ to, pad = 2 }: { to: number; pad?: number }) {
  const [ref, inView] = useInView<HTMLSpanElement>()
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!inView) return
    if (prefersReducedMotion()) {
      setValue(to)
      return
    }
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min((now - start) / 1200, 1)
      setValue(Math.round(to * (1 - Math.pow(1 - t, 3))))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, to])
  return <span ref={ref}>{String(value).padStart(pad, '0')}</span>
}

function Scoreboard({ study }: { study: CaseStudy }) {
  const services = study.solution.steps.flatMap((step) => step.sitemap?.flatMap((node) => node.children ?? []) ?? []).length
  const divisions = study.solution.steps.flatMap((step) => step.sitemap?.filter((node) => node.children?.length) ?? []).length
  const scores = [
    { label: 'Timeline', value: 1, unit: 'month' },
    { label: 'Team', value: 1, unit: 'designer & developer' },
    { label: 'Divisions', value: divisions, unit: 'one practice' },
    { label: 'Services', value: services, unit: 'designed for' },
  ]
  return (
    <section className="bg-[#0A1020] px-5 py-20 text-[#FAFAF8] sm:px-8 lg:px-12" aria-label="Project at a glance">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-2 overflow-hidden rounded-sm border border-[#FAFAF8]/15 lg:grid-cols-4">
          {scores.map((score, i) => (
            <div
              key={score.label}
              className={`reveal border-[#FAFAF8]/15 p-6 sm:p-8 ${i % 2 === 0 ? 'border-r' : ''} ${i < 2 ? 'border-b lg:border-b-0' : ''} ${i === 1 ? 'lg:border-r' : ''}`}
              style={delay(i * 100)}
            >
              <p className="label text-[#FAFAF8]/50">{score.label}</p>
              <p className="mt-3 font-mono text-[clamp(3.5rem,8vw,6.5rem)] leading-none font-bold tabular-nums text-[var(--accent)] [text-shadow:0_0_28px_rgba(208,178,48,0.45)]">
                <CountUp to={score.value} />
              </p>
              <p className="label mt-3 text-[#FAFAF8]/70">{score.unit}</p>
            </div>
          ))}
        </div>

        <dl className="mt-10 grid gap-6 sm:grid-cols-3">
          {study.overview.facts
            .filter((fact) => fact.label !== 'Timeline')
            .map((fact, i) => (
              <div key={fact.label} className="reveal border-t border-[#FAFAF8]/15 pt-4" style={delay(i * 80)}>
                <dt className="label text-[#FAFAF8]/50">{fact.label}</dt>
                <dd className="mt-2">{fact.value}</dd>
              </div>
            ))}
        </dl>
      </div>
    </section>
  )
}

// How far the reader has scrolled through an element, from 0 to 1
function useSectionProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = rect.height + window.innerHeight * 0.4
      setProgress(Math.min(Math.max((window.innerHeight * 0.8 - rect.top) / total, 0), 1))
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
  }, [])
  return [ref, progress] as const
}

// One part of the story, styled as a lane: a small runner moves along the lane as you read
function Lane({
  number,
  label,
  title,
  tone,
  children,
}: {
  number: string
  label: string
  title: string
  tone: 'navy' | 'ivory'
  children: ReactNode
}) {
  const [ref, progress] = useSectionProgress<HTMLElement>()
  const dark = tone === 'navy'
  return (
    <section ref={ref} className={`${dark ? NAVY : IVORY} px-5 py-24 sm:px-8 md:py-32 lg:px-12`} aria-labelledby={`lane-${number}`}>
      <div className="mx-auto max-w-[1400px]">
        <div className="flex items-end gap-6">
          <span
            className={`font-serif text-[clamp(4.5rem,10vw,9rem)] leading-[0.8] text-transparent ${
              dark ? '[-webkit-text-stroke:1px_rgba(208,178,48,0.8)]' : '[-webkit-text-stroke:1px_rgba(15,23,42,0.6)]'
            }`}
            aria-hidden="true"
          >
            {number}
          </span>
          <div>
            <p className={`label ${dark ? 'text-[var(--accent)]' : 'text-[var(--accent-text)]'}`}>
              Lane {number} · {label}
            </p>
            <h2 id={`lane-${number}`} className="mt-2 font-serif text-[clamp(2.6rem,6vw,5rem)] leading-none tracking-tight">
              <SplitText text={title} />
            </h2>
          </div>
        </div>

        {/* The lane, with a runner keeping pace with your reading */}
        <div className="relative mt-10 h-10 overflow-hidden" aria-hidden="true">
          <div className={`absolute inset-x-0 top-1/2 border-t-2 border-dashed ${dark ? 'border-[#FAFAF8]/20' : 'border-ink/15'}`} />
          <img
            src={dark ? '/images/gma-mark-light.png' : '/images/gma-mark.png'}
            alt=""
            className="absolute top-0 h-10 w-[52px]"
            style={{ left: `calc(${progress} * (100% - 52px))` }}
          />
          <span className={`label absolute -top-1 right-0 ${dark ? 'text-[#FAFAF8]/40' : 'text-ink/40'}`}>Finish</span>
        </div>

        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}

function Brief({ study }: { study: CaseStudy }) {
  const { overview } = study
  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="space-y-8 lg:col-span-6">
        <p className="reveal font-serif text-3xl leading-snug">{overview.background}</p>
        <div className="reveal" style={delay(100)}>
          <p className="label text-grey">Who it is for</p>
          <p className="mt-2 text-lg leading-relaxed">{overview.audience}</p>
        </div>
      </div>
      <div className="lg:col-span-5 lg:col-start-8">
        <p className="reveal label text-grey">Checkpoints</p>
        <ol className="mt-4 space-y-3">
          {overview.objectives.map((objective, i) => (
            <li key={objective} className="reveal-pop flex items-center gap-4 rounded-sm bg-[var(--soft)] p-4" style={delay(i * 110)}>
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#0F172A] font-mono text-sm font-bold text-[var(--accent)]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span>{objective}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

function Hurdle({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 120 70" className="h-16 w-28 text-[var(--accent)]" aria-hidden="true">
      <rect x="10" y="10" width="100" height="14" rx="3" fill="currentColor" />
      <rect x="22" y="13" width="14" height="8" fill="#0F172A" opacity="0.5" />
      <rect x="58" y="13" width="14" height="8" fill="#0F172A" opacity="0.5" />
      <rect x="94" y="13" width="10" height="8" fill="#0F172A" opacity="0.5" />
      <path d="M22 24 V64 M98 24 V64 M10 64 H34 M86 64 H110" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <text x="60" y="52" textAnchor="middle" fontSize="16" fill="currentColor" fontFamily="monospace">
        {String(index + 1).padStart(2, '0')}
      </text>
    </svg>
  )
}

function Challenge({ study }: { study: CaseStudy }) {
  const { challenge } = study
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <span className="label rounded-full border border-[#FAFAF8]/25 px-3 py-1.5 text-[#FAFAF8]/80">
          {challenge.evidence === 'confirmed' ? 'Confirmed by the client' : 'Design assumption'}
        </span>
      </div>
      <p className="reveal mt-8 max-w-5xl font-serif text-[clamp(2.4rem,5vw,4.6rem)] leading-[1] tracking-tight">“{challenge.statement}”</p>
      <p className="reveal mt-8 max-w-2xl text-lg leading-relaxed text-[#FAFAF8]/70" style={delay(100)}>
        {challenge.context}
      </p>

      <ol className="mt-16 grid gap-10 border-t border-[#FAFAF8]/15 pt-12 md:grid-cols-3">
        {challenge.painPoints.map((point, i) => (
          <li key={point.title} className="reveal-pop" style={delay(i * 150)}>
            <Hurdle index={i} />
            <h3 className="mt-6 text-xl font-medium">{point.title}</h3>
            <p className="mt-2 leading-relaxed text-[#FAFAF8]/65">{point.text}</p>
          </li>
        ))}
      </ol>

      <p className="reveal mt-16 max-w-3xl border-l-2 border-[var(--accent)] pl-6 font-serif text-2xl leading-snug italic text-[#FAFAF8]/90">
        {challenge.whyItMatters}
      </p>
    </div>
  )
}

function Players({ study }: { study: CaseStudy }) {
  const poses = ['podium', 'footballer', 'basketball'] as const
  return (
    <div>
      <div className="reveal flex flex-wrap items-center gap-x-6 gap-y-2 rounded-sm bg-[var(--soft)] px-5 py-4 text-sm">
        <span className="label text-grey">Key</span>
        <span className="flex items-center gap-2"><EvidenceTag evidence="confirmed" /> from the client</span>
        <span className="flex items-center gap-2"><EvidenceTag evidence="assumption" /> a design assumption, not yet tested</span>
        <span className="label ml-auto hidden text-grey md:block">Hover a card to flip it</span>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {study.users.map((user, i) => (
          <div key={user.name} className="reveal" style={delay(i * 120)}>
            <FlipCard
              label={`${user.name}: needs, goals and challenges`}
              className="min-h-[460px]"
              front={
                <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-sm bg-[#0F172A] p-8 text-[#FAFAF8]">
                  <div className="flex items-start justify-between">
                    <span className="label text-[var(--accent)]">Player {String(i + 1).padStart(2, '0')}</span>
                    <img src="/images/gma-mark-light.png" alt="" className="h-7 w-auto opacity-70" />
                  </div>
                  <AthleteArt pose={poses[i % poses.length]} className="mx-auto h-52 w-52 text-[var(--accent)]" />
                  <div>
                    <h3 className="font-serif text-4xl leading-none">{user.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#FAFAF8]/65">{user.who}</p>
                  </div>
                </div>
              }
              back={
                <div className="h-full overflow-y-auto rounded-sm border-2 border-[#0F172A] bg-[#FAFAF8] p-8">
                  <h3 className="font-serif text-3xl">{user.name}</h3>
                  {(
                    [
                      ['Needs', user.needs],
                      ['Goals', user.goals],
                      ['Challenges', user.challenges],
                    ] as const
                  ).map(([heading, items]) => (
                    <div key={heading} className="mt-5">
                      <p className="label text-[var(--accent-text)]">{heading}</p>
                      <ul className="mt-2 space-y-2">
                        {items.map((item) => (
                          <li key={item.text} className="text-sm leading-relaxed">
                            {item.text} <EvidenceTag evidence={item.evidence} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              }
            />
          </div>
        ))}
      </div>
    </div>
  )
}

function Playbook({ study }: { study: CaseStudy }) {
  let play = 0
  return (
    <div className="space-y-14">
      <p className="reveal max-w-2xl text-lg leading-relaxed text-[#FAFAF8]/70">
        Every user story became a play: what someone needs, and the feature that answers it. Open a play to see the design decision.
      </p>
      {study.stories.map((group) => (
        <div key={group.user}>
          <h3 className="reveal label text-[var(--accent)]">{group.user}</h3>
          <ul className="mt-4 border-t border-[#FAFAF8]/15">
            {group.items.map((item) => {
              play += 1
              return (
                <li key={item.story} className="reveal border-b border-[#FAFAF8]/15">
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-start gap-5 py-6 [&::-webkit-details-marker]:hidden">
                      <span className="label mt-2 w-16 shrink-0 text-[var(--accent)]">Play {String(play).padStart(2, '0')}</span>
                      <span className="flex-1 font-serif text-2xl leading-snug sm:text-[1.7rem]">{item.story}</span>
                      <span className="mt-1 grid size-8 shrink-0 place-items-center rounded-full border border-[#FAFAF8]/30 transition-all duration-300 group-open:rotate-45 group-open:border-[var(--accent)] group-open:bg-[var(--accent)] group-open:text-[#0F172A]">
                        <Plus className="size-4" />
                      </span>
                    </summary>
                    <div className="grid gap-4 pb-8 sm:grid-cols-[1fr_auto] sm:items-start sm:pl-21">
                      <div>
                        <p className="label text-[#FAFAF8]/50">Design answer · {item.feature}</p>
                        <p className="mt-2 text-lg leading-relaxed">{item.answer}</p>
                      </div>
                      <span className="rounded-full bg-[#FAFAF8] px-1 py-0.5">
                        <StatusChip status={item.status} />
                      </span>
                    </div>
                  </details>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  )
}

function GamePlan({ study }: { study: CaseStudy }) {
  const { solution } = study
  return (
    <div>
      <p className="reveal max-w-3xl font-serif text-3xl leading-snug">{solution.intro}</p>
      <ol className="mt-20 space-y-24">
        {solution.steps.map((step, i) => (
          <li key={step.title} className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="reveal-pop inline-block rounded-sm bg-[#0F172A] px-3 py-2 font-mono text-sm font-bold text-[var(--accent)]">
                MOVE {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="reveal mt-5 font-serif text-4xl leading-tight">{step.title}</h3>
              <p className="reveal mt-4 leading-relaxed text-grey" style={delay(100)}>
                {step.text}
              </p>
            </div>

            <div className="space-y-6 lg:col-span-8">
              {step.palette && (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {step.palette.map((swatch, j) => (
                    <div key={swatch.hex} className="group">
                      <div className="reveal-fill aspect-[3/4] overflow-hidden rounded-sm border border-line transition-transform duration-500 group-hover:-translate-y-2">
                        <div className="fill h-full origin-bottom" style={{ backgroundColor: swatch.hex, transitionDelay: `${j * 150}ms` }} />
                      </div>
                      <p className="mt-3 text-sm font-medium">{swatch.name}</p>
                      <p className="label text-grey">{swatch.hex}</p>
                    </div>
                  ))}
                </div>
              )}

              {step.sitemap && (
                <div className="reveal rounded-sm bg-[#0F172A] p-6 text-[#FAFAF8] sm:p-10">
                  <p className="label text-[#FAFAF8]/50">Site structure</p>
                  <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {step.sitemap.map((node, j) => (
                      <div key={node.page}>
                        <div className="reveal-pop rounded-sm bg-[var(--accent)] px-3 py-3 text-center text-sm font-semibold text-[#0F172A]" style={delay(200 + j * 120)}>
                          {node.page}
                        </div>
                        {node.children && (
                          <ul className="mt-3 space-y-2 border-l border-[var(--accent)]/40 pl-3">
                            {node.children.map((child, k) => (
                              <li
                                key={child}
                                className="reveal rounded-sm border border-[#FAFAF8]/15 px-2.5 py-2 text-xs"
                                style={delay(500 + j * 120 + k * 90)}
                              >
                                {child}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {step.flow && <FlowSteps steps={step.flow} title={step.flowTitle} done={step.flowDone} />}

              {step.images?.map((image) => (
                <Screen key={image.src} image={image} />
              ))}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

function FinalScore({ study }: { study: CaseStudy }) {
  const { outcome } = study
  return (
    <div className="grid gap-14 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <p className="reveal font-serif text-[clamp(2rem,4vw,3.4rem)] leading-tight">{outcome.summary}</p>
        <ul className="mt-12 border-t border-[#FAFAF8]/15">
          {outcome.features.map((feature, i) => (
            <li key={feature.name} className="reveal flex items-center gap-4 border-b border-[#FAFAF8]/15 py-4" style={delay(i * 60)}>
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[var(--accent)] text-xs text-[#0F172A]">✓</span>
              <span className="flex-1">{feature.name}</span>
              {feature.status !== 'built' && (
                <span className="rounded-full bg-[#FAFAF8] px-1 py-0.5">
                  <StatusChip status={feature.status} />
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
      <div className="lg:col-span-4 lg:col-start-9">
        <div className="reveal sticky top-28 rounded-sm border border-[var(--accent)]/40 p-8">
          <AthleteArt pose="basketball" className="mx-auto h-40 w-40 text-[var(--accent)]" />
          <p className="label mt-6 text-[#FAFAF8]/50">Tools & technology</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {outcome.stack.map((tool) => (
              <li key={tool} className="rounded-full border border-[#FAFAF8]/25 px-3 py-1.5 text-sm">
                {tool}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-[#FAFAF8]/70">{outcome.note}</p>
        </div>
      </div>
    </div>
  )
}

function Highlights({ study }: { study: CaseStudy }) {
  const screens = study.showcase.filter((item): item is Image => 'src' in item)
  const toAdd = study.showcase.filter((item): item is Placeholder => 'placeholder' in item)
  const [, ...rest] = screens
  return (
    <div className="space-y-6">
      {study.previewPages && (
        <div className="reveal rounded-sm bg-[#0F172A] p-[4%]">
          <div className="mx-auto max-w-5xl">
            <SitePreview title={`${study.name} — Website`} pages={study.previewPages} alt={study.heroImage.alt} />
          </div>
        </div>
      )}
      <div className="grid gap-6 md:grid-cols-2">
        {rest.map((image) => (
          <div key={image.src} className={image.wide ? 'md:col-span-2' : ''}>
            <Screen image={image} tile={!image.wide} />
          </div>
        ))}
      </div>
      {study.liveUrl && (
        <div className="reveal flex justify-center pt-6">
          <a
            href={study.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-[#0F172A] px-7 py-4 font-medium text-[#FAFAF8] transition-colors hover:bg-[var(--accent)] hover:text-[#0F172A]"
          >
            See the live site
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      )}
      {toAdd.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-3">
          {toAdd.map((item) => (
            <PlaceholderScreen key={item.placeholder} item={item} />
          ))}
        </div>
      )}
    </div>
  )
}

function PostMatch({ study }: { study: CaseStudy }) {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-12">
      <div className={`grid gap-12 lg:col-span-9 ${study.reflection.improve ? 'md:grid-cols-2' : ''}`}>
        <div className="reveal">
          <p className="label text-[var(--accent)]">What I learned</p>
          <p className={`mt-4 font-serif leading-snug ${study.reflection.improve ? 'text-3xl' : 'max-w-3xl text-[clamp(2rem,3.6vw,3rem)]'}`}>
            {study.reflection.learned}
          </p>
        </div>
        {study.reflection.improve && (
          <div className="reveal" style={delay(120)}>
            <p className="label text-[var(--accent)]">What I would improve</p>
            <p className="mt-4 font-serif text-3xl leading-snug">{study.reflection.improve}</p>
          </div>
        )}
      </div>
      <AthleteArt pose="footballer" className="reveal mx-auto h-48 w-48 text-[var(--accent)] lg:col-span-3" />
    </div>
  )
}
