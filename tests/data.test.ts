import { describe, expect, test } from 'bun:test'
import { ClaimKind, dateRange } from 'family-engine'
import { eventData } from '../src/data/events'
import { evidenceData } from '../src/data/evidence'
import type { PersonId } from '../src/data/ids'
import { getPerson, people, personIds, rootId, unions } from '../src/data/people'
import { family } from '../src/family'
import { events } from '../src/family/events'
import { relations } from '../src/family/relations'

const life = (id: PersonId) => getPerson(id).life
const year = (n: number) => Math.floor(n / 10000)

describe('the facts make sense', () => {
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
    for (const { date, people: who } of eventData)
      for (const id of who) {
        const { birth, death, missing } = life(id)
        const end = death ?? missing
        if (birth) expect(dateRange(date)[1], `${date} ${id}`).toBeGreaterThanOrEqual(dateRange(birth)[0])
        if (end) expect(dateRange(date)[0], `${date} ${id}`).toBeLessThanOrEqual(dateRange(end)[1])
      }
  })
  test('evidence speaks of links that are on the tree', () => {
    for (const e of evidenceData) {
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
  test('everyone but the root and their parents has evidence', () => {
    const known = [rootId, ...unions.find((u) => u.children.includes(rootId))!.parents]
    for (const id of personIds) if (!known.includes(id)) expect(family.statusOf(id), id).toBeDefined()
  })
  test('every person has both languages', () => {
    for (const [id, p] of Object.entries(people))
      expect(Boolean(p.name.ru && p.name.en && p.text.ru && p.text.en), id).toBe(true)
  })
})

test('births and deaths reach the timeline once', () => {
  expect(events.filter((e) => e.text.includes('Клавдия Павловна')).map((e) => `${e.year} ${e.text}`)).toEqual([
    '1922 Родилась Клавдия Павловна Скриница',
    '1994 Умерла Клавдия Павловна Скриница, 72 года',
  ])
  expect(events.filter((e) => e.year === '1802')).toHaveLength(1)
  expect(relations[0].title).toBe('Василий и Клавдия → Наталья Яковлева')
})
