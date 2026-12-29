import { describe, expect, test } from 'bun:test'
import { eventData } from '../src/data/events'
import { evidenceData } from '../src/data/evidence'
import { getPerson, people, personIds, rootId, unions } from '../src/data/people'
import type { PersonId } from '../src/data/types'
import { events, relations, statusOf } from '../src/family'
import { ageAt, ageLabel, dateRange, dayLabel, lifeLabel, parseDate, yearLabel } from '../src/family/date'

const life = (id: PersonId) => getPerson(id).life
const year = (n: number) => Math.floor(n / 10000)

describe('dates', () => {
  test.each([
    ['1870~', 'ок. 1870', 'c. 1870'],
    ['1888/1889', '1888/89', '1888/89'],
    ['1802', '1802', '1802'],
  ])('year of %s', (date, ru, en) => expect(yearLabel(date)).toEqual({ ru, en }))
  test.each([
    ['1912-05-08', '8 мая', '8 May'],
    ['1912-03', 'март', 'March'],
    ['1821-02-06?', 'вероятно, 6 февраля', 'probably 6 February'],
    ['1802', '', ''],
  ])('day of %s', (date, ru, en) => expect(dayLabel(date)).toEqual({ ru, en }))
  test('life labels', () => {
    expect(lifeLabel({ birth: '1804~', death: '1864-07-03' }, 'f').ru).toBe('ок. 1804 – 1864')
    expect(lifeLabel({ birth: '1912-05-08', death: '1958-11-28' }, 'm').ru).toBe('1912–1958')
    expect(lifeLabel({ birth: '1906', missing: '1944-06' }, 'm').ru).toBe('1906 – пропал в 1944')
    expect(lifeLabel({ death: '1906-10-10' }, 'f').ru).toBe('умерла в 1906')
    expect(lifeLabel({ mentioned: '1927/..' }, 'f').en).toBe('mentioned from 1927')
    expect(lifeLabel({ birth: '1989-11-27' }, 'm', true)).toEqual({ ru: 'р. 27.11.1989', en: 'b. 27 November 1989' })
    expect(lifeLabel({}, 'f').ru).toBe('годы неизвестны')
  })
  test('ages', () => {
    expect(ageAt('1912-05-08', '1958-11-28')).toBe(46)
    expect(ageAt('1919-02-20', '2003-02-19')).toBe(83)
    expect(ageAt('1931', '1982-10-06')).toBeUndefined()
    expect([1, 22, 46, 51, 111].map((n) => ageLabel(n).ru)).toEqual(['1 год', '22 года', '46 лет', '51 год', '111 лет'])
  })
  test('a wrong date is an error', () => expect(() => parseDate('8 мая 1912')).toThrow())
})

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
      if ('parents' in e)
        for (const p of e.parents)
          expect(
            unions.some((u) => u.parents.includes(p) && u.children.includes(e.child)),
            `${p} ${e.child}`,
          ).toBe(true)
      if ('siblings' in e) expect(unions.some((u) => e.siblings.every((s) => u.children.includes(s)))).toBe(true)
      if ('couple' in e) expect(unions.some((u) => e.couple.every((s) => u.parents.includes(s)))).toBe(true)
    }
  })
  test('everyone but the root and their parents has evidence', () => {
    const known = [rootId, ...unions.find((u) => u.children.includes(rootId))!.parents]
    for (const id of personIds) if (!known.includes(id)) expect(statusOf(id), id).toBeDefined()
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
