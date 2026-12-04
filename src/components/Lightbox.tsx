import { useEffect } from 'react'

// Shows an image full-screen. Closes with the button, a click outside or Escape.
export default function Lightbox({ src, title, onClose }: { src: string; title: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm sm:p-10"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        autoFocus
        className="label absolute top-5 right-5 rounded-full bg-paper px-4 py-2 text-ink hover:bg-pink"
      >
        Close
      </button>
      <figure className="max-h-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <img src={src} alt={title} className="max-h-[80vh] w-auto rounded-lg shadow-2xl" />
        <figcaption className="label mt-4 text-center text-paper/80">{title}</figcaption>
      </figure>
    </div>
  )
}
