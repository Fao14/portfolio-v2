import { usePageMeta } from '../lib/hooks'
import { Link } from '../lib/router'

export default function NotFound() {
  usePageMeta('Page not found | Faith Ouma', 'This page does not exist.')

  return (
    <section className="mx-auto flex min-h-svh w-full max-w-[1400px] flex-col justify-center px-5 sm:px-8 lg:px-12">
      <p className="label text-pink">404</p>
      <h1 className="mt-4 font-serif text-[clamp(3.5rem,10vw,9rem)] leading-[0.9] tracking-tight">
        This page <em className="text-pink">wandered off.</em>
      </h1>
      <Link to="/" className="label link-underline mt-10 self-start">
        Back to the home page
      </Link>
    </section>
  )
}
