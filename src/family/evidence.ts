import { evidenceData } from '../data/evidence'
import { getPerson, rootId } from '../data/people'
import type { PersonId, Relation, Status } from '../data/types'
import { localize } from '../i18n'
import { family } from './tree'

const order: Status[] = ['ok', 'doc', 'fam', 'maybe', 'hyp', 'open']
type Known = Status | undefined
const worst = (...statuses: Known[]): Known =>
  statuses.reduce((a, b) => (order.indexOf(b!) > order.indexOf(a!) ? b : a), undefined)

const line = family.lineOf(rootId)
const siblingEvidence = (a: PersonId, b: PersonId) =>
  evidenceData.find((e) => 'siblings' in e && e.siblings.includes(a) && e.siblings.includes(b))?.status

/** How well it is known that one person is the parent of another. */
export function linkStatus(parent: PersonId, child: PersonId): Known {
  const direct = evidenceData.find((e) => 'parents' in e && e.child === child && e.parents.includes(parent))
  if (direct) return direct.status
  // known only as a brother or sister of an ancestor: then the parents are as sure as both links
  const ancestor = family.siblingsOf(child).find((s) => line.has(s) && siblingEvidence(child, s))
  return ancestor && worst(siblingEvidence(child, ancestor), linkStatus(parent, ancestor))
}

/** How well it is known that two people are brothers or sisters, whatever is known about their parents. */
export function siblingStatus(a: PersonId, b: PersonId): Known {
  const direct = siblingEvidence(a, b)
  if (direct) return direct
  const between = family.siblingsOf(a).find((s) => siblingEvidence(a, s) && siblingEvidence(b, s))
  if (between) return worst(siblingEvidence(a, between), siblingEvidence(b, between))
  const parent = family.parentsOf(a).find((p) => family.parentsOf(b).includes(p))
  return parent && worst(linkStatus(parent, a), linkStatus(parent, b))
}

/** How reliably a person is linked to the tree. Nothing for the root and links that need no proof. */
export function statusOf(id: PersonId): Known {
  if (id === rootId) return undefined
  const child = family.childrenOf(id).find((c) => line.has(c))
  if (line.has(id)) return child && linkStatus(id, child)
  const ancestor = family.siblingsOf(id).find((s) => line.has(s))
  if (ancestor) return siblingStatus(id, ancestor)
  return family
    .parentsOf(id)
    .map((p) => linkStatus(p, id))
    .find(Boolean)
}

const shortName = (id: PersonId) => getPerson(id).short ?? getPerson(id).name.split(' ')[0]
const and = localize({ ru: ' и ', en: ' and ' })
const spouses = localize({ ru: 'муж и жена', en: 'husband and wife' })

/** The reason given for a parent and child, if it is written down. */
export function reasonFor(parent: PersonId, child: PersonId): string | undefined {
  const found = evidenceData.find((e) => 'parents' in e && e.child === child && e.parents.includes(parent))
  return found && localize(found.reason)
}

/** The table of evidence. */
export const relations: Relation[] = evidenceData.map((e) => {
  const title =
    'parents' in e
      ? `${e.parents.map(shortName).join(and)} → ${shortName(e.child)}`
      : 'siblings' in e
        ? e.siblings.map(shortName).join(' ↔ ')
        : 'couple' in e
          ? `${e.couple.map(shortName).join(' ↔ ')}, ${spouses}`
          : localize(e.title)
  return { title, reason: localize(e.reason), status: e.status, sources: e.sources }
})
