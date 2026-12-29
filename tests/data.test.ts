import { describe, expect, test } from 'bun:test'
import { ClaimKind, dateRange } from 'family-engine'
import { withoutLinks } from '../src/lib/personLinks'
import { eventId } from '../src/tree/events'
import { createTree } from '../src/tree/tree'
import { nezdemkovski } from '../src/trees/nezdemkovski'
import { PersonId } from '../src/trees/nezdemkovski/ids'
import { shipko } from '../src/trees/shipko'
import { PersonId as ShipkoId } from '../src/trees/shipko/ids'
import { trees } from './trees'

const year = (n: number) => Math.floor(n / 10000)

describe.each(trees)('the facts of %s make sense', (_, data) => {
  const { people, unions, events = {}, stories = [], evidence = [] } = data
  const personIds = Object.keys(people)
  const life = (id: string) => people[id].life
  const { family, isClosest } = createTree(data)

  test('nobody dies before being born', () => {
    for (const id of personIds) {
      const { birth, death, missing } = life(id)
      const end = death ?? missing
      if (birth && end) expect(dateRange(birth)[0], id).toBeLessThan(dateRange(end)[1])
    }
  })
  test('parents are 13 to 70 years older than their children and alive at their birth', () => {
    for (const { parents, children, adopted } of unions)
      for (const p of parents)
        for (const c of children) {
          const born = life(c).birth
          if (!born || adopted?.includes(c)) continue
          const own = life(p).birth
          if (own) {
            expect(year(dateRange(born)[1]) - year(dateRange(own)[0]), `${p} ${c}`).toBeGreaterThanOrEqual(13)
            expect(year(dateRange(born)[0]) - year(dateRange(own)[1]), `${p} ${c}`).toBeLessThanOrEqual(70)
          }
          const end = life(p).death
          // a father can die shortly before the birth
          if (end) expect(year(dateRange(born)[0]), `${p} ${c}`).toBeLessThanOrEqual(year(dateRange(end)[1]) + 1)
        }
  })
  test('events happen within the lives of their people', () => {
    for (const { date, people: who } of Object.values(events))
      for (const id of who) {
        const { birth, death, missing } = life(id)
        const end = death ?? missing
        if (birth) expect(dateRange(date)[1], `${date} ${id}`).toBeGreaterThanOrEqual(dateRange(birth)[0])
        if (end) expect(dateRange(date)[0], `${date} ${id}`).toBeLessThanOrEqual(dateRange(end)[1])
      }
  })
  test('stories go through the years and leave the dates to the events', () => {
    const tree = createTree(data)
    for (const [i, { steps }] of tree.stories.entries()) {
      const years = steps.map((s) => s.year)
      expect(years).toEqual([...new Set(years)].toSorted())
      for (const [n, { events: refs, more, text }] of stories[i].steps.entries()) {
        const told = refs.map((ref) => tree.events.find((e) => e.id === eventId(ref))?.year)
        expect(new Set(told), years[n]).toEqual(new Set([years[n]]))
        expect([more?.ru, more?.en, text?.ru, text?.en].join(' ')).not.toMatch(/\d{4}/)
      }
    }
  })
  test('every event on the timeline has a source', () => {
    for (const { year, text, people: who, sources } of createTree(data).events) {
      // of the living without documents only the name and the year are given
      if (who.every((id) => !people[id].sources.length)) continue
      expect(sources, `${year} ${text}`).not.toEqual([])
    }
  })
  test('dates of life rest on sources of the same person', () => {
    for (const id of personIds)
      for (const source of Object.values(people[id].lifeSources ?? {}).flat())
        expect(people[id].sources, id).toContain(source)
  })
  test('evidence speaks of links that are on the tree', () => {
    for (const e of evidence) {
      if (e.kind === ClaimKind.Parents)
        for (const p of e.parents)
          expect(
            unions.some((u) => u.parents.includes(p) && u.children.includes(e.child)),
            `${p} ${e.child}`,
          ).toBe(true)
      if (e.kind === ClaimKind.Siblings)
        expect(unions.some((u) => e.siblings.every((s) => u.children.includes(s)))).toBe(true)
      if (e.kind === ClaimKind.Couple)
        expect(unions.some((u) => e.couple.every((s) => u.parents.includes(s)))).toBe(true)
    }
  })
  test('everyone but the closest has evidence', () => {
    for (const id of personIds) if (!isClosest(id)) expect(family.statusOf(id), id).toBeDefined()
  })
  test('every person has both languages', () => {
    for (const [id, p] of Object.entries(people))
      expect(Boolean(p.name.ru && p.name.en && p.text.ru && p.text.en), id).toBe(true)
  })
})

test('births and deaths reach the timeline once', () => {
  const tree = createTree(nezdemkovski)
  const events = tree.events.map((e) => ({ ...e, text: withoutLinks(e.text) }))
  expect(events.filter((e) => e.text.includes('Клавдия Павловна')).map((e) => `${e.year} ${e.text}`)).toEqual([
    '1922 Родилась Клавдия Павловна Скриница',
    '1994 Умерла Клавдия Павловна Скриница, 72 года',
  ])
  expect(events.filter((e) => e.year === '1802')).toHaveLength(1)
  expect(withoutLinks(tree.relations[0].title)).toBe('Василий и Клавдия → Наталья Яковлева')
})

test('a link that rests on a patronymic makes the whole line behind it only likely', () => {
  const { kinshipOf, root } = createTree(shipko)
  const label = (id: ShipkoId) => kinshipOf(id, root)?.label
  expect(label(ShipkoId.Leonid)).toBe('прадед')
  expect(label(ShipkoId.Emelyan)).toBe('вероятно, прапрадед')
  expect(label(ShipkoId.Agrippina)).toBe('возможно, прапрабабушка')
  expect(label(ShipkoId.Nikolay1915)).toBe('вероятно, брат прабабушки')
})

test('families with pages of their own do not mix', () => {
  const [main, other] = [createTree(nezdemkovski), createTree(shipko)]
  expect(main.linkOf(PersonId.EkaterinaShipko)).toBe('./shipko/')
  expect(main.linkOf(PersonId.Yuri)).toBeUndefined()
  expect(other.linkOf(other.root)).toBeUndefined()
  // the husband is on her tree only as a way back
  const visitors = other.personIds.filter((id) => other.linkOf(id))
  expect(visitors.map((id) => [other.kinshipOf(id, other.root)?.label, other.linkOf(id)])).toEqual([['муж', '../']])
  expect(other.events.flatMap((e) => e.people)).not.toContain(visitors[0])
})
