import type { Graph } from './graph'

/** From confirmed by several sources to an open question. */
const scale = ['ok', 'doc', 'fam', 'maybe', 'hyp', 'open'] as const
export type Status = (typeof scale)[number]

export type Claim<Id> = { parents: Id[]; child: Id } | { siblings: [Id, Id] } | { couple: [Id, Id] }
export type Evidence<Id> = Claim<Id> & { status: Status }

type Known = Status | undefined
const worst = (...statuses: Known[]): Known => scale.findLast((status) => statuses.includes(status))

export type Certainty = 'sure' | 'likely' | 'guess'
const certainties: Record<Status, Certainty> = {
  ok: 'sure',
  doc: 'sure',
  fam: 'sure',
  maybe: 'likely',
  hyp: 'guess',
  open: 'guess',
}
/** A chain is as reliable as its weakest link. A link nobody questioned is sure. */
export const certaintyOf = (...links: Known[]): Certainty => certainties[worst(...links) ?? 'ok']

/** How well each link is known, worked out from the evidence and the shape of the tree. */
export function createCertainty<Id>(graph: Graph<Id>, root: Id, evidence: Evidence<Id>[]) {
  const line = graph.lineOf(root)
  const siblingEvidence = (a: Id, b: Id) =>
    evidence.find((e) => 'siblings' in e && e.siblings.includes(a) && e.siblings.includes(b))?.status

  /** How well it is known that one person is the parent of another. */
  function linkStatus(parent: Id, child: Id): Known {
    const direct = evidence.find((e) => 'parents' in e && e.child === child && e.parents.includes(parent))
    if (direct) return direct.status
    // known only as a brother or sister of an ancestor: then the parents are as sure as both links
    const ancestor = graph.siblingsOf(child).find((s) => line.has(s) && siblingEvidence(child, s))
    return ancestor && worst(siblingEvidence(child, ancestor), linkStatus(parent, ancestor))
  }

  /** How well it is known that two people are brothers or sisters, whatever is known about their parents. */
  function siblingStatus(a: Id, b: Id): Known {
    const direct = siblingEvidence(a, b)
    if (direct) return direct
    const between = graph.siblingsOf(a).find((s) => siblingEvidence(a, s) && siblingEvidence(b, s))
    if (between) return worst(siblingEvidence(a, between), siblingEvidence(b, between))
    const parent = graph.parentsOf(a).find((p) => graph.parentsOf(b).includes(p))
    return parent && worst(linkStatus(parent, a), linkStatus(parent, b))
  }

  /** How reliably a person is linked to the tree. Nothing for the root and links that need no proof. */
  function statusOf(id: Id): Known {
    if (id === root) return undefined
    if (line.has(id)) {
      const child = graph.childrenOf(id).find((c) => line.has(c))
      return child && linkStatus(id, child)
    }
    const ancestor = graph.siblingsOf(id).find((s) => line.has(s))
    if (ancestor) return siblingStatus(id, ancestor)
    return graph
      .parentsOf(id)
      .map((p) => linkStatus(p, id))
      .find(Boolean)
  }

  return { linkStatus, siblingStatus, statusOf }
}
