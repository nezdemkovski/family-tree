// Compares a GEDCOM file with the tree and prints drafts for the people it adds.
// bun scripts/import-gedcom.ts path/to/file.ged
// Nothing is written: names need an English spelling, links need evidence, and living people your consent.
import { readFile } from 'node:fs/promises'
import { people, personIds, unions } from '../src/data/people'
import type { PersonId } from '../src/data/types'
import { dateRange } from '../src/family/date'
import { readGedcom, type ReadPerson } from '../src/gedcom/read'
import { nameParts } from '../src/gedcom/write'

const path = process.argv[2]
if (!path) throw new Error('Give a file: bun scripts/import-gedcom.ts family.ged')
const file = readGedcom(await readFile(path, 'utf8'))

const year = (date?: string) => date && Math.floor(dateRange(date)[0] / 10000)
const plain = (s: string) => s.toLowerCase().replaceAll('ё', 'е').trim()

/** The same first name and one of the surnames, and birth years that do not contradict each other. */
function findOurs(p: ReadPerson): PersonId | undefined {
  const theirs = [p.surname, p.marriedSurname].filter(Boolean).map((s) => plain(s!))
  const found = personIds.filter((id) =>
    [people[id].name.ru, people[id].name.en].some((name) => {
      const { given, surname, birthSurname } = nameParts(name)
      const [a, b] = [year(p.life.birth), year(people[id].life.birth)]
      if (a && b && Math.abs(a - b) > 5) return false
      // some of our people have no known surname
      if (!surname && !theirs.length) return plain(given) === plain(p.given)
      return (
        plain(given).split(' ')[0] === plain(p.given).split(' ')[0] &&
        [surname, birthSurname].some((s) => s && theirs.includes(plain(s)))
      )
    }),
  )
  return found.length === 1 ? found[0] : undefined
}

const known = new Map(file.people.map((p) => [p.id, findOurs(p)]))
const quote = (s: string) => `'${s.replaceAll('\\', '\\\\').replaceAll("'", "\\'")}'`
const ref = (id: string) => quote(known.get(id) ?? id)

console.log(
  `// ${file.people.length} people in the file, ${[...known.values()].filter(Boolean).length} already on the tree`,
)
for (const p of file.people) {
  const ours = known.get(p.id)
  if (!ours) continue
  for (const key of ['birth', 'death'] as const) {
    const [theirs, mine] = [p.life[key], people[ours].life[key as 'birth']]
    if (theirs && theirs !== mine) console.log(`// ${ours}: ${key} ${theirs} in the file, ${mine ?? 'unknown'} here`)
  }
}

console.log('\n// people.ts')
for (const p of file.people) {
  if (known.get(p.id)) continue
  const name = [p.given, p.marriedSurname ?? p.surname, p.marriedSurname && p.surname && `(${p.surname})`]
    .filter(Boolean)
    .join(' ')
  const life = Object.entries(p.life).map(([k, v]) => `${k}: ${quote(v)}`)
  console.log(`${p.id}: {
  name: { ru: ${quote(name)}, en: ${quote(name)} }, // TODO: the other language
  life: { ${life.join(', ')} },${p.unclear.length ? ` // not understood: ${p.unclear.join('; ')}` : ''}
  sex: '${p.sex ?? 'm'}',${p.sex ? '' : ' // TODO: not given'}
  family: 'yakovlev', // TODO
  text: { ru: ${quote(p.notes[0] ?? '')}, en: '' },
  sources: [],
},`)
}

console.log('\n// unions')
for (const u of file.unions) {
  if ([...u.parents, ...u.children].every((id) => known.get(id))) {
    const same = unions.some((o) => u.parents.every((p) => o.parents.includes(known.get(p)!)))
    if (same) continue
  }
  const extra = [u.adopted && `adopted: [${u.adopted.map(ref).join(', ')}]`, u.divorced && 'divorced: true'].filter(
    Boolean,
  )
  console.log(
    `{ parents: [${u.parents.map(ref).join(', ')}], children: [${u.children.map(ref).join(', ')}]${extra.map((e) => `, ${e}`).join('')} },`,
  )
}
