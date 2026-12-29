import { ClaimKind } from 'family-engine'
import { evidenceData } from '../data/evidence'
import type { PersonId } from '../data/ids'
import { getPerson } from '../data/people'
import type { EvidenceData, Relation } from '../data/types'
import { localize } from '../i18n'

const shortName = (id: PersonId) => getPerson(id).short ?? getPerson(id).name.split(' ')[0]
const and = localize({ ru: ' и ', en: ' and ' })
const spouses = localize({ ru: 'муж и жена', en: 'husband and wife' })

function titleOf(e: EvidenceData): string {
  if (e.kind === ClaimKind.Parents) return `${e.parents.map(shortName).join(and)} → ${shortName(e.child)}`
  if (e.kind === ClaimKind.Siblings) return e.siblings.map(shortName).join(' ↔ ')
  if (e.kind === ClaimKind.Couple) return `${e.couple.map(shortName).join(' ↔ ')}, ${spouses}`
  return localize(e.title)
}

/** The table of evidence. */
export const relations: Relation[] = evidenceData.map((e) => ({
  title: titleOf(e),
  reason: localize(e.reason),
  status: e.status,
  sources: e.sources,
}))
