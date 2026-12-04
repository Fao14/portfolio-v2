// Original pictogram-style athletes, drawn with thick rounded strokes.
// They use currentColor, so set the colour with a text-* class.

type Pose = 'runner' | 'footballer' | 'basketball' | 'podium'

const limbs = {
  strokeWidth: 15,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  fill: 'none',
  stroke: 'currentColor',
}

export default function AthleteArt({ pose, className = '' }: { pose: Pose; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      {pose === 'runner' && (
        <g>
          <circle cx="122" cy="34" r="15" fill="currentColor" />
          <path d="M114 56 L96 106" {...limbs} />
          <path d="M111 64 L134 80 L150 64" {...limbs} />
          <path d="M108 66 L86 78 L72 96" {...limbs} />
          <path d="M96 106 L128 122 L122 160" {...limbs} />
          <path d="M96 106 L80 140 L50 148" {...limbs} />
          {/* speed lines */}
          <g className="athlete-speed" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity="0.55">
            <path d="M20 70 H52" />
            <path d="M8 96 H48" />
            <path d="M26 122 H58" />
          </g>
        </g>
      )}

      {pose === 'footballer' && (
        <g>
          <circle cx="86" cy="34" r="15" fill="currentColor" />
          <path d="M90 56 L100 106" {...limbs} />
          <path d="M92 64 L68 76 L50 68" {...limbs} />
          <path d="M96 64 L122 72 L138 92" {...limbs} />
          <path d="M100 106 L92 142 L98 178" {...limbs} />
          <path d="M100 106 L132 124 L158 112" {...limbs} />
          <g className="athlete-ball">
            <circle cx="178" cy="100" r="13" fill="none" stroke="currentColor" strokeWidth="4" />
            <path d="M178 91 l7 5 -3 8 h-8 l-3 -8 z" fill="currentColor" />
          </g>
        </g>
      )}

      {pose === 'basketball' && (
        <g>
          <g className="athlete-ball">
            <circle cx="100" cy="20" r="14" fill="none" stroke="currentColor" strokeWidth="4" />
            <path d="M86 20 H114 M100 6 V34" stroke="currentColor" strokeWidth="3" />
          </g>
          <circle cx="100" cy="66" r="14" fill="currentColor" />
          <path d="M100 88 L100 130" {...limbs} />
          <path d="M98 92 L68 74 L82 44" {...limbs} />
          <path d="M102 92 L132 74 L118 44" {...limbs} />
          <path d="M100 130 L80 152 L90 184" {...limbs} />
          <path d="M100 130 L122 150 L114 184" {...limbs} />
        </g>
      )}

      {pose === 'podium' && (
        <g>
          {/* flag */}
          <path d="M100 18 V70" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          <path className="athlete-flag" d="M102 20 C116 14 126 28 142 22 V48 C126 54 116 40 102 46 Z" fill="currentColor" />
          {/* podium blocks */}
          <rect x="70" y="86" width="60" height="96" rx="4" fill="currentColor" />
          <rect x="16" y="118" width="54" height="64" rx="4" fill="currentColor" opacity="0.6" />
          <rect x="130" y="134" width="54" height="48" rx="4" fill="currentColor" opacity="0.35" />
          <text x="100" y="146" textAnchor="middle" fontSize="40" fontWeight="700" fill="#0F172A">1</text>
        </g>
      )}
    </svg>
  )
}
