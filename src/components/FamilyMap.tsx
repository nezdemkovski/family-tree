import { Certainty } from 'family-engine'
import { useEffect, useRef, useState } from 'react'
import { Family, PlaceId, type PersonId } from '../data/ids'
import { families } from '../data/labels'
import { mapCells } from '../data/mapCells'
import { getPerson } from '../data/people'
import { homeland, mapLabels, places, routes, Side, type Place } from '../data/places'
import { Section, ui } from '../i18n/ui'
import { buds, flowers, patternPath } from '../lib/embroidery'
import { MAP_CELL, MAP_COLS, MAP_ROWS, MapView, toCell } from '../lib/geo'
import { Chips, Refs, SectionHead } from './ui'

const WIDTH = MAP_COLS * MAP_CELL
const HEIGHT = MAP_ROWS * MAP_CELL
const viewNames: Record<MapView, string> = { [MapView.Home]: ui.map.home, [MapView.Far]: ui.map.far }
const sides: Record<Side, string> = {
  [Side.Left]: 'right-full mr-1 text-end',
  [Side.Right]: 'left-full ml-1 text-start',
  [Side.Top]: 'bottom-full mb-1 left-1/2 -translate-x-1/2 text-center',
  [Side.Bottom]: 'top-full mt-1 left-1/2 -translate-x-1/2 text-center',
}

const toPixels = (view: MapView, lon: number, lat: number, [dx, dy] = [0, 0]) => {
  const [x, y] = toCell(view, lon, lat)
  return { x: (x + dx) * MAP_CELL, y: (y + dy) * MAP_CELL }
}

function stopAt(view: MapView, id: PlaceId) {
  const place = places.find((p) => p.id === id)
  return place
    ? toPixels(view, place.lon, place.lat, place.on[view]?.nudge)
    : toPixels(view, homeland.lon, homeland.lat)
}

type Point = { x: number; y: number }

/** Arcs from stop to stop, all bent the same way. */
function routeArcs(view: MapView, stops: PlaceId[], bend: number) {
  const points = stops.map((id) => stopAt(view, id))
  return points.slice(1).map((to, i) => {
    const from = points[i]
    const via = { x: (from.x + to.x) / 2 + (to.y - from.y) * bend, y: (from.y + to.y) / 2 - (to.x - from.x) * bend }
    return { from, via, to }
  })
}
const arcPath = (arcs: { from: Point; via: Point; to: Point }[]) =>
  arcs.map(({ from, via, to }) => `M${from.x} ${from.y}Q${via.x} ${via.y} ${to.x} ${to.y}`).join('')

/** Fills cells of the cloth with cross-stitches. */
function Stitches({ id, d, className }: { id: string; d: string; className: string }) {
  const end = MAP_CELL - 1
  return (
    <g className={className}>
      <pattern id={id} width={MAP_CELL} height={MAP_CELL} patternUnits="userSpaceOnUse">
        <path d={`M1 1L${end} ${end}M${end} 1L1 ${end}`} className="fill-none stroke-current stroke-[1.2]" />
      </pattern>
      <path d={d} fill={`url(#${id})`} />
    </g>
  )
}

export function FamilyMap({ onPerson }: { onPerson: (id: PersonId) => void }) {
  const [view, setView] = useState<MapView>(MapView.Home)
  const [chosen, setChosen] = useState<Record<MapView, PlaceId>>({
    [MapView.Home]: PlaceId.Verblyuzhka,
    [MapView.Far]: PlaceId.Saryagash,
  })
  const cloth = useRef<HTMLDivElement>(null)
  const place = places.find((p) => p.id === chosen[view]) ?? places[0]

  // on narrow screens start from the main place of the view
  useEffect(() => {
    const el = cloth.current
    const { x } = stopAt(view, view === MapView.Home ? PlaceId.Verblyuzhka : PlaceId.Homeland)
    if (el) el.scrollLeft = Math.max(0, x - el.clientWidth / 2)
  }, [view])

  const cells = mapCells[view]
  return (
    <section id={Section.Map} className="pt-[clamp(40px,6vw,80px)]">
      <div className="gutter pb-5">
        <div className="content">
          <SectionHead title={ui.map.title}>{ui.map.intro}</SectionHead>
          <Chips label={ui.map.filter} options={viewNames} value={view} onChange={setView} />
        </div>
      </div>

      <div
        ref={cloth}
        tabIndex={0}
        role="region"
        aria-label={ui.map.label}
        className="overflow-x-auto border-y border-line bg-linen"
      >
        <div
          className="aida relative mx-auto overflow-hidden"
          style={{ width: WIDTH, height: HEIGHT, backgroundSize: `${MAP_CELL}px ${MAP_CELL}px` }}
        >
          <svg
            key={view}
            aria-hidden="true"
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            className="absolute inset-0 size-full motion-safe:animate-sew"
          >
            <Stitches id="sea" d={cells.sea} className="text-blue opacity-25" />
            <Stitches id="borders" d={cells.borders} className="text-soft opacity-45" />
            <Stitches id="rivers" d={cells.rivers} className="text-blue opacity-60" />
            {routes
              .filter((r) => r.view === view)
              .map((r) => (
                <path
                  key={r.view + r.family + r.label}
                  d={arcPath(routeArcs(view, r.stops, r.bend))}
                  className={`fill-none stroke-[2.6] [stroke-dasharray:9_6] ${families[r.family].stroke}`}
                />
              ))}
          </svg>
          {mapLabels[view].map((l) => {
            const { x, y } = toPixels(view, l.lon, l.lat)
            return (
              <span
                key={l.text}
                aria-hidden="true"
                style={{ left: x, top: y }}
                className={`absolute -translate-1/2 bg-linen px-1 text-[13px] whitespace-nowrap ${l.water ? 'text-blue italic' : 'text-soft'}`}
              >
                {l.text}
              </span>
            )
          })}
          {routes
            .filter((r) => r.view === view)
            .map((r) => {
              const { from, via, to } = routeArcs(view, r.stops, r.bend)[r.labelOn]
              const at = r.labelAt ?? 0.5
              const mix = (a: number, b: number, c: number) => (1 - at) ** 2 * a + 2 * at * (1 - at) * b + at ** 2 * c
              return (
                <span
                  key={r.view + r.family + r.label}
                  style={{ left: mix(from.x, via.x, to.x), top: mix(from.y, via.y, to.y) }}
                  className={`absolute -translate-1/2 bg-linen px-1.5 text-[13px] leading-tight font-medium whitespace-nowrap ${families[r.family].text}`}
                >
                  {r.label}
                </span>
              )
            })}
          {view === MapView.Far && (
            <button
              type="button"
              onClick={() => setView(MapView.Home)}
              style={stopStyle(stopAt(MapView.Far, PlaceId.Homeland))}
              className="group absolute -translate-1/2"
            >
              <Bloom family={Family.Skrynytsia} isDocumented />
              <span
                className={`absolute bg-linen px-1 text-sm leading-tight font-semibold whitespace-nowrap underline underline-offset-3 ${sides[Side.Top]}`}
              >
                {ui.map.home}
              </span>
            </button>
          )}
          {places.map((p) => {
            const on = p.on[view]
            if (!on) return null
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={p.id === place.id}
                onClick={() => setChosen({ ...chosen, [view]: p.id })}
                style={stopStyle(stopAt(view, p.id))}
                className="group absolute -translate-1/2"
              >
                <Bloom family={p.family} isDocumented={p.isDocumented} />
                <span
                  className={`absolute rounded-[3px] bg-linen px-1.5 py-0.5 text-sm leading-tight font-semibold whitespace-nowrap underline-offset-3 group-hover:underline group-aria-pressed:bg-ink group-aria-pressed:text-linen ${sides[on.side]} ${on.side === Side.Left || on.side === Side.Right ? 'top-1/2 -translate-y-1/2' : ''}`}
                >
                  {p.name}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="gutter pt-7 pb-[clamp(40px,6vw,80px)]">
        <PlaceInfo place={place} onPerson={onPerson} />
      </div>
    </section>
  )
}

const stopStyle = ({ x, y }: { x: number; y: number }) => ({ left: x, top: y })

function Bloom({ family, isDocumented }: { family: Family; isDocumented: boolean }) {
  const pattern = isDocumented ? flowers[Certainty.Sure] : buds[Certainty.Likely]
  const size = pattern.length * 4
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      className={`block rounded-full bg-linen fill-none stroke-[1.7] [stroke-linecap:round] ${families[family].stroke}`}
    >
      <path d={patternPath(pattern, 4, 0.7)} />
    </svg>
  )
}

function PlaceInfo({ place, onPerson }: { place: Place; onPerson: (id: PersonId) => void }) {
  return (
    <div aria-live="polite" className="content grid items-start gap-x-16 gap-y-5 min-[821px]:grid-cols-[1fr_1.4fr]">
      <div>
        <h3 className="text-[clamp(24px,3vw,32px)]">{place.name}</h3>
        <p className="mt-2 text-soft">
          {place.years}. {place.now[0].toUpperCase() + place.now.slice(1)}.
        </p>
        <a
          href={`https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lon}#map=${place.id === PlaceId.Austria ? 7 : 13}/${place.lat}/${place.lon}`}
          target="_blank"
          rel="noreferrer"
          className="mt-2 inline-block underline underline-offset-3"
        >
          {ui.map.openStreetMap}
        </a>
      </div>
      <div>
        <p>
          {place.text}
          <Refs ids={place.sources} />
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {place.people.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => onPerson(id)}
              className="min-h-11 rounded-[3px] border-[1.5px] border-line px-3.5 py-2 text-start text-[15px]"
            >
              {getPerson(id).name}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
