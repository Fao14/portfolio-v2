import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { useActiveSection, useScrolled } from '../lib/hooks'
import { isHomePath } from '../lib/entry-links'
import { Link, useRouter } from '../lib/router'

const links = [
  { id: 'work', label: 'Work' },
  { id: 'approach', label: 'Approach' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const { path } = useRouter()
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled()
  const onHome = isHomePath(path)
  const active = useActiveSection(onHome ? links.map((l) => l.id) : [])
  const solid = scrolled || !onHome

  useEffect(() => setOpen(false), [path])

  // Stop the page scrolling behind the open menu, and close it with Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid && !open ? 'border-b border-line bg-paper/85 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav
        className={`mx-auto flex w-full max-w-[1400px] items-center justify-between px-5 transition-all duration-500 sm:px-8 lg:px-12 ${
          solid ? 'h-16' : 'h-20'
        }`}
        aria-label="Main"
      >
        <Link
          to="/"
          className={`relative z-10 font-serif text-2xl tracking-tight transition-colors ${open ? 'text-paper' : ''}`}
        >
          Faith <em className="text-pink">Ouma</em>
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          <ul className="flex items-center gap-8">
            {links.map((link) => {
              const isActive = onHome && active === link.id
              return (
                <li key={link.id}>
                  <Link
                    to={`/#${link.id}`}
                    className="label group relative inline-block py-2 text-ink"
                    aria-current={isActive ? 'true' : undefined}
                  >
                    {link.label}
                    <span
                      className={`absolute -bottom-0.5 left-0 h-px bg-pink transition-all duration-500 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>

        <button
          type="button"
          className={`label relative z-10 flex h-11 items-center gap-2 md:hidden ${open ? 'text-paper' : ''}`}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? 'Close' : 'Menu'}
          <span className="relative block h-2.5 w-5" aria-hidden="true">
            <span
              className={`absolute left-0 h-px w-5 bg-current transition-transform duration-300 ${
                open ? 'top-1/2 rotate-45' : 'top-0'
              }`}
            />
            <span
              className={`absolute left-0 h-px w-5 bg-current transition-transform duration-300 ${
                open ? 'top-1/2 -rotate-45' : 'bottom-0'
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 flex flex-col justify-between bg-burgundy px-5 pt-28 pb-10 text-paper transition-[clip-path] duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] sm:px-8 md:hidden ${
          open ? '[clip-path:inset(0_0_0_0)]' : 'pointer-events-none [clip-path:inset(0_0_100%_0)]'
        }`}
        aria-hidden={!open}
      >
        <ul className="space-y-1">
          {links.map((link, i) => (
            <li key={link.id} className="overflow-hidden">
              <Link
                to={`/#${link.id}`}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                className={`flex items-baseline gap-4 font-serif text-6xl transition-transform duration-700 ${
                  open ? 'translate-y-0' : 'translate-y-full'
                }`}
                style={{ transitionDelay: open ? `${200 + i * 70}ms` : '0ms' }}
              >
                <span className="label text-pink">0{i + 1}</span>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="space-y-2">
          <p className="label text-paper/60">Get in touch</p>
          <a href={`mailto:${profile.email}`} tabIndex={open ? 0 : -1} className="font-serif text-2xl break-all">
            {profile.email}
          </a>
        </div>
      </div>
    </header>
  )
}
