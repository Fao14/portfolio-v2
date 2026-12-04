import { profile } from '../../data/profile'
import { delay } from '../../lib/motion'

export default function Toolkit() {
  return (
    <section className="border-t border-line py-24 md:py-32" aria-labelledby="toolkit-title">
      <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <h2 id="toolkit-title" className="reveal label text-pink">
          Creative toolkit
        </h2>

        <div className="mt-10 space-y-12">
          {profile.toolkit.map((group, i) => (
            <div key={group.group} className="reveal grid gap-4 md:grid-cols-12" style={delay(i * 120)}>
              <p className="label pt-3 text-grey md:col-span-2">
                0{i + 1} / {group.group}
              </p>
              <ul className="flex flex-wrap gap-x-3 font-serif text-[clamp(2rem,4.4vw,4rem)] leading-[1.1] md:col-span-10">
                {group.items.map((item, j) => (
                  <li key={item} className="group flex items-baseline gap-3">
                    <span className="cursor-default transition-colors duration-300 hover:text-pink hover:italic">{item}</span>
                    {j < group.items.length - 1 && <span className="text-line">/</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
