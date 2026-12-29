import { dateRange, fullLabel, parseDate, yearLabel } from './date'
import type { Bilingual } from './text'
import { Sex } from './words'

/** What is known about the time a person lived, in EDTF. */
export type Life = {
  birth?: string
  death?: string
  /** went missing: the last date when they were known to be alive */
  missing?: string
  married?: string
  mentioned?: string
}

/** «1912–1958», «р. ок. 1870», or the first thing known: «упомянут в 1895». */
export function lifeLabel(life: Life, sex: Sex, exactBirth = false): Bilingual {
  const { birth, death, missing, married, mentioned } = life
  const m = sex === Sex.Male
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
  if (death) {
    const { ru, en } = yearLabel(death)
    // «умер около 2006», but «р. ок. 1870»
    const when = parseDate(death).about ? ru.replace('ок.', 'около') : `в ${ru}`
    return { ru: `${m ? 'умер' : 'умерла'} ${when}`, en: `died ${en}` }
  }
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

const isDay = (text: string) => /^\d+-\d\d-\d\d$/.test(text)
/** «, 72 года» when both days are exact. */
function atAge(birth: string | undefined, death: string): Bilingual {
  if (!birth || !isDay(birth) || !isDay(death)) return { ru: '', en: '' }
  const age = Math.floor((dateRange(death)[0] - dateRange(birth)[0]) / 10000)
  const [ten, one] = [age % 100, age % 10]
  const years = ten > 10 && ten < 20 ? 'лет' : one === 1 ? 'год' : one > 1 && one < 5 ? 'года' : 'лет'
  return { ru: `, ${age} ${years}`, en: `, aged ${age}` }
}

/** Only a definite date makes an event, not «ок. 1870» or «1942/43». */
function isDefinite(date: string | undefined): date is string {
  if (!date) return false
  const { to, open, about } = parseDate(date)
  return !to && !open && !about
}

export enum LifeEventKind {
  Birth = 'birth',
  Death = 'death',
  Missing = 'missing',
}
export type LifeEvent = { kind: LifeEventKind; date: string; text: Bilingual }

/** Birth and death of a person as events for a timeline. */
export function lifeEvents({ name, sex, life }: { name: Bilingual; sex: Sex; life: Life }): LifeEvent[] {
  const { birth, death, missing } = life
  const m = sex === Sex.Male
  const events: LifeEvent[] = []
  if (isDefinite(birth)) {
    const text = { ru: `${m ? 'Родился' : 'Родилась'} ${name.ru}`, en: `${name.en} was born` }
    events.push({ kind: LifeEventKind.Birth, date: birth, text })
  }
  if (isDefinite(death)) {
    const age = atAge(birth, death)
    const text = { ru: `${m ? 'Умер' : 'Умерла'} ${name.ru}${age.ru}`, en: `${name.en} died${age.en}` }
    events.push({ kind: LifeEventKind.Death, date: death, text })
  }
  if (isDefinite(missing)) {
    const text = { ru: `${name.ru} ${m ? 'пропал' : 'пропала'} без вести`, en: `${name.en} went missing` }
    events.push({ kind: LifeEventKind.Missing, date: missing, text })
  }
  return events
}
