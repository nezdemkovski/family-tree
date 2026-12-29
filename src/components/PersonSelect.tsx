import { useTree } from '../tree/tree'
import { Select } from './ui'

type Props = {
  value?: string
  onPerson: (id: string) => void
  except?: string
  placeholder?: string
  id?: string
  /** the name of the select when nothing beside it says what it is */
  label?: string
  className?: string
}
/** Everyone on the tree by name. */
export function PersonSelect({ value, onPerson, except, placeholder, label, ...props }: Props) {
  const { byName, people, lifeOf } = useTree()
  return (
    <Select
      {...props}
      aria-label={label}
      value={value ?? ''}
      onChange={(e) => e.target.value && onPerson(e.target.value)}
    >
      {placeholder && <option value="">{placeholder}</option>}
      {byName
        .filter((id) => id !== except)
        .map((id) => (
          <option key={id} value={id}>
            {[people[id].name, lifeOf(id)].filter(Boolean).join(', ')}
          </option>
        ))}
    </Select>
  )
}
