// 'built' = implemented, 'in-progress' = still being developed,
// 'confirm' = shows a [CONFIRM] label until you check it and change the status
export type FeatureStatus = 'built' | 'in-progress' | 'confirm'

// 'confirmed' = came from the client or real use, 'assumption' = a design assumption
export type Evidence = 'confirmed' | 'assumption'

export type Image = { src: string; alt: string; caption?: string }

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
  theme: { accent: string; soft: string; dark: string }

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
    painPoints: { title: string; text: string }[]
    whyItMatters: string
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
      // A simple diagram: rows of boxes joined by arrows
      flow?: string[]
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
    improve: string
  }

  next?: { name: string; slug: string; available: boolean }
}
