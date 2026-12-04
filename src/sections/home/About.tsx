import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import FlipCard from '../../components/FlipCard'
import Lightbox from '../../components/Lightbox'
import Marquee from '../../components/Marquee'
import SplitText from '../../components/SplitText'
import { CodeVisual, DegreeVisual, FlowVisual, ProjectsVisual, TodayVisual } from '../../components/StoryVisuals'
import TiltCard from '../../components/TiltCard'
import { profile } from '../../data/profile'
import { useActiveSection } from '../../lib/hooks'
import { delay } from '../../lib/motion'

type Chapter = (typeof profile.chapters)[number]

// `active` controls when the code types out; leave it out to type when scrolled into view
function Visual({ chapter, active }: { chapter: Chapter; active?: boolean }) {
  switch (chapter.visual) {
    case 'flow':
      return <FlowVisual />
    case 'projects':
      return <ProjectsVisual />
    case 'code':
      return <CodeVisual play={active} />
    case 'degree':
      return <DegreeVisual />
    default:
      return <TodayVisual />
  }
}

export default function About() {
  const [certificate, setCertificate] = useState<{ src: string; title: string } | null>(null)
  const close = useCallback(() => setCertificate(null), [])

  return (
    <section id="about" className="scroll-mt-16" aria-labelledby="about-title">
      {/* Introduction */}
      <div className="mx-auto grid w-full max-w-[1400px] gap-14 px-5 pt-24 pb-16 sm:px-8 md:grid-cols-12 md:pt-36 md:pb-24 lg:px-12">
        <div className="relative md:col-span-5">
          <div className="absolute top-10 -left-6 h-[85%] w-[75%] bg-pink" aria-hidden="true" />
          <TiltCard>
            <div className="reveal-mask relative overflow-hidden">
              <img src={profile.photo} alt="Portrait of Faith Ouma" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            </div>
          </TiltCard>
          <p className="label mt-4 text-grey">Faith Ouma · Nairobi</p>
        </div>

        <div className="md:col-span-6 md:col-start-7 md:pt-10">
          <p className="reveal label text-pink">The person behind the pixels.</p>
          <h2 id="about-title" className="mt-6 font-serif text-[clamp(3.2rem,7vw,6.5rem)] leading-[0.95] tracking-tight">
            <SplitText text="Hello, I'm" />{' '}
            <em className="text-pink">
              <SplitText text="Faith." startDelay={350} />
            </em>
          </h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-grey">
            {profile.intro.map((paragraph, i) => (
              <p key={i} className="reveal" style={delay(150 + i * 100)}>
                {paragraph}
              </p>
            ))}
          </div>

          <dl className="reveal-lines mt-12 grid grid-cols-2 gap-x-6">
            {profile.details.map((detail, i) => (
              <div key={detail.label} className="relative py-5" style={{ '--row': i } as CSSProperties}>
                <span className="draw-line absolute inset-x-0 top-0 h-px bg-line" aria-hidden="true" />
                <dt className="row-fade label text-grey">{detail.label}</dt>
                <dd className="row-fade mt-1.5 font-serif text-2xl leading-tight">{detail.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <PinnedStory />
      <MobileStory />

      {/* Certificates and community */}
      <div className="mx-auto grid w-full max-w-[1400px] gap-14 px-5 py-24 sm:px-8 md:py-32 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-4">
          <p className="reveal label text-pink">Certifications</p>
          <h3 className="reveal mt-5 font-serif text-5xl leading-[0.95] tracking-tight" style={delay(100)}>
            Always <em className="text-pink">learning.</em>
          </h3>
          <p className="reveal mt-5 leading-relaxed text-grey" style={delay(200)}>
            Hover over a card to turn it over.
          </p>

          <p className="reveal label mt-14 text-pink">Community</p>
          <ul className="mt-5 space-y-4">
            {profile.community.map((item, i) => (
              <li key={item.org} className="reveal flex gap-4" style={delay(i * 120)}>
                <span className="mt-2 size-2 shrink-0 rotate-45 bg-pink" aria-hidden="true" />
                <p className="leading-snug">
                  <span className="font-medium">{item.role}</span>
                  <span className="text-grey">
                    {' '}
                    · {item.org}
                    {item.date && ` · ${item.date}`}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </div>

        <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
          {profile.certifications.map((cert, i) => (
            <li key={cert.title} className="reveal" style={delay(i * 150)}>
              <FlipCard
                label={cert.title}
                className="sm:aspect-[1287/910]"
                front={
                  cert.image ? (
                    <figure className="relative h-full overflow-hidden rounded-2xl border border-line bg-white shadow-xl shadow-burgundy/10">
                      <img src={cert.image} alt={`${cert.title} certificate, ${cert.issuer}`} className="block w-full sm:h-full sm:object-cover" />
                      <figcaption className="label absolute bottom-3 left-3 rounded-full bg-ink/85 px-3 py-1.5 text-[10px] text-paper backdrop-blur">
                        {cert.issuer} · {cert.date}
                      </figcaption>
                    </figure>
                  ) : (
                    <div className="flex h-full flex-col justify-between rounded-2xl bg-ink p-7 text-paper">
                      <span className="label text-pink">Certificate · {cert.date}</span>
                      <div>
                        <p className="font-serif text-3xl leading-tight">{cert.title}</p>
                        <p className="mt-3 text-sm text-paper/70">{cert.issuer}</p>
                      </div>
                    </div>
                  )
                }
                back={
                  <div className="flex h-full flex-col justify-between rounded-2xl bg-pink p-6 text-ink sm:p-7">
                    <div>
                      <span className="label">{cert.issuer}</span>
                      <p className="mt-3 font-serif text-2xl leading-tight sm:text-3xl">{cert.title}</p>
                    </div>
                    <div>
                      <p className="leading-relaxed">
                        Completed {cert.date}. {cert.details}.
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {cert.image && (
                          <button
                            type="button"
                            onClick={() => setCertificate({ src: cert.image, title: `${cert.title}, ${cert.issuer}` })}
                            className="label rounded-full bg-ink px-5 py-3 text-paper hover:bg-burgundy"
                          >
                            View certificate
                          </button>
                        )}
                        {cert.verifyUrl && (
                          <a
                            href={cert.verifyUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="label rounded-full border border-ink px-5 py-3 hover:bg-ink hover:text-paper"
                          >
                            Verify ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                }
              />
            </li>
          ))}
        </ul>
      </div>

      <Marquee
        text="Curious by nature. Intentional by design."
        className="bg-pink py-5 font-serif text-[clamp(2rem,5vw,4.5rem)] text-ink uppercase"
      />

      {certificate && <Lightbox src={certificate.src} title={certificate.title} onClose={close} />}
    </section>
  )
}

// Desktop and tablet: the story pins to the screen and each chapter flips in as you scroll
function PinnedStory() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const chapters = profile.chapters
  const count = chapters.length

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const track = trackRef.current
      if (!track) return
      const box = track.getBoundingClientRect()
      const progress = Math.min(Math.max(-box.top / (box.height - window.innerHeight), 0), 0.9999)
      setActive(Math.floor(progress * count))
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
  }, [count])

  // Scroll the page to the middle of a chapter's stretch of the pinned section
  const goTo = (index: number) => {
    const track = trackRef.current
    if (!track) return
    const next = Math.min(Math.max(index, 0), count - 1)
    const top = track.getBoundingClientRect().top + window.scrollY
    const scrollable = track.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + ((next + 0.5) / count) * scrollable, behavior: 'smooth' })
  }

  return (
    <div ref={trackRef} className="relative hidden bg-blush md:block" style={{ height: `${count * 90}svh` }}>
      <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-[1400px] grid-cols-12 items-center gap-8 px-8 lg:px-12">
          {/* Words */}
          <div className="col-span-6">
            <p className="label text-burgundy">My story · {String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</p>


            {/* The big label rolls to the next chapter */}
            <div className="relative mt-6 h-[1.2em] overflow-hidden font-serif text-[clamp(4.5rem,9vw,9rem)] leading-[1.2]" aria-hidden="true">
              <div className="transition-transform duration-700 ease-[cubic-bezier(.7,0,.2,1)]" style={{ transform: `translateY(-${active * 1.2}em)` }}>
                {chapters.map((chapter, i) => (
                  <div key={chapter.label} className={`h-[1.2em] ${i === count - 1 || chapter.label === 'Studying' ? 'italic text-pink' : ''}`}>
                    {chapter.label}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mt-4 min-h-[16rem]">
              {chapters.map((chapter, i) => {
                const state = i === active ? 0 : i < active ? -1 : 1
                const line = (order: number): CSSProperties => ({
                  opacity: state === 0 ? 1 : 0,
                  transform: `translateY(${state * 36}px)`,
                  transition: 'opacity .55s ease, transform .8s cubic-bezier(.2,.7,.1,1)',
                  transitionDelay: state === 0 ? `${150 + order * 90}ms` : '0ms',
                })
                return (
                  <div key={chapter.label} className="absolute inset-x-0 top-0" aria-hidden={state !== 0}>
                    <h3 className="font-serif text-4xl leading-tight lg:text-5xl" style={line(0)}>
                      {chapter.title}
                    </h3>
                    <p className="mt-5 max-w-lg text-lg leading-relaxed text-grey" style={line(1)}>
                      {chapter.text}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Picture that flips over for each chapter */}
          <div className="col-span-5 col-start-8 [perspective:1600px]">
            <div className="relative grid">
              {chapters.map((chapter, i) => {
                const state = i === active ? 0 : i < active ? -1 : 1
                return (
                  <div
                    key={chapter.label}
                    className="[grid-area:1/1] [backface-visibility:hidden]"
                    style={{
                      transform: `rotateY(${state * -100}deg) scale(${state === 0 ? 1 : 0.9})`,
                      opacity: state === 0 ? 1 : 0,
                      transition: 'transform .9s cubic-bezier(.7,0,.2,1), opacity .5s ease',
                      transitionDelay: state === 0 ? '150ms' : '0ms',
                      pointerEvents: state === 0 ? 'auto' : 'none',
                    }}
                    aria-hidden={state !== 0}
                  >
                    <TiltCard max={8}>
                      <Visual chapter={chapter} active={state === 0} />
                    </TiltCard>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Chapter years along the bottom: click any one to jump to it */}
        <nav className="absolute bottom-10 left-1/2 -translate-x-1/2" aria-label="Choose a year of my story">
          <ol className="flex items-center gap-3">
            {chapters.map((chapter, i) => (
              <li key={chapter.label} className="flex items-center gap-3">
                {i > 0 && <span className="h-px w-6 bg-ink/20" aria-hidden="true" />}
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={i === active ? 'step' : undefined}
                  className={`label cursor-pointer rounded-full px-3 py-1.5 transition-colors duration-300 ${
                    i === active ? 'bg-ink text-paper' : 'text-grey hover:bg-white/70 hover:text-ink'
                  }`}
                >
                  {chapter.label}
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  )
}

// Phones: the chapters stacked, with a sticky year picker. Each picture flips in as it scrolls into view.
function MobileStory() {
  const ids = profile.chapters.map((_, i) => `chapter-${i + 1}`)
  const active = useActiveSection(ids)

  return (
    <div className="bg-blush px-5 pb-20 sm:px-8 md:hidden">
      <nav
        className="sticky top-16 z-20 -mx-5 flex gap-2 overflow-x-auto bg-blush/90 px-5 py-4 backdrop-blur sm:-mx-8 sm:px-8"
        aria-label="Choose a year of my story"
      >
        {profile.chapters.map((chapter, i) => (
          <a
            key={chapter.label}
            href={`#${ids[i]}`}
            aria-current={active === ids[i] ? 'step' : undefined}
            className={`label shrink-0 rounded-full px-4 py-2.5 transition-colors ${
              active === ids[i] ? 'bg-ink text-paper' : 'bg-white/70 text-ink'
            }`}
          >
            {chapter.label}
          </a>
        ))}
      </nav>

      <p className="reveal label mt-8 text-burgundy">My story</p>
      <div className="mt-8 space-y-16">
        {profile.chapters.map((chapter, i) => (
          <article key={chapter.label} id={ids[i]} className="scroll-mt-36 space-y-6">
            <p className={`reveal font-serif text-6xl leading-none ${chapter.label === 'Studying' || i === profile.chapters.length - 1 ? 'italic text-pink' : ''}`}>
              {chapter.label}
            </p>
            <h3 className="reveal font-serif text-3xl leading-tight" style={delay(100)}>
              {chapter.title}
            </h3>
            <p className="reveal leading-relaxed text-grey" style={delay(200)}>
              {chapter.text}
            </p>
            <div className="reveal-flip [perspective:1200px]">
              <div className="flip-inner">
                <Visual chapter={chapter} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
