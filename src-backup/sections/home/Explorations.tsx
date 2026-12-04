import { delay } from '../../lib/motion'

// Personal design work. The full Explorations page comes later.
export default function Explorations() {
  return (
    <section className="py-24 md:py-36" aria-labelledby="explorations-title">
      <div className="mx-auto grid w-full max-w-[1400px] items-center gap-12 px-5 sm:px-8 md:grid-cols-12 lg:px-12">
        <div className="md:col-span-4">
          <p className="reveal label text-pink">Personal explorations</p>
          <h2
            id="explorations-title"
            className="reveal mt-6 font-serif text-[clamp(3rem,6vw,5.5rem)] leading-[0.95] tracking-tight"
            style={delay(100)}
          >
            Mchezaji
          </h2>
          <p className="reveal mt-5 text-lg leading-relaxed text-grey" style={delay(200)}>
            A self-initiated concept: a platform where young athletes in local leagues track their growth and scouts
            can find them.
          </p>
          <p className="reveal label mt-8 text-grey" style={delay(300)}>
            Explorations page coming soon
          </p>
        </div>

        <div className="relative md:col-span-7 md:col-start-6" data-cursor="Coming soon">
          <div className="reveal-mask overflow-hidden rounded-sm bg-[#1d5fd6] p-[6%]">
            <div className="relative" data-speed="-0.05">
              <img
                src="/images/mchezaji.jpg"
                alt="Mchezaji landing page design"
                loading="lazy"
                className="w-full rounded-sm shadow-2xl shadow-black/30"
              />
            </div>
          </div>
          <span className="label absolute -bottom-3 left-6 bg-ink px-3 py-1.5 text-paper">Personal concept · Figma</span>
        </div>
      </div>
    </section>
  )
}
