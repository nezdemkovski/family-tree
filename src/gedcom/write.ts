import { eventData } from '../data/events'
import { statusNames } from '../data/labels'
import { getPerson, personIds, rootId, unions } from '../data/people'
import { sourceIds, sources } from '../data/sources'
import type { PersonId } from '../data/types'
import { linkStatus, reasonFor } from '../family/evidence'
import { lang, localize } from '../i18n'
import { toGedcomDate } from './date'

type Line = [level: number, tag: string, value?: string]

const personRef = (id: PersonId) => `@I${id}@`
const familyRef = (index: number) => `@F${index + 1}@`
const sourceRef = (index: number) => `@S${index + 1}@`

/** «Имя Отчество /Фамилия/». Some people are known without a surname, some have two. */
export function nameParts(name: string): { given: string; surname: string; birthSurname?: string } {
  const [, now, before] = /^(.*?)(?:\s*\((?:née\s)?(.*)\))?$/u.exec(name)!
  const words = now.split(' ')
  const last = words.at(-1)!
  const isPatronymic = words.length === 2 && /(вич|вна|ична|vich|vna|ichna)$/.test(last)
  const surname = words.length > 1 && !isPatronymic ? last : ''
  return { given: (surname ? words.slice(0, -1) : words).join(' '), surname, birthSurname: before }
}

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

function person(id: PersonId): Line[] {
  const { name, sex, life, born, text: about, sources: from } = getPerson(id)
  const { given, surname, birthSurname = born } = nameParts(name)
  const full = (last: string) => `${given} /${last}/`
  const lines: Line[] =
    birthSurname !== undefined
      ? [
          [1, 'NAME', full(birthSurname)],
          [2, 'TYPE', 'birth'],
          [1, 'NAME', full(surname)],
          [2, 'TYPE', 'married'],
        ]
      : [[1, 'NAME', full(surname)]]
  lines.push([1, 'SEX', sex.toUpperCase()])
  if (life.birth) lines.push([1, 'BIRT'], [2, 'DATE', toGedcomDate(life.birth)])
  if (life.death) lines.push([1, 'DEAT'], [2, 'DATE', toGedcomDate(life.death)])
  if (life.missing) lines.push([1, 'EVEN'], [2, 'TYPE', 'Missing'], [2, 'DATE', toGedcomDate(life.missing)])
  if (life.mentioned) lines.push([1, 'EVEN'], [2, 'TYPE', 'Mentioned'], [2, 'DATE', toGedcomDate(life.mentioned)])
  for (const event of eventData)
    if (event.people.includes(id))
      lines.push(
        [1, 'EVEN'],
        [2, 'TYPE', 'Event'],
        [2, 'DATE', toGedcomDate(event.date)],
        ...text(2, 'NOTE', localize(event.text)),
      )

  unions.forEach((union, i) => {
    if (union.children.includes(id)) {
      lines.push([1, 'FAMC', familyRef(i)], [2, 'PEDI', union.adopted?.includes(id) ? 'adopted' : 'birth'])
      // why the parents are believed to be the parents
      for (const parent of union.parents) {
        const status = linkStatus(parent, id)
        const reason = reasonFor(parent, id)
        if (status)
          lines.push(
            ...text(2, 'NOTE', [getPerson(parent).name, statusNames[status], reason].filter(Boolean).join('. ')),
          )
      }
    }
    if (union.parents.includes(id)) lines.push([1, 'FAMS', familyRef(i)])
  })
  lines.push(...text(1, 'NOTE', about))
  for (const source of from) lines.push([1, 'SOUR', sourceRef(sourceIds.indexOf(source))])
  return lines
}

/** The whole tree as GEDCOM 5.5.1, the format genealogy programs and websites understand. */
export function toGedcom(): string {
  const lines: string[] = []
  const record = (ref: string, tag: string, body: Line[]) => {
    lines.push(`0 ${ref} ${tag}`)
    for (const [level, name, value] of body) lines.push(value ? `${level} ${name} ${value}` : `${level} ${name}`)
  }
  lines.push('0 HEAD', '1 SOUR nezdemkovski-family-tree', '1 SUBM @U1@', '1 GEDC', '2 VERS 5.5.1')
  lines.push('2 FORM LINEAGE-LINKED', '1 CHAR UTF-8', `1 LANG ${lang === 'ru' ? 'Russian' : 'English'}`)
  record('@U1@', 'SUBM', [[1, 'NAME', getPerson(rootId).name]])
  for (const id of personIds) record(personRef(id), 'INDI', person(id))
  unions.forEach((union, i) => {
    const [first, second] = union.parents
    const wife = union.parents.find((p) => getPerson(p).sex === 'f')
    const husband = union.parents.find((p) => p !== wife)
    const married =
      second && getPerson(first).life.married === getPerson(second).life.married && getPerson(first).life.married
    record(familyRef(i), 'FAM', [
      ...(husband ? [[1, 'HUSB', personRef(husband)] as Line] : []),
      ...(wife ? [[1, 'WIFE', personRef(wife)] as Line] : []),
      ...union.children.map((c): Line => [1, 'CHIL', personRef(c)]),
      ...(married
        ? ([
            [1, 'MARR'],
            [2, 'DATE', toGedcomDate(married)],
          ] as Line[])
        : []),
      ...(union.divorced ? [[1, 'DIV', 'Y'] as Line] : []),
    ])
  })
  sourceIds.forEach((id, i) =>
    record(sourceRef(i), 'SOUR', [
      ...text(1, 'TITL', sources[id].text),
      ...sources[id].links.flatMap((l) => text(1, 'PUBL', l.href)),
    ]),
  )
  lines.push('0 TRLR')
  // the mark at the start tells older programs that this is UTF-8
  return `\uFEFF${lines.join('\n')}\n`
}
