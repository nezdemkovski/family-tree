import { useState } from 'react'
import { events } from '../data/events'
import { familyFilters, families, type FamilyFilter } from '../data/labels'
import { Chips, SectionHead } from './ui'

export function Timeline() {
  const [family, setFamily] = useState<FamilyFilter>('all')
  return (
    <section id="years" className="band">
      <div className="content">
        <SectionHead title="Хронология">Даты до февраля 1918 года приведены по старому стилю.</SectionHead>
        <Chips label="События семьи" options={familyFilters} value={family} onChange={setFamily} />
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
                  <small className="block text-sm text-soft">{e.date}</small>
                </div>
              </li>
            ))}
        </ul>
      </div>
    </section>
  )
}
