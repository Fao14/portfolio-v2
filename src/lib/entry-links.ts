// Extra addresses that show the normal home page. Vercel Analytics records the address,
// so the /analytics dashboard can tell where a visitor came from.

// Short links for your posts, e.g. faithouma.vercel.app/tiktok in your TikTok bio
export const platforms: Record<string, string> = {
  tiktok: 'TikTok',
  ig: 'Instagram',
  instagram: 'Instagram',
  li: 'LinkedIn',
  linkedin: 'LinkedIn',
  wa: 'WhatsApp',
  whatsapp: 'WhatsApp',
}

// The platform for an address like /tiktok, or undefined for any other address
export function platformFor(path: string) {
  const slug = path.replace(/^\/+|\/+$/g, '').toLowerCase()
  return platforms[slug]
}

// True for the home page, personal links like /hi/samuel and platform links like /tiktok
export function isHomePath(path: string) {
  const clean = path.replace(/\/+$/, '') || '/'
  return clean === '/' || /^\/hi\/[\w-]+$/.test(clean) || platformFor(clean) !== undefined
}
