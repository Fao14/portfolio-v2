import CursorLabel from './components/CursorLabel'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import { findCaseStudy } from './data/case-studies'
import { useParallax, useScrollReveal } from './lib/hooks'
import { RouterProvider, useRouter } from './lib/router'
import CaseStudyPage from './pages/CaseStudyPage'
import StadiumCaseStudy from './pages/StadiumCaseStudy'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

function Page() {
  const { path } = useRouter()
  const cleanPath = path.replace(/\/+$/, '') || '/'

  useScrollReveal(cleanPath)
  useParallax(cleanPath)

  if (cleanPath === '/') return <Home />

  const match = cleanPath.match(/^\/work\/([\w-]+)$/)
  const study = match ? findCaseStudy(match[1]) : undefined
  if (study?.layout === 'stadium') return <StadiumCaseStudy key={study.slug} study={study} />
  if (study) return <CaseStudyPage key={study.slug} study={study} />

  return <NotFound />
}

export default function App() {
  return (
    <RouterProvider>
      <div id="top" />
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
    </RouterProvider>
  )
}
