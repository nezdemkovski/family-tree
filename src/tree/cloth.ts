import { Certainty, certaintyOf, type Family } from 'family-engine'
import { buds, CELL, flowers, sew, sewPattern, toPath, vase, type Cells } from '../lib/embroidery'
import type { Label } from './label'
import type { Person } from './types'

/** Heights in stitches: a flower, a flower with the gap below it, and the distance between lanes. */
const FLOWER = 9
export const LABEL = FLOWER + 1
const LANE = 4

export enum LayerKind {
  Line = 'line',
  Bloom = 'bloom',
}

type Threads = {
  root: string
  family: Family<string>
  families: Record<string, unknown>
  people: Record<string, Person>
  personIds: string[]
  isClosest: (id: string) => boolean
  labelOf: (id: string) => Label
}

/** Sews a tree: every person is a flower, every union is a branch. The cloth grows with the people on it. */
export function weave({ root, family, families, people, personIds, isClosest, labelOf }: Threads) {
  // long lines need more room
  const halfWidth = (id: string) => Math.max(isClosest(id) ? 10 : 8, Math.ceil(labelOf(id).width / 2 / CELL))
  const { places, branches } = family.layout(halfWidth)
  const lastGeneration = Math.max(...[...places.values()].map((p) => p.generation))
  const left = Math.min(...[...places].map(([id, p]) => p.x - halfWidth(id)))
  const right = Math.max(...[...places].map(([id, p]) => p.x + halfWidth(id)))

  /** Column of a person on the cloth, in stitches. */
  const columnOf = (id: string) => places.get(id)!.x - left
  const generationOf = (id: string) => places.get(id)!.generation
  /** The first row below a label. */
  const labelEnd = (id: string) => LABEL + Math.ceil(labelOf(id).height / CELL)

  // every generation is as tall as its longest label and its branches need
  const tops = [0]
  const branchRows: number[] = []
  for (let g = 0; g <= lastGeneration; g++) {
    const labels = Math.max(...personIds.filter((id) => generationOf(id) === g).map(labelEnd))
    const lanes = Math.max(0, ...branches.filter((b) => b.generation === g).map((b) => b.lane))
    branchRows.push(tops[g] + labels + 2)
    tops.push(branchRows[g] + lanes * LANE + 5)
  }
  const topOf = (id: string) => tops[generationOf(id)]

  /** Ancestors and the closest family are full flowers, brothers and sisters are buds. */
  const patternFor = (id: string) =>
    (family.isDirect(id) || isClosest(id) ? flowers : buds)[certaintyOf(family.statusOf(id))]

  const familyIds = Object.keys(families)
  const emptyLayer = () => Object.fromEntries(familyIds.map((id): [string, Cells] => [id, new Set()]))
  const lines = emptyLayer()
  const blooms = emptyLayer()

  for (const id of personIds) {
    const pattern = patternFor(id)
    const size = pattern.length
    sewPattern(blooms[people[id].family], pattern, columnOf(id) - (size >> 1), topOf(id) + FLOWER - size)
  }
  // the tree grows out of a vase, unless there are children below the root
  const hasVase = generationOf(root) === lastGeneration
  if (hasVase) sewPattern(blooms[people[root].family], vase, columnOf(root) - 7, topOf(root) + labelEnd(root) + 1)

  for (const { union, generation, lane, ...branch } of branches) {
    const { parents, children } = union
    const branchY = branchRows[generation] + lane * LANE
    const thread = lines[people[children[0] ?? parents[0]].family]
    const from = branch.from - left
    const to = branch.to - left
    const isBetween = (id: string) => generationOf(id) === generation && columnOf(id) > from && columnOf(id) < to
    if (!children.length && !personIds.some(isBetween)) {
      // a couple without children is joined flower to flower, unless someone stands between them
      for (let x = from + 6; x <= to - 6; x++) sew(thread, x, tops[generation] + 4)
      continue
    }
    for (let x = from; x <= to; x++) {
      sew(thread, x, branchY)
      // small leaves
      if ((x - from) % 8 === 4 && x < to - 1) {
        sew(thread, x + 1, branchY + 1)
        sew(thread, x - 1, branchY - 1)
      }
    }
    for (const id of parents) {
      const p = people[id]
      for (let y = topOf(id) + labelEnd(id); y < branchY; y++) sew(lines[p.family], columnOf(id), y)
    }
    for (const id of children) {
      const p = people[id]
      const top = topOf(id) + (family.isDirect(id) ? 0 : 4)
      const solid = certaintyOf(family.statusOf(id)) === Certainty.Sure
      for (let y = branchY + 1; y < top; y++) if (solid || y % 2) sew(lines[p.family], columnOf(id), y)
    }
  }

  const layers = [
    ...familyIds.map((name) => ({ family: name, kind: LayerKind.Line, d: toPath(lines[name], CELL) })),
    ...familyIds.map((name) => ({ family: name, kind: LayerKind.Bloom, d: toPath(blooms[name], CELL) })),
  ].filter((l) => l.d)

  return {
    width: (right - left + 1) * CELL,
    height: (branchRows[lastGeneration] + (hasVase ? vase.length : 0) + 2) * CELL,
    columnOf,
    generationOf,
    topOf,
    patternFor,
    layers,
  }
}
