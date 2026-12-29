import { expect, test } from 'bun:test'
import { nameParts, readGedcom } from '../src/gedcom'
import { fromGedcomDate, toGedcomDate } from '../src/gedcom/date'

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
  expect(nameParts('Natalya Yakovleva (née\u00a0Nezdemkovskaya)').birthSurname).toBe('Nezdemkovskaya')
})

test('adoption and divorce are read, and a broken file is an error', () => {
  const { unions: read } = readGedcom(
    '0 HEAD\r\n0 @I1@ INDI\r\n1 NAME A /B/\r\n0 @I2@ INDI\r\n1 FAMC @F1@\r\n2 PEDI adopted\r\n0 @F1@ FAM\r\n1 HUSB @I1@\r\n1 CHIL @I2@\r\n1 DIV Y\r\n0 TRLR',
  )
  expect(read).toEqual([{ parents: ['I1'], children: ['I2'], adopted: ['I2'], divorced: true }])
  expect(() => readGedcom('hello')).toThrow()
})
