import { useState } from 'react'
import { familyFilters, type FamilyFilter } from '../data/labels'
import { scans } from '../data/scans'
import { scanAlt, scanTitle, scanUrl } from '../lib/scans'
import { Chips, SectionHead } from './ui'

const all = scans.map((scan, index) => ({ scan, index }))

export function Scans({ onScan }: { onScan: (index: number) => void }) {
  const [family, setFamily] = useState<FamilyFilter>('all')
  const shown = all.filter(({ scan }) => family === 'all' || scan.family === family)
  const photos = shown.filter(({ scan }) => scan.kind)
  const papers = shown.filter(({ scan }) => !scan.kind)

  const tile = ({ scan, index }: (typeof all)[number]) => (
    <button key={scan.file} type="button" onClick={() => onScan(index)} className="group block w-full text-start">
      <span
        className={`block overflow-hidden bg-[#d9d2c8] ${scan.kind ? 'aspect-[3/4]' : 'h-[150px] min-[821px]:h-[190px]'}`}
      >
        <img
          loading="lazy"
          src={scanUrl(scan.file)}
          alt={scanAlt(scan)}
          className={`size-full object-cover transition-transform duration-400 group-hover:scale-[1.03] ${scan.kind ? 'object-top' : 'object-left-top'}`}
        />
      </span>
      <b className="mt-3 block font-display text-xl leading-tight font-normal">{scanTitle(scan)}</b>
      <span className="text-[15px] text-soft">{scan.caption}</span>
    </button>
  )

  return (
    <section id="scans" className="band">
      <div className="content">
        <SectionHead title="Фотографии и документы">
          Нажмите на изображение, чтобы открыть его, и ещё раз, чтобы увеличить. Для многих записей доступна вся
          страница книги. Листать можно стрелками.
        </SectionHead>
        <Chips label="Документы семьи" options={familyFilters} value={family} onChange={setFamily} />
        {photos.length > 0 && (
          <div className="mt-6 grid grid-cols-2 items-start gap-x-4 gap-y-[30px] min-[601px]:grid-cols-3 min-[601px]:gap-x-8 min-[1000px]:grid-cols-5">
            {photos.map(tile)}
          </div>
        )}
        <div className="mt-10 grid items-start gap-x-8 gap-y-[30px] min-[601px]:grid-cols-2">{papers.map(tile)}</div>
      </div>
    </section>
  )
}
