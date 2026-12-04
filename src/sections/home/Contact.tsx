import Magnetic from '../../components/Magnetic'
import SecretBubble from '../../components/SecretBubble'
import { ArrowUpRight } from '../../components/Icons'
import { profile } from '../../data/profile'
import { delay } from '../../lib/motion'
import { useState } from 'react'

export default function Contact() {
  const links = [
    { label: 'LinkedIn', href: profile.linkedin },
    { label: 'Behance', href: profile.behance },
  ].filter((link) => link.href)

  return (
    <section id="contact" className="relative scroll-mt-16 overflow-hidden bg-pink py-24 text-ink md:py-36" aria-labelledby="contact-title">
      <div className="relative mx-auto grid w-full max-w-[1400px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-8">
          <p className="reveal label">Contact</p>
          <h2
            id="contact-title"
            className="reveal mt-6 font-serif text-[clamp(3.2rem,9vw,9rem)] leading-[0.85] tracking-[-0.03em] uppercase"
            style={delay(100)}
          >
            Have something <em className="lowercase">good</em> in mind?
          </h2>
          <p className="reveal mt-8 max-w-md text-xl" style={delay(200)}>
            Let's turn your next idea into something meaningful.
          </p>

          <div className="reveal mt-14 flex max-w-3xl flex-col gap-3 sm:flex-row sm:items-stretch" style={delay(300)}>
            <a
              href={`mailto:${profile.email}`}
              className="group relative flex flex-1 items-center justify-between gap-4 overflow-hidden rounded-3xl bg-burgundy px-6 py-6 text-paper shadow-xl shadow-burgundy/30 transition-transform duration-300 hover:-translate-y-1 sm:px-9 sm:py-7"
            >
              <span className="absolute inset-0 origin-left scale-x-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-x-100" aria-hidden="true" />
              <span className="relative min-w-0">
                <span className="label block text-pink">Write to me</span>
                <span className="mt-2 block font-serif text-[clamp(1.25rem,5.2vw,3rem)] leading-tight whitespace-nowrap sm:text-[clamp(1.5rem,3.6vw,3rem)]">{profile.email}</span>
              </span>
              <span className="relative grid size-11 shrink-0 place-items-center rounded-full bg-pink text-ink transition-transform duration-500 group-hover:rotate-45 sm:size-14">
                <ArrowUpRight className="size-6" />
              </span>
            </a>
            <CopyEmail />
          </div>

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

        <div className="reveal lg:col-span-4" style={delay(500)}>
          <SecretBubble />
        </div>
      </div>
    </section>
  )
}

// Copies the email address, for people who'd rather paste it into their own email app
function CopyEmail() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="label rounded-3xl border border-ink/30 px-6 py-4 transition-colors hover:border-ink hover:bg-paper/30 sm:px-7"
      aria-live="polite"
    >
      {copied ? 'Copied ✓' : 'Copy email'}
    </button>
  )
}
