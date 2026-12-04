import TypedCode from './TypedCode'

// The pictures shown beside each chapter of the About story

export function FlowVisual() {
  const steps = ['Research', 'User stories', 'User flows', 'Wireframes', 'Interface']
  return (
    <div className="rounded-2xl border border-line bg-white p-6 shadow-2xl shadow-burgundy/10 sm:p-8">
      <p className="label text-grey">My first design process</p>
      <ol className="mt-6 space-y-3">
        {steps.map((step, i) => (
          <li key={step} className="flex items-center gap-4">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-blush font-mono text-xs text-burgundy">
              0{i + 1}
            </span>
            <span className={`flex-1 rounded-lg border px-4 py-3 text-sm ${i === steps.length - 1 ? 'border-pink bg-pink text-ink' : 'border-line bg-paper'}`}>
              {step}
            </span>
            {i < steps.length - 1 && <span className="font-mono text-xs text-grey" aria-hidden="true">↓</span>}
          </li>
        ))}
      </ol>
    </div>
  )
}

export function ProjectsVisual() {
  const shots = [
    { src: '/images/afritech-hero.jpg', name: 'Afritech Sports', className: '-rotate-6 -translate-x-6 translate-y-6' },
    { src: '/images/gma-hero.jpg', name: 'GMA Sports & Business', className: 'rotate-3 translate-x-8 -translate-y-2' },
    { src: '/images/pedni-hero.jpg', name: 'Pedni Honey', className: '-rotate-1 translate-y-14' },
  ]
  return (
    <div className="relative aspect-[4/3]">
      {shots.map((shot, i) => (
        <figure
          key={shot.src}
          className={`absolute inset-x-[6%] top-[8%] overflow-hidden rounded-lg border-4 border-white bg-white shadow-2xl shadow-black/25 transition-transform duration-500 hover:z-10 hover:scale-105 ${shot.className}`}
          style={{ zIndex: i }}
        >
          <img src={shot.src} alt={`${shot.name} website`} className="aspect-[16/9] w-full object-cover object-top" />
          <figcaption className="label bg-white px-3 py-2 text-[10px] text-grey">{shot.name}</figcaption>
        </figure>
      ))}
    </div>
  )
}

export function CodeVisual({ play }: { play?: boolean }) {
  return (
    <div>
      <TypedCode play={play} />
      <p className="label mt-4 text-grey">React · JavaScript · TypeScript</p>
    </div>
  )
}

export function DegreeVisual() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-burgundy p-7 text-paper shadow-2xl shadow-burgundy/30 sm:p-9">
      <div className="absolute -top-16 -right-16 size-56 rounded-full bg-pink/30" aria-hidden="true" />
      <p className="label text-pink">Student</p>
      <p className="mt-8 font-serif text-7xl leading-none italic">BIT</p>
      <p className="mt-4 font-serif text-2xl leading-tight">BSc Business Information Technology</p>
      <div className="mt-10 flex items-end justify-between gap-4 border-t border-paper/20 pt-5">
        <div>
          <p className="label text-paper/60">University</p>
          <p className="mt-1 text-sm">Co-operative University of Kenya</p>
        </div>
        <div className="text-right">
          <p className="label text-paper/60">Class of</p>
          <p className="mt-1 font-serif text-3xl">2027</p>
        </div>
      </div>
    </div>
  )
}

export function TodayVisual() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-5 rounded-2xl bg-ink p-6 text-paper shadow-2xl shadow-black/20">
        <span className="label grid size-14 shrink-0 place-items-center rounded-xl bg-pink text-ink">Now</span>
        <div>
          <p className="label text-paper/60">Currently at</p>
          <p className="mt-1 font-serif text-3xl">Little</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="overflow-hidden rounded-xl border border-line bg-white shadow-xl shadow-burgundy/10">
          <img src="/certificates/generative-ai-essentials-moringa-school.jpg" alt="Moringa School certificate" className="aspect-[4/3] w-full object-cover" />
          <p className="label px-3 py-2 text-[10px] text-grey">Moringa · 2026</p>
        </div>
        <div className="overflow-hidden rounded-xl border border-line bg-white shadow-xl shadow-burgundy/10">
          <img src="/certificates/introduction-to-ai-and-llms-cyberiad-labs.jpg" alt="Cyberiad Labs certificate" className="aspect-[4/3] w-full object-cover object-left" />
          <p className="label px-3 py-2 text-[10px] text-grey">Cyberiad Labs · 2026</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {['Freelancing', 'Node.js', 'AI & LLMs'].map((tag) => (
          <span key={tag} className="rounded-full border border-ink/15 bg-white px-3.5 py-1.5 text-sm">
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}
