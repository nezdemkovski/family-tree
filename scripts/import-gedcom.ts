// Compares a GEDCOM file with the tree and prints drafts for the people it adds.
// bun scripts/import-gedcom.ts path/to/file.ged
// Nothing is written: names need an English spelling, links need evidence, and living people your consent.
import { dateRange, LifeEventKind, Sex } from 'family-engine'
import { nameParts, readGedcom, type ReadPerson } from 'family-engine/gedcom'
import { readFile } from 'node:fs/promises'
import { Family, PersonId } from '../src/trees/nezdemkovski/ids'
import { people, unions } from '../src/trees/nezdemkovski/people'

const path = process.argv[2]
if (!path) throw new Error('Give a file: bun scripts/import-gedcom.ts family.ged')
const file = readGedcom(await readFile(path, 'utf8'))

const year = (date?: string) => date && Math.floor(dateRange(date)[0] / 10000)
const plain = (s: string) => s.toLowerCase().replaceAll('ё', 'е').trim()

/** The same first name and one of the surnames, and birth years that do not contradict each other. */
function findOurs(p: ReadPerson): PersonId | undefined {
  const theirs = [p.surname, p.marriedSurname].filter(Boolean).map((s) => plain(s!))
  const found = Object.values(PersonId).filter((id) =>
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
/** The name of a member of an enum: what we write in the code for a value. */
const memberOf = (members: Record<string, string>, value: string) =>
  Object.keys(members).find((name) => members[name] === value) ?? value
const ref = (id: string) => `PersonId.${memberOf(PersonId, known.get(id) ?? id)}`

console.log(
  `// ${file.people.length} people in the file, ${[...known.values()].filter(Boolean).length} already on the tree`,
)
for (const p of file.people) {
  const ours = known.get(p.id)
  if (!ours) continue
  for (const key of [LifeEventKind.Birth, LifeEventKind.Death] as const) {
    const [theirs, mine] = [p.life[key], people[ours].life[key]]
    if (theirs && theirs !== mine) console.log(`// ${ours}: ${key} ${theirs} in the file, ${mine ?? 'unknown'} here`)
  }
}

const added = file.people.filter((p) => !known.get(p.id))
console.log('\n// PersonId in ids.ts, TODO: give them names')
for (const { id } of added) console.log(`${id} = ${quote(id)},`)

console.log('\n// people.ts')
for (const p of added) {
  const name = [p.given, p.marriedSurname ?? p.surname, p.marriedSurname && p.surname && `(${p.surname})`]
    .filter(Boolean)
    .join(' ')
  const life = Object.entries(p.life).map(([k, v]) => `${k}: ${quote(v)}`)
  console.log(`[${ref(p.id)}]: {
  name: { ru: ${quote(name)}, en: ${quote(name)} }, // TODO: the other language
  life: { ${life.join(', ')} },${p.unclear.length ? ` // not understood: ${p.unclear.join('; ')}` : ''}
  sex: Sex.${memberOf(Sex, p.sex ?? Sex.Male)},${p.sex ? '' : ' // TODO: not given'}
  family: Family.${memberOf(Family, Family.Yakovlev)}, // TODO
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
