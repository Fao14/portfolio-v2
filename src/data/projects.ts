export type ProjectSummary = {
  slug: string
  name: string
  category: string
  role: string
  year: string
  status: string
  // One line about the problem the project solves
  problem: string
  image: string
  // Section screenshots, top to bottom, played as a scrolling preview in Selected Work
  pages: string[]
  // Optional real screen recording, e.g. '/videos/pedni-honey.mp4' (put the file in public/videos)
  video?: string
  // Colours used when the project fills the screen in Selected Work
  tint: string
  textColor: string
  accent: string
  // Set to true once the case study page is built
  hasCaseStudy: boolean
}

// Selected Work on the home page, in display order.
// Spotit is added here once its details are confirmed.
export const projects: ProjectSummary[] = [
  {
    slug: 'pedni-honey',
    name: 'Pedni Honey',
    category: 'UI/UX Design · Front-end · E-commerce',
    role: 'UI/UX Designer & Developer',
    year: '2026',
    status: 'Completed',
    problem:
      'Orders were getting lost between WhatsApp, Facebook and phone calls. I designed one place to shop, pay with M-Pesa and manage orders.',
    image: '/images/pedni-hero.jpg',
    pages: ['/images/pedni-hero.jpg', '/images/pedni-shop.jpg', '/images/pedni-services.jpg', '/images/pedni-why.jpg'],
    tint: '#F4B41A',
    textColor: '#171316',
    accent: '#57152F',
    hasCaseStudy: true,
  },
  {
    slug: 'gma',
    name: 'GMA Sports & Business',
    category: 'UI/UX Design · Front-end',
    role: 'UI/UX Designer & Front-end Developer',
    year: '2026',
    status: 'Live',
    problem:
      'A sports and business advisory needed a clear, credible home for its services, so visitors could understand what it does and get in touch.',
    image: '/images/gma-hero.jpg',
    pages: ['/images/gma-hero.jpg', '/images/gma-who-we-are.jpg', '/images/gma-services.jpg', '/images/gma-why.jpg'],
    tint: '#14223D',
    textColor: '#FFF9F7',
    accent: '#E9C46A',
    hasCaseStudy: true,
  },
  {
    slug: 'afritech',
    name: 'Afritech Sports',
    category: 'UI/UX Design · Front-end',
    role: 'UI/UX Designer & Front-end Developer',
    year: '2025',
    status: 'Completed',
    problem:
      'An organisation working across sport, technology and innovation needed its mission and initiatives told clearly to very different audiences.',
    image: '/images/afritech-hero.jpg',
    pages: ['/images/afritech-hero.jpg', '/images/afritech-solutions.jpg', '/images/afritech-devices.jpg', '/images/afritech-contact.jpg'],
    tint: '#121212',
    textColor: '#FFF9F7',
    accent: '#C8F135',
    hasCaseStudy: true,
  },
  {
    slug: 'fayreds',
    name: 'Fayreds Travel',
    category: 'UI/UX Design · Front-end · Travel',
    role: 'UI/UX Designer & Developer',
    year: '2026',
    status: 'Completed',
    problem:
      'A travel creator’s trip requests and brand deals were scattered across DMs, WhatsApp and email. I brought them into one booking flow.',
    image: '/images/fayreds-hero.jpg',
    pages: ['/images/fayreds-hero.jpg', '/images/fayreds-services.jpg', '/images/fayreds-work.jpg', '/images/fayreds-awards.jpg'],
    tint: '#1B6D9C',
    textColor: '#FFF9F7',
    accent: '#FFE58A',
    hasCaseStudy: true,
  },
]
