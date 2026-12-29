import type { TreeData } from '../src/tree/types'
import { nezdemkovski } from '../src/trees/nezdemkovski'
import { shipko } from '../src/trees/shipko'

/** Every tree of the site, for the checks that all of them must pass. */
export const trees: [name: string, data: TreeData][] = [
  ['Nezdemkovski', nezdemkovski],
  ['Shipko', shipko],
]
