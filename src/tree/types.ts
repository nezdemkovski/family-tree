import type { Claim, Life, LifeEventKind, Sex, Status, Union } from 'family-engine'
import type { Both, Localized } from '../i18n'
import type { Colour } from '../lib/colours'
import type { MapEdges, MapView } from '../lib/geo'
import type { Page } from '../lib/pages'

/** The enums a tree uses to name its people, sources and so on. The components see plain strings. */
export type Ids = {
  person: string
  outsider: string
  event: string
  family: string
  source: string
  scan: string
  place: string
}

export type FamilyData = { name: Both; colour: Colour }
export type PersonData<I extends Ids = Ids> = {
  name: Both
  /** a short name for lists, the first name by default */
  short?: Both
  /** birth surname, when `name` has the husband's; empty when it is not known */
  born?: Both
  life: Life
  /** their dates are left out on purpose, which is not the same as unknown */
  mayBeLiving?: boolean
  /** a distant relative, shown only when the reader asks for everyone */
  folded?: boolean
  sex: Sex
  family: I['family']
  text: Both
  sources: I['source'][]
  /** which of the sources give the dates of birth and death */
  lifeSources?: Partial<Record<LifeEventKind, I['source'][]>>
  /** the page of their own tree, which opens in place of the card */
  page?: Page
}

/** Someone named in the texts who has no place on the tree. */
export type OutsiderData = { name: Both; text: Both }

export enum ScanKind {
  /** a face */
  Portrait = 'portrait',
  /** any other picture */
  Photo = 'photo',
}
export type ScanData<I extends Ids = Ids> = {
  file: I['scan']
  /** no kind means a document */
  kind?: ScanKind
  year?: string
  title: Both
  caption: Both
  source: I['source']
  family: I['family']
  people: I['person'][]
}
export type FamilyEventData<I extends Ids = Ids> = {
  /** EDTF, see the README */
  date: string
  text: Both
  family: I['family']
  people: I['person'][]
  sources: I['source'][]
  birthOf?: I['person']
  deathOf?: I['person']
}
/** An event of events.ts, or a birth or death that people.ts gives. */
export type EventRef<I extends Ids = Ids> = I['event'] | { person: I['person']; kind: LifeEventKind }
type Grounds<I extends Ids> = { reason: Both; status: Status; sources: I['source'][] }
/** An entry without a kind is about something else than a link between two people on the tree. */
export type EvidenceData<I extends Ids = Ids> = Grounds<I> & (Claim<I['person']> | { kind?: undefined; title: Both })
export type StoryData<I extends Ids = Ids> = {
  family: I['family']
  title: Both
  lead: Both
  /**
   * The year comes from the events, and so do the words. `more` adds what they do not say.
   * `text` replaces them where several events read better as one sentence.
   */
  steps: ({ events: EventRef<I>[] } & ({ more?: Both; text?: undefined } | { text: Both; more?: undefined }))[]
  /** left out while the family has no document of its own */
  scan?: I['scan']
}
export type Link = { href: string; label: string }
export type SourceData = { text: Both; links: Link[] }
export type TodoData = { title: Both; text: Both; link?: { href: string; label: Both } }
export type DoubtData<I extends Ids = Ids> = { title: Both; text: Both; sources: I['source'][] }
/** One search. Pages are those of the scan. The repository is public: nothing about living people. */
export type SearchData = {
  where: Both
  what: Both
  result: Both
  /** what is still unread; nothing means there is no point in repeating the search */
  left?: Both
  link?: string
  /** the day of the search, in EDTF */
  date?: string
}

export enum Side {
  Left = 'left',
  Right = 'right',
  Top = 'top',
  Bottom = 'bottom',
}
export type PlaceData<I extends Ids = Ids> = {
  id: I['place']
  name: Both
  /** where it is today */
  now: Both
  years: Both
  lat: number
  lon: number
  /** how close to look at it on OpenStreetMap */
  zoom?: number
  family: I['family']
  /** a document names the place; otherwise it is known from the family or only approximately */
  isDocumented: boolean
  text: Both
  people: I['person'][]
  sources: I['source'][]
  /** which map shows it, label side, and how many cells to nudge the flower */
  on: Partial<Record<MapView, { side: Side; nudge?: [number, number] }>>
}
export type RouteData<I extends Ids = Ids> = {
  view: MapView
  family: I['family']
  label: Both
  /** which arc carries the label, and how far along it */
  labelOn: number
  labelAt?: number
  stops: I['place'][]
  bend: number
}
export type MapLabelData = { text: Both; lat: number; lon: number; water?: boolean }
export type MapData<I extends Ids = Ids> = {
  places: PlaceData<I>[]
  routes: RouteData<I>[]
  labels: Record<MapView, MapLabelData[]>
  /** what each map shows */
  views: Record<MapView, MapEdges>
  /** the map shown first */
  opens: MapView
  /** centre of the home villages: on the far map they merge into one flower */
  homeland: { id: I['place']; lat: number; lon: number; family: I['family'] }
  /** the place a map opens with, and the one that phones scroll to */
  first: Record<MapView, I['place']>
  centre: Record<MapView, I['place']>
  /** the cloth, from scripts/build-map.mjs */
  cells: Record<MapView, { sea: string; rivers: string; borders: string }>
}

/** Everything one page tells. Parts that are left out do not appear on it. */
export type TreeData<I extends Ids = Ids> = {
  page: Page
  /** the tree this one branched off from */
  back?: { page: Page; label: Both }
  title: Both
  intro: Both
  footer: Both
  /** the person the tree grows from */
  root: I['person']
  /** in the order of the filter buttons */
  families: Record<I['family'], FamilyData>
  people: Record<I['person'], PersonData<I>>
  outsiders?: Record<I['outsider'], OutsiderData>
  unions: Union<I['person']>[]
  evidence?: EvidenceData<I>[]
  events?: Record<I['event'], FamilyEventData<I>>
  stories?: StoryData<I>[]
  map?: MapData<I>
  scans?: ScanData<I>[]
  /** the numbers on the page come from the order */
  sources?: Record<I['source'], SourceData>
  questions?: Both[]
  todos?: TodoData[]
  doubts?: DoubtData<I>[]
  searches?: SearchData[]
}

// what the components see: one language
export type Person = Localized<PersonData>
export type Scan = Localized<ScanData>
export type Outsider = Localized<OutsiderData>
export type FamilyEvent = {
  id: string
  year: string
  day: string
  text: string
  family: string
  people: string[]
  sources: string[]
}
export type Story = {
  family: string
  title: string
  lead: string
  steps: { year: string; text: string }[]
  scan?: string
}
export type Relation = { title: string; reason: string; status: Status; sources: string[] }
export type Source = Localized<SourceData>
export type Place = Localized<PlaceData>
