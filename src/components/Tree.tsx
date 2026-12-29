import { useEffect, useRef, useState } from 'react'
import { families, familyFilters, type FamilyFilter } from '../data/labels'
import { getPerson, personIds, rootId } from '../data/people'
import type { Family, PersonId } from '../data/types'
import { CELL, columnOf, embroidery, flowers, patternPath, ROW, TREE_HEIGHT, TREE_WIDTH } from '../lib/embroidery'
import { faceUrl } from '../lib/scans'
import { Chips } from './ui'

const legend = [
  { pattern: flowers.sure, label: 'подтверждено' },
  { pattern: flowers.likely, label: 'вероятно' },
  { pattern: flowers.guess, label: 'предположение' },
]
const byName = personIds.toSorted((a, b) => getPerson(a).name.localeCompare(getPerson(b).name, 'ru'))

export function Tree({ onPerson }: { onPerson: (id: PersonId) => void }) {
  const [family, setFamily] = useState<FamilyFilter>('all')
  const cloth = useRef<HTMLDivElement>(null)

  // on narrow screens start above the person the tree grows from
  useEffect(() => {
    const el = cloth.current
    if (el) el.scrollLeft = Math.max(0, columnOf(getPerson(rootId)) * CELL - el.clientWidth / 2)
  }, [])

  const dim = (f: Family) => (family !== 'all' && family !== f ? 'opacity-[.14]' : '')

  return (
    <>
      <header
        id="tree"
        className="gutter grid items-end gap-x-12 gap-y-5 pt-[clamp(24px,4vw,44px)] pb-[22px] min-[821px]:grid-cols-[1.25fr_1fr]"
      >
        <h1 className="text-[clamp(34px,5vw,52px)]">Семейное древо Нездемковских</h1>
        <div>
          <p className="max-w-[56ch]">
            Родословная составлена по архивным документам с 1794 года. Сейчас представлена материнская линия: Скриницы,
            Нездемковские и Сероокие. Нажмите на цветок, чтобы открыть биографию, документы и источники.
          </p>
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
        <Chips label="Показать семью" options={familyFilters} value={family} onChange={setFamily} />
        <select
          id="find"
          aria-label="Найти человека"
          value=""
          onChange={(e) => e.target.value && onPerson(e.target.value as PersonId)}
          className="min-h-11 max-w-full rounded-[3px] border-[1.5px] border-line bg-linen px-3 py-2"
        >
          <option value="">Найти человека</option>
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
        aria-label="Семейное древо, прокручивается вбок"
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
            return (
              <button
                key={id}
                type="button"
                onClick={() => onPerson(id)}
                style={{ left: (columnOf(p) + 0.5) * CELL, top: p.generation * ROW * CELL }}
                className={`group absolute -translate-x-1/2 rounded-md pt-[66px] text-center leading-[1.22] transition-opacity duration-250 ${p.generation >= getPerson(rootId).generation - 1 ? 'w-[136px] text-base' : `w-[104px] text-[13px] ${dim(p.family)}`}`}
              >
                {face && (
                  <img
                    src={face}
                    alt=""
                    className={`absolute top-1 left-1/2 h-[58px] w-[50px] -translate-x-1/2 border-2 object-cover ${families[p.family].border}`}
                  />
                )}
                <b className="block bg-linen font-semibold underline-offset-3 group-hover:underline group-hover:decoration-2">
                  {p.name}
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
