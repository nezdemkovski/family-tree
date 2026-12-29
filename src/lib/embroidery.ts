import { Certainty } from 'family-engine'

/** Stitch size in pixels and distance between generations in stitches. */
export const CELL = 7
export const ROW = 24

export type Pattern = readonly string[]
const STITCH = 'X'

export const flowers: Record<Certainty, Pattern> = {
  [Certainty.Sure]: [
    '....X....',
    '.X.XXX.X.',
    '..XXXXX..',
    '.XXX.XXX.',
    'XXX...XXX',
    '.XXX.XXX.',
    '..XXXXX..',
    '.X.XXX.X.',
    '....X....',
  ],
  [Certainty.Likely]: [
    '....X....',
    '.X..X..X.',
    '..X.X.X..',
    '...X.X...',
    'XXX...XXX',
    '...X.X...',
    '..X.X.X..',
    '.X..X..X.',
    '....X....',
  ],
  [Certainty.Guess]: [
    '....X....',
    '.........',
    '..X...X..',
    '....X....',
    'X..X.X..X',
    '....X....',
    '..X...X..',
    '.........',
    '....X....',
  ],
}
export const buds: Record<Certainty, Pattern> = {
  [Certainty.Sure]: ['..X..', '.XXX.', 'XX.XX', '.XXX.', '..X..'],
  [Certainty.Likely]: ['..X..', '.X.X.', 'X...X', '.X.X.', '..X..'],
  [Certainty.Guess]: ['..X..', '.....', 'X.X.X', '.....', '..X..'],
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
