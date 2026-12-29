import type { Bilingual } from './text'

/**
 * Dates are written in EDTF, the standard for uncertain dates:
 *   1912-05-08   a day          1912-03     a month       1802        a year
 *   1870~        about 1870     1821-02-06? probably      1838/1842   between the two
 *   1927/..      from 1927 on
 */
export enum Sign {
  About = '~',
  Probably = '?',
  Open = '..',
}
type Point = { year: number; month?: number; day?: number }
type Parsed = { from: Point; to?: Point; open: boolean; about: boolean; probably: boolean }

export function parseDate(text: string): Parsed {
  const [, start, sign, end] = /^([\d-]+)([~?]?)(?:\/([\d-]+|\.\.))?$/.exec(text) ?? []
  if (!start) throw new Error(`Not a date: ${text}`)
  const point = (part: string): Point => {
    const [year, month, day] = part.split('-').map(Number)
    return { year, month, day }
  }
  return {
    from: point(start),
    to: end && end !== Sign.Open ? point(end) : undefined,
    open: end === Sign.Open,
    about: sign === Sign.About,
    probably: sign === Sign.Probably,
  }
}

const monthsRu = 'января февраля марта апреля мая июня июля августа сентября октября ноября декабря'.split(' ')
const monthsRuAlone = 'январь февраль март апрель май июнь июль август сентябрь октябрь ноябрь декабрь'.split(' ')
const monthsEn = 'January February March April May June July August September October November December'.split(' ')

/** «ок. 1870», «1888/89» */
export function yearLabel(text: string): Bilingual {
  const { from, to, about } = parseDate(text)
  const years = to ? `${from.year}/${String(to.year).slice(-2)}` : `${from.year}`
  return { ru: about ? `ок. ${years}` : years, en: about ? `c. ${years}` : years }
}

/** The part of a date after the year: «8 мая», «март», «вероятно, 6 февраля». */
export function dayLabel(text: string): Bilingual {
  const { from, probably } = parseDate(text)
  if (!from.month) return { ru: '', en: '' }
  const month = from.month - 1
  const ru = from.day ? `${from.day} ${monthsRu[month]}` : monthsRuAlone[month]
  const en = from.day ? `${from.day} ${monthsEn[month]}` : monthsEn[month]
  return { ru: probably ? `вероятно, ${ru}` : ru, en: probably ? `probably ${en}` : en }
}

const two = (n: number) => String(n).padStart(2, '0')
/** «27.11.1989», or the year when the day is not known. */
export function fullLabel(text: string): Bilingual {
  const { year, month, day } = parseDate(text).from
  if (!month || !day) return yearLabel(text)
  return { ru: `${two(day)}.${two(month)}.${year}`, en: `${day} ${monthsEn[month - 1]} ${year}` }
}

const code = ({ year, month, day }: Point, rest: number) => year * 10000 + (month ?? rest) * 100 + (day ?? rest)

/** The earliest and the latest day a date can mean, as numbers like 19120508. */
export function dateRange(text: string): [number, number] {
  const { from, to, open, about } = parseDate(text)
  const slack = about ? 5 : 0
  const last = to ?? from
  return [
    code({ ...from, year: from.year - slack }, 0),
    open ? Infinity : code({ ...last, year: last.year + slack }, 99),
  ]
}
export const byDate = (a: string, b: string) => dateRange(a)[0] - dateRange(b)[0]
