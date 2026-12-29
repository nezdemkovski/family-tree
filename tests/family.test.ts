import { describe, expect, test } from 'bun:test'
import { createTree } from '../src/tree/tree'
import { nezdemkovski } from '../src/trees/nezdemkovski'
import { PersonId } from '../src/trees/nezdemkovski/ids'
import { trees } from './trees'

const { kinshipOf, root } = createTree(nezdemkovski)
const label = (from: PersonId, to: string = root) => kinshipOf(from, to)?.label

describe('our family', () => {
  test('ancestors of the root', () => {
    expect(label(PersonId.NatalyaYakovleva)).toBe('мать')
    expect(label(PersonId.Nikolai)).toBe('дед')
    expect(label(PersonId.Klavdia)).toBe('бабушка')
    expect(label(PersonId.Pavel)).toBe('вероятно, прадед')
    expect(label(PersonId.Gavrilo)).toBe('возможно, прапрапрапрадед')
  })
  test('brothers and sisters of ancestors', () => {
    expect(label(PersonId.VasilyPavlovich)).toBe('брат бабушки')
    expect(label(PersonId.Konstantin)).toBe('вероятно, брат бабушки')
    expect(label(PersonId.Akilina)).toBe('вероятно, сестра прадеда')
    expect(label(PersonId.Feodosia)).toBe('возможно, сестра прапрапрадеда')
    expect(label(PersonId.VasilyPavlovich, PersonId.NatalyaYakovleva)).toBe('дядя')
    // he is surely Klavdia's brother, but their father is only likely
    expect(label(PersonId.VasilyPavlovich, PersonId.Klavdia)).toBe('брат')
    expect(label(PersonId.Pavel, PersonId.VasilyPavlovich)).toBe('вероятно, отец')
  })
  test('brother, sister and nephew of the root', () => {
    expect(label(PersonId.Dmitry)).toBe('брат')
    expect(label(PersonId.Yana)).toBe('сестра')
    expect(label(PersonId.Michal)).toBe('племянник')
  })
  test('the families of the uncles', () => {
    expect(label(PersonId.Viktor)).toBe('дядя')
    expect(label(PersonId.Lyudmila)).toBe('жена дяди')
    expect(label(PersonId.Galina, PersonId.Viktor)).toBe('бывшая жена')
    expect(label(PersonId.Svetlana, PersonId.Viktor)).toBe('жена')
    expect(label(PersonId.Sergey)).toBe('двоюродный брат')
    expect(label(PersonId.Sergey, PersonId.AleksandrViktorovich)).toContain('брат')
    expect(label(PersonId.Timur)).toBe('двоюродный племянник')
  })
  test('relatives by marriage', () => {
    expect(label(PersonId.Nikolai, PersonId.NatalyaYakovleva)).toBe('отец мужа')
    expect(label(PersonId.Klavdia, PersonId.Vasily)).toBe('жена')
    expect(label(PersonId.Nikolai, PersonId.Vasily)).toBe('отец мужа дочери')
  })
})

describe.each(trees)('the tree of %s', (_, data) => {
  const { unions } = data
  const { personIds, kinshipOf, cloth } = createTree(data)
  const { columnOf, generationOf } = cloth

  test('everyone is related to everyone', () => {
    for (const a of personIds)
      for (const b of personIds) if (a !== b) expect(kinshipOf(a, b), `${a} ${b}`).not.toBeNull()
  })
  test('everyone has a place, in the right generation, without overlaps', () => {
    for (const { parents, children } of unions)
      for (const p of parents) for (const c of children) expect(generationOf(c)).toBe(generationOf(p) + 1)
    for (const a of personIds)
      for (const b of personIds)
        if (a < b && generationOf(a) === generationOf(b))
          expect(Math.abs(columnOf(a) - columnOf(b)), `${a} ${b}`).toBeGreaterThanOrEqual(15)
  })
  test('branches of different families never touch', () => {
    const branches = unions.map(({ parents, children }) => {
      const xs = [...parents, ...children].map((id) => columnOf(id))
      return { parents, generation: generationOf(parents[0]), from: Math.min(...xs), to: Math.max(...xs) }
    })
    for (const [i, a] of branches.entries())
      for (const b of branches.slice(i + 1))
        // two marriages of one person meet at that person, and the engine draws them on different lanes
        if (a.generation === b.generation && !a.parents.some((p) => b.parents.includes(p)))
          expect(a.to < b.from || b.to < a.from).toBe(true)
  })
  test('no one is their own ancestor', () => {
    const parentsOf = (id: string) => unions.filter((u) => u.children.includes(id)).flatMap((u) => u.parents)
    const climb = (id: string, below: string[]) => {
      expect(below).not.toContain(id)
      for (const parent of parentsOf(id)) climb(parent, [...below, id])
    }
    for (const id of personIds) climb(id, [])
  })
})
