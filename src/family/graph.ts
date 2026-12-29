/** The only facts about kinship: who the parents are and who their children are. */
export type UnionOf<Id> = { parents: Id[]; children: Id[] }

export type Step<Id> = { kind: 'up' | 'down' | 'partner'; to: Id }
export type Graph<Id> = ReturnType<typeof createGraph<Id>>

export function createGraph<Id>(unions: UnionOf<Id>[]) {
  const bornIn = (id: Id) => unions.find((u) => u.children.includes(id))
  const unionsOf = (id: Id) => unions.filter((u) => u.parents.includes(id))
  const parentsOf = (id: Id) => bornIn(id)?.parents ?? []
  const childrenOf = (id: Id) => unionsOf(id).flatMap((u) => u.children)
  const partnersOf = (id: Id) => unionsOf(id).flatMap((u) => u.parents.filter((p) => p !== id))
  const siblingsOf = (id: Id) => [...new Set(parentsOf(id).flatMap(childrenOf))].filter((other) => other !== id)

  /** A person and all their ancestors. */
  const lineOf = (id: Id): Set<Id> => new Set([id, ...parentsOf(id).flatMap((p) => [...lineOf(p)])])

  /**
   * The closest way from one person to another. A blood relation climbs to a common ancestor and
   * then goes down; a marriage starts a new climb and is used only when there is no other way.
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
      const go = (kind: Step<Id>['kind'], next: Id[], down: boolean, price: number) =>
        next.forEach((n) =>
          queue.push({ id: n, descending: down, cost: cost + price, steps: [...steps, { kind, to: n }] }),
        )
      if (!descending) go('up', parentsOf(id), false, 1)
      go('down', childrenOf(id), true, 1)
      go('partner', partnersOf(id), false, 1000)
    }
    return null
  }

  return { bornIn, unionsOf, parentsOf, childrenOf, partnersOf, siblingsOf, lineOf, pathBetween }
}
