import { useEffect } from 'react'

type GalleryLightboxProps = {
  title: string
  subtitle?: string
  images: string[]
  onClose: () => void
}

// Shows a design's screens one under another in a full-screen pop-up.
// Closes with the button, a click outside or Escape.
export default function GalleryLightbox({ title, subtitle, images, onClose }: GalleryLightboxProps) {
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
      className="gallery-in fixed inset-0 z-[80] flex justify-center bg-ink/85 p-3 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        className="flex max-h-full w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-paper shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line p-5">
          <div>
            <p className="font-serif text-2xl leading-tight">{title}</p>
            {subtitle && <p className="mt-1 text-sm text-grey">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            className="label shrink-0 rounded-full bg-ink px-4 py-2 text-paper hover:bg-pink hover:text-ink"
          >
            Close
          </button>
        </div>
        <div className="overflow-y-auto">
          {images.map((src, i) => (
            <img key={src} src={src} alt={`${title}, screen ${i + 1}`} loading={i < 2 ? 'eager' : 'lazy'} className="block w-full" />
          ))}
        </div>
      </div>
    </div>
  )
}
