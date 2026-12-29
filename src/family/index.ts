import { createFamily, lifeLabel } from 'family-engine'
import { evidenceData } from '../data/evidence'
import { people, rootId, unions } from '../data/people'
import type { PersonId } from '../data/types'
import { localize } from '../i18n'

// Our facts from src/data, worked out by the engine and put into the language of the page.

export const family = createFamily<PersonId>({
  root: rootId,
  people,
  unions,
  evidence: evidenceData.flatMap((e) => ('title' in e ? [] : [e])),
})

/** The root and their parents are shown larger. */
export const isClosest = (id: PersonId) => id === rootId || family.mainParentsOf(rootId).includes(id)

/** «1912–1958», «р. ок. 1870», «упомянут в 1895» */
export const lifeOf = (id: PersonId): string => localize(lifeLabel(people[id].life, people[id].sex, id === rootId))

/** What one person is to another, with the chain of people between them. */
export const kinshipOf = (from: PersonId, to: PersonId) => localize(family.kinshipOf(from, to))
