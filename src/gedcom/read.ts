import type { Life } from '../family/date'
import type { UnionOf } from '../family/graph'
import type { Sex } from '../family/kinship'
import { fromGedcomDate } from './date'

type Node = { tag: string; ref?: string; value: string; children: Node[] }

/** GEDCOM is a list of lines with levels; this turns it into a tree. */
export function parseGedcom(text: string): Node[] {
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
      if (tag === 'CONC' || tag === 'CONT') {
        parent.value += (tag === 'CONT' ? '\n' : '') + value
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

const all = (node: Node, tag: string) => node.children.filter((c) => c.tag === tag)
const first = (node: Node | undefined, ...path: string[]): Node | undefined =>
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

/** People and families of a GEDCOM file in the shape our tree uses. */
export function readGedcom(text: string): { people: ReadPerson[]; unions: UnionOf<string>[] } {
  const records = parseGedcom(text)
  const people = records
    .filter((r) => r.tag === 'INDI' && r.ref)
    .map((r): ReadPerson => {
      const names = all(r, 'NAME').map((n) => {
        const [, given = '', surname = ''] = /^([^/]*)(?:\/([^/]*)\/)?/.exec(n.value) ?? []
        return { given: given.trim(), surname: surname.trim(), type: first(n, 'TYPE')?.value }
      })
      const main = names.find((n) => n.type !== 'married') ?? names[0] ?? { given: '', surname: '' }
      const married =
        names.find((n) => n.type === 'married')?.surname ?? first(r, 'NAME', '_MARNM')?.value.replaceAll('/', '')
      const unclear: string[] = []
      const date = (tag: string) => {
        const written = first(r, tag, 'DATE')?.value
        const read = written && fromGedcomDate(written)
        if (written && !read) unclear.push(`${tag} ${written}`)
        return read || undefined
      }
      const event = (type: string) => {
        const found = all(r, 'EVEN').find((e) => first(e, 'TYPE')?.value === type)
        return fromGedcomDate(first(found, 'DATE')?.value ?? '')
      }
      const life = {
        birth: date('BIRT'),
        death: date('DEAT'),
        missing: event('Missing'),
        mentioned: event('Mentioned'),
      }
      const sex = first(r, 'SEX')?.value.toLowerCase()
      return {
        id: r.ref!.slice(1, -1),
        given: main.given,
        surname: main.surname,
        marriedSurname: married || undefined,
        sex: sex === 'm' || sex === 'f' ? sex : undefined,
        life: Object.fromEntries(Object.entries(life).filter(([, v]) => v)),
        notes: all(r, 'NOTE').map((n) => n.value),
        unclear,
      }
    })
  const adoptedIn = (child: string, familyId: string) =>
    records
      .find((r) => r.ref === `@${child}@`)
      ?.children.some((c) => c.tag === 'FAMC' && c.value === familyId && first(c, 'PEDI')?.value === 'adopted') ?? false
  const unions = records
    .filter((r) => r.tag === 'FAM')
    .map((r): UnionOf<string> => {
      const refs = (...tags: string[]) => tags.flatMap((t) => all(r, t)).map((n) => n.value.slice(1, -1))
      const children = refs('CHIL')
      const adopted = children.filter((c) => adoptedIn(c, r.ref!))
      return {
        parents: refs('HUSB', 'WIFE'),
        children,
        ...(adopted.length ? { adopted } : {}),
        ...(first(r, 'DIV') ? { divorced: true } : {}),
      }
    })
  return { people, unions }
}
