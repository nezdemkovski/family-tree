import type { CSSProperties, ReactNode } from 'react'
import { useTree } from '../tree/tree'

type Props = {
  id: string
  onPerson: (id: string) => void
  className?: string
  style?: CSSProperties
  children: ReactNode
}
/** Opens the card of a person, or their own page if they have one. */
export function PersonLink({ id, onPerson, children, ...props }: Props) {
  const href = useTree().linkOf(id)
  if (href)
    return (
      <a href={href} {...props}>
        {children}
      </a>
    )
  return (
    <button type="button" onClick={() => onPerson(id)} {...props}>
      {children}
    </button>
  )
}
