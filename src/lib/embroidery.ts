import { familyIds } from '../data/labels'
import { getPerson, personIds, rootId, unions } from '../data/people'
import type { Family, PersonId, Status, Union } from '../data/types'
import { isDirect, placeOf, statusOf } from '../family'

/** Stitch size in pixels and distance between generations in stitches. */
export const CELL = 7
export const ROW = 24

const places = personIds.map(placeOf)
const columns = places.map((p) => p.x)
const lastGeneration = Math.max(...places.map((p) => p.generation))
const LEFT = Math.min(...columns) - 8

/** The cloth grows with the people on it. */
export const TREE_WIDTH = (Math.max(...columns) + 7 - LEFT) * CELL
export const TREE_HEIGHT = (lastGeneration * ROW + 31) * CELL
/** Column of a person on the cloth, in stitches. */
export const columnOf = (id: PersonId) => placeOf(id).x - LEFT
export const generationOf = (id: PersonId) => placeOf(id).generation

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

const certainty = (status: Status | undefined): Certainty =>
  status === 'maybe' ? 'likely' : status === 'hyp' || status === 'open' ? 'guess' : 'sure'

/** Ancestors are full flowers, their brothers and sisters are buds. */
export const patternFor = (id: PersonId) => (isDirect(id) ? flowers : buds)[certainty(statusOf(id))]

type Cells = Set<string>
type Layer = Record<Family, Cells>
const emptyLayer = () => Object.fromEntries(familyIds.map((id) => [id, new Set()])) as Layer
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

/** Branches that would lie on top of each other, as in second marriages, run in separate rows. */
function assignLanes() {
  const lanes = new Map<Union, number>()
  const taken: { generation: number; lane: number; from: number; to: number }[] = []
  // the direct line keeps the lowest row
  const ordered = unions.toSorted((a, b) => Number(b.children.some(isDirect)) - Number(a.children.some(isDirect)))
  for (const union of ordered) {
    const xs = [...union.parents, ...union.children].map(columnOf)
    const branch = { generation: generationOf(union.parents[0]), from: Math.min(...xs), to: Math.max(...xs) }
    let lane = 0
    while (
      taken.some(
        (t) => t.generation === branch.generation && t.lane === lane && t.from <= branch.to && branch.from <= t.to,
      )
    )
      lane++
    taken.push({ ...branch, lane })
    lanes.set(union, lane)
  }
  return lanes
}

function embroider() {
  const lanes = assignLanes()
  const lines = emptyLayer()
  const blooms = emptyLayer()

  for (const id of personIds) {
    const pattern = patternFor(id)
    const size = pattern.length
    sewPattern(blooms[getPerson(id).family], pattern, columnOf(id) - (size >> 1), generationOf(id) * ROW + 9 - size)
  }
  // the tree grows out of a vase, unless there are children below the root
  if (generationOf(rootId) === lastGeneration)
    sewPattern(blooms[getPerson(rootId).family], vase, columnOf(rootId) - 7, lastGeneration * ROW + 20)

  for (const union of unions) {
    const { parents, children } = union
    const branchY = generationOf(parents[0]) * ROW + 21 - lanes.get(union)! * 2
    const branch = lines[getPerson(children[0] ?? parents[0]).family]
    const xs = [...parents, ...children].map(columnOf)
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
      for (let y = generationOf(id) * ROW + 9; y < branchY; y++) sew(lines[p.family], columnOf(id), y)
    }
    for (const id of children) {
      const p = getPerson(id)
      const top = generationOf(id) * ROW + (isDirect(id) ? 0 : 4)
      const solid = certainty(statusOf(id)) === 'sure'
      for (let y = branchY + 1; y < top; y++) if (solid || y % 2) sew(lines[p.family], columnOf(id), y)
    }
  }

  return [
    ...familyIds.map((name) => ({ family: name, kind: 'line' as const, d: toPath(lines[name], CELL) })),
    ...familyIds.map((name) => ({ family: name, kind: 'bloom' as const, d: toPath(blooms[name], CELL) })),
  ].filter((l) => l.d)
}

export const embroidery = embroider()
