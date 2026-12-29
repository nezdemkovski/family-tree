/** The only facts about kinship: who the parents are and who their children are. */
export type UnionOf<Id> = {
  parents: Id[]
  children: Id[]
  /** those of the children who were adopted; their birth parents can stand in a union of their own */
  adopted?: Id[]
  /** the couple parted */
  divorced?: boolean
}

export type Step<Id> = {
  kind: 'up' | 'down' | 'partner'
  to: Id
  /** an adoption for a parent and child, a divorce for a couple */
  special?: boolean
}
export type Graph<Id> = ReturnType<typeof createGraph<Id>>

const unique = <T>(items: T[]) => [...new Set(items)]

export function createGraph<Id>(unions: UnionOf<Id>[]) {
  const isAdopted = (union: UnionOf<Id>, id: Id) => union.adopted?.includes(id) ?? false
  const childIn = (id: Id) => unions.filter((u) => u.children.includes(id))
  /** Birth parents when they are known, otherwise the adoptive ones: the line the tree follows. */
  const mainUnion = (id: Id) => childIn(id).find((u) => !isAdopted(u, id)) ?? childIn(id).at(0)
  const unionsOf = (id: Id) => unions.filter((u) => u.parents.includes(id))

  const parentsOf = (id: Id) => unique(childIn(id).flatMap((u) => u.parents))
  const childrenOf = (id: Id) => unique(unionsOf(id).flatMap((u) => u.children))
  const partnersOf = (id: Id) => unique(unionsOf(id).flatMap((u) => u.parents.filter((p) => p !== id)))
  const siblingsOf = (id: Id) => unique(parentsOf(id).flatMap(childrenOf)).filter((other) => other !== id)
  /** Brothers and sisters who have only one parent in common. */
  const areHalfSiblings = (a: Id, b: Id) => !childIn(a).some((u) => u.children.includes(b)) && siblingsOf(a).includes(b)

  /** A person and all their ancestors. */
  const lineOf = (id: Id): Set<Id> => new Set([id, ...(mainUnion(id)?.parents ?? []).flatMap((p) => [...lineOf(p)])])

  /**
   * The closest way from one person to another. A blood relation climbs to a common ancestor and
   * then goes down; a marriage starts a new climb and is used only when there is no other way.
   * Birth comes before adoption, and a marriage that lasted before one that ended.
   */
  function pathBetween(from: Id, to: Id): Step<Id>[] | null {
    type State = { id: Id; descending: boolean; cost: number; steps: Step<Id>[] }
    const queue: State[] = [{ id: from, descending: false, cost: 0, steps: [] }]
    const seen = new Set<string>()
    while (queue.length) {
      queue.sort((a, b) => a.cost - b.cost)
      const { id, descending, cost, steps } = queue.shift()!
      if (id === to) return steps
      const key = `${id} ${descending}`
      if (seen.has(key)) continue
      seen.add(key)
      const go = (step: Step<Id>, price: number) =>
        queue.push({ id: step.to, descending: step.kind === 'down', cost: cost + price, steps: [...steps, step] })

      if (!descending)
        for (const union of childIn(id))
          for (const p of union.parents) {
            const special = isAdopted(union, id)
            go({ kind: 'up', to: p, special }, special ? 1.5 : 1)
          }
      for (const union of unionsOf(id)) {
        for (const c of union.children) {
          const special = isAdopted(union, c)
          go({ kind: 'down', to: c, special }, special ? 1.5 : 1)
        }
        for (const p of union.parents)
          if (p !== id) go({ kind: 'partner', to: p, special: union.divorced }, union.divorced ? 1500 : 1000)
      }
    }
    return null
  }

  const people = unique(unions.flatMap((u) => [...u.parents, ...u.children]))

  return {
    people,
    mainUnion,
    unionsOf,
    parentsOf,
    childrenOf,
    partnersOf,
    siblingsOf,
    areHalfSiblings,
    lineOf,
    pathBetween,
  }
}
