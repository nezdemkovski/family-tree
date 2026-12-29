import { useState } from 'react'
import { Section, ui } from '../i18n/ui'
import { AnyFamily, familyFilters } from '../lib/filters'
import { firstMentions } from '../lib/personLinks'
import { useTree } from '../tree/tree'
import { LinkedText } from './LinkedText'
import { Chips, Refs, SectionHead } from './ui'

export function Timeline() {
  const { families, events } = useTree()
  const [family, setFamily] = useState<string>(AnyFamily.All)
  const first = firstMentions()
  return (
    <section id={Section.Years} className="band">
      <div className="content">
        <SectionHead title={ui.timeline.title}>{ui.timeline.intro}</SectionHead>
        <Chips
          label={ui.timeline.filter}
          options={familyFilters(families, events)}
          value={family}
          onChange={setFamily}
        />
        <ul className="mt-[22px] gap-x-14 min-[821px]:columns-2">
          {events
            .filter((e) => family === AnyFamily.All || e.family === family)
            .map((e) => (
              <li
                key={e.year + e.text}
                className="grid break-inside-avoid grid-cols-[84px_1fr] gap-4 border-t border-line py-3"
              >
                <strong className={`font-display text-2xl leading-[1.15] font-normal ${families[e.family].text}`}>
                  {e.year}
                </strong>
                <div>
                  <LinkedText text={first(e.text)} />
                  <Refs ids={e.sources} />
                  {e.day && <small className="block text-sm text-soft">{e.day}</small>}
                </div>
              </li>
            ))}
        </ul>
      </div>
    </section>
  )
}
