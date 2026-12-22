import { afritech } from './afritech'
import { fayreds } from './fayreds'
import { gma } from './gma'
import { pedniHoney } from './pedni-honey'
import type { CaseStudy } from './types'

export const caseStudies: CaseStudy[] = [pedniHoney, gma, afritech, fayreds]

export const findCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug)
