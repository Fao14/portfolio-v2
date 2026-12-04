import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react'

// A small router so the site doesn't need an extra dependency.
// vercel.json sends every URL to index.html, so deep links work.

type RouterValue = {
  path: string
  navigate: (to: string) => void
}

const RouterContext = createContext<RouterValue>({ path: '/', navigate: () => {} })

function scrollToHash(hash: string) {
  const el = document.getElementById(hash)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  // After a page change, jump to the hash if there is one, otherwise straight to the top.
  // useLayoutEffect + 'instant' means the new page opens at the top, without gliding past its content.
  useLayoutEffect(() => {
    const hash = window.location.hash.slice(1)
    if (hash) requestAnimationFrame(() => scrollToHash(hash))
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [path])

  const navigate = (to: string) => {
    const [pathname, hash] = to.split('#')
    const target = pathname || window.location.pathname

    if (target === window.location.pathname) {
      if (hash) {
        window.history.pushState({}, '', `${target}#${hash}`)
        scrollToHash(hash)
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }

    window.history.pushState({}, '', to)
    setPath(target)
  }

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>
}

export const useRouter = () => useContext(RouterContext)

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter()

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    navigate(to)
  }

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
