// 'built' = implemented, 'in-progress' = still being developed,
// 'confirm' = shows a [CONFIRM] label until you check it and change the status
export type FeatureStatus = 'built' | 'in-progress' | 'confirm'

// 'confirmed' = came from the client or real use, 'assumption' = a design assumption
export type Evidence = 'confirmed' | 'assumption'

// wide: a long, thin screenshot that spans the full width instead of a grid tile
export type Image = { src: string; alt: string; caption?: string; wide?: boolean }

// An empty space for a screen you still need to add
export type Placeholder = { placeholder: string }

export type CaseStudy = {
  slug: string
  name: string
  number: string
  category: string
  headline: string
  intro: string
  liveUrl?: string
  heroImage: Image
  // Optional: screenshots, top to bottom, played as a moving preview in the hero instead of the still image
  previewPages?: string[]
  // accentText: a darker shade of the accent for small text on light backgrounds
  // heroDark: show the hero screenshot on the dark colour with an accent glow, instead of on the accent
  theme: { accent: string; soft: string; dark: string; accentText?: string; heroDark?: boolean }
  // Optional page design: 'stadium' = the sporty layout, 'journey' = the travel and creator layout
  // (otherwise the standard case study layout)
  layout?: 'stadium' | 'journey'
  // Journey layout only: the boarding pass route, from the problem to the result
  route?: { from: string; fromNote: string; to: string; toNote: string }
  // Journey layout only: messages shown arriving on the phone in the hero
  feed?: string[]
  // Optional: phone screenshots, top to bottom, scrolled on a phone in the final design section
  phonePages?: string[]

  overview: {
    facts: { label: string; value: string }[]
    background: string
    audience: string
    objectives: string[]
  }

  challenge: {
    statement: string
    context: string
    evidence: Evidence
    // app: optional, the journey layout shows the pain point as a notification from this app
    painPoints: { title: string; text: string; app?: 'tiktok' | 'whatsapp' | 'email' | 'instagram' }[]
    whyItMatters: string
    // Optional animated picture beside the statement: 'channels' = messages lost across WhatsApp, Facebook and calls
    visual?: 'channels'
  }

  users: {
    name: string
    who: string
    needs: { text: string; evidence: Evidence }[]
    goals: { text: string; evidence: Evidence }[]
    challenges: { text: string; evidence: Evidence }[]
  }[]

  stories: {
    user: string
    items: { story: string; answer: string; feature: string; status: FeatureStatus }[]
  }[]

  solution: {
    intro: string
    steps: {
      title: string
      text: string
      images?: Image[]
      // Phones that play the site: 'scroll' scrolls down the page, 'slides' taps through screens
      phones?: { pages: string[]; mode?: 'scroll' | 'slides'; caption: string; alt: string }[]
      // A simple diagram: rows of boxes joined by arrows
      flow?: string[]
      // Title above the flow, and the line shown when it reaches the last step
      flowTitle?: string
      flowDone?: string
      sitemap?: { page: string; children?: string[]; confirm?: boolean }[]
      palette?: { name: string; hex: string }[]
    }[]
  }

  outcome: {
    summary: string
    features: { name: string; status: FeatureStatus }[]
    stack: string[]
    note: string
  }

  showcase: (Image | Placeholder)[]

  reflection: {
    learned: string
    // Optional: leave out to show only what you learned
    improve?: string
  }

  next?: { name: string; slug: string; available: boolean }
}
