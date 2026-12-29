import type { Graph } from './graph'

export type Place = { x: number; generation: number }

/** A group of people with fixed distances and the room they take in every generation. */
type Block<Id> = { places: Map<Id, Place>; room: Map<number, [left: number, right: number]> }

const move = <Id>({ places, room }: Block<Id>, dx: number): Block<Id> => ({
  places: new Map([...places].map(([id, p]) => [id, { ...p, x: p.x + dx }])),
  room: new Map([...room].map(([g, [l, r]]) => [g, [l + dx, r + dx]])),
})

function merge<Id>(a: Block<Id>, b: Block<Id>): Block<Id> {
  const room = new Map(a.room)
  for (const [g, [l, r]] of b.room) {
    const own = room.get(g)
    room.set(g, own ? [Math.min(own[0], l), Math.max(own[1], r)] : [l, r])
  }
  return { places: new Map([...a.places, ...b.places]), room }
}

/** Puts one block to the right of another, as close as their outlines allow. */
function beside<Id>(a: Block<Id>, b: Block<Id>): Block<Id> {
  const shared = [...b.room].filter(([g]) => a.room.has(g))
  const gaps = shared.length
    ? shared.map(([g, [left]]) => a.room.get(g)![1] - left)
    : [Math.max(...[...a.room.values()].map((r) => r[1])) - Math.min(...[...b.room.values()].map((r) => r[0]))]
  return merge(a, move(b, Math.max(...gaps)))
}

const row = <Id>(blocks: Block<Id>[]) => blocks.reduce((a, b) => beside(a, b))
const middle = (xs: number[]) => (Math.min(...xs) + Math.max(...xs)) / 2

/**
 * Places everyone around the root: ancestors above, descendants below. Brothers and sisters stand on
 * the outer side of a couple, so that husband and wife stay next to each other.
 */
export function layout<Id>(graph: Graph<Id>, root: Id, halfWidth: (id: Id) => number): Map<Id, Place> {
  const single = (id: Id, generation: number): Block<Id> => ({
    places: new Map([[id, { x: 0, generation }]]),
    room: new Map([[generation, [-halfWidth(id), halfWidth(id)]]]),
  })
  const xs = (block: Block<Id>, ids: Id[]) => ids.map((id) => block.places.get(id)!.x)

  /** Centres children under their parents and keeps the branch between them free. */
  function join(
    parents: Block<Id>,
    parentIds: Id[],
    children: Block<Id>,
    childIds: Id[],
    keep: 'parents' | 'children',
  ) {
    const shift = middle(xs(parents, parentIds)) - middle(xs(children, childIds))
    const above = keep === 'parents' ? parents : move(parents, -shift)
    const below = keep === 'children' ? children : move(children, shift)
    const branch = [...xs(above, parentIds), ...xs(below, childIds)]
    const generation = above.places.get(parentIds[0])!.generation
    const room: Block<Id>['room'] = new Map([[generation, [Math.min(...branch) - 1, Math.max(...branch) + 1]]])
    return merge(merge(above, below), { places: new Map(), room })
  }

  /** Moves two parents apart until their children fit between the cousins on both sides. */
  function spread(parents: Block<Id>[], parentIds: Id[], children: Block<Id>, childIds: Id[]): Block<Id>[] {
    if (parents.length !== 2) return parents
    const [left, right] = parents
    const both = xs(left, [parentIds[0]])[0] + xs(right, [parentIds[1]])[0]
    const centre = middle(xs(children, childIds))
    const needed = [...children.room].flatMap(([g, [from, to]]) => [
      ...(left.room.has(g) ? [2 * (left.room.get(g)![1] - from + centre) - both] : []),
      ...(right.room.has(g) ? [both + 2 * (to - centre - right.room.get(g)![0])] : []),
    ])
    const touching = xs(beside(left, right), [parentIds[1]])[0] - xs(right, [parentIds[1]])[0]
    const extra = Math.max(0, ...needed.map((dx) => dx - touching))
    // widen the inner edge: `row` then keeps the distance
    const room = new Map([...left.room].map(([g, [l, r]]) => [g, [l, r + extra]] as [number, [number, number]]))
    return [{ places: left.places, room }, right]
  }

  function withDescendants(id: Id, generation: number): Block<Id> {
    return graph.unionsOf(id).reduce(
      (block, union) => {
        const partners = union.parents.filter((p) => p !== id).map((p) => single(p, generation))
        const couple = row([block, ...partners])
        if (!union.children.length) return couple
        const children = row(union.children.map((c) => withDescendants(c, generation + 1)))
        return join(couple, union.parents, children, union.children, 'parents')
      },
      single(id, generation),
    )
  }

  function withAncestors(id: Id, generation: number, side: 'left' | 'right' | 'root'): Block<Id> {
    const own = side === 'root' ? withDescendants(id, generation) : single(id, generation)
    const union = graph.bornIn(id)
    if (!union) return own
    const others = union.children.filter((c) => c !== id).map((c) => withDescendants(c, generation))
    const children = row(side === 'left' ? [...others, own] : [own, ...others])
    const alone = union.parents.length === 1 && side !== 'root'
    const above = union.parents.map((p, i) => withAncestors(p, generation - 1, alone ? side : i ? 'right' : 'left'))
    return join(
      row(spread(above, union.parents, children, union.children)),
      union.parents,
      children,
      union.children,
      'children',
    )
  }

  const { places } = withAncestors(root, 0, 'root')
  const top = Math.min(...[...places.values()].map((p) => p.generation))
  return new Map([...places].map(([id, p]) => [id, { x: Math.round(p.x), generation: p.generation - top }]))
}
