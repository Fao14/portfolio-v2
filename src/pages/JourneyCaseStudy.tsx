import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { ArrowLeft, ArrowUpRight } from '../components/Icons'
import Magnetic from '../components/Magnetic'
import ReadingProgress from '../components/ReadingProgress'
import SitePreview from '../components/SitePreview'
import SplitText from '../components/SplitText'
import type { CaseStudy, Image, Placeholder } from '../data/case-studies/types'
import { prefersReducedMotion, usePageMeta } from '../lib/hooks'
import { delay } from '../lib/motion'
import { Link } from '../lib/router'
import { PlaceholderScreen, Screen } from '../sections/case-study/parts'
import { FlowSteps } from '../sections/case-study/motion'
import { NextProject } from './CaseStudyPage'

// A travel and creator case study layout: a phone filling up with DMs, a boarding pass,
// and each part of the story as a stop on a route, with a plane keeping pace as you read.

const NIGHT = 'bg-[#0F2433] text-[#F7FBFE]'
const SKY = 'bg-[#F7FBFE] text-ink'

export default function JourneyCaseStudy({ study }: { study: CaseStudy }) {
  usePageMeta(`${study.name} case study | Faith Ouma`, study.intro)

  const theme = {
    '--accent': study.theme.accent,
    '--soft': study.theme.soft,
    '--dark': study.theme.dark,
    '--accent-text': study.theme.accentText ?? study.theme.accent,
  } as CSSProperties

  return (
    <article style={theme}>
      <ReadingProgress />

      <Hero study={study} />

      <BoardingPass study={study} />

      <Stop number="01" label="Departure" title="Where it started" tone="sky">
        <Departure study={study} />
      </Stop>
      <Stop number="02" label="Turbulence" title="The problem" tone="night">
        <Turbulence study={study} />
      </Stop>
      <Stop number="03" label="Passengers" title="Who’s on board" tone="sky">
        <Passengers study={study} />
      </Stop>
      <Stop number="04" label="User stories" title="In the DMs" tone="night">
        <Messages study={study} />
      </Stop>
      <Stop number="05" label="The process" title="The route" tone="sky">
        <Route study={study} />
      </Stop>
      <Stop number="06" label="The outcome" title="Arrival" tone="night">
        <Arrival study={study} />
      </Stop>
      <Stop number="07" label="The final design" title="Highlights" tone="sky">
        <Highlights study={study} />
      </Stop>
      <Stop number="08" label="Reflection" title="Travel log" tone="night">
        <TravelLog study={study} />
      </Stop>

      <NextProject study={study} />
    </article>
  )
}

// A small plane, pointing right
function Plane({ className = 'size-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path
        transform="rotate(90 12 12)"
        d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"
      />
    </svg>
  )
}

function Hero({ study }: { study: CaseStudy }) {
  const reduced = typeof window !== 'undefined' && prefersReducedMotion()
  const feed = study.feed ?? []
  return (
    <header className={`${NIGHT} relative isolate overflow-hidden`}>
      {/* A flight route across the sky, with a plane flying along it */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1400 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path
          id="journey-route"
          d="M-40 760 C 260 620, 380 820, 640 640 S 1040 300, 1460 160"
          fill="none"
          stroke="rgba(255,229,138,0.35)"
          strokeWidth="2"
          strokeDasharray="6 10"
          className="route-dash"
        />
        <circle cx="640" cy="640" r="5" fill="#FFE58A" opacity="0.6" />
        <circle cx="1100" cy="290" r="5" fill="#FFE58A" opacity="0.6" />
        {!reduced && (
          <g fill="#FFE58A">
            <path transform="translate(-12 -12)" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
            <animateMotion dur="14s" repeatCount="indefinite" rotate="auto" keyPoints="0;1" keyTimes="0;1">
              <mpath href="#journey-route" />
            </animateMotion>
          </g>
        )}
      </svg>

      {/* Giant outlined word */}
      <p
        className="pointer-events-none absolute -bottom-[0.2em] left-[-0.04em] select-none font-serif text-[clamp(10rem,26vw,24rem)] leading-none text-transparent [-webkit-text-stroke:1px_rgba(247,251,254,0.08)]"
        data-speed="0.12"
        aria-hidden="true"
      >
        Travel
      </p>

      <div className="relative mx-auto grid min-h-[100svh] w-full max-w-[1400px] items-center gap-14 px-5 pb-24 pt-32 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-7">
          <Link to="/#work" className="fade-in label group inline-flex items-center gap-2 text-[#F7FBFE]/60 hover:text-[#F7FBFE]">
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" /> All work
          </Link>
          <p className="fade-in label mt-10 text-[#FFE58A]" style={delay(100)}>
            Case study {study.number} · {study.category}
          </p>
          <h1 className="mt-6 font-serif text-[clamp(3.4rem,8.5vw,8rem)] leading-[0.9] tracking-tight">
            <SplitText text={study.name} startDelay={150} />
          </h1>
          <p className="fade-in mt-8 max-w-xl font-serif text-3xl leading-tight italic text-[#F7FBFE]/90" style={delay(600)}>
            {study.headline}
          </p>
          <p className="fade-in mt-6 max-w-lg leading-relaxed text-[#F7FBFE]/65" style={delay(750)}>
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
                  className="group inline-flex items-center gap-3 rounded-full bg-[#FFE58A] px-7 py-4 font-medium text-[#0F2433] transition-colors hover:bg-[#F7FBFE]"
                >
                  See the live site
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
            </div>
          )}
        </div>

        {/* A phone filling up with DMs, then everything lands in one inbox */}
        <div className="lg:col-span-5">
          <div className="fade-in relative mx-auto w-full max-w-[320px]" style={delay(400)}>
            <div className="logo-float rounded-[2.4rem] border-[7px] border-[#1E3B4F] bg-[#0A1A26] p-4 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
              <div className="mx-auto h-1.5 w-20 rounded-full bg-[#1E3B4F]" />
              <div className="mt-4 flex items-center gap-3 border-b border-[#F7FBFE]/10 pb-3">
                <span className="grid size-9 place-items-center rounded-full bg-[var(--accent)] font-serif text-sm">FT</span>
                <div>
                  <p className="text-sm font-medium leading-none">Messages</p>
                  <p className="mt-1 text-xs text-[#F7FBFE]/50">{feed.length} new requests</p>
                </div>
              </div>
              <ul className="mt-4 space-y-2.5">
                {feed.map((message, i) => (
                  <li
                    key={message}
                    className="fade-in w-fit max-w-[88%] rounded-2xl rounded-bl-sm bg-[#F7FBFE]/10 px-3.5 py-2.5 text-[13px] leading-snug"
                    style={delay(1100 + i * 650)}
                  >
                    {message}
                  </li>
                ))}
              </ul>
              <div className="fade-in mt-5 rounded-2xl bg-[var(--accent)] p-4" style={delay(1100 + feed.length * 650 + 300)}>
                <p className="label text-[#FFE58A]">Book with Faith</p>
                <p className="mt-2 text-sm leading-snug">Every request now arrives in one inbox, with the details already filled in.</p>
                <p className="mt-3 flex items-center gap-2 text-xs text-[#F7FBFE]/80">
                  <span className="grid size-5 place-items-center rounded-full bg-[#FFE58A] text-[10px] text-[#0F2433]">✓</span> Delivered
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

function BoardingPass({ study }: { study: CaseStudy }) {
  const route = study.route
  const facts = study.overview.facts
  return (
    <section className="bg-[#0A1A26] px-5 py-20 text-[#F7FBFE] sm:px-8 lg:px-12" aria-label="Project at a glance">
      <div className="reveal mx-auto grid max-w-[1200px] overflow-hidden rounded-3xl bg-[#F7FBFE] text-[#0F2433] md:grid-cols-[1fr_240px]">
        <div className="p-6 sm:p-10">
          <p className="label text-[var(--accent)]">Boarding pass · {study.name}</p>

          {route && (
            <div className="mt-8 flex items-center gap-4 sm:gap-6">
              <div>
                <p className="font-serif text-[clamp(2.6rem,6vw,4.5rem)] leading-none">{route.from}</p>
                <p className="mt-2 text-sm text-[#0F2433]/60">{route.fromNote}</p>
              </div>
              <div className="relative h-8 flex-1" aria-hidden="true">
                <div className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-[var(--accent)]/50" />
                <span className="pass-plane absolute top-0 text-[var(--accent)]">
                  <Plane className="size-8" />
                </span>
              </div>
              <div className="text-right">
                <p className="font-serif text-[clamp(2.6rem,6vw,4.5rem)] leading-none">{route.to}</p>
                <p className="mt-2 text-sm text-[#0F2433]/60">{route.toNote}</p>
              </div>
            </div>
          )}

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-dashed border-[#0F2433]/20 pt-6 lg:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="label text-[#0F2433]/50">{fact.label}</dt>
                <dd className="mt-2 text-sm font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* The tear-off stub */}
        <div className="relative flex flex-col justify-between gap-8 border-t-2 border-dashed border-[#0F2433]/20 bg-[#FFE58A] p-6 sm:p-8 md:border-l-2 md:border-t-0">
          <span className="absolute -left-4 -top-4 hidden size-8 rounded-full bg-[#0A1A26] md:block" aria-hidden="true" />
          <span className="absolute -bottom-4 -left-4 hidden size-8 rounded-full bg-[#0A1A26] md:block" aria-hidden="true" />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-1">
            <div>
              <p className="label text-[#0F2433]/60">Case study</p>
              <p className="mt-1 font-serif text-4xl leading-none">{study.number}</p>
            </div>
            <div>
              <p className="label text-[#0F2433]/60">Legs</p>
              <p className="mt-1 font-serif text-4xl leading-none">{String(study.solution.steps.length).padStart(2, '0')}</p>
            </div>
          </div>
          <div className="h-12 bg-[repeating-linear-gradient(90deg,#0F2433_0_2px,transparent_2px_5px,#0F2433_5px_6px,transparent_6px_10px)]" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}

// Moves the plane along a stop's route as the reader scrolls through the section.
// It moves the plane directly (no React re-render on every scroll), so scrolling stays smooth.
function useFlightPath<T extends HTMLElement>() {
  const section = useRef<T>(null)
  const plane = useRef<HTMLSpanElement>(null)
  const trail = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const el = section.current
      const p = plane.current
      if (!el || !p?.parentElement) return
      const rect = el.getBoundingClientRect()
      if (rect.bottom < -200 || rect.top > window.innerHeight + 200) return
      const total = rect.height + window.innerHeight * 0.4
      const progress = Math.min(Math.max((window.innerHeight * 0.8 - rect.top) / total, 0), 1)
      const distance = p.parentElement.clientWidth - p.offsetWidth
      p.style.transform = `translate3d(${(progress * distance).toFixed(1)}px, 0, 0)`
      if (trail.current) trail.current.style.width = `${(progress * distance).toFixed(1)}px`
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
  return [section, plane, trail] as const
}

// One part of the story, styled as a stop on the route
function Stop({
  number,
  label,
  title,
  tone,
  children,
}: {
  number: string
  label: string
  title: string
  tone: 'night' | 'sky'
  children: ReactNode
}) {
  const [ref, plane, trail] = useFlightPath<HTMLElement>()
  const dark = tone === 'night'
  return (
    <section ref={ref} className={`${dark ? NIGHT : SKY} px-5 py-24 sm:px-8 md:py-32 lg:px-12`} aria-labelledby={`stop-${number}`}>
      <div className="mx-auto max-w-[1400px]">
        <div className="flex items-end gap-6">
          <span
            className={`font-serif text-[clamp(4.5rem,10vw,9rem)] leading-[0.8] text-transparent ${
              dark ? '[-webkit-text-stroke:1px_rgba(255,229,138,0.8)]' : '[-webkit-text-stroke:1px_rgba(27,109,156,0.7)]'
            }`}
            aria-hidden="true"
          >
            {number}
          </span>
          <div>
            <p className={`label ${dark ? 'text-[#FFE58A]' : 'text-[var(--accent-text)]'}`}>
              Stop {number} · {label}
            </p>
            <h2 id={`stop-${number}`} className="mt-2 font-serif text-[clamp(2.6rem,6vw,5rem)] leading-none tracking-tight">
              <SplitText text={title} />
            </h2>
          </div>
        </div>

        {/* The route, with a plane keeping pace with your reading */}
        <div className="relative mt-10 h-10" aria-hidden="true">
          <div className={`absolute inset-x-0 top-1/2 border-t-2 border-dotted ${dark ? 'border-[#F7FBFE]/20' : 'border-[#0F2433]/15'}`} />
          <div ref={trail} className={`absolute left-0 top-1/2 h-0.5 -translate-y-1/2 ${dark ? 'bg-[#FFE58A]/70' : 'bg-[var(--accent)]/60'}`} />
          <span ref={plane} className={`absolute left-0 top-1 will-change-transform ${dark ? 'text-[#FFE58A]' : 'text-[var(--accent)]'}`}>
            <Plane className="size-8" />
          </span>
          <span className={`label absolute -top-6 right-0 flex items-center gap-2 ${dark ? 'text-[#F7FBFE]/40' : 'text-[#0F2433]/40'}`}>
            <span className={`size-2 rounded-full ${dark ? 'bg-[#FFE58A]/60' : 'bg-[var(--accent)]/50'}`} /> Next stop
          </span>
        </div>

        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}

function Departure({ study }: { study: CaseStudy }) {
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
        <p className="reveal label text-grey">The itinerary</p>
        <ol className="relative mt-6 space-y-4 before:absolute before:bottom-6 before:left-5 before:top-6 before:border-l-2 before:border-dashed before:border-[var(--accent)]/40">
          {overview.objectives.map((objective, i) => (
            <li key={objective} className="reveal-pop relative flex items-center gap-4" style={delay(i * 110)}>
              <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-[#0F2433] font-mono text-sm font-bold text-[#FFE58A]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="flex-1 rounded-2xl bg-[var(--soft)] px-5 py-4">{objective}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

function Turbulence({ study }: { study: CaseStudy }) {
  const { challenge } = study
  return (
    <div>
      <p className="reveal max-w-5xl font-serif text-[clamp(2.4rem,5vw,4.6rem)] leading-[1] tracking-tight">“{challenge.statement}”</p>

      <div className="mt-16 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="reveal text-lg leading-relaxed text-[#F7FBFE]/70">{challenge.context}</p>
          <p className="reveal mt-10 border-l-2 border-[#FFE58A] pl-6 font-serif text-2xl leading-snug italic text-[#F7FBFE]/90" style={delay(100)}>
            {challenge.whyItMatters}
          </p>
        </div>

        {/* The pain points, stacked like notifications on a lock screen */}
        <div className="lg:col-span-6 lg:col-start-7">
          <div className="reveal rounded-[2rem] bg-[#0A1A26] p-5 sm:p-7">
            <div className="flex items-center justify-between">
              <p className="font-serif text-5xl leading-none text-[#F7FBFE]/90">9:41</p>
              <p className="label text-[#F7FBFE]/40">{challenge.painPoints.length} notifications</p>
            </div>
            <ul className="mt-6 space-y-3">
              {challenge.painPoints.map((point, i) => (
                <li key={point.title} className="reveal-pop flex gap-4 rounded-2xl bg-[#F7FBFE]/[0.07] p-4" style={delay(150 + i * 160)}>
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#FFE58A] font-mono text-sm font-bold text-[#0F2433]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <p className="font-medium">{point.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[#F7FBFE]/65">{point.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

function Passengers({ study }: { study: CaseStudy }) {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {study.users.map((user, i) => (
        <div key={user.name} className="reveal overflow-hidden rounded-3xl border border-[#0F2433]/10 bg-white" style={delay(i * 120)}>
          {/* Like a creator profile: a cover, an avatar, a name and a short bio */}
          <div className="relative h-28 bg-[var(--accent)]">
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 112" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 80 C 80 40, 160 110, 240 60 S 360 30, 400 50" fill="none" stroke="rgba(255,229,138,0.6)" strokeWidth="2" strokeDasharray="5 8" />
            </svg>
            <span className="label absolute right-5 top-5 rounded-full bg-[#0F2433]/40 px-3 py-1.5 text-[#F7FBFE]">
              Passenger {String(i + 1).padStart(2, '0')}
            </span>
          </div>
          <div className="px-7 pb-8">
            <span className="relative -mt-9 grid size-[72px] place-items-center rounded-full border-4 border-white bg-[#FFE58A] font-serif text-2xl text-[#0F2433]">
              {user.name.charAt(0)}
            </span>
            <h3 className="mt-4 font-serif text-4xl leading-none">{user.name}</h3>
            <p className="mt-3 leading-relaxed text-grey">{user.who}</p>
            <div className="mt-6 grid gap-5 border-t border-[#0F2433]/10 pt-6 sm:grid-cols-3">
              {(
                [
                  ['Needs', user.needs],
                  ['Goals', user.goals],
                  ['Challenges', user.challenges],
                ] as const
              ).map(([heading, items]) => (
                <div key={heading}>
                  <p className="label text-[var(--accent-text)]">{heading}</p>
                  <ul className="mt-2 space-y-2">
                    {items.map((item) => (
                      <li key={item.text} className="text-sm leading-relaxed">
                        {item.text}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

// Each user story as a message, and the design answer as the reply
function Messages({ study }: { study: CaseStudy }) {
  return (
    <div>
      <p className="reveal max-w-2xl text-lg leading-relaxed text-[#F7FBFE]/70">
        Every user story is a message someone would send. The reply is the feature I designed to answer it.
      </p>
      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        {study.stories.map((group) => (
          <div key={group.user} className="reveal rounded-[2rem] bg-[#0A1A26] p-5 sm:p-7">
            <div className="flex items-center gap-3 border-b border-[#F7FBFE]/10 pb-4">
              <span className="grid size-10 place-items-center rounded-full bg-[#FFE58A] font-serif text-[#0F2433]">{group.user.charAt(0)}</span>
              <div>
                <p className="font-medium leading-none">{group.user}</p>
                <p className="mt-1 text-xs text-[#F7FBFE]/50">Messages</p>
              </div>
            </div>
            <ul className="mt-6 space-y-5">
              {group.items.map((item, i) => (
                <li key={item.story} className="space-y-2">
                  <p className="reveal max-w-[85%] rounded-2xl rounded-bl-sm bg-[#F7FBFE]/10 px-4 py-3 leading-relaxed" style={delay(i * 200)}>
                    {item.story}
                  </p>
                  <div className="reveal ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-[var(--accent)] px-4 py-3" style={delay(i * 200 + 150)}>
                    <p className="label text-[#FFE58A]">{item.feature}</p>
                    <p className="mt-1.5 leading-relaxed">{item.answer}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

function Route({ study }: { study: CaseStudy }) {
  const { solution } = study
  return (
    <div>
      <p className="reveal max-w-3xl font-serif text-3xl leading-snug">{solution.intro}</p>

      {/* Story circles: tap one to jump to that part of the route */}
      <ul className="reveal mt-12 flex gap-5 overflow-x-auto pb-4">
        {solution.steps.map((step, i) => (
          <li key={step.title} className="shrink-0">
            <a href={`#route-${i + 1}`} className="group flex w-24 flex-col items-center gap-2 text-center">
              <span className="rounded-full bg-[conic-gradient(#FFE58A,var(--accent),#FFE58A)] p-[3px] transition-transform duration-300 group-hover:scale-105">
                <span className="grid size-[72px] place-items-center rounded-full border-4 border-[#F7FBFE] bg-[#0F2433] font-serif text-2xl text-[#FFE58A]">
                  {i + 1}
                </span>
              </span>
              <span className="text-xs leading-snug text-grey">{step.title}</span>
            </a>
          </li>
        ))}
      </ul>

      <ol className="relative mt-16 space-y-24 lg:before:absolute lg:before:bottom-0 lg:before:left-[27px] lg:before:top-2 lg:before:border-l-2 lg:before:border-dashed lg:before:border-[var(--accent)]/30">
        {solution.steps.map((step, i) => (
          <li key={step.title} id={`route-${i + 1}`} className="relative grid scroll-mt-28 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-4">
                <span className="reveal-pop relative grid size-14 shrink-0 place-items-center rounded-full border-2 border-dashed border-[var(--accent)] bg-[#F7FBFE] font-mono text-sm font-bold text-[var(--accent)]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="label text-[var(--accent-text)]">Leg {String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="reveal mt-5 font-serif text-4xl leading-tight lg:pl-[72px]">{step.title}</h3>
              <p className="reveal mt-4 leading-relaxed text-grey lg:pl-[72px]" style={delay(100)}>
                {step.text}
              </p>
            </div>

            <div className="space-y-6 lg:col-span-8">
              {step.palette && (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {step.palette.map((swatch, j) => (
                    <div key={swatch.hex} className="group">
                      <div className="reveal-fill aspect-[3/4] overflow-hidden rounded-2xl border border-line transition-transform duration-500 group-hover:-translate-y-2">
                        <div className="fill h-full origin-bottom" style={{ backgroundColor: swatch.hex, transitionDelay: `${j * 150}ms` }} />
                      </div>
                      <p className="mt-3 text-sm font-medium">{swatch.name}</p>
                      <p className="label text-grey">{swatch.hex}</p>
                    </div>
                  ))}
                </div>
              )}

              {step.sitemap && (
                <div className="reveal rounded-3xl bg-[#0F2433] p-6 text-[#F7FBFE] sm:p-10">
                  <p className="label text-[#F7FBFE]/50">Site structure</p>
                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    {step.sitemap.map((node, j) => (
                      <div key={node.page}>
                        <div className="reveal-pop rounded-full bg-[#FFE58A] px-4 py-3 text-center text-sm font-semibold text-[#0F2433]" style={delay(200 + j * 120)}>
                          {node.page}
                        </div>
                        {node.children && (
                          <ul className="mt-3 space-y-2 border-l border-dashed border-[#FFE58A]/40 pl-3">
                            {node.children.map((child, k) => (
                              <li key={child} className="reveal rounded-xl border border-[#F7FBFE]/15 px-3 py-2 text-xs" style={delay(500 + j * 120 + k * 90)}>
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

function Arrival({ study }: { study: CaseStudy }) {
  const { outcome } = study
  return (
    <div className="grid gap-14 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <p className="reveal font-serif text-[clamp(2rem,4vw,3.4rem)] leading-tight">{outcome.summary}</p>

        {/* An arrivals board: every feature has landed */}
        <div className="reveal mt-12 overflow-hidden rounded-2xl bg-[#0A1A26] font-mono">
          <div className="flex items-center justify-between bg-[#FFE58A] px-5 py-3 text-xs font-bold tracking-[0.2em] text-[#0F2433]">
            <span>ARRIVALS</span>
            <span>STATUS</span>
          </div>
          <ul>
            {outcome.features.map((feature, i) => (
              <li key={feature.name} className="reveal flex items-center gap-4 border-b border-[#F7FBFE]/10 px-5 py-4 text-sm last:border-b-0" style={delay(i * 90)}>
                <span className="w-8 text-[#F7FBFE]/40">{String(i + 1).padStart(2, '0')}</span>
                <span className="flex-1">{feature.name}</span>
                <span className={`shrink-0 text-xs font-bold tracking-[0.15em] ${feature.status === 'built' ? 'text-[#FFE58A]' : 'text-[#F7FBFE]/60'}`}>
                  {feature.status === 'built' ? 'LANDED ✓' : 'ON ITS WAY'}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Tools on a luggage tag */}
      <div className="lg:col-span-4 lg:col-start-9">
        <div className="reveal sticky top-28">
          <div className="mx-auto h-10 w-px bg-[#F7FBFE]/30" aria-hidden="true" />
          <div className="relative rounded-3xl bg-[#F7FBFE] p-8 pt-12 text-[#0F2433]">
            <span className="absolute left-1/2 top-5 size-4 -translate-x-1/2 rounded-full border-2 border-[#0F2433]/30 bg-[#0F2433]" aria-hidden="true" />
            <p className="label text-[var(--accent)]">Luggage tag · Tools</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {outcome.stack.map((tool) => (
                <li key={tool} className="rounded-full bg-[var(--soft)] px-3 py-1.5 text-sm font-medium">
                  {tool}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-dashed border-[#0F2433]/20 pt-6 text-sm leading-relaxed text-[#0F2433]/75">{outcome.note}</p>
          </div>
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
        <div className="reveal rounded-3xl bg-[#0F2433] p-[4%]">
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
            className="group inline-flex items-center gap-3 rounded-full bg-[#0F2433] px-7 py-4 font-medium text-[#F7FBFE] transition-colors hover:bg-[var(--accent)]"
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

// The reflection, written on postcards
function TravelLog({ study }: { study: CaseStudy }) {
  const cards = [
    { title: 'What I learned', text: study.reflection.learned, tilt: '-rotate-1' },
    ...(study.reflection.improve ? [{ title: 'What I would improve', text: study.reflection.improve, tilt: 'rotate-1' }] : []),
  ]
  return (
    <div className={`grid gap-8 ${cards.length > 1 ? 'md:grid-cols-2' : 'max-w-3xl'}`}>
      {cards.map((card, i) => (
        <div
          key={card.title}
          className={`reveal relative rounded-2xl bg-[#F7FBFE] p-8 text-[#0F2433] transition-transform duration-500 hover:rotate-0 sm:p-10 ${card.tilt}`}
          style={delay(i * 120)}
        >
          <div className="absolute right-6 top-6 grid size-16 place-items-center rounded-sm border-2 border-dashed border-[var(--accent)] text-[var(--accent)]" aria-hidden="true">
            <Plane className="size-7" />
          </div>
          <p className="label text-[var(--accent)]">Postcard · {card.title}</p>
          <p className="mt-6 max-w-[90%] font-serif text-3xl leading-snug">{card.text}</p>
          <div className="mt-8 space-y-3" aria-hidden="true">
            <div className="h-px bg-[#0F2433]/10" />
            <div className="h-px w-2/3 bg-[#0F2433]/10" />
          </div>
        </div>
      ))}
    </div>
  )
}
