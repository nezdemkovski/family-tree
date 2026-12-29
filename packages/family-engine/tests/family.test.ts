import { describe, expect, test } from 'bun:test'
import { ClaimKind, createFamily, Status, type Evidence, type Sex, type Union } from '../src'

/** An invented family. The sex of a person is the last letter of the name. */
function family(unions: Union<string>[], evidence?: Evidence<string>[]) {
  const names = [...new Set(unions.flatMap((u) => [...u.parents, ...u.children]))]
  const people = Object.fromEntries(names.map((id) => [id, { sex: id.split(' ')[1].toLowerCase() as Sex }]))
  const from = (root = names[0]) => createFamily({ root, people, unions, evidence })
  return Object.assign(from, { people: names })
}

// cousins, nephews and descendants
const big = family([
  { parents: ['Old M', 'Old F'], children: ['A M', 'B F'] },
  { parents: ['A M', 'Aw F'], children: ['A1 M', 'A2 F'] },
  { parents: ['B F', 'Bh M'], children: ['B1 F'] },
  { parents: ['A1 M', 'A1w F'], children: ['A11 M', 'A12 F'] },
  { parents: ['B1 F', 'B1h M'], children: ['B11 M'] },
  { parents: ['B11 M', 'B11w F'], children: ['B111 F'] },
  { parents: ['A2 F', 'A2h M'], children: [] },
])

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
  ])('%s to %s', (a, b, ru, en) => expect(big().kinshipOf(a, b)!.label).toEqual({ ru, en }))
})

test('descendants, partners and cousins find a place without overlaps', () => {
  for (const root of ['A11 M', 'A2 F', 'B1 F', 'B11 M', 'B111 F', 'Old M']) {
    const places = [...big(root).layout(() => 7).places]
    for (const [a, p] of places)
      for (const [b, q] of places)
        if (a !== b && p.generation === q.generation)
          expect(Math.abs(p.x - q.x), `${root}: ${a} ${b}`).toBeGreaterThanOrEqual(13)
  }
  expect(big('Old M').layout(() => 7).places.size).toBe(17)
  expect(big('A11 M').layout(() => 7).places.size).toBe(17)
})

describe('second marriages, divorce and adoption', () => {
  const mixed = family([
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
  ])('%s to %s', (a, b, ru, en) => expect(mixed().kinshipOf(a, b)!.label).toEqual({ ru, en }))

  test('everyone still finds a place', () => {
    for (const root of mixed.people) {
      const { places, branches } = mixed(root).layout(() => 8)
      expect(places.size, root).toBe(mixed.people.length)
      for (const [a, p] of places)
        for (const [b, q] of places)
          if (a < b && p.generation === q.generation)
            expect(Math.abs(p.x - q.x), `${root}: ${a} ${b}`).toBeGreaterThanOrEqual(15)
      for (const [i, a] of branches.entries())
        for (const b of branches.slice(i + 1))
          if (a.generation === b.generation && a.lane === b.lane)
            expect(a.to < b.from || b.to < a.from, root).toBe(true)
    }
  })
})

describe('evidence', () => {
  const unions = [
    { parents: ['Dad M'], children: ['Me M'] },
    { parents: ['Grandpa M'], children: ['Dad M', 'Aunt F'] },
  ]
  const kin = (evidence: Evidence<string>[], a: string, b: string) =>
    family(unions, evidence)('Me M').kinshipOf(a, b)!.label.en
  const guess: Evidence<string> = {
    kind: ClaimKind.Parents,
    parents: ['Grandpa M'],
    child: 'Dad M',
    status: Status.Hypothesis,
  }

  test('a link nobody questioned is sure', () => expect(kin([], 'Grandpa M', 'Me M')).toBe('grandfather'))
  test('a chain is as reliable as its weakest link', () => {
    const likely: Evidence<string> = {
      kind: ClaimKind.Parents,
      parents: ['Dad M'],
      child: 'Me M',
      status: Status.Likely,
    }
    expect(kin([likely], 'Grandpa M', 'Me M')).toBe('probably grandfather')
    expect(kin([likely, guess], 'Grandpa M', 'Me M')).toBe('possibly grandfather')
  })
  test('brothers and sisters can be surer than their parents', () => {
    const siblings: Evidence<string> = {
      kind: ClaimKind.Siblings,
      siblings: ['Aunt F', 'Dad M'],
      status: Status.Confirmed,
    }
    expect(kin([guess, siblings], 'Aunt F', 'Me M')).toBe('aunt')
    expect(kin([guess, siblings], 'Grandpa M', 'Aunt F')).toBe('possibly father')
  })
  test('whoever married in is as sure as the marriage', () => {
    const couple: Evidence<string> = {
      kind: ClaimKind.Couple,
      couple: ['Aunt F', 'Uncle M'],
      status: Status.Family,
    }
    const married = [...unions, { parents: ['Aunt F', 'Uncle M'], children: [] }]
    expect(family(married, [couple])('Me M').statusOf('Uncle M')).toBe(Status.Family)
  })
})
