import { pedniHoney } from './pedni-honey'
import type { CaseStudy } from './types'

export const caseStudies: CaseStudy[] = [pedniHoney]

export const findCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug)
