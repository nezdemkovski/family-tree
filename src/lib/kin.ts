import { unions } from '../data/people'
import type { PersonId } from '../data/types'
import { ui } from '../i18n/ui'

export function kinOf(id: PersonId): { id: PersonId; label: string }[] {
  return unions.flatMap(({ parents, children }) => {
    const others = (ids: PersonId[], label: string) => ids.filter((x) => x !== id).map((x) => ({ id: x, label }))
    if (children.includes(id)) return [...others(parents, ui.person.parent), ...others(children, ui.person.sibling)]
    if (parents.includes(id)) return [...others(parents, ui.person.spouse), ...others(children, ui.person.child)]
    return []
  })
}
