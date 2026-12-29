import { Certainty, certaintyOf } from 'family-engine'
import { use, useEffect, useRef, useState } from 'react'
import { Section, ui } from '../i18n/ui'
import { CELL, flowers, patternPath } from '../lib/embroidery'
import { AnyFamily, familyFilters } from '../lib/filters'
import { LABEL, LayerKind } from '../tree/cloth'
import { lineHeights } from '../tree/label'
import { FoldingContext } from '../tree/folding'
import { useTree } from '../tree/tree'
import { PersonLink } from './PersonLink'
import { PersonSelect } from './PersonSelect'
import { Chips } from './ui'

const legend = [
  { pattern: flowers[Certainty.Sure], label: ui.tree.sure },
  { pattern: flowers[Certainty.Likely], label: ui.tree.likely },
  { pattern: flowers[Certainty.Guess], label: ui.tree.guess },
]

export function Tree({ onPerson }: { onPerson: (id: string) => void }) {
  const {
    title,
    intro,
    families,
    people,
    personIds,
    cloth,
    family: kin,
    isClosest,
    labelOf,
    linkOf,
    faceUrl,
  } = useTree()
  const folding = use(FoldingContext)
  const [family, setFamily] = useState<string>(AnyFamily.All)
  const frame = useRef<HTMLDivElement>(null)
  const top = personIds.filter((id) => cloth.generationOf(id) === 0)
  const oldest = top.reduce((sum, id) => sum + cloth.columnOf(id), 0) / top.length

  // on narrow screens start from the oldest generation, which is at the top
  useEffect(() => {
    const el = frame.current
    if (el) el.scrollLeft = Math.max(0, oldest * CELL - el.clientWidth / 2)
  }, [oldest])

  const own = personIds.filter((id) => !linkOf(id))
  const filters = familyFilters(
    families,
    own.map((id) => people[id]),
  )
  const hasFilters = Object.keys(filters).length > 2
  const hasDoubts = own.some((id) => certaintyOf(kin.statusOf(id)) !== Certainty.Sure)

  const dim = (f: string) => (family !== AnyFamily.All && family !== f ? 'opacity-[.14]' : '')

  return (
    <>
      <header
        id={Section.Tree}
        className="gutter grid items-end gap-x-12 gap-y-5 pt-[clamp(24px,4vw,44px)] pb-[22px] min-[821px]:grid-cols-[1.25fr_1fr]"
      >
        <h1 className="text-[clamp(34px,5vw,52px)]">{title}</h1>
        <div>
          <p className="max-w-[56ch]">{intro}</p>
          {hasDoubts && (
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-soft">
              {legend.map(({ pattern, label }) => (
                <span key={label} className="flex items-center gap-[7px]">
                  <svg viewBox="0 0 49 49" aria-hidden="true" className="size-6 fill-none stroke-red stroke-[2.6]">
                    <path d={patternPath(pattern)} />
                  </svg>
                  {label}
                </span>
              ))}
            </div>
          )}
        </div>
      </header>

      {own.length > 1 && (
        <div className="gutter flex flex-wrap items-center gap-3 pb-4">
          {hasFilters && <Chips label={ui.tree.filter} options={filters} value={family} onChange={setFamily} />}
          <PersonSelect
            id="find"
            label={ui.tree.find}
            placeholder={ui.tree.find}
            onPerson={onPerson}
            className="max-w-full min-w-[260px]"
          />
          {folding && (
            <button
              type="button"
              onClick={folding.toggle}
              className="min-h-11 text-[15px] font-medium underline decoration-dotted underline-offset-4 hover:text-red"
            >
              {folding.isFolded ? ui.tree.unfold : ui.tree.fold}
            </button>
          )}
        </div>
      )}

      <div
        ref={frame}
        tabIndex={0}
        role="region"
        aria-label={ui.tree.label}
        className="aida overflow-x-auto border-y border-line"
      >
        <div className="relative mx-auto mt-3.5" style={{ width: cloth.width, height: cloth.height }}>
          <svg
            aria-hidden="true"
            className="absolute inset-0 size-full overflow-visible fill-none stroke-[1.9] [stroke-linecap:round] motion-safe:animate-sew"
          >
            {cloth.layers.map((l) => (
              <path
                key={l.kind + l.family}
                d={l.d}
                className={`transition-opacity duration-250 ${families[l.family].stroke} ${dim(l.family) || (l.kind === LayerKind.Line ? 'opacity-[.62]' : '')}`}
              />
            ))}
          </svg>
          {personIds.map((id) => {
            const p = people[id]
            const face = faceUrl(id)
            const label = labelOf(id)
            const isLarge = isClosest(id)
            const line = lineHeights[isLarge ? 'large' : 'small']
            return (
              <PersonLink
                key={id}
                id={id}
                style={{
                  left: (cloth.columnOf(id) + 0.5) * CELL,
                  top: cloth.topOf(id) * CELL,
                  paddingTop: LABEL * CELL,
                }}
                className={`group absolute -translate-x-1/2 w-max min-w-[100px] rounded-md text-center whitespace-nowrap transition-opacity duration-250 ${isLarge ? '' : dim(p.family)}`}
              >
                {face && (
                  <img
                    src={face}
                    alt=""
                    className={`absolute top-0 left-1/2 size-[50px] -translate-x-1/2 border-2 object-cover object-top ${families[p.family].border}`}
                  />
                )}
                <b
                  style={{ lineHeight: `${line.given}px` }}
                  className={`block font-semibold underline-offset-3 group-hover:underline group-hover:decoration-2 ${isLarge ? 'text-lg' : 'text-sm'}`}
                >
                  {label.given}{' '}
                </b>
                {label.rest.map((word) => (
                  <span
                    key={word}
                    style={{ lineHeight: `${line.rest}px` }}
                    className={`block ${isLarge ? 'text-[15px]' : 'text-[13px]'}`}
                  >
                    {word}{' '}
                  </span>
                ))}
                {label.life.map((text) => (
                  <span
                    key={text}
                    style={{ lineHeight: `${line.life}px` }}
                    className={`block text-soft ${isLarge ? 'text-sm' : 'text-xs'}`}
                  >
                    {text}{' '}
                  </span>
                ))}
              </PersonLink>
            )
          })}
        </div>
      </div>
    </>
  )
}
