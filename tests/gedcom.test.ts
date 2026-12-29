import { expect, test } from 'bun:test'
import { readGedcom } from 'family-engine/gedcom'
import { gedcomOf } from '../src/tree/gedcom'
import { withoutLinks } from '../src/lib/personLinks'
import { createTree } from '../src/tree/tree'
import { nezdemkovski } from '../src/trees/nezdemkovski'
import { trees } from './trees'

const tree = createTree(nezdemkovski)
const { people, personIds } = tree
const { unions } = nezdemkovski
const text = gedcomOf(tree)
test.each(trees)('the file of %s is well formed', (_, data) => {
  const lines = gedcomOf(createTree(data)).replace('\uFEFF', '').trim().split('\n')
  expect(lines[0]).toBe('0 HEAD')
  expect(lines.at(-1)).toBe('0 TRLR')
  let level = 0
  for (const line of lines) {
    const next = Number(line.split(' ')[0])
    expect(next, line).toBeLessThanOrEqual(level + 1)
    expect(new TextEncoder().encode(line).length - line.length, line).toBeLessThan(256)
    expect(line.length, line).toBeLessThan(256)
    expect(line, line).not.toEndWith(' ')
    level = next
  }
  const refs = new Set(lines.flatMap((l) => /^0 (@[^@ ]+@)/.exec(l)?.[1] ?? []))
  for (const line of lines) for (const used of line.match(/@[^@ ]+@/g) ?? []) expect(refs.has(used), line).toBe(true)
})

test('nothing is lost on the way there and back', () => {
  const back = readGedcom(text)
  expect(back.unions).toEqual(
    unions.map((u) => ({
      ...u,
      parents: [...u.parents].map((p) => `I${p}`),
      children: u.children.map((c) => `I${c}`),
    })),
  )
  for (const id of personIds) {
    const p = back.people.find((x) => x.id === `I${id}`)!
    const { married: _, ...life } = people[id].life
    expect(p.life, id).toEqual(life)
    expect(p.sex).toBe(people[id].sex)
    expect(p.notes.at(-1), id).toBe(withoutLinks(people[id].text))
    expect(p.unclear).toEqual([])
  }
  const name = (id: string) => back.people.find((p) => p.id === id)!
  expect(name('Imama')).toMatchObject({
    given: 'Наталья Васильевна',
    surname: 'Нездемковская',
    marriedSurname: 'Яковлева',
  })
  expect(name('Iakilina')).toMatchObject({ surname: 'Скриница', marriedSurname: 'Поворознюк' })
  expect(name('Ivalentina')).toMatchObject({ surname: 'Есина', marriedSurname: 'Яковлева' })
  expect(name('Iefros')).toMatchObject({ surname: '', marriedSurname: 'Сероокая' })
})
