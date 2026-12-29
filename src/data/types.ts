import type { Both, Localized } from '../i18n'
import type { UnionOf } from '../family/graph'
import type { Sex } from '../family/kinship'
import type { families } from './labels'
import type { people } from './people'

export type PersonId = keyof typeof people
export type Family = keyof typeof families
export type Status = 'ok' | 'doc' | 'fam' | 'maybe' | 'hyp' | 'open'

export type PersonData = {
  name: Both
  years?: Both
  sex: Sex
  family: Family
  /** how reliably this person is linked to the tree */
  status: Status
  text: Both
  sources: number[]
}

export type Union = UnionOf<PersonId>
export type ScanData = {
  file: string
  /** portrait is a face, photo is any other picture; no kind means a document */
  kind?: 'portrait' | 'photo'
  year?: string
  title: Both
  caption: Both
  source: number
  family: Family
  people: PersonId[]
}
export type FamilyEventData = {
  year: string
  date: Both
  text: Both
  family: Family
  people: PersonId[]
}
export type RelationData = { title: Both; reason: Both; status: Status; sources: number[] }
export type StoryData = {
  family: Family
  title: Both
  lead: Both
  steps: { year: string; text: Both }[]
  scan: string
}
export type Link = { href: string; label: string }
export type SourceData = { text: Both; links: Link[] }
export type TodoData = { title: Both; text: Both; link?: { href: string; label: Both } }
export type DoubtData = { title: Both; text: Both; sources: number[] }
export type SearchData = { where: Both; what: Both; result: Both }

// what the components see: one language
export type Person = Localized<PersonData>
export type Scan = Localized<ScanData>
export type FamilyEvent = Localized<FamilyEventData>
export type Relation = Localized<RelationData>
export type Story = Localized<StoryData>
export type Source = Localized<SourceData>
export type Todo = Localized<TodoData>
export type Doubt = Localized<DoubtData>
export type Search = Localized<SearchData>
