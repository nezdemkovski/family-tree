import type { Union } from '../graph'
import type { Life } from '../life'
import { Sex } from '../words'
import { toGedcomDate } from './date'
import { nameParts } from './name'
import { EventType, NameType, Pedigree, Tag, type GedcomLanguage } from './tags'

export type GedcomPerson<Id extends string> = {
  id: Id
  name: string
  /** when `name` has only the husband's; empty when it is not known */
  birthSurname?: string
  sex: Sex
  life: Life
  events: { date: string; text: string }[]
  note: string
  /** ids from `sources` */
  sources: string[]
}
/** A tree in one language, ready to be written down. */
export type GedcomTree<Id extends string> = {
  /** the program that made the file */
  program: string
  language: GedcomLanguage
  /** the name of the person who made the file */
  submitter: string
  people: GedcomPerson<Id>[]
  unions: Union<Id>[]
  /** why the parent is believed to be the parent */
  groundsFor: (parent: Id, child: Id) => string | undefined
  sources: { id: string; title: string; links: string[] }[]
}

type Ref = `@${string}@`
/** A record starts with its own reference in place of the tag. */
type Line = [level: number, tag: Tag | Ref, value?: string]

const personRef = (id: string): Ref => `@I${id}@`
const familyRef = (index: number): Ref => `@F${index + 1}@`
const sourceRef = (index: number): Ref => `@S${index + 1}@`

/** Long texts continue on the next line. A break must not touch a space, or programs lose it. */
function text(level: number, tag: Tag, value: string): Line[] {
  const lines: Line[] = []
  for (let rest = value, first = true; rest || first; first = false) {
    let cut = Math.min(rest.length, 200)
    while (cut < rest.length && (rest[cut] === ' ' || rest[cut - 1] === ' ')) cut--
    lines.push(first ? [level, tag, rest.slice(0, cut)] : [level + 1, Tag.Concatenation, rest.slice(0, cut)])
    rest = rest.slice(cut)
  }
  return lines
}

const dated = (tag: Tag, date: string | undefined): Line[] =>
  date
    ? [
        [1, tag],
        [2, Tag.Date, toGedcomDate(date)],
      ]
    : []
const event = (type: EventType, date: string | undefined): Line[] =>
  date
    ? [
        [1, Tag.Event],
        [2, Tag.Type, type],
        [2, Tag.Date, toGedcomDate(date)],
      ]
    : []

function names(name: string, birthSurname?: string): Line[] {
  const parts = nameParts(name)
  const full = (surname: string) => `${parts.given} /${surname}/`
  const before = parts.birthSurname ?? birthSurname
  if (before === undefined) return [[1, Tag.Name, full(parts.surname)]]
  return [
    [1, Tag.Name, full(before)],
    [2, Tag.Type, NameType.Birth],
    [1, Tag.Name, full(parts.surname)],
    [2, Tag.Type, NameType.Married],
  ]
}

function person<Id extends string>(p: GedcomPerson<Id>, { unions, groundsFor, sources }: GedcomTree<Id>): Line[] {
  const asChild = (union: Union<Id>, i: number): Line[] => [
    [1, Tag.ChildInFamily, familyRef(i)],
    [2, Tag.Pedigree, union.adopted?.includes(p.id) ? Pedigree.Adopted : Pedigree.Birth],
    ...union.parents.flatMap((parent) => {
      const grounds = groundsFor(parent, p.id)
      return grounds ? text(2, Tag.Note, grounds) : []
    }),
  ]
  return [
    ...names(p.name, p.birthSurname),
    [1, Tag.Sex, p.sex.toUpperCase()],
    ...dated(Tag.Birth, p.life.birth),
    ...dated(Tag.Death, p.life.death),
    ...event(EventType.Missing, p.life.missing),
    ...event(EventType.Mentioned, p.life.mentioned),
    ...p.events.flatMap((e) => [...event(EventType.Other, e.date), ...text(2, Tag.Note, e.text)]),
    ...unions.flatMap((union, i): Line[] => [
      ...(union.children.includes(p.id) ? asChild(union, i) : []),
      ...(union.parents.includes(p.id) ? [[1, Tag.ParentInFamily, familyRef(i)] satisfies Line] : []),
    ]),
    ...text(1, Tag.Note, p.note),
    ...p.sources.map((id): Line => [1, Tag.Source, sourceRef(sources.findIndex((s) => s.id === id))]),
  ]
}

function family<Id extends string>(union: Union<Id>, people: GedcomPerson<Id>[]): Line[] {
  const [first, second] = union.parents.map((id) => people.find((p) => p.id === id)!)
  const wife = [first, second].find((p) => p?.sex === Sex.Female)
  const husband = [first, second].find((p) => p !== wife)
  const married = first?.life.married === second?.life.married ? first?.life.married : undefined
  return [
    ...(husband ? [[1, Tag.Husband, personRef(husband.id)] satisfies Line] : []),
    ...(wife ? [[1, Tag.Wife, personRef(wife.id)] satisfies Line] : []),
    ...union.children.map((id): Line => [1, Tag.Child, personRef(id)]),
    ...dated(Tag.Marriage, married),
    ...(union.divorced ? [[1, Tag.Divorce, 'Y'] satisfies Line] : []),
  ]
}

/** The whole tree as GEDCOM 5.5.1, the format genealogy programs and websites understand. */
export function toGedcom<Id extends string>(tree: GedcomTree<Id>): string {
  const submitter: Ref = '@U1@'
  const head: Line[] = [
    [0, Tag.Head],
    [1, Tag.Source, tree.program],
    [1, Tag.Submitter, submitter],
    [1, Tag.Gedcom],
    [2, Tag.Version, '5.5.1'],
    [2, Tag.Form, 'LINEAGE-LINKED'],
    [1, Tag.Charset, 'UTF-8'],
    [1, Tag.Language, tree.language],
  ]
  const lines: Line[] = [
    ...head,
    [0, submitter, Tag.Submitter],
    [1, Tag.Name, tree.submitter],
    ...tree.people.flatMap((p): Line[] => [[0, personRef(p.id), Tag.Individual], ...person(p, tree)]),
    ...tree.unions.flatMap((union, i): Line[] => [[0, familyRef(i), Tag.Family], ...family(union, tree.people)]),
    ...tree.sources.flatMap((source, i): Line[] => [
      [0, sourceRef(i), Tag.Source],
      ...text(1, Tag.Title, source.title),
      ...source.links.flatMap((href) => text(1, Tag.Publication, href)),
    ]),
    [0, Tag.End],
  ]
  // the mark at the start tells older programs that this is UTF-8
  return `\uFEFF${lines.map((line) => line.filter((part) => part !== undefined && part !== '').join(' ')).join('\n')}\n`
}
