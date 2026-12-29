import type { families } from './labels'
import type { people } from './people'

export type PersonId = keyof typeof people
export type Family = keyof typeof families
export type Status = 'ok' | 'doc' | 'fam' | 'maybe' | 'hyp' | 'open'

export type Person = {
  name: string
  years?: string
  family: Family
  x: number
  generation: number
  status: Status
  small?: boolean
  role: string
  text: string
  sources: number[]
}

export type Union = { parents: PersonId[]; children: PersonId[] }
export type Scan = {
  file: string
  /** portrait is a face, photo is any other picture; no kind means a document */
  kind?: 'portrait' | 'photo'
  year?: string
  title: string
  caption: string
  source: number
  family: Family
  people: PersonId[]
}
export type FamilyEvent = {
  year: string
  date: string
  text: string
  family: Family
  people: PersonId[]
}
export type Relation = { title: string; reason: string; status: Status; sources: number[] }
export type Story = {
  family: Family
  title: string
  lead: string
  steps: { year: string; text: string }[]
  scan: string
}
export type Link = { href: string; label: string }
export type Source = { text: string; links: Link[] }
export type Todo = { title: string; text: string; link?: Link }
export type Doubt = { title: string; text: string; sources: number[] }
export type Search = { where: string; what: string; result: string }
