import { localize } from '../i18n'
import { eventId } from './events'
import type { EventRef, FamilyEvent, Story, StoryData } from './types'

/** Family stories. Their steps are events of the timeline, so a date is corrected in one place. */
export function storiesOf(stories: StoryData[], events: FamilyEvent[]): Story[] {
  function find(ref: EventRef): FamilyEvent {
    const id = eventId(ref)
    const event = events.find((e) => e.id === id)
    if (!event) throw new Error(`A story refers to an event that is not on the timeline: ${id}`)
    return event
  }
  return stories.map(({ family, title, lead, steps, scan }) => ({
    family,
    title: localize(title),
    lead: localize(lead),
    steps: steps.map(({ events: refs, more, text }) => {
      const told = refs.map(find)
      if (text) return { year: told[0].year, text: localize(text) }
      const sentences = told.map((e) => `${e.text}.`)
      return { year: told[0].year, text: [...sentences, ...(more ? [localize(more)] : [])].join(' ') }
    }),
    scan,
  }))
}
