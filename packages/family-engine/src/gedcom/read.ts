import type { Union } from '../graph'
import type { Life } from '../life'
import { Sex } from '../words'
import { fromGedcomDate } from './date'
import { EventType, NameType, Pedigree, Tag } from './tags'

type Node = { tag: string; ref?: string; value: string; children: Node[] }

/** GEDCOM is a list of lines with levels; this turns it into a tree. */
function parseGedcom(text: string): Node[] {
  const roots: Node[] = []
  const open: Node[] = []
  text
    .replace(/^\uFEFF/, '')
    .split(/\r\n|\n|\r/)
    .forEach((line, i) => {
      if (!line.trim()) return
      const [, level, ref, tag, value = ''] = /^\s*(\d+) (?:(@[^@]+@) )?(\w+)(?: (.*))?$/.exec(line) ?? []
      if (!tag) throw new Error(`Line ${i + 1} is not GEDCOM: ${line.slice(0, 60)}`)
      const depth = Number(level)
      const parent = open[depth - 1]
      if (tag === Tag.Concatenation || tag === Tag.Continuation) {
        parent.value += (tag === Tag.Continuation ? '\n' : '') + value
        return
      }
      const node: Node = { tag, ref, value, children: [] }
      if (depth) parent.children.push(node)
      else roots.push(node)
      open.length = depth
      open.push(node)
    })
  return roots
}

const all = (node: Node, tag: Tag) => node.children.filter((c) => c.tag === tag)
const first = (node: Node | undefined, ...path: Tag[]): Node | undefined =>
  path.reduce<Node | undefined>((n, tag) => n && all(n, tag)[0], node)

export type ReadPerson = {
  id: string
  given: string
  surname: string
  marriedSurname?: string
  sex?: Sex
  life: Life
  notes: string[]
  /** dates that could not be understood, as written */
  unclear: string[]
}

/** People and families of a GEDCOM file in the shape of the engine. */
export function readGedcom(text: string): { people: ReadPerson[]; unions: Union<string>[] } {
  const records = parseGedcom(text)
  const people = records
    .filter((r) => r.tag === Tag.Individual && r.ref)
    .map((r): ReadPerson => {
      const names = all(r, Tag.Name).map((n) => {
        const [, given = '', surname = ''] = /^([^/]*)(?:\/([^/]*)\/)?/.exec(n.value) ?? []
        return { given: given.trim(), surname: surname.trim(), type: first(n, Tag.Type)?.value }
      })
      const main = names.find((n) => n.type !== NameType.Married) ?? names[0] ?? { given: '', surname: '' }
      const married =
        names.find((n) => n.type === NameType.Married)?.surname ??
        first(r, Tag.Name, Tag.MarriedName)?.value.replaceAll('/', '')
      const unclear: string[] = []
      const date = (tag: Tag) => {
        const written = first(r, tag, Tag.Date)?.value
        const read = written && fromGedcomDate(written)
        if (written && !read) unclear.push(`${tag} ${written}`)
        return read || undefined
      }
      const event = (type: EventType) => {
        const found = all(r, Tag.Event).find((e) => first(e, Tag.Type)?.value === type)
        return fromGedcomDate(first(found, Tag.Date)?.value ?? '')
      }
      const life = {
        birth: date(Tag.Birth),
        death: date(Tag.Death),
        missing: event(EventType.Missing),
        mentioned: event(EventType.Mentioned),
      }
      const sex = first(r, Tag.Sex)?.value.toLowerCase()
      return {
        id: r.ref!.slice(1, -1),
        given: main.given,
        surname: main.surname,
        marriedSurname: married || undefined,
        sex: Object.values(Sex).find((s) => s === sex),
        life: Object.fromEntries(Object.entries(life).filter(([, v]) => v)),
        notes: all(r, Tag.Note).map((n) => n.value),
        unclear,
      }
    })
  const adoptedIn = (child: string, familyId: string) =>
    records
      .find((r) => r.ref === `@${child}@`)
      ?.children.some(
        (c) =>
          c.tag === Tag.ChildInFamily && c.value === familyId && first(c, Tag.Pedigree)?.value === Pedigree.Adopted,
      ) ?? false
  const unions = records
    .filter((r) => r.tag === Tag.Family)
    .map((r): Union<string> => {
      const refs = (...tags: Tag[]) => tags.flatMap((t) => all(r, t)).map((n) => n.value.slice(1, -1))
      const children = refs(Tag.Child)
      const adopted = children.filter((c) => adoptedIn(c, r.ref!))
      return {
        parents: refs(Tag.Husband, Tag.Wife),
        children,
        ...(adopted.length ? { adopted } : {}),
        ...(first(r, Tag.Divorce) ? { divorced: true } : {}),
      }
    })
  return { people, unions }
}
