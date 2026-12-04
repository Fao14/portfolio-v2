import type { CSSProperties } from 'react'
import Magnetic from '../../components/Magnetic'
import SitePreview from '../../components/SitePreview'
import SpinningBadge from '../../components/SpinningBadge'
import SplitText from '../../components/SplitText'
import TiltCard from '../../components/TiltCard'
import { ArrowUpRight } from '../../components/Icons'
import { projects, type ProjectSummary } from '../../data/projects'
import { delay } from '../../lib/motion'
import { Link } from '../../lib/router'

export default function SelectedWork() {
  return (
    <section id="work" className="scroll-mt-16 overflow-hidden py-24 md:py-36" aria-labelledby="work-title">
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-end gap-8 md:grid-cols-12">
          <h2
            id="work-title"
            className="font-serif text-[clamp(3.5rem,10vw,9.5rem)] leading-[0.85] tracking-[-0.03em] uppercase md:col-span-8"
          >
            <SplitText text="Selected" />{' '}
            <em className="text-pink lowercase">
              <SplitText text="work." startDelay={350} />
            </em>
          </h2>
          <div className="reveal flex items-end justify-between gap-6 md:col-span-4 md:flex-col md:items-start" style={delay(250)}>
            <p className="max-w-xs text-lg leading-relaxed text-grey">
              Some ideas, challenges and digital experiences I've had the pleasure of bringing to life.
            </p>
            <SpinningBadge text="Selected work · Case studies · " className="shrink-0 text-ink" />
          </div>
        </div>

        <div className="mt-20 space-y-28 md:mt-28 md:space-y-40">
          {projects.map((project, index) => (
            <ProjectRow key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectRow({ project, index }: { project: ProjectSummary; index: number }) {
  const flipped = index % 2 === 1
  const href = `/work/${project.slug}`
  const number = String(index + 1).padStart(2, '0')

  const preview = (
    <TiltCard className="rounded-sm">
      {/* The coloured panel grows out of a circle, then the moving site preview wipes in */}
      <div className="reveal-circle relative overflow-hidden rounded-sm" style={{ backgroundColor: project.tint }}>
        <div className="p-[6%]">
          <div className="reveal-mask relative" style={delay(450)}>
            <SitePreview
              title={`${project.name} — Website`}
              pages={project.pages}
              video={project.video}
              alt={`${project.name} website preview`}
            />
          </div>
        </div>
      </div>
    </TiltCard>
  )

  return (
    <article className="group grid items-center gap-10 md:grid-cols-12 md:gap-6">
      {/* Image */}
      <div className={`md:col-span-7 ${flipped ? 'md:order-2 md:col-start-6' : ''}`}>
        {project.hasCaseStudy ? (
          <Link to={href} data-cursor="View case study" aria-label={`${project.name} case study`} className="block">
            {preview}
          </Link>
        ) : (
          <div data-cursor="Case study coming soon">{preview}</div>
        )}
      </div>

      {/* Text */}
      <div className={`relative md:col-span-4 ${flipped ? 'md:order-1 md:col-start-1' : 'md:col-start-9'}`}>
        <span
          className="reveal text-outline pointer-events-none mb-2 block font-serif text-[clamp(5rem,13vw,11rem)] leading-[0.8] transition-colors duration-500 select-none group-hover:text-pink/90 md:absolute md:-top-[0.75em] md:-left-1 md:mb-0"
          aria-hidden="true"
        >
          {number}
        </span>

        <div className="relative">
          <h3 className="font-serif text-5xl leading-[0.95] tracking-tight sm:text-6xl">
            <span className="inline-block transition-all duration-500 group-hover:translate-x-2 group-hover:text-pink group-hover:italic">
              <SplitText text={project.name} startDelay={150} />
            </span>
          </h3>

          <p className="reveal mt-5 leading-relaxed text-grey" style={delay(300)}>
            {project.problem}
          </p>

          <dl className="reveal-lines mt-7">
            {[
              ['Category', project.category],
              ['Role', project.role],
              ['Year', project.year],
              ['Status', project.status],
            ].map(([label, value], i) => (
              <div key={label} className="relative flex justify-between gap-4 py-2.5" style={{ '--row': i } as CSSProperties}>
                <span className="draw-line absolute inset-x-0 top-0 h-px bg-line" aria-hidden="true" />
                <dt className="row-fade label text-grey">{label}</dt>
                <dd className="row-fade text-right text-sm">{value}</dd>
                {i === 3 && <span className="draw-line absolute inset-x-0 bottom-0 h-px bg-line" aria-hidden="true" />}
              </div>
            ))}
          </dl>

          <div className="reveal mt-8" style={delay(500)}>
            {project.hasCaseStudy ? (
              <Magnetic>
                <Link to={href} className="label group/cta flex items-center gap-4">
                  <span className="relative grid size-14 place-items-center overflow-hidden rounded-full bg-pink text-ink">
                    <span className="absolute inset-0 scale-0 rounded-full bg-ink transition-transform duration-500 group-hover/cta:scale-100" />
                    <ArrowUpRight className="relative size-5 transition-all duration-500 group-hover/cta:rotate-45 group-hover/cta:text-paper" />
                  </span>
                  <span className="link-underline">View case study</span>
                </Link>
              </Magnetic>
            ) : (
              <p className="label flex items-center gap-4 text-grey">
                <span className="grid size-14 place-items-center rounded-full border border-dashed border-grey/50">…</span>
                Case study coming soon
              </p>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
