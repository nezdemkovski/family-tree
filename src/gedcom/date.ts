import { parseDate } from '../family/date'

const months = 'JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ')

export function toGedcomDate(edtf: string): string {
  const { from, to, open, about, probably } = parseDate(edtf)
  const point = ({ year, month, day }: typeof from) => [day, month && months[month - 1], year].filter(Boolean).join(' ')
  if (open) return `FROM ${point(from)}`
  if (to) return `BET ${point(from)} AND ${point(to)}`
  return `${about ? 'ABT ' : probably ? 'EST ' : ''}${point(from)}`
}

/** Back to EDTF. Undefined for what our dates cannot say, such as BEF 1900 or a free text. */
export function fromGedcomDate(text: string): string | undefined {
  const point = (part: string): string | undefined => {
    const [, day, month, year] = /^(?:(?:(\d{1,2}) )?([A-Z]{3}) )?(\d{3,4})$/.exec(part.trim().toUpperCase()) ?? []
    if (!year) return undefined
    const m = month ? months.indexOf(month) + 1 : 0
    if (month && !m) return undefined
    const two = (n: number) => String(n).padStart(2, '0')
    return [year.padStart(4, '0'), ...(m ? [two(m)] : []), ...(day ? [two(Number(day))] : [])].join('-')
  }
  const date = text.trim().replace(/^@#DGREGORIAN@ /, '')
  const range = /^(?:BET|FROM) (.+) (?:AND|TO) (.+)$/i.exec(date)
  if (range) {
    const [a, b] = [point(range[1]), point(range[2])]
    return a && b && `${a}/${b}`
  }
  const single = /^(?:(ABT|CAL|EST|FROM) )?(.+)$/i.exec(date)
  const only = single && point(single[2])
  if (!only) return undefined
  return only + ({ ABT: '~', CAL: '~', EST: '?', FROM: '/..' }[single[1]?.toUpperCase()] ?? '')
}
