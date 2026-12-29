import { Certainty } from 'family-engine'

/** Stitch size in pixels. */
export const CELL = 7

export type Pattern = readonly string[]
const STITCH = 'X'

/** One flower for everyone, of one size and outline. The less certain we are, the emptier it is. */
export const flowers: Record<Certainty, Pattern> = {
  [Certainty.Sure]: ['...X...', '.XXXXX.', '.XX.XX.', 'XX.X.XX', '.XX.XX.', '.XXXXX.', '...X...'],
  [Certainty.Likely]: ['...X...', '.XX.XX.', '.X...X.', 'X..X..X', '.X...X.', '.XX.XX.', '...X...'],
  [Certainty.Guess]: ['...X...', '.X...X.', '.......', 'X.....X', '.......', '.X...X.', '...X...'],
}
export const vase: Pattern = [
  'XXXXXXXXXXXXXXX',
  '.X.X.X.X.X.X.X.',
  '.XXXXXXXXXXXXX.',
  '..XX.XX.XX.XX..',
  '...XXXXXXXXX...',
  '....XX.X.XX....',
  '.....XXXXX.....',
  '....XXXXXXX....',
]

export type Cells = Set<string>
export const sew = (cells: Cells, x: number, y: number) => cells.add(`${x},${y}`)

export function sewPattern(cells: Cells, pattern: Pattern, x: number, y: number) {
  pattern.forEach((row, dy) => [...row].forEach((c, dx) => c === STITCH && sew(cells, x + dx, y + dy)))
}

/** Every stitch is a cross; all stitches of one colour share a single path. */
export function toPath(cells: Cells, size: number, gap = 1.3): string {
  const u = size - gap * 2
  return [...cells]
    .map((key) => {
      const [x, y] = key.split(',').map(Number)
      return `M${x * size + gap} ${y * size + gap}l${u} ${u}m0 ${-u}l${-u} ${u}`
    })
    .join('')
}

export function patternPath(pattern: Pattern, size = CELL, gap?: number): string {
  const cells: Cells = new Set()
  sewPattern(cells, pattern, 0, 0)
  return toPath(cells, size, gap)
}
