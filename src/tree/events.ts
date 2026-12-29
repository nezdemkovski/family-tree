import { byDate, dayLabel, lifeEvents, LifeEventKind, yearLabel, type LifeEvent } from 'family-engine'
import { localize, type Both } from '../i18n'
import { personLink } from '../lib/personLinks'
import type { FamilyEvent, TreeData } from './types'

/**
 * The timeline: events told in full, with births and deaths added from the people themselves.
 * Those who have a page of their own are left to it.
 */
export function eventsOf({ people, events = [] }: TreeData): FamilyEvent[] {
  const isTold = (id: string, { kind }: LifeEvent) =>
    events.some((e) => (kind === LifeEventKind.Birth ? e.birthOf : e.deathOf) === id)
  const linked = (id: string, { ru, en }: Both): Both => ({ ru: personLink(id, ru), en: personLink(id, en) })
  const added = Object.entries(people).flatMap(([id, person]) =>
    (person.page === undefined ? lifeEvents({ ...person, name: linked(id, person.name) }) : [])
      .filter((e) => !isTold(id, e))
      .map(({ kind, date, text }) => ({
        date,
        text,
        family: person.family,
        people: [id],
        sources: person.lifeSources?.[kind] ?? [],
      })),
  )
  return [...events, ...added]
    .toSorted((a, b) => byDate(a.date, b.date))
    .map(({ date, text, family, people, sources }) => ({
      year: localize(yearLabel(date)),
      day: localize(dayLabel(date)),
      text: localize(text),
      family,
      people,
      sources,
    }))
}
