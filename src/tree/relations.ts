import { ClaimKind } from 'family-engine'
import { localize } from '../i18n'
import { personLink } from '../lib/personLinks'
import type { EvidenceData, Person, Relation } from './types'

const and = localize({ ru: ' и ', en: ' and ' })
const spouses = localize({ ru: 'муж и жена', en: 'husband and wife' })

/** The table of evidence. */
export function relationsOf(evidence: EvidenceData[], people: Record<string, Person>): Relation[] {
  const shortName = (id: string) => personLink(id, people[id].short ?? people[id].name.split(' ')[0])
  const titleOf = (e: EvidenceData): string => {
    if (e.kind === ClaimKind.Parents) return `${e.parents.map(shortName).join(and)} → ${shortName(e.child)}`
    if (e.kind === ClaimKind.Siblings) return e.siblings.map(shortName).join(' ↔ ')
    if (e.kind === ClaimKind.Couple) return `${e.couple.map(shortName).join(' ↔ ')}, ${spouses}`
    return localize(e.title)
  }
  return evidence.map((e) => ({
    title: titleOf(e),
    reason: localize(e.reason),
    status: e.status,
    sources: e.sources,
  }))
}
