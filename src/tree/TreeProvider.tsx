import { useMemo, useState, type ReactNode } from 'react'
import { personIn } from '../lib/usePersonAddress'
import { fold, foldedIn, FoldingContext } from './folding'
import { createTree, TreeContext, type Images } from './tree'
import type { TreeData } from './types'

/** Gives the page its tree. The distant relatives are folded until the reader asks for them. */
export function TreeProvider({ data, images, children }: { data: TreeData; images?: Images; children: ReactNode }) {
  const folded = foldedIn(data)
  // a link to the card of a folded person must still open it
  const [isFolded, setFolded] = useState(() => !folded.includes(personIn(location.search) ?? ''))
  const tree = useMemo(() => createTree(isFolded ? fold(data) : data, images), [data, images, isFolded])
  const folding = folded.length ? { isFolded, toggle: () => setFolded(!isFolded) } : null
  return (
    <TreeContext value={tree}>
      <FoldingContext value={folding}>{children}</FoldingContext>
    </TreeContext>
  )
}
