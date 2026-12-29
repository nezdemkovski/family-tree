import { describe, expect, test } from 'bun:test'
import { personIds, rootId, unions } from '../src/data/people'
import type { PersonId } from '../src/data/types'
import { family, kinshipOf, placeOf } from '../src/family'
import { createGraph } from '../src/family/graph'
import { createKinship, type Sex } from '../src/family/kinship'
import { layout } from '../src/family/layout'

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
      for (const p of parents) for (const c of children) expect(placeOf(c).generation).toBe(placeOf(p).generation + 1)
    for (const a of personIds)
      for (const b of personIds)
        if (a < b && placeOf(a).generation === placeOf(b).generation)
          expect(Math.abs(placeOf(a).x - placeOf(b).x), `${a} ${b}`).toBeGreaterThanOrEqual(15)
  })
  test('branches of different families never touch', () => {
    const branches = unions.map(({ parents, children }) => {
      const xs = [...parents, ...children].map((id) => placeOf(id).x)
      return { generation: placeOf(parents[0]).generation, from: Math.min(...xs), to: Math.max(...xs) }
    })
    for (const [i, a] of branches.entries())
      for (const b of branches.slice(i + 1))
        if (a.generation === b.generation) expect(a.to < b.from || b.to < a.from).toBe(true)
  })
  test('no one is their own ancestor', () => {
    for (const id of personIds) for (const p of family.parentsOf(id)) expect(family.lineOf(p).has(id)).toBe(false)
  })
})

// an invented family with cousins, nephews and descendants
const big = createGraph<string>([
  { parents: ['Old M', 'Old F'], children: ['A M', 'B F'] },
  { parents: ['A M', 'Aw F'], children: ['A1 M', 'A2 F'] },
  { parents: ['B F', 'Bh M'], children: ['B1 F'] },
  { parents: ['A1 M', 'A1w F'], children: ['A11 M', 'A12 F'] },
  { parents: ['B1 F', 'B1h M'], children: ['B11 M'] },
  { parents: ['B11 M', 'B11w F'], children: ['B111 F'] },
  { parents: ['A2 F', 'A2h M'], children: [] },
])
const sex = (id: string) => id.split(' ')[1].toLowerCase() as Sex
const kin = createKinship(big, 'A11 M', sex, () => 0)
const both = (a: string, b: string) => [kin(a, b)!.ru, kin(a, b)!.en]

describe('kinship terms', () => {
  test.each([
    ['A1 M', 'A2 F', 'брат', 'brother'],
    ['A2 F', 'A11 M', 'тётя', 'aunt'],
    ['A11 M', 'A2 F', 'племянник', 'nephew'],
    ['B F', 'A11 M', 'сестра деда', 'grandfather’s sister'],
    ['A12 F', 'B F', 'внучатая племянница', 'great-niece'],
    ['A1 M', 'B1 F', 'двоюродный брат', 'first cousin'],
    ['B11 M', 'A12 F', 'троюродный брат', 'second cousin'],
    ['B1 F', 'A11 M', 'двоюродная тётя', 'first cousin once removed'],
    ['A11 M', 'B1 F', 'двоюродный племянник', 'first cousin once removed'],
    ['Old M', 'B111 F', 'прапрадед', 'great-great-grandfather'],
    ['B111 F', 'Old F', 'праправнучка', 'great-great-granddaughter'],
    ['A2h M', 'A11 M', 'муж тёти', 'aunt’s husband'],
    ['Bh M', 'A M', 'муж сестры', 'sister’s husband'],
    ['A1w F', 'Old F', 'жена внука', 'grandson’s wife'],
  ])('%s to %s', (a, b, ru, en) => expect(both(a, b)).toEqual([ru, en]))
})

test('descendants, partners and cousins find a place without overlaps', () => {
  for (const root of ['A11 M', 'A2 F', 'B1 F', 'B11 M', 'B111 F', 'Old M']) {
    const places = [...layout(big, root, () => 7)]
    for (const [a, p] of places)
      for (const [b, q] of places)
        if (a !== b && p.generation === q.generation)
          expect(Math.abs(p.x - q.x), `${root}: ${a} ${b}`).toBeGreaterThanOrEqual(13)
  }
  expect(layout(big, 'Old M', () => 7).size).toBe(17)
  expect(layout(big, 'A11 M', () => 7).size).toBe(17)
})

describe('second marriages, divorce and adoption', () => {
  const graph = createGraph<string>([
    { parents: ['Dad M', 'Mum F'], children: ['Me M', 'Sis F', 'Ward M'], adopted: ['Ward M'], divorced: true },
    { parents: ['Dad M', 'Wife2 F'], children: ['HalfD F'] },
    { parents: ['Mum F', 'Man2 M'], children: ['HalfM M'] },
    { parents: ['Ex M', 'Wife2 F'], children: ['Step M'], divorced: true },
    { parents: ['Birth F'], children: ['Ward M'] },
    { parents: ['Gran F'], children: ['Birth F'] },
    { parents: ['Grandpa M'], children: ['Dad M'] },
    { parents: ['Ward M', 'WardWife F'], children: ['WardKid F'] },
    { parents: ['InLaw M'], children: ['WardWife F'] },
  ])
  const kin = createKinship(graph, 'Me M', sex, () => 0)
  test.each([
    ['Dad M', 'Mum F', 'бывший муж', 'former husband'],
    ['Mum F', 'Dad M', 'бывшая жена', 'former wife'],
    ['Grandpa M', 'Mum F', 'отец бывшего мужа', 'former husband’s father'],
    ['Wife2 F', 'Me M', 'мачеха', 'stepmother'],
    ['Man2 M', 'Sis F', 'отчим', 'stepfather'],
    ['Me M', 'Wife2 F', 'пасынок', 'stepson'],
    ['Sis F', 'Man2 M', 'падчерица', 'stepdaughter'],
    ['HalfD F', 'Me M', 'единокровная сестра', 'half-sister'],
    ['HalfM M', 'Me M', 'единоутробный брат', 'half-brother'],
    ['Sis F', 'Me M', 'сестра', 'sister'],
    ['Step M', 'Me M', 'сводный брат', 'stepbrother'],
    ['Me M', 'Step M', 'сводный брат', 'stepbrother'],
    ['Dad M', 'Ward M', 'приёмный отец', 'adoptive father'],
    ['Ward M', 'Mum F', 'приёмный сын', 'adopted son'],
    ['Ward M', 'Me M', 'приёмный брат', 'adoptive brother'],
    ['Birth F', 'Ward M', 'мать', 'mother'],
    ['Gran F', 'Ward M', 'бабушка', 'grandmother'],
    ['Grandpa M', 'Ward M', 'дед (по усыновлению)', 'grandfather (by adoption)'],
    ['WardKid F', 'Me M', 'племянница (по усыновлению)', 'niece (by adoption)'],
  ])('%s to %s', (a, b, ru, en) => expect([kin(a, b)!.ru, kin(a, b)!.en]).toEqual([ru, en]))

  test('everyone still finds a place', () => {
    for (const root of graph.people) {
      const places = layout(graph, root, () => 8)
      expect(places.size, root).toBe(graph.people.length)
      for (const [a, p] of places)
        for (const [b, q] of places)
          if (a < b && p.generation === q.generation)
            expect(Math.abs(p.x - q.x), `${root}: ${a} ${b}`).toBeGreaterThanOrEqual(15)
    }
  })
})
