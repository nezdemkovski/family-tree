import { useState } from 'react'
import { Section, ui } from '../i18n/ui'
import { AnyFamily, familyFilters } from '../lib/filters'
import { firstMentions } from '../lib/personLinks'
import { scanAlt, scanTitle } from '../lib/scans'
import { useTree } from '../tree/tree'
import { LinkedText } from './LinkedText'
import { Chips, SectionHead } from './ui'

export function Scans({ onScan }: { onScan: (index: number) => void }) {
  const { families, scans, scanUrl, pageUrl } = useTree()
  const hasPages = scans.some((s) => pageUrl(s.file))
  const help = [ui.scans.intro, ...(hasPages ? [ui.scans.pages] : []), ui.scans.arrows]
  const [family, setFamily] = useState<string>(AnyFamily.All)
  const all = scans.map((scan, index) => ({ scan, index }))
  const shown = all.filter(({ scan }) => family === AnyFamily.All || scan.family === family)
  const photos = shown.filter(({ scan }) => scan.kind)
  const papers = shown.filter(({ scan }) => !scan.kind)

  const first = firstMentions()
  const tile = ({ scan, index }: (typeof all)[number]) => (
    <div key={scan.file}>
      <button type="button" onClick={() => onScan(index)} className="group block w-full text-start">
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
      </button>
      <p className="text-[15px] text-soft">
        <LinkedText text={first(scan.caption)} />
      </p>
    </div>
  )

  return (
    <section id={Section.Scans} className="band">
      <div className="content">
        <SectionHead title={ui.scans.title}>{help.join(' ')}</SectionHead>
        <Chips label={ui.scans.filter} options={familyFilters(families, scans)} value={family} onChange={setFamily} />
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
