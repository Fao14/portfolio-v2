import { Analytics as VercelAnalytics } from '@vercel/analytics/react'
import CursorLabel from './components/CursorLabel'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import { findCaseStudy } from './data/case-studies'
import { isHomePath } from './lib/entry-links'
import { isIgnored } from './lib/ignore-me'
import { useParallax, useScrollReveal } from './lib/hooks'
import { RouterProvider, useRouter } from './lib/router'
import CaseStudyPage from './pages/CaseStudyPage'
import StadiumCaseStudy from './pages/StadiumCaseStudy'
import JourneyCaseStudy from './pages/JourneyCaseStudy'
import Analytics from './pages/Analytics'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

function Page() {
  const { path } = useRouter()
  const cleanPath = path.replace(/\/+$/, '') || '/'

  useScrollReveal(cleanPath)
  useParallax(cleanPath)

  // Personal links like /hi/samuel and platform links like /tiktok show the normal home
  // page. The address shows up in Vercel Analytics, so the dashboard can tell them apart.
  if (isHomePath(cleanPath)) return <Home />

  const match = cleanPath.match(/^\/work\/([\w-]+)$/)
  const study = match ? findCaseStudy(match[1]) : undefined
  if (study?.layout === 'stadium') return <StadiumCaseStudy key={study.slug} study={study} />
  if (study?.layout === 'journey') return <JourneyCaseStudy key={study.slug} study={study} />
  if (study) return <CaseStudyPage key={study.slug} study={study} />

  return <NotFound />
}

// Your private dashboard gets the whole screen, without the site's navigation
function Shell() {
  const { path } = useRouter()
  if (path.replace(/\/+$/, '') === '/analytics') return <Analytics />
  return (
    <>
      <a
        href="#main"
        className="label sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Page />
      </main>
      <Footer />
      <CursorLabel />
    </>
  )
}

export default function App() {
  return (
    <RouterProvider>
      <div id="top" />
      <Shell />
      {/* Vercel Web Analytics: counts visits on the live site (not in npm run dev).
          Your own visits to /analytics are left out. */}
      <VercelAnalytics
        beforeSend={(event) => (isIgnored() || new URL(event.url).pathname.startsWith('/analytics') ? null : event)}
      />
    </RouterProvider>
  )
}
