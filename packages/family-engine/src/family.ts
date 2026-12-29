import { createCertainty, type Evidence } from './evidence'
import { createGraph, type Union } from './graph'
import { createKinship } from './kinship'
import { layout } from './layout'
import type { Sex } from './words'

export type FamilyFacts<Id extends string> = {
  /** the person the tree grows from */
  root: Id
  people: Record<Id, { sex: Sex }>
  unions: Union<Id>[]
  /** links without evidence are taken as sure */
  evidence?: Evidence<Id>[]
}
export type Family<Id extends string> = ReturnType<typeof createFamily<Id>>

/** Works out everything about a family from the facts: who the parents are, and why we think so. */
export function createFamily<Id extends string>({ root, people, unions, evidence = [] }: FamilyFacts<Id>) {
  const graph = createGraph(unions)
  const line = graph.lineOf(root)
  const { linkStatus, siblingStatus, statusOf } = createCertainty(graph, root, evidence)

  return {
    /** The root and their ancestors, as opposed to brothers, sisters and their families. */
    isDirect: (id: Id) => line.has(id),
    parentsOf: graph.parentsOf,
    mainParentsOf: graph.mainParentsOf,
    partnersOf: graph.partnersOf,
    closeKinOf: graph.closeKinOf,
    linkStatus,
    statusOf,
    kinshipOf: createKinship(graph, (id) => people[id].sex, { parent: linkStatus, siblings: siblingStatus }),
    /** Places for everyone, given half the width of each person. */
    layout: (halfWidth: (id: Id) => number) => layout(graph, root, halfWidth),
  }
}
