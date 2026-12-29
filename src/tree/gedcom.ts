import { ClaimKind } from 'family-engine'
import { GedcomLanguage, toGedcom } from 'family-engine/gedcom'
import { lang, Lang, localize } from '../i18n'
import { withoutLinks } from '../lib/personLinks'
import { statusNames } from './labels'
import type { FamilyTree } from './tree'

/** A tree as a GEDCOM file in the language of the page. */
export function gedcomOf({ data, family, people, personIds, root, sources, sourceIds }: FamilyTree): string {
  const { unions, events = {}, evidence = [] } = data

  function groundsFor(parent: string, child: string): string | undefined {
    const status = family.linkStatus(parent, child)
    if (!status) return undefined
    const written = evidence.find(
      (e) => e.kind === ClaimKind.Parents && e.child === child && e.parents.includes(parent),
    )
    return [people[parent].name, statusNames[status], written && withoutLinks(localize(written.reason))]
      .filter(Boolean)
      .join('. ')
  }

  return toGedcom({
    program: 'family-tree',
    language: lang === Lang.Ru ? GedcomLanguage.Russian : GedcomLanguage.English,
    submitter: people[root].name,
    people: personIds.map((id) => {
      const { name, born, sex, life, text, sources: from } = people[id]
      const own = localize(Object.values(events).filter((e) => e.people.includes(id))).map((e) => ({
        ...e,
        text: withoutLinks(e.text),
      }))
      return { id, name, birthSurname: born, sex, life, events: own, note: withoutLinks(text), sources: from }
    }),
    unions,
    groundsFor,
    sources: sourceIds.map((id) => ({
      id,
      title: withoutLinks(sources[id].text),
      links: sources[id].links.map((l) => l.href),
    })),
  })
}
