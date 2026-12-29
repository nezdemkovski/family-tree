import { unions } from '../data/people'
import type { PersonId } from '../data/types'
import { createGraph } from './graph'

/** Our family as a graph. */
export const family = createGraph<PersonId>(unions)
