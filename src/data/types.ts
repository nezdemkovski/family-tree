import type { Both, Localized } from '../i18n'
import type { UnionOf } from '../family/graph'
import type { Sex } from '../family/kinship'
import type { Life } from '../family/date'
import type { families } from './labels'
import type { people } from './people'
import type { SourceId } from './sources'

export type PersonId = keyof typeof people
export type Family = keyof typeof families
export type Status = 'ok' | 'doc' | 'fam' | 'maybe' | 'hyp' | 'open'

export type PersonData = {
  name: Both
  /** a short name for lists, the first name by default */
  short?: Both
  /** birth surname, when `name` has the husband's; empty when it is not known */
  born?: Both
  life: Life
  sex: Sex
  family: Family
  text: Both
  sources: SourceId[]
}

export type Union = UnionOf<PersonId>
export type ScanData = {
  file: string
  /** portrait is a face, photo is any other picture; no kind means a document */
  kind?: 'portrait' | 'photo'
  year?: string
  title: Both
  caption: Both
  source: SourceId
  family: Family
  people: PersonId[]
}
export type FamilyEventData = {
  /** EDTF, see src/family/date.ts */
  date: string
  text: Both
  family: Family
  people: PersonId[]
  birthOf?: PersonId
  deathOf?: PersonId
}
type Grounds = { reason: Both; status: Status; sources: SourceId[] }
export type EvidenceData = Grounds &
  (
    | { parents: PersonId[]; child: PersonId }
    | { siblings: [PersonId, PersonId] }
    | { couple: [PersonId, PersonId] }
    | { title: Both }
  )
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
export type DoubtData = { title: Both; text: Both; sources: SourceId[] }
export type SearchData = { where: Both; what: Both; result: Both }

// what the components see: one language
export type Person = Localized<PersonData>
export type Scan = Localized<ScanData>
export type FamilyEvent = { year: string; day: string; text: string; family: Family; people: PersonId[] }
export type Relation = { title: string; reason: string; status: Status; sources: SourceId[] }
export type Story = Localized<StoryData>
export type Source = Localized<SourceData>
export type Todo = Localized<TodoData>
export type Doubt = Localized<DoubtData>
export type Search = Localized<SearchData>
