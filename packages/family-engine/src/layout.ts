import type { Graph, Union } from './graph'

export type Place = { x: number; generation: number }
/** The line that joins a couple and their children, below the parents' generation. */
export type Branch<Id> = {
  union: Union<Id>
  generation: number
  from: number
  to: number
  /** branches that would lie on top of each other, as in second marriages, have different lanes */
  lane: number
}
export type Layout<Id> = { places: Map<Id, Place>; branches: Branch<Id>[] }

/** The side of the root a person stands on. */
enum Side {
  Left = 'left',
  Right = 'right',
}

/** A group of people with fixed distances and the room they take in every generation. */
type Room = Map<number, [left: number, right: number]>
type Block<Id> = { places: Map<Id, Place>; room: Room }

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
export function layout<Id>(graph: Graph<Id>, root: Id, halfWidth: (id: Id) => number): Layout<Id> {
  const single = (id: Id, generation: number): Block<Id> => ({
    places: new Map([[id, { x: 0, generation }]]),
    room: new Map([[generation, [-halfWidth(id), halfWidth(id)]]]),
  })
  const xs = (block: Block<Id>, ids: Id[]) => ids.map((id) => block.places.get(id)!.x)

  /**
   * Centres one row over the other and keeps the branch between them free. Without a side the
   * parents move. Otherwise the children do, and those of a second marriage step aside to that side
   * when the children of the first one are in the way.
   */
  function join(parents: Block<Id>, parentIds: Id[], children: Block<Id>, childIds: Id[], side?: Side) {
    // whole steps only: rounding the places afterwards would push neighbours together
    const shift = Math.round(middle(xs(parents, parentIds)) - middle(xs(children, childIds)))
    let above = parents
    let below = children
    if (!side) above = move(parents, -shift)
    else {
      below = move(children, shift)
      const overlaps = [...below.room].flatMap(([g, [l, r]]) => {
        const taken = parents.room.get(g)
        return taken ? [side === Side.Right ? taken[1] - l : r - taken[0]] : []
      })
      const aside = Math.max(0, ...overlaps)
      below = move(below, side === Side.Right ? aside : -aside)
    }
    const branch = [...xs(above, parentIds), ...xs(below, childIds)]
    const generation = above.places.get(parentIds[0])!.generation
    const room: Room = new Map([[generation, [Math.min(...branch) - 1, Math.max(...branch) + 1]]])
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
    const extra = Math.max(0, ...needed.map((dx) => Math.ceil(dx - touching) + 1))
    // widen the inner edge: `row` then keeps the distance
    const room = new Map([...left.room].map(([g, [l, r]]) => [g, [l, r + extra]] as [number, [number, number]]))
    return [{ places: left.places, room }, right]
  }

  /**
   * A person with their partners and children; `except` is the union that is drawn elsewhere.
   * Without it the partners take turns on both sides, so that the branches of two marriages do not cross.
   */
  function withDescendants(id: Id, generation: number, side = Side.Right, except?: object): Block<Id> {
    return graph
      .unionsOf(id)
      .filter((union) => union !== except)
      .reduce(
        (block, union, i) => {
          const own = except || i % 2 === 0 ? side : side === Side.Left ? Side.Right : Side.Left
          const partners = union.parents.filter((p) => p !== id).map((p) => single(p, generation))
          const couple = row(own === Side.Left ? [...partners, block] : [block, ...partners])
          if (!union.children.length) return couple
          const children = row(union.children.map((c) => withDescendants(c, generation + 1)))
          return join(couple, union.parents, children, union.children, own)
        },
        single(id, generation),
      )
  }

  function withAncestors(id: Id, generation: number, side?: Side, through?: object): Block<Id> {
    const own = withDescendants(id, generation, side, through)
    const union = graph.mainUnion(id)
    if (!union) return own
    const others = union.children.filter((c) => c !== id).map((c) => withDescendants(c, generation))
    const children = row(side === Side.Left ? [...others, own] : [own, ...others])
    const alone = union.parents.length === 1 && side !== undefined
    const above = union.parents.map((p, i) =>
      withAncestors(p, generation - 1, alone ? side : i ? Side.Right : Side.Left, union),
    )
    const parents = row(spread(above, union.parents, children, union.children))
    // one parent cannot be spread, so the children step aside from the cousins, who stand on the outer side
    const aside = side === Side.Left ? Side.Right : Side.Left
    return join(parents, union.parents, children, union.children, union.parents.length === 1 ? aside : undefined)
  }

  /** People the rules above do not reach, such as parents-in-law, stand at the end of their row. */
  function withRest(block: Block<Id>): Block<Id> {
    const places = new Map(block.places)
    const room = new Map(block.room)
    const generationNear = (id: Id) => {
      const from = (ids: Id[], step: number) =>
        ids.filter((near) => places.has(near)).map((near) => places.get(near)!.generation + step)
      return [...from(graph.partnersOf(id), 0), ...from(graph.childrenOf(id), -1), ...from(graph.parentsOf(id), 1)].at(
        0,
      )
    }
    for (let left = graph.people.filter((id) => !places.has(id)); left.length;) {
      const next = left.find((id) => generationNear(id) !== undefined)
      if (next === undefined) break // not related to anyone on the tree
      const generation = generationNear(next)!
      const edge = room.get(generation) ?? [0, 0]
      const x = edge[1] + halfWidth(next)
      places.set(next, { x, generation })
      room.set(generation, [edge[0], x + halfWidth(next)])
      left = left.filter((id) => id !== next)
    }
    return { places, room }
  }

  const placed = withRest(withAncestors(root, 0)).places
  const top = Math.min(...[...placed.values()].map((p) => p.generation))
  const places = new Map([...placed].map(([id, p]) => [id, { x: Math.round(p.x), generation: p.generation - top }]))
  return { places, branches: branchesOf(graph, places, graph.lineOf(root)) }
}

function branchesOf<Id>(graph: Graph<Id>, places: Map<Id, Place>, line: Set<Id>): Branch<Id>[] {
  const branches = graph.unions
    .filter((union) => places.has(union.parents[0]))
    .map((union): Branch<Id> => {
      const xs = [...union.parents, ...union.children].map((id) => places.get(id)!.x)
      const { generation } = places.get(union.parents[0])!
      return { union, generation, from: Math.min(...xs), to: Math.max(...xs), lane: 0 }
    })
  // the direct line keeps the lowest lane
  const isDirect = (branch: Branch<Id>) => branch.union.children.some((id) => line.has(id))
  const done: Branch<Id>[] = []
  for (const branch of branches.toSorted((a, b) => Number(isDirect(b)) - Number(isDirect(a)))) {
    const near = done.filter((b) => b.generation === branch.generation && b.from <= branch.to && branch.from <= b.to)
    while (near.some((b) => b.lane === branch.lane)) branch.lane++
    done.push(branch)
  }
  return branches
}
