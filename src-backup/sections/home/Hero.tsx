import { useCallback, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import Magnetic from '../../components/Magnetic'
import { ArrowDown, ArrowUpRight } from '../../components/Icons'
import { profile } from '../../data/profile'
import { hasFinePointer, prefersReducedMotion } from '../../lib/hooks'
import { delay } from '../../lib/motion'
import { Link } from '../../lib/router'

// The hero is a "design file" that works on itself, like a Figma canvas:
// a cursor selects words, recolours one, draws with the pen tool, drags out a shape
// and leaves a comment, then the loop starts again.

type Rect = { x: number; y: number; w: number; h: number }
type Tool = 'move' | 'frame' | 'pen' | 'text' | 'ellipse' | 'hand'
type Target = 'title' | 'digital' | 'experiences' | 'cta'

type Scene = {
  tool: Tool
  layer: string | null
  select: Target | null
  ms: number
  cursorMs?: number
}

const PINK = '#E83E8C'
const WINE = '#57152F'

const scenes: Scene[] = [
  { tool: 'move', layer: 'Designing', select: 'title', ms: 2200 }, // 0 select the first word
  { tool: 'move', layer: 'digital', select: 'digital', ms: 1100 }, // 1 select "digital"
  { tool: 'move', layer: 'digital', select: 'digital', ms: 1000 }, // 2 colour picker opens
  { tool: 'move', layer: 'digital', select: 'digital', ms: 1300 }, // 3 pick burgundy
  { tool: 'move', layer: 'digital', select: 'digital', ms: 1100 }, // 4 back to pink
  { tool: 'pen', layer: 'Curve', select: null, ms: 700 }, // 5 pen tool, move to start
  { tool: 'pen', layer: 'Curve', select: null, ms: 2300, cursorMs: 1600 }, // 6 draw the curve
  { tool: 'ellipse', layer: 'Ellipse', select: null, ms: 700 }, // 7 ellipse tool
  { tool: 'ellipse', layer: 'Ellipse', select: null, ms: 1900, cursorMs: 1200 }, // 8 drag the shape
  { tool: 'move', layer: 'Button', select: 'cta', ms: 1300 }, // 9 select the button
  { tool: 'move', layer: 'Button', select: 'cta', ms: 2700 }, // 10 comment
  { tool: 'move', layer: null, select: null, ms: 1600 }, // 11 rest
]

const layers = [
  { name: 'Hero', icon: '#', depth: 0 },
  { name: 'Designing', icon: 'T', depth: 1 },
  { name: 'digital', icon: 'T', depth: 1 },
  { name: 'Experiences.', icon: 'T', depth: 1 },
  { name: 'Curve', icon: '✎', depth: 1 },
  { name: 'Ellipse', icon: '○', depth: 1 },
  { name: 'Button', icon: '▭', depth: 1 },
]

const swatches = [PINK, WINE, '#171316', '#F4B41A', '#FCE5EF']

export default function Hero() {
  const canvasRef = useRef<HTMLDivElement>(null)
  const targets = {
    title: useRef<HTMLSpanElement>(null),
    digital: useRef<HTMLSpanElement>(null),
    experiences: useRef<HTMLSpanElement>(null),
    cta: useRef<HTMLSpanElement>(null),
  }
  const swatchRefs = useRef<(HTMLSpanElement | null)[]>([])
  const pickerRef = useRef<HTMLDivElement>(null)

  const [step, setStep] = useState(-1)
  const [rects, setRects] = useState<Record<Target, Rect> | null>(null)
  const [swatchPoints, setSwatchPoints] = useState<{ x: number; y: number }[]>([])
  const [canvasSize, setCanvasSize] = useState({ w: 0, h: 0 })
  const [still, setStill] = useState(false)

  const measure = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const c = canvas.getBoundingClientRect()
    const rel = (el: Element | null): Rect => {
      const r = el?.getBoundingClientRect()
      return r ? { x: r.left - c.left, y: r.top - c.top, w: r.width, h: r.height } : { x: 0, y: 0, w: 0, h: 0 }
    }
    setCanvasSize({ w: c.width, h: c.height })
    setRects({
      title: rel(targets.title.current),
      digital: rel(targets.digital.current),
      experiences: rel(targets.experiences.current),
      cta: rel(targets.cta.current),
    })
    setSwatchPoints(
      swatchRefs.current.map((el) => {
        const r = rel(el)
        return { x: r.x + r.w / 2, y: r.y + r.h / 2 }
      }),
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Measure once the fonts and intro animation have settled, and again on resize
  useEffect(() => {
    const start = window.setTimeout(measure, 1500)
    document.fonts?.ready.then(() => window.setTimeout(measure, 1500))
    window.addEventListener('resize', measure)
    return () => {
      window.clearTimeout(start)
      window.removeEventListener('resize', measure)
    }
  }, [measure])

  // Run the scenes in a loop: each step waits for its own duration, then moves on.
  // With reduced motion, show one still frame instead.
  useEffect(() => {
    if (prefersReducedMotion()) {
      setStill(true)
      setStep(0)
    }
  }, [])

  useEffect(() => {
    if (still) return
    const wait = step < 0 ? 1700 : scenes[step].ms
    const timer = window.setTimeout(() => setStep((s) => (s + 1) % scenes.length), wait)
    return () => window.clearTimeout(timer)
  }, [step, still])

  const scene = step >= 0 ? scenes[step] : null
  const fill = step === 3 ? WINE : PINK
  const pickerOpen = step >= 2 && step <= 4
  const curveDrawn = still || step >= 6
  const shapeDrawn = still || step >= 8
  const commentOpen = step === 10

  // Geometry for the curve, the shape and the cursor, worked out from the real word positions
  const geo = rects && computeGeometry(rects, canvasSize.w)

  let cursor: { x: number; y: number } | null = null
  if (geo && rects && step >= 0 && !still) {
    const at = (r: Rect, fx: number, fy: number) => ({ x: r.x + r.w * fx, y: r.y + r.h * fy })
    const points: ({ x: number; y: number } | undefined)[] = [
      at(rects.title, 0.72, 0.7),
      at(rects.digital, 0.6, 0.65),
      swatchPoints[1] ?? at(rects.digital, 1, 1.2),
      swatchPoints[1] ?? at(rects.digital, 1, 1.2),
      swatchPoints[0] ?? at(rects.digital, 1, 1.2),
      geo.curve.start,
      geo.curve.end,
      geo.shape.from,
      geo.shape.to,
      at(rects.cta, 0.75, 0.7),
      at(rects.cta, 0.75, 0.7),
      { x: canvasSize.w * 0.88, y: canvasSize.h * 0.82 },
    ]
    const point = points[step]
    // Keep the cursor and its name tag inside the canvas
    cursor = point ? { x: Math.min(point.x, canvasSize.w - 90), y: Math.min(point.y, canvasSize.h - 40) } : null
  }

  const selected = scene?.select && rects ? rects[scene.select] : still && rects ? rects.title : null
  const activeLayer = still ? 'Designing' : scene?.layer ?? null
  const activeTool = still ? 'move' : scene?.tool ?? 'move'

  return (
    <section className="relative px-3 pt-20 pb-6 sm:px-6 lg:px-8" aria-labelledby="hero-title">
      <div className="fade-in mx-auto flex min-h-[calc(100svh-6.5rem)] max-w-[1500px] flex-col overflow-hidden rounded-2xl border border-line bg-white/70 shadow-[0_30px_80px_-40px_rgba(87,21,47,0.35)]" style={delay(50)}>
        <Toolbar active={activeTool} />

        <div className="grid flex-1 lg:grid-cols-[210px_1fr] xl:grid-cols-[210px_1fr_230px]">
          <LayersPanel active={activeLayer} />

          {/* Canvas */}
          <div
            ref={canvasRef}
            className="relative flex flex-col justify-center overflow-hidden bg-paper px-5 py-14 [background-image:radial-gradient(#e7d7dd_1px,transparent_1px)] [background-size:22px_22px] sm:px-10 lg:px-14"
          >
            <p className="label absolute top-4 left-5 text-grey sm:left-10 lg:left-14" aria-hidden="true">
              <span className="md:hidden">Hero — Mobile</span>
              <span className="hidden md:inline">Hero — Desktop</span>
            </p>

            {/* Shape the cursor drags out, behind the words */}
            {geo && (
              <div
                className="pointer-events-none absolute rounded-full bg-pink mix-blend-multiply"
                style={{
                  left: geo.shape.box.x,
                  top: geo.shape.box.y,
                  width: geo.shape.box.w,
                  height: geo.shape.box.h,
                  transformOrigin: 'top left',
                  transform: `scale(${shapeDrawn ? 1 : 0})`,
                  opacity: shapeDrawn ? 0.9 : 0,
                  transition: shapeDrawn ? 'transform 1.2s cubic-bezier(.2,.7,.2,1), opacity .3s' : 'opacity .5s, transform 0s .5s',
                }}
                aria-hidden="true"
              />
            )}

            <h1
              id="hero-title"
              className="relative z-10 font-serif text-[clamp(3.1rem,15vw,5rem)] leading-[0.86] tracking-[-0.03em] uppercase md:text-[clamp(4.5rem,12vw,8.5rem)] lg:text-[clamp(5rem,8.6vw,10rem)]"
            >
              <span className="line-mask">
                <span ref={targets.title} className="hover-outline" style={delay(150)}>
                  Designing
                </span>
              </span>
              <span className="line-mask pl-[8%]">
                <span ref={targets.digital} className="hover-outline" style={delay(280)}>
                  <em className="lowercase transition-colors duration-500" style={{ color: fill }}>
                    digital
                  </em>
                </span>
              </span>
              <span className="line-mask">
                <span ref={targets.experiences} className="hover-outline" style={delay(410)}>
                  Experiences.
                </span>
              </span>
            </h1>

            <div className="relative z-10 mt-16 grid gap-8 md:mt-12 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="fade-in" style={delay(700)}>
                <p className="label text-pink">Faith Ouma</p>
                <p className="mt-2 max-w-md text-lg leading-relaxed">{profile.statement}</p>
                {profile.available && (
                  <p className="label mt-4 text-grey">Available for opportunities & collaborations</p>
                )}
              </div>
              <div className="fade-in flex flex-wrap gap-3" style={delay(850)}>
                <span ref={targets.cta} className="inline-block">
                  <Magnetic>
                    <Link
                      to="/#work"
                      className="label group flex items-center gap-3 rounded-full bg-ink px-6 py-4 text-paper transition-colors hover:bg-burgundy"
                    >
                      Explore my work
                      <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
                    </Link>
                  </Magnetic>
                </span>
                <Magnetic>
                  <a
                    href={`mailto:${profile.email}`}
                    className="label group flex items-center gap-3 rounded-full border border-ink bg-paper px-6 py-4 transition-colors hover:border-pink hover:bg-pink"
                  >
                    Let's connect
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </Magnetic>
              </div>
            </div>

            {/* Everything below is decoration drawn over the canvas */}
            <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
              {/* Pen tool curve */}
              {geo && canvasSize.w > 0 && (
                <svg className="absolute inset-0 overflow-visible" width={canvasSize.w} height={canvasSize.h}>
                  <path
                    d={geo.curve.d}
                    fill="none"
                    stroke={PINK}
                    strokeWidth={3}
                    strokeLinecap="round"
                    pathLength={1}
                    style={{
                      strokeDasharray: 1,
                      strokeDashoffset: curveDrawn ? 0 : 1,
                      opacity: curveDrawn ? 1 : 0,
                      transition: curveDrawn ? 'stroke-dashoffset 1.6s cubic-bezier(.5,0,.3,1)' : 'opacity .5s',
                    }}
                  />
                  <g style={{ opacity: step === 6 || step === 7 || still ? 1 : 0, transition: 'opacity .4s' }}>
                    <line x1={geo.curve.start.x} y1={geo.curve.start.y} x2={geo.curve.c1.x} y2={geo.curve.c1.y} stroke={PINK} strokeWidth={1} />
                    <line x1={geo.curve.end.x} y1={geo.curve.end.y} x2={geo.curve.c2.x} y2={geo.curve.c2.y} stroke={PINK} strokeWidth={1} />
                    <circle cx={geo.curve.c1.x} cy={geo.curve.c1.y} r={4} fill="white" stroke={PINK} />
                    <circle cx={geo.curve.c2.x} cy={geo.curve.c2.y} r={4} fill="white" stroke={PINK} />
                    <rect x={geo.curve.start.x - 4} y={geo.curve.start.y - 4} width={8} height={8} fill="white" stroke={PINK} />
                    <rect x={geo.curve.end.x - 4} y={geo.curve.end.y - 4} width={8} height={8} fill="white" stroke={PINK} />
                  </g>
                </svg>
              )}

              {/* Selection box with handles and size label */}
              {selected && <Selection rect={selected} />}

              {/* Colour picker */}
              {rects && (
                <div
                  ref={pickerRef}
                  className="absolute w-[184px] rounded-lg border border-line bg-white p-3 shadow-xl transition-all duration-300"
                  style={{
                    left: Math.min(rects.digital.x + rects.digital.w + 16, Math.max(canvasSize.w - 200, 8)),
                    top: rects.digital.y + rects.digital.h * 0.2,
                    opacity: pickerOpen ? 1 : 0,
                    transform: pickerOpen ? 'translateY(0)' : 'translateY(8px)',
                  }}
                >
                  <p className="label text-[10px] text-grey">Fill</p>
                  <div className="mt-2 flex gap-2">
                    {swatches.map((color, i) => (
                      <span
                        key={color}
                        ref={(el) => {
                          swatchRefs.current[i] = el
                        }}
                        className={`size-6 rounded-md border border-black/10 transition-shadow ${
                          color === fill && pickerOpen ? 'ring-2 ring-ink ring-offset-1' : ''
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  <p className="mt-2 font-mono text-[11px]">{fill}</p>
                </div>
              )}

              {/* Comment on the button */}
              {rects && (
                <div
                  className="absolute flex items-start gap-2 transition-all duration-500"
                  style={{
                    left: Math.min(rects.cta.x + rects.cta.w * 0.55, canvasSize.w - 200),
                    top: rects.cta.y - 62,
                    opacity: commentOpen ? 1 : 0,
                    transform: commentOpen ? 'scale(1)' : 'scale(0.85)',
                    transformOrigin: 'bottom left',
                  }}
                >
                  <span className="grid size-8 place-items-center rounded-full rounded-bl-none bg-pink font-serif text-lg text-ink italic">
                    f
                  </span>
                  <span className="rounded-lg border border-line bg-white px-3 py-2 text-sm whitespace-nowrap shadow-lg">
                    Ready for handoff ✓
                  </span>
                </div>
              )}

              {/* Faith's cursor */}
              {cursor && (
                <div
                  className="absolute top-0 left-0"
                  style={{
                    transform: `translate(${cursor.x}px, ${cursor.y}px)`,
                    transition: `transform ${scene?.cursorMs ?? 850}ms cubic-bezier(.45,0,.2,1)`,
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" className="text-burgundy drop-shadow">
                    <path d="M3 2l7.5 19 2.6-7.9L21 10.5 3 2z" fill="currentColor" stroke="white" strokeWidth="1.5" />
                  </svg>
                  <span className="label ml-4 inline-block -translate-y-1 rounded-full rounded-tl-none bg-burgundy px-2.5 py-1 text-[10px] text-paper">
                    Faith
                  </span>
                </div>
              )}

              {/* The visitor's cursor tag */}
              <YouTag canvasRef={canvasRef} />
            </div>
          </div>

          <PropertiesPanel
            layer={activeLayer}
            rect={selected}
            fill={activeLayer === 'digital' ? fill : activeLayer === 'Curve' || activeLayer === 'Ellipse' ? PINK : '#171316'}
          />
        </div>
      </div>
    </section>
  )
}

// Follows the visitor's mouse inside the canvas without re-rendering the hero
function YouTag({ canvasRef }: { canvasRef: RefObject<HTMLDivElement | null> }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const tag = ref.current
    if (!canvas || !tag || !hasFinePointer()) return
    let frame = 0
    const onMove = (e: globalThis.PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const c = canvas.getBoundingClientRect()
        tag.style.transform = `translate(${e.clientX - c.left + 14}px, ${e.clientY - c.top + 18}px)`
        tag.style.opacity = '1'
      })
    }
    const onLeave = () => {
      cancelAnimationFrame(frame)
      tag.style.opacity = '0'
    }
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
    }
  }, [canvasRef])

  return (
    <span
      ref={ref}
      className="label absolute top-0 left-0 rounded-full rounded-tl-none bg-pink px-2.5 py-1 text-[10px] text-ink opacity-0 transition-opacity duration-200"
    >
      You
    </span>
  )
}

function computeGeometry(r: Record<Target, Rect>, width: number) {
  const narrow = width < 700
  let start, end, c1, c2
  if (narrow) {
    // A wavy underline under "Experiences."
    const y = r.experiences.y + r.experiences.h + 10
    start = { x: r.experiences.x, y }
    end = { x: r.experiences.x + r.experiences.w, y: y - 6 }
    c1 = { x: start.x + r.experiences.w * 0.35, y: y + 28 }
    c2 = { x: start.x + r.experiences.w * 0.65, y: y - 30 }
  } else {
    // A swoosh in the empty space beside "digital"
    start = { x: r.digital.x + r.digital.w + 30, y: r.digital.y + r.digital.h * 0.78 }
    end = { x: Math.min(start.x + 280, width - 40), y: r.title.y + r.title.h * 0.45 }
    c1 = { x: start.x + 40, y: start.y - r.digital.h * 1.1 }
    c2 = { x: end.x - 150, y: end.y + r.title.h * 1.4 }
  }
  const d = `M${start.x} ${start.y} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${end.x} ${end.y}`

  const size = r.title.h * 1.15
  const cx = r.title.x + r.title.w - size * 0.25
  const cy = r.title.y + r.title.h * 0.5
  const box = { x: cx - size / 2, y: cy - size / 2, w: size, h: size }

  return {
    curve: { d, start, end, c1, c2 },
    shape: { box, from: { x: box.x, y: box.y }, to: { x: box.x + box.w, y: box.y + box.h } },
  }
}

function Selection({ rect }: { rect: Rect }) {
  const pad = 6
  const box = { x: rect.x - pad, y: rect.y - pad, w: rect.w + pad * 2, h: rect.h + pad * 2 }
  const handles = [
    [0, 0], [0.5, 0], [1, 0], [0, 0.5], [1, 0.5], [0, 1], [0.5, 1], [1, 1],
  ]
  return (
    <div
      className="absolute border-[1.5px] border-pink transition-all duration-500 ease-[cubic-bezier(.45,0,.2,1)]"
      style={{ left: box.x, top: box.y, width: box.w, height: box.h }}
    >
      {handles.map(([fx, fy]) => (
        <span
          key={`${fx}-${fy}`}
          className="absolute size-2 -translate-x-1/2 -translate-y-1/2 border-[1.5px] border-pink bg-white"
          style={{ left: `${fx * 100}%`, top: `${fy * 100}%` }}
        />
      ))}
      <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 rounded bg-pink px-1.5 py-0.5 font-mono text-[10px] whitespace-nowrap text-ink">
        {Math.round(rect.w)} × {Math.round(rect.h)}
      </span>
    </div>
  )
}

const toolIcons: Record<Tool, ReactNode> = {
  move: <path d="M5 3l12 6-5 2-2 5z" />,
  frame: <path d="M7 3v18M17 3v18M3 7h18M3 17h18" />,
  pen: <path d="M12 19l7-7 2 2-7 7zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18zM2 2l7.6 7.6" />,
  text: <path d="M5 5h14M12 5v14" />,
  ellipse: <circle cx="12" cy="12" r="8" />,
  hand: <path d="M7 11V6a1.5 1.5 0 013 0v5V4.5a1.5 1.5 0 013 0V11V6a1.5 1.5 0 013 0v8a6 6 0 01-6 6h-1a6 6 0 01-5-3l-2-3.5a1.5 1.5 0 012.5-1.5L7 14" />,
}

function Toolbar({ active }: { active: Tool }) {
  return (
    <div className="flex h-12 items-center justify-between border-b border-line bg-white/80 px-3 sm:px-4" aria-hidden="true">
      <div className="flex items-center gap-3">
        <span className="grid size-7 place-items-center rounded-md bg-ink font-serif text-base text-pink italic">fo</span>
        <span className="hidden text-sm sm:inline">
          <span className="text-grey">Faith Ouma /</span> Portfolio 2026
        </span>
      </div>
      <div className="flex items-center gap-1">
        {(Object.keys(toolIcons) as Tool[]).map((tool) => (
          <span
            key={tool}
            className={`grid size-8 place-items-center rounded-md transition-colors duration-300 ${
              active === tool ? 'bg-pink text-ink' : 'text-grey'
            }`}
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
              {toolIcons[tool]}
            </svg>
          </span>
        ))}
      </div>
      <div className="hidden items-center gap-3 md:flex">
        <span className="font-mono text-[11px] text-grey">100%</span>
        <span className="grid size-7 place-items-center rounded-full bg-burgundy font-mono text-[11px] text-paper">F</span>
      </div>
    </div>
  )
}

function LayersPanel({ active }: { active: string | null }) {
  return (
    <aside className="hidden border-r border-line bg-white/80 p-3 lg:block" aria-hidden="true">
      <p className="label px-2 py-2 text-[10px] text-grey">Layers</p>
      <ul className="space-y-0.5">
        {layers.map((layer) => (
          <li
            key={layer.name}
            className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[13px] transition-colors duration-300 ${
              active === layer.name ? 'bg-blush text-ink' : 'text-grey'
            }`}
            style={{ paddingLeft: 8 + layer.depth * 14 }}
          >
            <span className="w-3 text-center font-mono text-[11px]">{layer.icon}</span>
            {layer.name}
          </li>
        ))}
      </ul>
      <p className="label mt-8 px-2 text-[10px] text-grey">Pages</p>
      <ul className="mt-1 space-y-0.5 text-[13px] text-grey">
        {['Home', 'Case studies', 'About'].map((page, i) => (
          <li key={page} className={`rounded-md px-2 py-1.5 ${i === 0 ? 'text-ink' : ''}`}>
            {page}
          </li>
        ))}
      </ul>
    </aside>
  )
}

function PropertiesPanel({ layer, rect, fill }: { layer: string | null; rect: Rect | null; fill: string }) {
  const rows = [
    ['X', rect ? Math.round(rect.x) : '—'],
    ['Y', rect ? Math.round(rect.y) : '—'],
    ['W', rect ? Math.round(rect.w) : '—'],
    ['H', rect ? Math.round(rect.h) : '—'],
  ]
  return (
    <aside className="hidden border-l border-line bg-white/80 p-4 xl:block" aria-hidden="true">
      <p className="label text-[10px] text-grey">Design</p>
      <p className="mt-3 truncate text-sm font-medium transition-all">{layer ?? 'Nothing selected'}</p>

      <div className="mt-5 grid grid-cols-2 gap-2">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-center gap-2 rounded-md bg-paper px-2 py-1.5 font-mono text-[11px]">
            <span className="text-grey">{label}</span>
            <span className="transition-all">{value}</span>
          </div>
        ))}
      </div>

      <p className="label mt-6 text-[10px] text-grey">Fill</p>
      <div className="mt-2 flex items-center gap-2 rounded-md bg-paper px-2 py-1.5">
        <span className="size-4 rounded border border-black/10 transition-colors duration-500" style={{ backgroundColor: fill }} />
        <span className="font-mono text-[11px] uppercase">{fill}</span>
      </div>

      <p className="label mt-6 text-[10px] text-grey">Typography</p>
      <div className="mt-2 space-y-1.5 rounded-md bg-paper px-2 py-2 font-mono text-[11px]">
        <p>Instrument Serif</p>
        <p className="text-grey">Regular · Uppercase</p>
      </div>

      <p className="label mt-6 text-[10px] text-grey">Prototype</p>
      <p className="mt-2 rounded-md bg-paper px-2 py-1.5 font-mono text-[11px]">On click → Case studies</p>
    </aside>
  )
}
