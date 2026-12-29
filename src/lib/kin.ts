import { unions } from '../data/people'
import type { PersonId } from '../data/types'

export function kinOf(id: PersonId): { id: PersonId; label: string }[] {
  return unions.flatMap(({ parents, children }) => {
    const others = (ids: PersonId[], label: string) => ids.filter((x) => x !== id).map((x) => ({ id: x, label }))
    if (children.includes(id))
      return [...others(parents, 'на поколение старше'), ...others(children, 'брат или сестра')]
    if (parents.includes(id)) return [...others(parents, 'муж или жена'), ...others(children, 'на поколение младше')]
    return []
  })
}
