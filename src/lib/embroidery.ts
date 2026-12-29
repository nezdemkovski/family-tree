import { getPerson, personIds, unions } from '../data/people'
import type { Family, Person, Status } from '../data/types'

/** Stitch size in pixels and distance between generations in stitches. */
export const CELL = 7
export const ROW = 24
export const TREE_WIDTH = 158 * CELL
export const TREE_HEIGHT = 148 * CELL

type Pattern = readonly string[]
type Certainty = 'sure' | 'likely' | 'guess'

export const flowers: Record<Certainty, Pattern> = {
  sure: [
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
  likely: [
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
  guess: [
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
  sure: ['..X..', '.XXX.', 'XX.XX', '.XXX.', '..X..'],
  likely: ['..X..', '.X.X.', 'X...X', '.X.X.', '..X..'],
  guess: ['..X..', '.....', 'X.X.X', '.....', '..X..'],
}
const vase: Pattern = [
  'XXXXXXXXXXXXXXX',
  '.X.X.X.X.X.X.X.',
  '.XXXXXXXXXXXXX.',
  '..XX.XX.XX.XX..',
  '...XXXXXXXXX...',
  '....XX.X.XX....',
  '.....XXXXX.....',
  '....XXXXXXX....',
]

const certainty = (status: Status): Certainty =>
  status === 'maybe' ? 'likely' : status === 'hyp' || status === 'open' ? 'guess' : 'sure'

const patternFor = (p: Person) => (p.small ? buds : flowers)[certainty(p.status)]

type Cells = Set<string>
type Layer = Record<Family, Cells>
const emptyLayer = (): Layer => ({ skrynytsia: new Set(), nezdemkovski: new Set(), serooki: new Set() })
const sew = (cells: Cells, x: number, y: number) => cells.add(`${x},${y}`)

function sewPattern(cells: Cells, pattern: Pattern, x: number, y: number) {
  pattern.forEach((row, dy) => [...row].forEach((c, dx) => c === 'X' && sew(cells, x + dx, y + dy)))
}

/** Every stitch is a cross; all stitches of one colour share a single path. */
function toPath(cells: Cells, size: number, gap = 1.3): string {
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

function embroider() {
  const lines = emptyLayer()
  const blooms = emptyLayer()

  for (const id of personIds) {
    const p = getPerson(id)
    const pattern = patternFor(p)
    const size = pattern.length
    sewPattern(blooms[p.family], pattern, p.x - (size >> 1), p.generation * ROW + 9 - size)
  }
  const mama = getPerson('mama')
  sewPattern(blooms.skrynytsia, vase, mama.x - 7, mama.generation * ROW + 17)

  for (const { parents, children } of unions) {
    const branchY = getPerson(parents[0]).generation * ROW + 21
    const branch = lines[getPerson(children[0]).family]
    const xs = [...parents, ...children].map((id) => getPerson(id).x)
    const from = Math.min(...xs)
    const to = Math.max(...xs)
    for (let x = from; x <= to; x++) {
      sew(branch, x, branchY)
      // small leaves
      if ((x - from) % 8 === 4 && x < to - 1) {
        sew(branch, x + 1, branchY + 1)
        sew(branch, x - 1, branchY - 1)
      }
    }
    for (const id of parents) {
      const p = getPerson(id)
      for (let y = p.generation * ROW + 9; y < branchY; y++) sew(lines[p.family], p.x, y)
    }
    for (const id of children) {
      const p = getPerson(id)
      const top = p.generation * ROW + (p.small ? 4 : 0)
      const solid = certainty(p.status) === 'sure'
      for (let y = branchY + 1; y < top; y++) if (solid || y % 2) sew(lines[p.family], p.x, y)
    }
  }

  const families = Object.keys(lines) as Family[]
  return [
    ...families.map((family) => ({ family, kind: 'line' as const, d: toPath(lines[family], CELL) })),
    ...families.map((family) => ({ family, kind: 'bloom' as const, d: toPath(blooms[family], CELL) })),
  ].filter((l) => l.d)
}

export const embroidery = embroider()
