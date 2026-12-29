import { ClaimKind } from 'family-engine'
import { GedcomLanguage, toGedcom } from 'family-engine/gedcom'
import { eventData } from '../data/events'
import { evidenceData } from '../data/evidence'
import type { PersonId } from '../data/ids'
import { statusNames } from '../data/labels'
import { getPerson, personIds, rootId, unions } from '../data/people'
import { sourceIds, sources } from '../data/sources'
import { lang, Lang, localize } from '../i18n'
import { family } from '.'

function groundsFor(parent: PersonId, child: PersonId): string | undefined {
  const status = family.linkStatus(parent, child)
  if (!status) return undefined
  const written = evidenceData.find(
    (e) => e.kind === ClaimKind.Parents && e.child === child && e.parents.includes(parent),
  )
  return [getPerson(parent).name, statusNames[status], written && localize(written.reason)].filter(Boolean).join('. ')
}

/** Our tree as a GEDCOM file in the language of the page. */
export const familyGedcom = () =>
  toGedcom<PersonId>({
    program: 'nezdemkovski-family-tree',
    language: lang === Lang.Ru ? GedcomLanguage.Russian : GedcomLanguage.English,
    submitter: getPerson(rootId).name,
    people: personIds.map((id) => {
      const { name, born, sex, life, text, sources: from } = getPerson(id)
      const events = localize(eventData.filter((e) => e.people.includes(id)))
      return { id, name, birthSurname: born, sex, life, events, note: text, sources: from }
    }),
    unions,
    groundsFor,
    sources: sourceIds.map((id) => ({ id, title: sources[id].text, links: sources[id].links.map((l) => l.href) })),
  })
