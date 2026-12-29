import { describe, expect, test } from 'bun:test'
import { dayLabel, LifeEventKind, lifeEvents, lifeLabel, parseDate, Sex, yearLabel } from '../src'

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
    expect(lifeLabel({ birth: '1804~', death: '1864-07-03' }, Sex.Female).ru).toBe('ок. 1804 – 1864')
    expect(lifeLabel({ birth: '1912-05-08', death: '1958-11-28' }, Sex.Male).ru).toBe('1912–1958')
    expect(lifeLabel({ birth: '1906', missing: '1944-06' }, Sex.Male).ru).toBe('1906 – пропал в 1944')
    expect(lifeLabel({ death: '1906-10-10' }, Sex.Female).ru).toBe('умерла в 1906')
    expect(lifeLabel({ death: '2006~' }, Sex.Male)).toEqual({ ru: 'умер около 2006', en: 'died c. 2006' })
    expect(lifeLabel({ mentioned: '1927/..' }, Sex.Female).en).toBe('mentioned from 1927')
    expect(lifeLabel({ birth: '1989-11-27' }, Sex.Male, true)).toEqual({
      ru: 'р. 27.11.1989',
      en: 'b. 27 November 1989',
    })
    expect(lifeLabel({}, Sex.Female).ru).toBe('годы неизвестны')
  })
  test('ages at death', () => {
    const died = (birth: string, death: string) => {
      const events = lifeEvents({ name: { ru: 'Анна', en: 'Anna' }, sex: Sex.Female, life: { birth, death } })
      return events.find((e) => e.kind === LifeEventKind.Death)!.text.ru
    }
    expect(died('1919-02-20', '2003-02-19')).toBe('Умерла Анна, 83 года')
    expect(died('1919-02-20', '2003-02-20')).toBe('Умерла Анна, 84 года')
    expect(died('1900-01-01', '1901-01-01')).toBe('Умерла Анна, 1 год')
    expect(died('1900-01-01', '1951-01-01')).toBe('Умерла Анна, 51 год')
    expect(died('1900-01-01', '2011-01-01')).toBe('Умерла Анна, 111 лет')
    expect(died('1931', '1982-10-06')).toBe('Умерла Анна')
  })
  test('only a definite date is an event', () => {
    const life = { birth: '1870~', death: '1942/1943', missing: '1944-06' }
    const events = lifeEvents({ name: { ru: 'Яков', en: 'Yakov' }, sex: Sex.Male, life })
    expect(events.map((e) => e.text.en)).toEqual(['Yakov went missing'])
  })
  test('a wrong date is an error', () => expect(() => parseDate('8 мая 1912')).toThrow())
})
