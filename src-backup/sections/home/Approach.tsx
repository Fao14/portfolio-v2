import { profile } from '../../data/profile'
import { delay } from '../../lib/motion'

export default function Approach() {
  return (
    <section id="approach" className="scroll-mt-16 bg-burgundy py-24 text-paper md:py-36" aria-labelledby="approach-title">
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <p className="reveal label text-pink">Approach</p>
        <h2
          id="approach-title"
          className="reveal mt-6 max-w-5xl font-serif text-[clamp(2.8rem,7.5vw,7rem)] leading-[0.92] tracking-[-0.02em] uppercase"
          style={delay(100)}
        >
          Good design is never just <em className="text-pink lowercase">decoration.</em>
        </h2>

        <ol className="mt-20 border-t border-paper/20">
          {profile.principles.map((principle, i) => (
            <li
              key={principle.title}
              className="reveal group grid gap-4 border-b border-paper/20 py-10 transition-colors duration-500 hover:bg-paper/[0.03] md:grid-cols-12 md:items-center md:py-14"
              style={delay(i * 120)}
            >
              <span className="text-outline font-serif text-7xl leading-none transition-colors duration-500 group-hover:text-pink md:col-span-2 md:text-8xl">
                0{i + 1}
              </span>
              <h3 className="font-serif text-5xl uppercase transition-transform duration-500 group-hover:translate-x-3 md:col-span-5 md:text-7xl">
                {principle.title}
              </h3>
              <p className="max-w-md text-lg leading-relaxed text-paper/75 md:col-span-5">{principle.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
