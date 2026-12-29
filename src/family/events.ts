import { eventData } from '../data/events'
import { getPerson, personIds } from '../data/people'
import type { FamilyEvent, FamilyEventData, PersonId } from '../data/types'
import { localize, type Both } from '../i18n'
import { ageAt, ageLabel, byDate, dayLabel, parseDate, yearLabel } from './date'

/** Only a definite date goes on the timeline, not «ок. 1870» or «1942/43». */
function isDefinite(date: string | undefined): date is string {
  if (!date) return false
  const { to, open, about } = parseDate(date)
  return !to && !open && !about
}

function fromLife(id: PersonId): FamilyEventData[] {
  const { name, sex, family, life } = getPerson(id)
  const event = (date: string, text: Both): FamilyEventData => ({ date, text, family, people: [id] })
  const events: FamilyEventData[] = []
  const told = (kind: 'birthOf' | 'deathOf') => eventData.some((e) => e[kind] === id)
  const m = sex === 'm'
  if (isDefinite(life.birth) && !told('birthOf'))
    events.push(event(life.birth, { ru: `${m ? 'Родился' : 'Родилась'} ${name}`, en: `${name} was born` }))
  if (isDefinite(life.death) && !told('deathOf')) {
    const age = ageAt(life.birth, life.death)
    const label = age === undefined ? undefined : ageLabel(age)
    events.push(
      event(life.death, {
        ru: [`${m ? 'Умер' : 'Умерла'} ${name}`, label?.ru].filter(Boolean).join(', '),
        en: [`${name} died`, label?.en].filter(Boolean).join(', '),
      }),
    )
  }
  if (isDefinite(life.missing) && !told('deathOf'))
    events.push(
      event(life.missing, { ru: `${name} ${m ? 'пропал' : 'пропала'} без вести`, en: `${name} went missing` }),
    )
  return events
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
