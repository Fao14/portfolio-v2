// Circular text that slowly rotates, with an arrow in the middle
export default function SpinningBadge({ text, className = '' }: { text: string; className?: string }) {
  return (
    <div className={`relative grid size-32 place-items-center overflow-hidden rounded-full ${className}`} aria-hidden="true">
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-spin-slow">
        <defs>
          <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-current font-mono text-[8.5px] tracking-[0.22em] uppercase">
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <span className="text-2xl">↓</span>
    </div>
  )
}
