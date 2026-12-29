import { byDate, dayLabel, LifeEventKind, lifeEvents, yearLabel, type LifeEvent } from 'family-engine'
import { eventData } from '../data/events'
import type { PersonId } from '../data/ids'
import { people, personIds } from '../data/people'
import type { FamilyEvent, FamilyEventData } from '../data/types'
import { localize } from '../i18n'

function fromLife(id: PersonId): FamilyEventData[] {
  const isTold = ({ kind }: LifeEvent) =>
    eventData.some((e) => (kind === LifeEventKind.Birth ? e.birthOf : e.deathOf) === id)
  return lifeEvents(people[id])
    .filter((e) => !isTold(e))
    .map(({ date, text }) => ({ date, text, family: people[id].family, people: [id] }))
}

/** The timeline: events told in full, with births and deaths added from the people themselves. */
export const events: FamilyEvent[] = [...eventData, ...personIds.flatMap(fromLife)]
  .toSorted((a, b) => byDate(a.date, b.date))
  .map(({ date, text, family, people }) => ({
    year: localize(yearLabel(date)),
    day: localize(dayLabel(date)),
    text: localize(text),
    family,
    people,
  }))
