import { useCallback, useState } from 'react'
import GalleryLightbox from '../../components/GalleryLightbox'
import SplitText from '../../components/SplitText'
import TiltCard from '../../components/TiltCard'
import { ArrowUpRight } from '../../components/Icons'
import { explorations, type Exploration } from '../../data/explorations'
import { delay } from '../../lib/motion'

// Personal design work: Mchezaji as the featured piece, then smaller explorations.
// Every piece opens its screens in a gallery.
export default function Explorations() {
  const [open, setOpen] = useState<Exploration | null>(null)
  const close = useCallback(() => setOpen(null), [])
  const featured = explorations.find((e) => e.featured)
  const others = explorations.filter((e) => !e.featured)

  return (
    <section id="explorations" className="scroll-mt-16 py-24 md:py-36" aria-labelledby="explorations-title">
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-end gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="reveal label text-pink">Personal explorations</p>
            <h2 id="explorations-title" className="mt-5 font-serif text-[clamp(3rem,7vw,6.5rem)] leading-[0.92] tracking-tight">
              <SplitText text="Designs I made" /> <em className="text-pink"><SplitText text="for fun." startDelay={400} /></em>
            </h2>
          </div>
          <p className="reveal max-w-sm text-lg leading-relaxed text-grey md:col-span-5" style={delay(200)}>
            Self-initiated concepts and early explorations where I try out ideas, layouts and flows. Click any design to see
            all its screens.
          </p>
        </div>

        {/* Featured: Mchezaji */}
        {featured && (
          <article className="group mt-16 grid items-center gap-10 md:mt-20 md:grid-cols-12">
            <div className="md:col-span-4">
              <h3 className="font-serif text-[clamp(3rem,6vw,5.5rem)] leading-[0.95] tracking-tight">
                <SplitText text={featured.title} />
              </h3>
              <p className="reveal mt-5 text-lg leading-relaxed text-grey" style={delay(150)}>
                {featured.description}
              </p>
              <Tags tags={featured.tags} />
              <button
                type="button"
                onClick={() => setOpen(featured)}
                className="reveal label group/cta mt-8 flex items-center gap-4"
                style={delay(300)}
              >
                <span className="grid size-14 place-items-center rounded-full bg-pink text-ink transition-transform duration-500 group-hover/cta:rotate-45">
                  <ArrowUpRight className="size-5" />
                </span>
                <span className="link-underline">View all screens</span>
              </button>
            </div>

            <div className="relative md:col-span-7 md:col-start-6">
              <button type="button" onClick={() => setOpen(featured)} data-cursor="View design" className="block w-full text-left" aria-label={`View ${featured.title} screens`}>
                <TiltCard className="rounded-sm">
                  <div className="reveal-circle overflow-hidden rounded-sm p-[6%]" style={{ backgroundColor: featured.tint }}>
                    <div className="reveal-mask" style={delay(450)}>
                      <img
                        src={featured.cover}
                        alt={`${featured.title} landing page design`}
                        loading="lazy"
                        className="w-full rounded-sm shadow-2xl shadow-black/30 transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                </TiltCard>
              </button>
              <span className="label absolute -bottom-3 left-6 bg-ink px-3 py-1.5 text-paper">Personal concept · Figma</span>
            </div>
          </article>
        )}

        {/* The other explorations */}
        <ul className="mt-24 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((item, i) => (
            <li key={item.title} className="reveal group" style={delay(i * 140)}>
              <button type="button" onClick={() => setOpen(item)} data-cursor="View design" className="block w-full text-left" aria-label={`View ${item.title}`} tabIndex={-1}>
                <TiltCard className="rounded-xl">
                  <div className="overflow-hidden rounded-xl" style={{ backgroundColor: item.tint }}>
                    <img
                      src={item.cover}
                      alt={`${item.title} design`}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                  </div>
                </TiltCard>
              </button>
              <h3 className="mt-5 font-serif text-3xl leading-tight">
                <button type="button" onClick={() => setOpen(item)} className="text-left transition-colors group-hover:text-pink">
                  {item.title}
                </button>
              </h3>
              <p className="mt-2 leading-relaxed text-grey">{item.description}</p>
              <Tags tags={item.tags} />
            </li>
          ))}
        </ul>
      </div>

      {open && (
        <GalleryLightbox
          title={open.title}
          subtitle={open.screens.length > 1 ? `${open.screens.length} screens · scroll to see them all` : open.description}
          images={open.screens}
          onClose={close}
        />
      )}
    </section>
  )
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag} className="label rounded-full border border-line bg-white/60 px-3 py-1.5 text-[10px] text-grey">
          {tag}
        </li>
      ))}
    </ul>
  )
}
