import { getPerson, rootId, unions } from '../data/people'
import type { PersonId, Status } from '../data/types'
import { localize } from '../i18n'
import { createGraph } from './graph'
import { createKinship, type Doubt } from './kinship'
import { layout } from './layout'

// Everything here is computed from `unions`: add a person there and they find their own place.

const doubts: Record<Status, Doubt> = { ok: 0, doc: 0, fam: 0, maybe: 1, hyp: 2, open: 2 }

export const family = createGraph<PersonId>(unions)

const line = family.lineOf(rootId)
/** The root and their ancestors, as opposed to brothers, sisters and their families. */
export const isDirect = (id: PersonId) => line.has(id)

const parents = family.mainUnion(rootId)?.parents ?? []
/** The root and their parents are shown larger. */
export const isClosest = (id: PersonId) => id === rootId || parents.includes(id)

const places = layout(family, rootId, (id) => (isClosest(id) ? 12 : 8))
/** Column in stitches and generation from the top. */
export const placeOf = (id: PersonId) => places.get(id)!

const kinship = createKinship<PersonId>(
  family,
  rootId,
  (id) => getPerson(id).sex,
  (id) => doubts[getPerson(id).status],
)

/** What one person is to another, with the chain of people between them. */
export function kinshipOf(from: PersonId, to: PersonId): { label: string; path: PersonId[] } | null {
  const found = kinship(from, to)
  return found && { label: localize({ ru: found.ru, en: found.en }), path: found.path }
}

/** Parents, brothers and sisters, partners and children, stepfamily included. */
export function closeKin(id: PersonId): PersonId[] {
  const lasting = (of: PersonId) =>
    family.unionsOf(of).flatMap((u) => (u.divorced ? [] : u.parents.filter((p) => p !== of)))
  const parents = family.parentsOf(id)
  const all = [
    ...parents,
    ...parents.flatMap(lasting),
    ...family.siblingsOf(id),
    ...family.partnersOf(id),
    ...family.childrenOf(id),
    ...lasting(id).flatMap(family.childrenOf),
  ]
  return [...new Set(all)].filter((other) => other !== id)
}
