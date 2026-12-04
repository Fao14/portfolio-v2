import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto w-full max-w-[1400px] px-5 pt-16 pb-8 sm:px-8 lg:px-12">
        <p className="font-serif text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.95] tracking-tight">
          Designed with <em className="text-pink">intention.</em>
          <br />
          Built with curiosity.
        </p>
        <div className="mt-16 flex flex-col gap-4 border-t border-paper/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="label text-paper/60">© {new Date().getFullYear()} {profile.name}</p>
          <div className="flex gap-6">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="label link-underline text-paper/80">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="label link-underline text-paper/80">
              GitHub
            </a>
            {profile.behance && (
              <a href={profile.behance} target="_blank" rel="noreferrer" className="label link-underline text-paper/80">
                Behance
              </a>
            )}
            <a href="#top" className="label link-underline text-paper/80">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
