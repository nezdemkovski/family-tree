import type { Union } from '../graph'
import type { Life } from '../life'
import type { Sex } from '../words'
import { toGedcomDate } from './date'
import { nameParts } from './name'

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
  language: 'Russian' | 'English'
  /** the name of the person who made the file */
  submitter: string
  people: GedcomPerson<Id>[]
  unions: Union<Id>[]
  /** why the parent is believed to be the parent */
  groundsFor: (parent: Id, child: Id) => string | undefined
  sources: { id: string; title: string; links: string[] }[]
}

type Line = [level: number, tag: string, value?: string]

const personRef = (id: string) => `@I${id}@`
const familyRef = (index: number) => `@F${index + 1}@`
const sourceRef = (index: number) => `@S${index + 1}@`

/** Long texts continue on the next line. A break must not touch a space, or programs lose it. */
function text(level: number, tag: string, value: string): Line[] {
  const lines: Line[] = []
  for (let rest = value, first = true; rest || first; first = false) {
    let cut = Math.min(rest.length, 200)
    while (cut < rest.length && (rest[cut] === ' ' || rest[cut - 1] === ' ')) cut--
    lines.push(first ? [level, tag, rest.slice(0, cut)] : [level + 1, 'CONC', rest.slice(0, cut)])
    rest = rest.slice(cut)
  }
  return lines
}

const dated = (tag: string, date: string | undefined): Line[] =>
  date
    ? [
        [1, tag],
        [2, 'DATE', toGedcomDate(date)],
      ]
    : []
const event = (type: string, date: string | undefined): Line[] =>
  date
    ? [
        [1, 'EVEN'],
        [2, 'TYPE', type],
        [2, 'DATE', toGedcomDate(date)],
      ]
    : []

function names(name: string, birthSurname?: string): Line[] {
  const parts = nameParts(name)
  const full = (surname: string) => `${parts.given} /${surname}/`
  const before = parts.birthSurname ?? birthSurname
  if (before === undefined) return [[1, 'NAME', full(parts.surname)]]
  return [
    [1, 'NAME', full(before)],
    [2, 'TYPE', 'birth'],
    [1, 'NAME', full(parts.surname)],
    [2, 'TYPE', 'married'],
  ]
}

function person<Id extends string>(p: GedcomPerson<Id>, { unions, groundsFor, sources }: GedcomTree<Id>): Line[] {
  const asChild = (union: Union<Id>, i: number): Line[] => [
    [1, 'FAMC', familyRef(i)],
    [2, 'PEDI', union.adopted?.includes(p.id) ? 'adopted' : 'birth'],
    ...union.parents.flatMap((parent) => {
      const grounds = groundsFor(parent, p.id)
      return grounds ? text(2, 'NOTE', grounds) : []
    }),
  ]
  return [
    ...names(p.name, p.birthSurname),
    [1, 'SEX', p.sex.toUpperCase()],
    ...dated('BIRT', p.life.birth),
    ...dated('DEAT', p.life.death),
    ...event('Missing', p.life.missing),
    ...event('Mentioned', p.life.mentioned),
    ...p.events.flatMap((e) => [...event('Event', e.date), ...text(2, 'NOTE', e.text)]),
    ...unions.flatMap((union, i): Line[] => [
      ...(union.children.includes(p.id) ? asChild(union, i) : []),
      ...(union.parents.includes(p.id) ? [[1, 'FAMS', familyRef(i)] satisfies Line] : []),
    ]),
    ...text(1, 'NOTE', p.note),
    ...p.sources.map((id): Line => [1, 'SOUR', sourceRef(sources.findIndex((s) => s.id === id))]),
  ]
}

function family<Id extends string>(union: Union<Id>, people: GedcomPerson<Id>[]): Line[] {
  const [first, second] = union.parents.map((id) => people.find((p) => p.id === id)!)
  const wife = [first, second].find((p) => p?.sex === 'f')
  const husband = [first, second].find((p) => p !== wife)
  const married = first?.life.married === second?.life.married ? first?.life.married : undefined
  return [
    ...(husband ? [[1, 'HUSB', personRef(husband.id)] satisfies Line] : []),
    ...(wife ? [[1, 'WIFE', personRef(wife.id)] satisfies Line] : []),
    ...union.children.map((id): Line => [1, 'CHIL', personRef(id)]),
    ...dated('MARR', married),
    ...(union.divorced ? [[1, 'DIV', 'Y'] satisfies Line] : []),
  ]
}

/** The whole tree as GEDCOM 5.5.1, the format genealogy programs and websites understand. */
export function toGedcom<Id extends string>(tree: GedcomTree<Id>): string {
  const head: Line[] = [
    [0, 'HEAD'],
    [1, 'SOUR', tree.program],
    [1, 'SUBM', '@U1@'],
    [1, 'GEDC'],
    [2, 'VERS', '5.5.1'],
    [2, 'FORM', 'LINEAGE-LINKED'],
    [1, 'CHAR', 'UTF-8'],
    [1, 'LANG', tree.language],
  ]
  const lines: Line[] = [
    ...head,
    [0, '@U1@', 'SUBM'],
    [1, 'NAME', tree.submitter],
    ...tree.people.flatMap((p): Line[] => [[0, personRef(p.id), 'INDI'], ...person(p, tree)]),
    ...tree.unions.flatMap((union, i): Line[] => [[0, familyRef(i), 'FAM'], ...family(union, tree.people)]),
    ...tree.sources.flatMap((source, i): Line[] => [
      [0, sourceRef(i), 'SOUR'],
      ...text(1, 'TITL', source.title),
      ...source.links.flatMap((href) => text(1, 'PUBL', href)),
    ]),
    [0, 'TRLR'],
  ]
  // the mark at the start tells older programs that this is UTF-8
  return `\uFEFF${lines.map((line) => line.filter((part) => part !== undefined && part !== '').join(' ')).join('\n')}\n`
}
