import type { CSSProperties } from 'react'
import { ArrowLeft, ArrowUpRight, Plus } from '../components/Icons'
import Magnetic from '../components/Magnetic'
import SitePreview from '../components/SitePreview'
import SplitText from '../components/SplitText'
import type { CaseStudy, Image, Placeholder } from '../data/case-studies/types'
import { useActiveSection, usePageMeta, useScrollProgress } from '../lib/hooks'
import { delay } from '../lib/motion'
import { Link } from '../lib/router'
import {
  EvidenceTag,
  PlaceholderScreen,
  Screen,
  Section,
  StatusChip,
  WithPlaceholders,
  sectionNames,
} from '../sections/case-study/parts'
import { ChannelChaos, FlowSteps } from '../sections/case-study/motion'

const sectionIds = Object.keys(sectionNames)

export default function CaseStudyPage({ study }: { study: CaseStudy }) {
  usePageMeta(`${study.name} case study | Faith Ouma`, study.intro)
  const progress = useScrollProgress()
  const active = useActiveSection(sectionIds)

  const theme = {
    '--accent': study.theme.accent,
    '--soft': study.theme.soft,
    '--dark': study.theme.dark,
    '--accent-text': study.theme.accentText ?? '#8a5a00',
  } as CSSProperties

  return (
    <article style={theme}>
      {/* Reading progress */}
      <div className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-[var(--accent)]" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />

      {/* Header */}
      <header className="mx-auto w-full max-w-[1400px] px-5 pt-28 sm:px-8 md:pt-36 lg:px-12">
        <Link to="/#work" className="label group inline-flex items-center gap-2 text-grey hover:text-ink">
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" /> All work
        </Link>

        <p className="fade-in label mt-12 text-[var(--accent-text)]" style={delay(100)}>
          Case study {study.number} · {study.category}
        </p>
        <h1 className="mt-4 font-serif text-[clamp(4rem,13vw,12rem)] leading-[0.85] tracking-[-0.03em]">
          <SplitText text={study.name} startDelay={150} />
        </h1>
        <div className="mt-10 grid gap-8 md:grid-cols-12">
          <p className="fade-in font-serif text-3xl leading-tight italic md:col-span-7 md:text-4xl" style={delay(500)}>
            {study.headline}
          </p>
          <div className="fade-in md:col-span-4 md:col-start-9" style={delay(650)}>
            <p className="text-lg leading-relaxed text-grey">{study.intro}</p>
            {study.liveUrl && (
              <div className="mt-6">
                <Magnetic>
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="label flex items-center gap-2 rounded-full bg-ink px-5 py-3.5 text-paper hover:bg-burgundy"
                  >
                    Visit the site <ArrowUpRight className="size-4" />
                  </a>
                </Magnetic>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Hero image */}
      <div className="mx-auto mt-16 w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div
          className={`reveal-mask overflow-hidden rounded-sm ${
            study.theme.heroDark
              ? 'bg-[var(--dark)] bg-[radial-gradient(ellipse_at_50%_110%,color-mix(in_srgb,var(--accent)_35%,transparent),transparent_60%)]'
              : 'bg-[var(--accent)]'
          }`}
        >
          <div className={`overflow-hidden p-[5%] ${study.previewPages ? '' : 'aspect-[16/10] md:aspect-[16/8]'}`}>
            {study.previewPages ? (
              <div className="mx-auto max-w-4xl">
                <SitePreview title={`${study.name} — Website`} pages={study.previewPages} alt={study.heroImage.alt} />
              </div>
            ) : (
              <div className="h-[118%]" data-speed="-0.08">
                <img
                  src={study.heroImage.src}
                  alt={study.heroImage.alt}
                  className="h-full w-full rounded-sm object-cover object-top shadow-2xl shadow-black/25"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Body with side navigation */}
      <div className="mx-auto grid w-full max-w-[1400px] gap-10 px-5 sm:px-8 lg:grid-cols-[180px_1fr] lg:gap-16 lg:px-12">
        <nav aria-label="Case study sections" className="hidden lg:block">
          <ol className="sticky top-28 mt-28 space-y-2.5">
            {sectionIds.map((id, i) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`label flex items-center gap-3 transition-colors ${active === id ? 'text-ink' : 'text-grey hover:text-ink'}`}
                >
                  <span
                    className={`h-px bg-ink transition-all duration-500 ${active === id ? 'w-8' : 'w-3'}`}
                    aria-hidden="true"
                  />
                  0{i + 1} {sectionNames[id]}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="min-w-0">
          <Overview study={study} />
          <Challenge study={study} />
          <Users study={study} />
          <Stories study={study} />
          <Solution study={study} />
          <Outcome study={study} />
          <Showcase study={study} />
          <Reflection study={study} />
        </div>
      </div>

      <NextProject study={study} />
    </article>
  )
}

function Overview({ study }: { study: CaseStudy }) {
  const { overview } = study
  return (
    <Section id="overview" number="01" title="Project overview">
      <dl className="reveal grid grid-cols-2 gap-px overflow-hidden border border-line bg-line md:grid-cols-4">
        {overview.facts.map((fact) => (
          <div key={fact.label} className="bg-paper p-5">
            <dt className="label text-grey">{fact.label}</dt>
            <dd className="mt-2 leading-snug">{fact.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-14 grid gap-12 md:grid-cols-3">
        <div className="reveal">
          <h3 className="label text-grey">Background</h3>
          <p className="mt-3 text-lg leading-relaxed">{overview.background}</p>
        </div>
        <div className="reveal" style={delay(100)}>
          <h3 className="label text-grey">Audience</h3>
          <p className="mt-3 text-lg leading-relaxed">{overview.audience}</p>
        </div>
        <div className="reveal" style={delay(200)}>
          <h3 className="label text-grey">Objectives</h3>
          <ol className="mt-3 space-y-3">
            {overview.objectives.map((objective, i) => (
              <li key={objective} className="flex gap-3 leading-relaxed">
                <span className="font-serif text-xl text-[var(--accent-text)]">{i + 1}.</span>
                {objective}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}

function Challenge({ study }: { study: CaseStudy }) {
  const { challenge } = study
  return (
    <section
      id="challenge"
      className="relative my-10 scroll-mt-24 overflow-hidden rounded-sm bg-[var(--dark)] px-6 py-20 text-paper sm:px-12 md:py-28"
      aria-labelledby="challenge-title"
    >
      <div
        className="pointer-events-none absolute -top-24 -right-24 size-80 animate-float rounded-full bg-[var(--accent)] opacity-20 blur-2xl"
        aria-hidden="true"
      />
      <div className="relative">
        <div className="reveal flex flex-wrap items-center gap-4">
          <p className="label text-[var(--accent)]">02 — The challenge</p>
          <span className="label rounded-full border border-paper/30 px-2.5 py-1 text-[10px] text-paper/80">
            {challenge.evidence === 'confirmed' ? 'Confirmed by the client' : 'Design assumption'}
          </span>
        </div>
        <div className="mt-8 grid items-center gap-12 xl:grid-cols-12">
          <div className={challenge.visual ? 'xl:col-span-7' : 'xl:col-span-10'}>
            <h2
              id="challenge-title"
              className="reveal font-serif text-[clamp(2.6rem,5.5vw,5rem)] leading-[0.98] tracking-tight"
              style={delay(100)}
            >
              “{challenge.statement}”
            </h2>
            <p className="reveal mt-8 max-w-2xl text-lg leading-relaxed text-paper/75" style={delay(200)}>
              {challenge.context}
            </p>
          </div>
          {challenge.visual === 'channels' && (
            <div className="reveal xl:col-span-5" style={delay(300)}>
              <ChannelChaos />
            </div>
          )}
        </div>

        <ol className="mt-16 grid gap-x-10 gap-y-10 border-t border-paper/15 pt-10 sm:grid-cols-2 lg:grid-cols-3">
          {challenge.painPoints.map((point, i) => (
            <li key={point.title} className="reveal-pop group" style={delay(i * 110)}>
              <span className="inline-block font-serif text-5xl text-[var(--accent)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-6deg]">
                0{i + 1}
              </span>
              <h3 className="mt-3 text-xl font-medium">{point.title}</h3>
              <p className="mt-2 leading-relaxed text-paper/70">{point.text}</p>
            </li>
          ))}
        </ol>

        <p className="reveal mt-16 max-w-3xl border-l-2 border-[var(--accent)] pl-6 font-serif text-2xl leading-snug italic sm:text-3xl">
          {challenge.whyItMatters}
        </p>
      </div>
    </section>
  )
}

function Users({ study }: { study: CaseStudy }) {
  return (
    <Section id="users" number="03" title={<>Who are we <em>designing for?</em></>}>
      <div className="reveal flex flex-wrap items-center gap-6 rounded-sm bg-[var(--soft)] px-5 py-4">
        <p className="label text-grey">Key</p>
        <EvidenceTag evidence="confirmed" />
        <span className="text-sm text-grey">from the client or the business's real situation</span>
        <EvidenceTag evidence="assumption" />
        <span className="text-sm text-grey">a design assumption, not yet tested</span>
      </div>

      <div className="mt-10 border-t border-line">
        {study.users.map((user, i) => (
          <div key={user.name} className="reveal grid gap-8 border-b border-line py-10 lg:grid-cols-12" style={delay(i * 80)}>
            <div className="lg:col-span-4">
              <span className="label text-[var(--accent-text)]">User group 0{i + 1}</span>
              <h3 className="mt-2 font-serif text-5xl">{user.name}</h3>
              <p className="mt-3 leading-relaxed text-grey">{user.who}</p>
            </div>
            <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
              {(
                [
                  ['Needs', user.needs],
                  ['Goals', user.goals],
                  ['Challenges', user.challenges],
                ] as const
              ).map(([label, items]) => (
                <div key={label}>
                  <h4 className="label border-b border-ink pb-2">{label}</h4>
                  <ul className="mt-4 space-y-4">
                    {items.map((item) => (
                      <li key={item.text}>
                        <p className="leading-snug">{item.text}</p>
                        <div className="mt-1.5">
                          <EvidenceTag evidence={item.evidence} />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Stories({ study }: { study: CaseStudy }) {
  return (
    <Section id="stories" number="04" title={<>Turning needs into <em>experiences.</em></>}>
      <p className="reveal max-w-2xl text-lg leading-relaxed text-grey">
        Each user story is linked to the feature that answers it. Open a story to see the design decision behind it.
      </p>
      <div className="mt-12 space-y-14">
        {study.stories.map((group) => (
          <div key={group.user}>
            <h3 className="reveal label text-[var(--accent-text)]">{group.user}</h3>
            <ul className="mt-4 border-t border-line">
              {group.items.map((item) => (
                <li key={item.story} className="reveal border-b border-line">
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-start gap-5 py-6 [&::-webkit-details-marker]:hidden">
                      <span className="mt-1 grid size-8 shrink-0 place-items-center rounded-full border border-line transition-all duration-300 group-open:rotate-45 group-open:border-[var(--accent)] group-open:bg-[var(--accent)]">
                        <Plus className="size-4" />
                      </span>
                      <span className="flex-1 font-serif text-2xl leading-snug sm:text-[1.7rem]">{item.story}</span>
                      <span className="label mt-2 hidden shrink-0 text-grey sm:block">{item.feature}</span>
                    </summary>
                    <div className="grid gap-4 pb-8 pl-13 sm:grid-cols-[1fr_auto] sm:items-start">
                      <div>
                        <p className="label text-grey">Design answer · {item.feature}</p>
                        <p className="mt-2 text-lg leading-relaxed">{item.answer}</p>
                      </div>
                      <StatusChip status={item.status} />
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Solution({ study }: { study: CaseStudy }) {
  const { solution } = study
  return (
    <Section id="solution" number="05" title={<>From problem to <em>possibility.</em></>}>
      <p className="reveal max-w-2xl text-xl leading-relaxed">{solution.intro}</p>

      <ol className="mt-20 space-y-24">
        {solution.steps.map((step, i) => (
          <li key={step.title} className="grid gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-4">
              <span className="reveal text-outline block font-serif text-8xl leading-none [--outline:var(--accent-text)]">
                0{i + 1}
              </span>
              <h3 className="reveal mt-4 font-serif text-4xl leading-tight" style={delay(100)}>
                {step.title}
              </h3>
              <p className="reveal mt-4 leading-relaxed text-grey" style={delay(200)}>
                {step.text}
              </p>
            </div>

            <div className="min-w-0 lg:col-span-8">
              {step.images?.map((image) => <Screen key={image.src} image={image} />)}

              {step.sitemap && (
                <div className="reveal rounded-sm bg-[var(--soft)] p-6 sm:p-10">
                  <p className="label text-grey">Site structure</p>
                  <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 2xl:grid-cols-6">
                    {step.sitemap.map((node, j) => (
                      <div key={node.page}>
                        <div
                          className="reveal-pop rounded-sm bg-[var(--dark)] px-3 py-3 text-center text-sm font-medium text-paper"
                          style={delay(200 + j * 120)}
                        >
                          {node.page}
                        </div>
                        {node.children && (
                          <ul className="mt-3 space-y-2 border-l border-[var(--dark)]/30 pl-3">
                            {node.children.map((child, k) => (
                              <li
                                key={child}
                                className="reveal rounded-sm border border-[var(--dark)]/20 bg-paper px-2.5 py-2 text-xs"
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

              {step.palette && (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {step.palette.map((swatch, j) => (
                    <div key={swatch.hex} className="group">
                      <div className="reveal-fill aspect-[3/4] overflow-hidden rounded-sm border border-line transition-transform duration-500 group-hover:-translate-y-2">
                        <div
                          className="fill h-full origin-bottom"
                          style={{ backgroundColor: swatch.hex, transitionDelay: `${j * 150}ms` }}
                        />
                      </div>
                      <p className="mt-3 text-sm font-medium">{swatch.name}</p>
                      <p className="label text-grey">{swatch.hex}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Outcome({ study }: { study: CaseStudy }) {
  const { outcome } = study
  return (
    <Section id="outcome" number="06" title={<>The <em>outcome.</em></>}>
      <p className="reveal max-w-3xl font-serif text-3xl leading-snug">{outcome.summary}</p>

      <div className="mt-14 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h3 className="reveal label text-grey">What was delivered</h3>
          <ul className="mt-4 border-t border-line">
            {outcome.features.map((feature, i) => (
              <li
                key={feature.name}
                className="reveal flex items-center justify-between gap-4 border-b border-line py-4"
                style={delay(i * 50)}
              >
                <span>{feature.name}</span>
                <StatusChip status={feature.status} />
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <h3 className="reveal label text-grey">Tools & technology</h3>
          <ul className="reveal mt-4 flex flex-wrap gap-2">
            {outcome.stack.map((tool) => (
              <li key={tool} className="rounded-full border border-line px-3.5 py-1.5 text-sm">
                {tool}
              </li>
            ))}
          </ul>
          <p className="reveal mt-8 leading-relaxed text-grey">
            <WithPlaceholders text={outcome.note} />
          </p>
        </div>
      </div>
    </Section>
  )
}

function Showcase({ study }: { study: CaseStudy }) {
  const screens = study.showcase.filter((item): item is Image => 'src' in item)
  const toAdd = study.showcase.filter((item): item is Placeholder => 'placeholder' in item)
  const [first, ...rest] = screens

  return (
    <Section id="showcase" number="07" title={<>The final <em>design.</em></>}>
      <div className="space-y-6">
        {first && <Screen image={first} />}
        <div className="grid gap-6 md:grid-cols-2">
          {rest.map((image) => (
            <div key={image.src} className={image.wide ? 'md:col-span-2' : ''}>
              <Screen image={image} tile={!image.wide} />
            </div>
          ))}
        </div>
        {toAdd.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-3">
            {toAdd.map((item) => (
              <PlaceholderScreen key={item.placeholder} item={item} />
            ))}
          </div>
        )}
      </div>
    </Section>
  )
}

function Reflection({ study }: { study: CaseStudy }) {
  return (
    <Section id="reflection" number="08" title={<>Looking <em>back.</em></>}>
      <div className="grid gap-12 md:grid-cols-2">
        <div className="reveal">
          <h3 className="label text-grey">What I learned</h3>
          <p className="mt-4 font-serif text-2xl leading-snug sm:text-3xl">{study.reflection.learned}</p>
        </div>
        {study.reflection.improve && (
          <div className="reveal" style={delay(120)}>
            <h3 className="label text-grey">What I would improve</h3>
            <p className="mt-4 font-serif text-2xl leading-snug sm:text-3xl">{study.reflection.improve}</p>
          </div>
        )}
      </div>
    </Section>
  )
}

export function NextProject({ study }: { study: CaseStudy }) {
  if (!study.next) return null
  const { next } = study

  const name = (
    <>
      <p className="label text-paper/60">{next.available ? 'Next case study' : 'Next case study · coming soon'}</p>
      <p className="mt-4 font-serif text-[clamp(3rem,8vw,8rem)] leading-[0.9] tracking-tight transition-all duration-500 group-hover:italic">
        {next.name}
      </p>
    </>
  )

  // The project name and "Back to all work" are separate links (a link can't sit inside another link)
  return (
    <div className="mt-10 bg-burgundy text-paper">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-6 px-5 py-20 sm:px-8 md:flex-row md:items-end md:justify-between md:py-28 lg:px-12">
        {next.available ? (
          <Link to={`/work/${next.slug}`} data-cursor="Next project" className="group block">
            {name}
          </Link>
        ) : (
          <div>{name}</div>
        )}
        <Link to="/#work" className="label link-underline text-paper/80">
          Back to all work
        </Link>
      </div>
    </div>
  )
}
