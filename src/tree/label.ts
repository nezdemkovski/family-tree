/** What stands under a flower: every line is cut here, so that the cloth knows how tall a label is. */
export type Label = { given: string; rest: string[]; life: string[]; width: number; height: number }

/** Pixels: line heights, which `Tree` sets too, and the width of a letter, a little above the average. */
export const lineHeights = {
  small: { given: 18, rest: 16, life: 16 },
  large: { given: 22, rest: 19, life: 19 },
}
const letters = {
  small: { given: 8.6, rest: 7.7, life: 6.5 },
  large: { given: 11, rest: 8.5, life: 7.8 },
}
/** The least distance between the texts of neighbours. */
const GAP = 8

/** «1906 – пропал в 1944» is cut after the dash, «упомянут в 1817–1835» near the middle. */
function cut(text: string, longest: number): string[] {
  if (text.length <= longest) return text ? [text] : []
  const dash = text.indexOf('– ')
  if (dash > 0) return [text.slice(0, dash + 1), text.slice(dash + 2)]
  const spaces = [...text.matchAll(/ /g)].map((m) => m.index)
  if (!spaces.length) return [text]
  const middle = text.length / 2
  const at = spaces.reduce((a, b) => (Math.abs(b - middle) < Math.abs(a - middle) ? b : a))
  return [text.slice(0, at), text.slice(at + 1)]
}

/** One word per line, because neighbours are close. A birth surname stands in brackets without «née». */
export function labelOf(name: string, life: string, isLarge: boolean): Label {
  const [given, ...rest] = name.replace(/\(née\s/, '(').split(' ')
  const lifeLines = cut(life, isLarge ? 20 : 17)
  const size = isLarge ? 'large' : 'small'
  const letter = letters[size]
  const widthOf = (lines: string[], each: number) => Math.max(0, ...lines.map((line) => line.length * each))
  const width =
    GAP + Math.max(widthOf([given], letter.given), widthOf(rest, letter.rest), widthOf(lifeLines, letter.life))
  const line = lineHeights[size]
  return {
    given,
    rest,
    life: lifeLines,
    width,
    height: line.given + rest.length * line.rest + lifeLines.length * line.life,
  }
}
