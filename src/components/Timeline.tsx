import { useState } from 'react'
import { familyFilters, families, type FamilyFilter } from '../data/labels'
import { events } from '../family/events'
import { Chips, SectionHead } from './ui'
import { ui } from '../i18n/ui'

const filters = familyFilters(events)

export function Timeline() {
  const [family, setFamily] = useState<FamilyFilter>('all')
  return (
    <section id="years" className="band">
      <div className="content">
        <SectionHead title={ui.timeline.title}>{ui.timeline.intro}</SectionHead>
        <Chips label={ui.timeline.filter} options={filters} value={family} onChange={setFamily} />
        <ul className="mt-[22px] gap-x-14 min-[821px]:columns-2">
          {events
            .filter((e) => family === 'all' || e.family === family)
            .map((e) => (
              <li
                key={e.year + e.text}
                className="grid break-inside-avoid grid-cols-[84px_1fr] gap-4 border-t border-line py-3"
              >
                <strong className={`font-display text-2xl leading-[1.15] font-normal ${families[e.family].text}`}>
                  {e.year}
                </strong>
                <div>
                  {e.text}
                  {e.day && <small className="block text-sm text-soft">{e.day}</small>}
                </div>
              </li>
            ))}
        </ul>
      </div>
    </section>
  )
}
