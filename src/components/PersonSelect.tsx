import { getPerson, personIds } from '../data/people'
import type { PersonId } from '../data/types'
import { lifeOf } from '../family'
import { lang } from '../i18n'
import { Select } from './ui'

const byName = personIds.toSorted((a, b) => getPerson(a).name.localeCompare(getPerson(b).name, lang))

type Props = {
  value?: PersonId
  onPerson: (id: PersonId) => void
  except?: PersonId
  placeholder?: string
  id?: string
  'aria-label'?: string
  className?: string
}
/** Everyone on the tree by name. */
export function PersonSelect({ value, onPerson, except, placeholder, ...props }: Props) {
  return (
    <Select {...props} value={value ?? ''} onChange={(e) => e.target.value && onPerson(e.target.value as PersonId)}>
      {placeholder && <option value="">{placeholder}</option>}
      {byName
        .filter((id) => id !== except)
        .map((id) => (
          <option key={id} value={id}>
            {getPerson(id).name}, {lifeOf(id)}
          </option>
        ))}
    </Select>
  )
}
