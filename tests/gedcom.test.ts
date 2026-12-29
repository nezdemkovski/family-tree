import { expect, test } from 'bun:test'
import { getPerson, personIds, unions } from '../src/data/people'
import { fromGedcomDate, toGedcomDate } from '../src/gedcom/date'
import { parseGedcom, readGedcom } from '../src/gedcom/read'
import { nameParts, toGedcom } from '../src/gedcom/write'

test.each([
  ['1912-05-08', '8 MAY 1912'],
  ['1912-03', 'MAR 1912'],
  ['1802', '1802'],
  ['1870~', 'ABT 1870'],
  ['1838/1842', 'BET 1838 AND 1842'],
  ['1821-02-06?', 'EST 6 FEB 1821'],
  ['1927/..', 'FROM 1927'],
])('date %s', (edtf, gedcom) => {
  expect(toGedcomDate(edtf)).toBe(gedcom)
  expect(fromGedcomDate(gedcom)).toBe(edtf)
})
test('dates we cannot express are not guessed', () => {
  for (const text of ['BEF 1900', '(unknown)', '5 XYZ 1900', '']) expect(fromGedcomDate(text)).toBeUndefined()
})

test('names', () => {
  expect(nameParts('Феодосия Гавриловна')).toEqual({
    given: 'Феодосия Гавриловна',
    surname: '',
    birthSurname: undefined,
  })
  expect(nameParts('Наталья Яковлева (Нездемковская)')).toEqual({
    given: 'Наталья',
    surname: 'Яковлева',
    birthSurname: 'Нездемковская',
  })
  expect(nameParts('Natalya Yakovleva (née\u00a0Nezdemkovski)').birthSurname).toBe('Nezdemkovski')
})

const text = toGedcom()
test('the file is well formed', () => {
  const lines = text.replace('\uFEFF', '').trim().split('\n')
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
  const refs = new Set(lines.flatMap((l) => /^0 (@\w+@)/.exec(l)?.[1] ?? []))
  for (const line of lines) for (const used of line.match(/@\w+@/g) ?? []) expect(refs.has(used), line).toBe(true)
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
    const { married: _, ...life } = getPerson(id).life
    expect(p.life, id).toEqual(life)
    expect(p.sex).toBe(getPerson(id).sex)
    expect(p.notes.at(-1), id).toBe(getPerson(id).text)
    expect(p.unclear).toEqual([])
  }
  const name = (id: string) => back.people.find((p) => p.id === id)!
  expect(name('Imama')).toMatchObject({ given: 'Наталья', surname: 'Нездемковская', marriedSurname: 'Яковлева' })
  expect(name('Iakilina')).toMatchObject({ surname: 'Скриница', marriedSurname: 'Поворознюк' })
  expect(name('Ivalentina')).toMatchObject({ surname: '', marriedSurname: 'Яковлева' })
})

test('adoption and divorce are read, and a broken file is an error', () => {
  const { unions: read } = readGedcom(
    '0 HEAD\r\n0 @I1@ INDI\r\n1 NAME A /B/\r\n0 @I2@ INDI\r\n1 FAMC @F1@\r\n2 PEDI adopted\r\n0 @F1@ FAM\r\n1 HUSB @I1@\r\n1 CHIL @I2@\r\n1 DIV Y\r\n0 TRLR',
  )
  expect(read).toEqual([{ parents: ['I1'], children: ['I2'], adopted: ['I2'], divorced: true }])
  expect(() => parseGedcom('hello')).toThrow()
})
