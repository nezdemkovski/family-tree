import { localize } from '../i18n'
import type { FamilyInfo } from '../tree/tree'

/** The first of the filter buttons. The others are the ids of families. */
export enum AnyFamily {
  All = 'all',
}

/** Filter buttons for the families that occur in a list. */
export function familyFilters(
  families: Record<string, FamilyInfo>,
  items: { family: string }[],
): Record<string, string> {
  const present = Object.entries(families).filter(([id]) => items.some((item) => item.family === id))
  return {
    [AnyFamily.All]: localize({ ru: 'Все', en: 'All' }),
    ...Object.fromEntries(present.map(([id, { name }]) => [id, name])),
  }
}
