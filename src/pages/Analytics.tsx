import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { caseStudies } from '../data/case-studies'
import { platformFor } from '../lib/entry-links'
import { isIgnored, setIgnored } from '../lib/ignore-me'
import { Link } from '../lib/router'

// A private dashboard of who's visiting the portfolio. It's not linked anywhere,
// asks for a password, and the numbers come from /api/analytics on Vercel.

type Row = Record<string, string | number> & { pageviews: number; visitors: number }
type Report = {
  range: { since: string; until: string }
  daily: (Row & { timestamp: string })[]
  pages: Row[]
  referrers: Row[]
  countries: Row[]
  devices: Row[]
}

const STORAGE_KEY = 'analytics-password'

// The grouping value of a row, e.g. the page path or the country code
function label(row: Row) {
  const key = Object.keys(row).find((k) => !['pageviews', 'visitors', 'timestamp'].includes(k))
  return key ? String(row[key] ?? '') : ''
}

function pageName(path: string) {
  if (path === '/') return 'Home'
  const study = caseStudies.find((s) => path === `/work/${s.slug}`)
  if (study) return `${study.name} case study`
  return path
}

const countryNames = (() => {
  try {
    return new Intl.DisplayNames(['en'], { type: 'region' })
  } catch {
    return null
  }
})()

function countryName(code: string) {
  if (!code || code === 'Others') return code || 'Unknown'
  try {
    return countryNames?.of(code) ?? code
  } catch {
    return code
  }
}

function readSaved() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) ?? ''
  } catch {
    return ''
  }
}

export default function Analytics() {
  const [password, setPassword] = useState(readSaved)
  const [typed, setTyped] = useState('')
  const [days, setDays] = useState(30)
  const [report, setReport] = useState<Report | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [ignored, setIgnoredState] = useState(isIgnored)

  useEffect(() => {
    document.title = 'Analytics | Faith Ouma'
    // Keep this page out of search engines
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])

  const load = useCallback(async (pass: string, range: number) => {
    setLoading(true)
    setError('')
    try {
      const response = await fetch(`/api/analytics?days=${range}`, { headers: { 'x-analytics-password': pass } })
      const body = await response.json().catch(() => ({}))
      if (response.status === 401) {
        try {
          sessionStorage.removeItem(STORAGE_KEY)
        } catch {
          /* storage unavailable */
        }
        setPassword('')
        setError('That password is not right.')
        return
      }
      if (!response.ok) throw new Error(body.error || `Something went wrong (${response.status})`)
      setReport(body as Report)
      // The right password means this is Faith's device: stop counting its visits
      setIgnored(true)
      setIgnoredState(true)
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (password) load(password, days)
  }, [password, days, load])

  const signIn = (event: FormEvent) => {
    event.preventDefault()
    try {
      sessionStorage.setItem(STORAGE_KEY, typed)
    } catch {
      /* storage unavailable: stays signed in until the tab closes */
    }
    setPassword(typed)
  }

  const signOut = () => {
    try {
      sessionStorage.removeItem(STORAGE_KEY)
    } catch {
      /* storage unavailable */
    }
    setPassword('')
    setReport(null)
    setTyped('')
  }

  if (!password) {
    return (
      <section className="grid min-h-svh place-items-center bg-ink px-5 text-paper">
        <form onSubmit={signIn} className="w-full max-w-sm">
          <p className="label text-pink">Private</p>
          <h1 className="mt-3 font-serif text-5xl leading-none">
            Faith <em className="text-pink">Ouma</em> · Analytics
          </h1>
          <label htmlFor="analytics-password" className="label mt-10 block text-paper/60">
            Password
          </label>
          <input
            id="analytics-password"
            type="password"
            value={typed}
            onChange={(e: { target: { value: string } }) => setTyped(e.target.value)}
            autoComplete="current-password"
            autoFocus
            className="mt-3 w-full rounded-full border border-paper/20 bg-paper/5 px-5 py-3.5 outline-none focus:border-pink"
          />
          {error && <p className="mt-3 text-sm text-pink">{error}</p>}
          <button type="submit" disabled={!typed} className="label mt-6 w-full rounded-full bg-pink px-5 py-4 text-ink transition-opacity disabled:opacity-40">
            Open analytics
          </button>
          <Link to="/" className="label mt-8 block text-center text-paper/50 hover:text-paper">
            ← Back to the portfolio
          </Link>
        </form>
      </section>
    )
  }

  const totals = (report?.daily ?? []).reduce(
    (sum, d) => ({ visitors: sum.visitors + d.visitors, pageviews: sum.pageviews + d.pageviews }),
    { visitors: 0, pageviews: 0 },
  )
  const personal = (report?.pages ?? []).filter((row) => label(row).startsWith('/hi/'))
  // Visits through platform links like /tiktok, with /ig and /instagram added together
  const byPlatform = new Map<string, Row>()
  for (const row of report?.pages ?? []) {
    const platform = platformFor(label(row))
    if (!platform) continue
    const sum = byPlatform.get(platform) ?? { platform, visitors: 0, pageviews: 0 }
    sum.visitors += row.visitors
    sum.pageviews += row.pageviews
    byPlatform.set(platform, sum)
  }
  const platformRows = [...byPlatform.values()].sort((a, b) => b.visitors - a.visitors)
  const pages = (report?.pages ?? [])
    .filter((row) => !label(row).startsWith('/hi/') && !platformFor(label(row)))
    .slice(0, 8)
  const peak = Math.max(1, ...(report?.daily ?? []).map((d) => d.visitors))

  return (
    <div className="min-h-svh bg-paper md:grid md:grid-cols-[240px_1fr]">
      {/* Sidebar */}
      <aside className="flex items-center justify-between gap-4 bg-ink px-5 py-4 text-paper md:sticky md:top-0 md:h-svh md:flex-col md:items-stretch md:justify-start md:px-6 md:py-8">
        <p className="font-serif text-2xl leading-none">
          Faith <em className="text-pink">Ouma</em>
          <span className="label mt-2 hidden text-paper/50 md:block">Analytics</span>
        </p>
        <nav className="flex gap-2 md:mt-10 md:flex-col">
          <span className="label rounded-full bg-pink px-4 py-2.5 text-ink md:rounded-sm">Overview</span>
          <Link to="/" className="label rounded-full px-4 py-2.5 text-paper/70 hover:text-paper md:rounded-sm">
            ← Back to site
          </Link>
        </nav>
        <div className="hidden md:mt-auto md:block">
          <p className="text-xs leading-relaxed text-paper/60">
            {ignored ? 'Your visits on this device are not counted.' : 'Your visits on this device are counted.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setIgnored(!ignored)
              setIgnoredState(!ignored)
            }}
            className="label mt-2 text-paper/80 underline underline-offset-4 hover:text-paper"
          >
            {ignored ? 'Count me again' : 'Stop counting me'}
          </button>
        </div>
        <button type="button" onClick={signOut} className="label text-pink md:mt-8 md:text-left">
          Log out
        </button>
      </aside>

      <main className="px-5 py-10 sm:px-8 md:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="font-serif text-6xl leading-none">Analytics</h1>
            <p className="mt-3 text-grey">
              Who's visiting your portfolio{report ? `, ${report.range.since} to ${report.range.until}` : ''}.
            </p>
          </div>
          <div className="flex gap-2" role="group" aria-label="Date range">
            {[7, 30].map((range) => (
              <button
                key={range}
                type="button"
                onClick={() => setDays(range)}
                aria-pressed={days === range}
                className={`label rounded-full px-4 py-2.5 transition-colors ${days === range ? 'bg-ink text-paper' : 'border border-line hover:border-ink'}`}
              >
                {range} days
              </button>
            ))}
          </div>
        </div>

        {error && <p className="mt-8 rounded-sm border border-pink/40 bg-pink/10 px-5 py-4 text-sm">{error}</p>}
        {loading && !report && <p className="label mt-10 text-grey">Loading…</p>}

        {report && (
          <div className={`transition-opacity ${loading ? 'opacity-50' : ''}`}>
            {/* Stat cards */}
            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { name: 'Visitors', value: totals.visitors, note: `in the last ${days} days` },
                { name: 'Page views', value: totals.pageviews, note: 'pages opened' },
                {
                  name: 'Pages per visitor',
                  value: totals.visitors ? (totals.pageviews / totals.visitors).toFixed(1) : '0',
                  note: 'how far people explore',
                },
                { name: 'Personal links opened', value: personal.length, note: 'of your /hi/ links' },
              ].map((card) => (
                <div key={card.name} className="rounded-sm border border-line bg-white p-6">
                  <p className="label text-grey">{card.name}</p>
                  <p className="mt-3 font-serif text-5xl leading-none">{card.value}</p>
                  <p className="mt-2 text-sm text-grey">{card.note}</p>
                </div>
              ))}
            </div>

            {/* Daily visitors */}
            <section className="mt-6 rounded-sm border border-line bg-white p-6">
              <h2 className="label text-grey">Visitors per day</h2>
              {report.daily.length === 0 ? (
                <p className="mt-6 text-grey">No visits yet in this period.</p>
              ) : (
                <div className="mt-6 flex h-48 items-end gap-1">
                  {report.daily.map((d) => (
                    <div key={d.timestamp} className="group relative flex h-full flex-1 items-end">
                      <div
                        className="w-full rounded-t-sm bg-pink/80 transition-colors group-hover:bg-pink"
                        style={{ height: `${Math.max((d.visitors / peak) * 100, d.visitors ? 4 : 1)}%` }}
                      />
                      <span className="label pointer-events-none absolute -top-8 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-sm bg-ink px-2 py-1 text-[10px] text-paper group-hover:block">
                        {d.timestamp.slice(5, 10)} · {d.visitors}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <div className="mt-6 grid gap-6 xl:grid-cols-2">
              <Table
                title="Personal links"
                hint="People you sent a /hi/ link to who opened it."
                rows={personal}
                name={(row) => label(row).replace('/hi/', '')}
                empty="None opened yet. Share links like /hi/samuel."
                capitalize
              />
              <Table
                title="Visits by platform"
                hint="People who came through your post links, like /tiktok or /ig."
                rows={platformRows}
                name={(row) => String(row.platform)}
                empty="None yet. Put faithouma.vercel.app/tiktok in your TikTok bio."
              />
              <Table title="Top pages" rows={pages} name={(row) => pageName(label(row))} empty="No page views yet." />
              <Table title="Where they came from" rows={report.referrers} name={(row) => label(row) || 'Direct or unknown'} empty="No referrers yet." />
              <Table title="Countries" rows={report.countries} name={(row) => countryName(label(row))} empty="No countries yet." />
              <Table title="Devices" capitalize rows={report.devices} name={(row) => label(row) || 'Unknown'} empty="No devices yet." />
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

function Table({
  title,
  hint,
  rows,
  name,
  empty,
  capitalize = false,
}: {
  title: string
  capitalize?: boolean
  hint?: string
  rows: Row[]
  name: (row: Row) => string
  empty: string
}) {
  const max = Math.max(1, ...rows.map((r) => r.visitors))
  return (
    <section className="rounded-sm border border-line bg-white p-6">
      <h2 className="label text-grey">{title}</h2>
      {hint && <p className="mt-1 text-sm text-grey">{hint}</p>}
      {rows.length === 0 ? (
        <p className="mt-6 text-grey">{empty}</p>
      ) : (
        <table className="mt-4 w-full text-sm">
          <thead>
            <tr className="label text-left text-[10px] text-grey">
              <th className="py-2 font-normal">Name</th>
              <th className="py-2 text-right font-normal">Visitors</th>
              <th className="py-2 text-right font-normal">Views</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={label(row) || 'none'} className="border-t border-line">
                <td className="relative py-3 pr-4">
                  <span className="absolute inset-y-1.5 left-0 -z-0 rounded-sm bg-pink/10" style={{ width: `${(row.visitors / max) * 100}%` }} />
                  <span className={`relative pl-2 ${capitalize ? 'capitalize' : ''}`}>{name(row)}</span>
                </td>
                <td className="py-3 text-right tabular-nums">{row.visitors}</td>
                <td className="py-3 text-right tabular-nums text-grey">{row.pageviews}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  )
}
