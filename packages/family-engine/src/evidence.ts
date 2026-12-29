import type { Graph } from './graph'

/** How well something is known, from the best to the worst. */
export enum Status {
  Confirmed = 'ok',
  Document = 'doc',
  Family = 'fam',
  Likely = 'maybe',
  Hypothesis = 'hyp',
  Open = 'open',
}
const scale = Object.values(Status)

export enum ClaimKind {
  Parents = 'parents',
  Siblings = 'siblings',
  Couple = 'couple',
}
export type Claim<Id> =
  | { kind: ClaimKind.Parents; parents: Id[]; child: Id }
  | { kind: ClaimKind.Siblings; siblings: [Id, Id] }
  | { kind: ClaimKind.Couple; couple: [Id, Id] }
export type Evidence<Id> = Claim<Id> & { status: Status }

type Known = Status | undefined
const worst = (...statuses: Known[]): Known => scale.findLast((status) => statuses.includes(status))

export enum Certainty {
  Sure = 'sure',
  Likely = 'likely',
  Guess = 'guess',
}
const certainties: Record<Status, Certainty> = {
  [Status.Confirmed]: Certainty.Sure,
  [Status.Document]: Certainty.Sure,
  [Status.Family]: Certainty.Sure,
  [Status.Likely]: Certainty.Likely,
  [Status.Hypothesis]: Certainty.Guess,
  [Status.Open]: Certainty.Guess,
}
/** A chain is as reliable as its weakest link. A link nobody questioned is sure. */
export const certaintyOf = (...links: Known[]): Certainty => certainties[worst(...links) ?? Status.Confirmed]

/** How well each link is known, worked out from the evidence and the shape of the tree. */
export function createCertainty<Id>(graph: Graph<Id>, root: Id, evidence: Evidence<Id>[]) {
  const line = graph.lineOf(root)
  const siblingEvidence = (a: Id, b: Id) =>
    evidence.find((e) => e.kind === ClaimKind.Siblings && e.siblings.includes(a) && e.siblings.includes(b))?.status

  /** How well it is known that one person is the parent of another. */
  function linkStatus(parent: Id, child: Id): Known {
    const direct = evidence.find((e) => e.kind === ClaimKind.Parents && e.child === child && e.parents.includes(parent))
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
    const asChild = graph
      .parentsOf(id)
      .map((p) => linkStatus(p, id))
      .find(Boolean)
    // whoever married in is known through the marriage
    return asChild ?? evidence.find((e) => e.kind === ClaimKind.Couple && e.couple.includes(id))?.status
  }

  return { linkStatus, siblingStatus, statusOf }
}
