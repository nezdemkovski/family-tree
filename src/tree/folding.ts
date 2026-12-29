import { ClaimKind } from 'family-engine'
import { createContext } from 'react'
import type { EvidenceData, TreeData } from './types'

export const foldedIn = ({ people }: TreeData) => Object.keys(people).filter((id) => people[id].folded)

const peopleOf = (e: EvidenceData): string[] => {
  if (e.kind === ClaimKind.Parents) return [...e.parents, e.child]
  if (e.kind === ClaimKind.Siblings) return e.siblings
  if (e.kind === ClaimKind.Couple) return e.couple
  return []
}

/** The same tree without the folded people and everything that names them. */
export function fold(data: TreeData): TreeData {
  const folded = new Set(foldedIn(data))
  const isShown = (id: string) => !folded.has(id)
  return {
    ...data,
    people: Object.fromEntries(Object.entries(data.people).filter(([id]) => isShown(id))),
    unions: data.unions
      .map((u) => ({ ...u, parents: u.parents.filter(isShown), children: u.children.filter(isShown) }))
      // one person alone is not a family
      .filter((u) => u.parents.length + u.children.length > 1),
    evidence: data.evidence?.filter((e) => peopleOf(e).every(isShown)),
  }
}

/** Whether the distant relatives are folded away. Null when the tree has none. */
export const FoldingContext = createContext<{ isFolded: boolean; toggle: () => void } | null>(null)
