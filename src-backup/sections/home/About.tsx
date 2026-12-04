import Marquee from '../../components/Marquee'
import { profile } from '../../data/profile'
import { delay } from '../../lib/motion'

export default function About() {
  return (
    <section id="about" className="scroll-mt-16 overflow-hidden" aria-labelledby="about-title">
      <div className="mx-auto grid w-full max-w-[1400px] gap-14 px-5 py-24 sm:px-8 md:grid-cols-12 md:py-36 lg:px-12">
        {/* Portrait */}
        <div className="relative md:col-span-5">
          <div className="absolute top-10 -left-6 h-[85%] w-[75%] bg-pink" data-speed="0.08" aria-hidden="true" />
          <div className="reveal-mask relative overflow-hidden">
            <img
              src={profile.photo}
              alt="Portrait of Faith Ouma"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover grayscale-[15%]"
            />
          </div>
          <p className="label mt-4 text-grey">Faith Ouma · Nairobi</p>
        </div>

        {/* Text */}
        <div className="md:col-span-6 md:col-start-7 md:pt-10">
          <p className="reveal label text-pink">The person behind the pixels.</p>
          <h2
            id="about-title"
            className="reveal mt-6 font-serif text-[clamp(3.2rem,7vw,6.5rem)] leading-[0.95] tracking-tight"
            style={delay(100)}
          >
            Hello, I'm <em className="text-pink">Faith.</em>
          </h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-grey">
            {profile.intro.map((paragraph, i) => (
              <p key={i} className="reveal" style={delay(150 + i * 100)}>
                {paragraph}
              </p>
            ))}
          </div>

          <dl className="reveal mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8" style={delay(450)}>
            {profile.details.map((detail) => (
              <div key={detail.label}>
                <dt className="label text-grey">{detail.label}</dt>
                <dd className="mt-1.5 font-serif text-2xl leading-tight">{detail.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <Marquee
        text="Curious by nature. Intentional by design."
        className="bg-pink py-5 font-serif text-[clamp(2rem,5vw,4.5rem)] text-ink uppercase"
      />
    </section>
  )
}
