import { expect, test } from 'bun:test'
import { fold, foldedIn } from '../src/tree/folding'
import { createTree } from '../src/tree/tree'
import { nezdemkovski } from '../src/trees/nezdemkovski'
import { PersonId } from '../src/trees/nezdemkovski/ids'
import { trees } from './trees'

test.each(trees)('nothing on the page of %s names a folded person', (_, data) => {
  const { data: _all, ...page } = createTree(fold(data))
  const shown = JSON.stringify(page)
  for (const id of foldedIn(data)) {
    expect(shown).not.toContain(`"${id}"`)
    expect(shown).not.toContain(`](${id})`)
    expect(shown).not.toContain(data.people[id].name.ru)
  }
})

test('brothers and sisters stay, their families are folded', () => {
  const { people, unions } = fold(nezdemkovski)
  for (const id of [PersonId.AleksandrVasilievich, PersonId.Viktor, PersonId.Dmitry, PersonId.Yana])
    expect(Object.keys(people)).toContain(id)
  for (const id of [PersonId.Lyudmila, PersonId.Martyna, PersonId.Michal, PersonId.Timur])
    expect(Object.keys(people)).not.toContain(id)
  expect(unions.some((u) => u.parents.includes(PersonId.Viktor))).toBe(false)
})
