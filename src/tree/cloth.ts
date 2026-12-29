import { Certainty, certaintyOf, type Family } from 'family-engine'
import { buds, CELL, flowers, ROW, sew, sewPattern, toPath, vase, type Cells } from '../lib/embroidery'
import type { Person } from './types'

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
}

/** Sews a tree: every person is a flower, every union is a branch. The cloth grows with the people on it. */
export function weave({ root, family, families, people, personIds, isClosest }: Threads) {
  const { places, branches } = family.layout((id) => (isClosest(id) ? 12 : 8))
  const columns = [...places.values()].map((p) => p.x)
  const lastGeneration = Math.max(...[...places.values()].map((p) => p.generation))
  const left = Math.min(...columns) - 8

  /** Column of a person on the cloth, in stitches. */
  const columnOf = (id: string) => places.get(id)!.x - left
  const generationOf = (id: string) => places.get(id)!.generation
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
    sewPattern(blooms[people[id].family], pattern, columnOf(id) - (size >> 1), generationOf(id) * ROW + 9 - size)
  }
  // the tree grows out of a vase, unless there are children below the root
  if (generationOf(root) === lastGeneration)
    sewPattern(blooms[people[root].family], vase, columnOf(root) - 7, lastGeneration * ROW + 20)

  for (const { union, generation, lane, ...branch } of branches) {
    const { parents, children } = union
    const branchY = generation * ROW + 21 - lane * 2
    const thread = lines[people[children[0] ?? parents[0]].family]
    const from = branch.from - left
    const to = branch.to - left
    if (!children.length) {
      // a couple without children is joined flower to flower
      for (let x = from + 6; x <= to - 6; x++) sew(thread, x, generation * ROW + 4)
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
      for (let y = generationOf(id) * ROW + 9; y < branchY; y++) sew(lines[p.family], columnOf(id), y)
    }
    for (const id of children) {
      const p = people[id]
      const top = generationOf(id) * ROW + (family.isDirect(id) ? 0 : 4)
      const solid = certaintyOf(family.statusOf(id)) === Certainty.Sure
      for (let y = branchY + 1; y < top; y++) if (solid || y % 2) sew(lines[p.family], columnOf(id), y)
    }
  }

  const layers = [
    ...familyIds.map((name) => ({ family: name, kind: LayerKind.Line, d: toPath(lines[name], CELL) })),
    ...familyIds.map((name) => ({ family: name, kind: LayerKind.Bloom, d: toPath(blooms[name], CELL) })),
  ].filter((l) => l.d)

  return {
    width: (Math.max(...columns) + 7 - left) * CELL,
    height: (lastGeneration * ROW + 31) * CELL,
    columnOf,
    generationOf,
    patternFor,
    layers,
  }
}
