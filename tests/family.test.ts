import { describe, expect, test } from 'bun:test'
import { personIds, rootId, unions } from '../src/data/people'
import type { PersonId } from '../src/data/types'
import { kinshipOf } from '../src/family'
import { columnOf, generationOf } from '../src/lib/embroidery'

const label = (from: PersonId, to: PersonId = rootId) => kinshipOf(from, to)?.label

describe('our family', () => {
  test('ancestors of the root', () => {
    expect(label('mama')).toBe('мать')
    expect(label('nikolai')).toBe('дед')
    expect(label('klavdia')).toBe('бабушка')
    expect(label('pavel')).toBe('вероятно, прадед')
    expect(label('gavrilo')).toBe('возможно, прапрапрапрадед')
  })
  test('brothers and sisters of ancestors', () => {
    expect(label('vasp')).toBe('брат бабушки')
    expect(label('konst')).toBe('вероятно, брат бабушки')
    expect(label('akilina')).toBe('вероятно, сестра прадеда')
    expect(label('feodosia')).toBe('возможно, сестра прапрапрадеда')
    expect(label('vasp', 'mama')).toBe('дядя')
    // he is surely Klavdia's brother, but their father is only likely
    expect(label('vasp', 'klavdia')).toBe('брат')
    expect(label('pavel', 'vasp')).toBe('вероятно, отец')
  })
  test('relatives by marriage', () => {
    expect(label('nikolai', 'mama')).toBe('отец мужа')
    expect(label('klavdia', 'vasily')).toBe('жена')
    expect(label('nikolai', 'vasily')).toBe('отец мужа дочери')
  })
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
      return { generation: generationOf(parents[0]), from: Math.min(...xs), to: Math.max(...xs) }
    })
    for (const [i, a] of branches.entries())
      for (const b of branches.slice(i + 1))
        if (a.generation === b.generation) expect(a.to < b.from || b.to < a.from).toBe(true)
  })
  test('no one is their own ancestor', () => {
    const parentsOf = (id: PersonId) => unions.filter((u) => u.children.includes(id)).flatMap((u) => u.parents)
    const climb = (id: PersonId, below: PersonId[]) => {
      expect(below).not.toContain(id)
      for (const parent of parentsOf(id)) climb(parent, [...below, id])
    }
    for (const id of personIds) climb(id, [])
  })
})
