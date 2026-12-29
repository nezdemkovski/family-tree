import { evidenceData } from '../data/evidence'
import { getPerson } from '../data/people'
import type { EvidenceData, PersonId, Relation } from '../data/types'
import { localize } from '../i18n'

const shortName = (id: PersonId) => getPerson(id).short ?? getPerson(id).name.split(' ')[0]
const and = localize({ ru: ' и ', en: ' and ' })
const spouses = localize({ ru: 'муж и жена', en: 'husband and wife' })

function titleOf(e: EvidenceData): string {
  if ('parents' in e) return `${e.parents.map(shortName).join(and)} → ${shortName(e.child)}`
  if ('siblings' in e) return e.siblings.map(shortName).join(' ↔ ')
  if ('couple' in e) return `${e.couple.map(shortName).join(' ↔ ')}, ${spouses}`
  return localize(e.title)
}

/** The table of evidence. */
export const relations: Relation[] = evidenceData.map((e) => ({
  title: titleOf(e),
  reason: localize(e.reason),
  status: e.status,
  sources: e.sources,
}))
