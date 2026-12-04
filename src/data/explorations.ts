// Personal design explorations. `screens` open in a gallery when the card is clicked.
export type Exploration = {
  title: string
  description: string
  tags: string[]
  cover: string
  screens: string[]
  // Background colour behind the cover
  tint: string
  featured?: boolean
}

export const explorations: Exploration[] = [
  {
    title: 'Mchezaji',
    description:
      'A self-initiated concept: a platform where young athletes in local leagues track their growth and scouts can find them.',
    tags: ['Web platform', 'Figma', '10 sections'],
    cover: '/images/mchezaji.jpg',
    screens: [
      '/images/mchezaji-design-01-hero.jpg',
      '/images/mchezaji-design-02-sports.jpg',
      '/images/mchezaji-design-03-level-up.jpg',
      '/images/mchezaji-design-04-built-for-everyone.jpg',
      '/images/mchezaji-design-05-analytics.jpg',
      '/images/mchezaji-design-06-learn.jpg',
      '/images/mchezaji-design-07-scouting.jpg',
      '/images/mchezaji-design-08-team.jpg',
      '/images/mchezaji-design-09-community.jpg',
      '/images/mchezaji-design-10-footer.jpg',
    ],
    tint: '#1d5fd6',
    featured: true,
  },
  {
    title: 'Onboarding & Profile App',
    description: 'A mobile app flow from onboarding to login to a user profile, with bold editorial typography.',
    tags: ['Mobile app', 'Figma'],
    cover: '/images/onboarding-app.jpg',
    screens: ['/images/onboarding-app.jpg'],
    tint: '#22c54a',
  },
  {
    title: 'Sign-up & Login Flow',
    description: 'A mobile sign-in flow: email-first entry, social sign-in, account creation and returning-user login.',
    tags: ['Mobile app', 'Figma'],
    cover: '/images/signup-flow.jpg',
    screens: ['/images/signup-flow.jpg'],
    tint: '#f6b8b8',
  },
  {
    title: 'Pedni Honey: First Exploration',
    description: 'My early Figma design for the Pedni Honey store: hero, about, products, values and contact.',
    tags: ['Website', 'Figma', '5 sections'],
    cover: '/images/pedni-figma.jpg',
    screens: [
      '/images/pedni-design-1-hero.jpg',
      '/images/pedni-design-2-about.jpg',
      '/images/pedni-design-3-products.jpg',
      '/images/pedni-design-4-values.jpg',
      '/images/pedni-design-5-contact.jpg',
    ],
    tint: '#f4b41a',
  },
]
