import type { Both } from '../i18n'
import type { Sex } from './kinship'

/**
 * Dates are written in EDTF, the standard for uncertain dates:
 *   1912-05-08   a day          1912-03     a month       1802        a year
 *   1870~        about 1870     1821-02-06? probably      1838/1842   between the two
 *   1927/..      from 1927 on
 */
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
    to: end && end !== '..' ? point(end) : undefined,
    open: end === '..',
    about: sign === '~',
    probably: sign === '?',
  }
}

const monthsRu = 'января февраля марта апреля мая июня июля августа сентября октября ноября декабря'.split(' ')
const monthsRuAlone = 'январь февраль март апрель май июнь июль август сентябрь октябрь ноябрь декабрь'.split(' ')
const monthsEn = 'January February March April May June July August September October November December'.split(' ')

/** «ок. 1870», «1888/89» */
export function yearLabel(text: string): Both {
  const { from, to, about } = parseDate(text)
  const years = to ? `${from.year}/${String(to.year).slice(-2)}` : `${from.year}`
  return { ru: about ? `ок. ${years}` : years, en: about ? `c. ${years}` : years }
}

/** The part of a date after the year: «8 мая», «март», «вероятно, 6 февраля». */
export function dayLabel(text: string): Both {
  const { from, probably } = parseDate(text)
  if (!from.month) return { ru: '', en: '' }
  const month = from.month - 1
  const ru = from.day ? `${from.day} ${monthsRu[month]}` : monthsRuAlone[month]
  const en = from.day ? `${from.day} ${monthsEn[month]}` : monthsEn[month]
  return { ru: probably ? `вероятно, ${ru}` : ru, en: probably ? `probably ${en}` : en }
}

const two = (n: number) => String(n).padStart(2, '0')
function fullLabel(text: string): Both {
  const { year, month, day } = parseDate(text).from
  if (!month || !day) return yearLabel(text)
  return { ru: `${two(day)}.${two(month)}.${year}`, en: `${day} ${monthsEn[month - 1]} ${year}` }
}

/** What is known about the time a person lived. The rest is worked out from the first thing known. */
export type Life = {
  birth?: string
  death?: string
  /** went missing: the last date when they were known to be alive */
  missing?: string
  married?: string
  mentioned?: string
}

export function lifeLabel(life: Life, sex: Sex, exactBirth = false): Both {
  const { birth, death, missing, married, mentioned } = life
  const m = sex === 'm'
  if (birth && (death || missing)) {
    const [b, d] = [yearLabel(birth), yearLabel((death ?? missing)!)]
    const simple = /^\d+$/.test(b.ru) && /^\d+$/.test(d.ru) && !missing
    const dash = simple ? '–' : ' – '
    return {
      ru: `${b.ru}${dash}${missing ? (m ? 'пропал в ' : 'пропала в ') : ''}${d.ru}`,
      en: `${b.en}${dash}${missing ? 'missing ' : ''}${d.en}`,
    }
  }
  if (birth) {
    const b = exactBirth ? fullLabel(birth) : yearLabel(birth)
    return { ru: `р. ${b.ru}`, en: `b. ${b.en}` }
  }
  if (death) return { ru: `${m ? 'умер' : 'умерла'} в ${yearLabel(death).ru}`, en: `died ${yearLabel(death).en}` }
  if (married)
    return { ru: `${m ? 'женился в' : 'замужем с'} ${yearLabel(married).ru}`, en: `married ${yearLabel(married).en}` }
  if (mentioned) {
    const { from, to, open } = parseDate(mentioned)
    const years = to ? `${from.year}–${to.year}` : `${from.year}`
    const word = m ? 'упомянут' : 'упомянута'
    return open
      ? { ru: `${word} с ${years}`, en: `mentioned from ${years}` }
      : { ru: `${word} в ${years}`, en: `mentioned in ${years}` }
  }
  return { ru: 'годы неизвестны', en: 'dates unknown' }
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

const isDay = (text: string) => /^\d+-\d\d-\d\d$/.test(text)
/** Full years between two exact days. */
export function ageAt(birth: string | undefined, date: string): number | undefined {
  if (!birth || !isDay(birth) || !isDay(date)) return undefined
  return Math.floor((dateRange(date)[0] - dateRange(birth)[0]) / 10000)
}
export function ageLabel(age: number): Both {
  const [ten, one] = [age % 100, age % 10]
  const word = ten > 10 && ten < 20 ? 'лет' : one === 1 ? 'год' : one > 1 && one < 5 ? 'года' : 'лет'
  return { ru: `${age} ${word}`, en: `aged ${age}` }
}
