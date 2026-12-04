import Magnetic from '../../components/Magnetic'
import { ArrowUpRight } from '../../components/Icons'
import { profile } from '../../data/profile'
import { delay } from '../../lib/motion'

export default function Contact() {
  const links = [
    { label: 'LinkedIn', href: profile.linkedin },
    { label: 'GitHub', href: profile.github },
    { label: 'Behance', href: profile.behance },
  ].filter((link) => link.href)

  return (
    <section id="contact" className="relative scroll-mt-16 overflow-hidden bg-pink py-24 text-ink md:py-36" aria-labelledby="contact-title">
      <div
        className="pointer-events-none absolute -right-40 -bottom-40 size-[600px] animate-float rounded-full bg-blush/40"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <p className="reveal label">Contact</p>
        <h2
          id="contact-title"
          className="reveal mt-6 font-serif text-[clamp(3.2rem,10vw,10rem)] leading-[0.85] tracking-[-0.03em] uppercase"
          style={delay(100)}
        >
          Have something <em className="lowercase">good</em> in mind?
        </h2>
        <p className="reveal mt-8 max-w-md text-xl" style={delay(200)}>
          Let's turn your next idea into something meaningful.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="reveal group mt-14 inline-flex max-w-full items-center gap-4 font-serif text-[clamp(1.8rem,5.5vw,5rem)] break-all"
          style={delay(300)}
        >
          <span className="link-underline [background-size:100%_2px] group-hover:italic">{profile.email}</span>
          <ArrowUpRight className="size-[0.7em] shrink-0 transition-transform duration-500 group-hover:rotate-45" />
        </a>

        <div className="reveal mt-14 flex flex-wrap gap-3" style={delay(400)}>
          {links.map((link) => (
            <Magnetic key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="label flex items-center gap-2 rounded-full bg-burgundy px-6 py-4 text-paper transition-colors hover:bg-ink"
              >
                {link.label}
                <ArrowUpRight className="size-4" />
              </a>
            </Magnetic>
          ))}
        </div>
      </div>
    </section>
  )
}
