import { useEffect, useRef, useState } from 'react'
import { families, familyFilters, type FamilyFilter } from '../data/labels'
import { getPerson, personIds, rootId } from '../data/people'
import type { Family, PersonId } from '../data/types'
import { CELL, columnOf, embroidery, flowers, patternPath, ROW, TREE_HEIGHT, TREE_WIDTH } from '../lib/embroidery'
import { faceUrl } from '../lib/scans'
import { Chips } from './ui'
import { lang } from '../i18n'
import { ui } from '../i18n/ui'

const filters = familyFilters(personIds.map(getPerson))
const top = personIds.map(getPerson).filter((p) => p.generation === 0)
const oldest = top.reduce((sum, p) => sum + columnOf(p), 0) / top.length
const legend = [
  { pattern: flowers.sure, label: ui.tree.sure },
  { pattern: flowers.likely, label: ui.tree.likely },
  { pattern: flowers.guess, label: ui.tree.guess },
]
const byName = personIds.toSorted((a, b) => getPerson(a).name.localeCompare(getPerson(b).name, lang))

export function Tree({ onPerson }: { onPerson: (id: PersonId) => void }) {
  const [family, setFamily] = useState<FamilyFilter>('all')
  const cloth = useRef<HTMLDivElement>(null)

  // on narrow screens start from the oldest generation, which is at the top
  useEffect(() => {
    const el = cloth.current
    if (el) el.scrollLeft = Math.max(0, oldest * CELL - el.clientWidth / 2)
  }, [])

  const dim = (f: Family) => (family !== 'all' && family !== f ? 'opacity-[.14]' : '')

  return (
    <>
      <header
        id="tree"
        className="gutter grid items-end gap-x-12 gap-y-5 pt-[clamp(24px,4vw,44px)] pb-[22px] min-[821px]:grid-cols-[1.25fr_1fr]"
      >
        <h1 className="text-[clamp(34px,5vw,52px)]">{ui.tree.title}</h1>
        <div>
          <p className="max-w-[56ch]">{ui.tree.intro}</p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-soft">
            {legend.map(({ pattern, label }) => (
              <span key={label} className="flex items-center gap-[7px]">
                <svg viewBox="0 0 63 63" aria-hidden="true" className="size-6 fill-none stroke-red stroke-[2.6]">
                  <path d={patternPath(pattern)} />
                </svg>
                {label}
              </span>
            ))}
          </div>
        </div>
      </header>

      <div className="gutter flex flex-wrap items-center gap-3 pb-4">
        <Chips label={ui.tree.filter} options={filters} value={family} onChange={setFamily} />
        <select
          id="find"
          aria-label={ui.tree.find}
          value=""
          onChange={(e) => e.target.value && onPerson(e.target.value as PersonId)}
          className="min-h-11 max-w-full rounded-[3px] border-[1.5px] border-line bg-linen px-3 py-2"
        >
          <option value="">{ui.tree.find}</option>
          {byName.map((id) => (
            <option key={id} value={id}>
              {[getPerson(id).name, getPerson(id).years].filter(Boolean).join(', ')}
            </option>
          ))}
        </select>
      </div>

      <div
        ref={cloth}
        tabIndex={0}
        role="region"
        aria-label={ui.tree.label}
        className="aida overflow-x-auto border-y border-line"
      >
        <div className="relative mx-auto mt-3.5" style={{ width: TREE_WIDTH, height: TREE_HEIGHT }}>
          <svg
            aria-hidden="true"
            className="absolute inset-0 size-full overflow-visible fill-none stroke-[1.9] [stroke-linecap:round] motion-safe:animate-sew"
          >
            {embroidery.map((l) => (
              <path
                key={l.kind + l.family}
                d={l.d}
                className={`transition-opacity duration-250 ${families[l.family].stroke} ${dim(l.family) || (l.kind === 'line' ? 'opacity-[.62]' : '')}`}
              />
            ))}
          </svg>
          {personIds.map((id) => {
            const p = getPerson(id)
            const face = faceUrl(id)
            const isClose = p.generation >= getPerson(rootId).generation - 1
            return (
              <button
                key={id}
                type="button"
                onClick={() => onPerson(id)}
                style={{ left: (columnOf(p) + 0.5) * CELL, top: p.generation * ROW * CELL }}
                className={`group absolute -translate-x-1/2 rounded-md pt-[66px] text-center leading-[1.22] transition-opacity duration-250 ${isClose ? 'w-[160px] text-base' : `w-[104px] text-[13px] ${dim(p.family)}`}`}
              >
                {face && (
                  <img
                    src={face}
                    alt=""
                    className={`absolute top-1 left-1/2 h-[58px] w-[50px] -translate-x-1/2 border-2 object-cover ${families[p.family].border}`}
                  />
                )}
                <b className="block bg-linen whitespace-pre-line font-semibold underline-offset-3 group-hover:underline group-hover:decoration-2">
                  {/* neighbours are close: one word per line */}
                  {isClose ? p.name : p.name.replaceAll(' ', '\n')}
                </b>
                {p.years && <span className="block bg-linen text-soft">{p.years}</span>}
              </button>
            )
          })}
        </div>
      </div>
    </>
  )
}
