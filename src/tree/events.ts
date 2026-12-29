import { byDate, dayLabel, lifeEvents, LifeEventKind, yearLabel, type LifeEvent } from 'family-engine'
import { localize, type Both } from '../i18n'
import { personLink } from '../lib/personLinks'
import type { EventRef, FamilyEvent, TreeData } from './types'

/** Births and deaths have no name of their own in the data. */
const lifeEventId = (person: string, kind: LifeEventKind) => `${kind}-${person}`

/** The id on the timeline of what a story refers to. */
export const eventId = (ref: EventRef): string => (typeof ref === 'string' ? ref : lifeEventId(ref.person, ref.kind))

/**
 * The timeline: events told in full, with births and deaths added from the people themselves.
 * Those who have a page of their own are left to it.
 */
export function eventsOf({ people, events = {} }: TreeData): FamilyEvent[] {
  const isTold = (id: string, { kind }: LifeEvent) =>
    Object.values(events).some((e) => (kind === LifeEventKind.Birth ? e.birthOf : e.deathOf) === id)
  const linked = (id: string, { ru, en }: Both): Both => ({ ru: personLink(id, ru), en: personLink(id, en) })
  const added = Object.entries(people).flatMap(([id, person]) =>
    (person.page === undefined ? lifeEvents({ ...person, name: linked(id, person.name) }) : [])
      .filter((e) => !isTold(id, e))
      .map(({ kind, date, text }) => ({
        id: lifeEventId(id, kind),
        date,
        text,
        family: person.family,
        people: [id],
        sources: person.lifeSources?.[kind] ?? [],
      })),
  )
  return [...Object.entries(events).map(([id, event]) => ({ id, ...event })), ...added]
    .toSorted((a, b) => byDate(a.date, b.date))
    .map(({ id, date, text, family, people, sources }) => ({
      id,
      year: localize(yearLabel(date)),
      day: localize(dayLabel(date)),
      text: localize(text),
      family,
      people,
      sources,
    }))
}
