import { gma } from './gma'
import { pedniHoney } from './pedni-honey'
import type { CaseStudy } from './types'

export const caseStudies: CaseStudy[] = [pedniHoney, gma]

export const findCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug)
