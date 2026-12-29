import { createContext, use, type CSSProperties, type ReactNode } from 'react'
import { useTree } from '../tree/tree'

/** Opens the card of a person. */
export const OpenPersonContext = createContext<(id: string) => void>(() => {})

type Props = {
  id: string
  className?: string
  style?: CSSProperties
  children: ReactNode
}
/** Opens the card of a person, or their own page if they have one. */
export function PersonLink({ id, children, ...props }: Props) {
  const openPerson = use(OpenPersonContext)
  const href = useTree().linkOf(id)
  if (href)
    return (
      <a href={href} {...props}>
        {children}
      </a>
    )
  return (
    <button type="button" onClick={() => openPerson(id)} {...props}>
      {children}
    </button>
  )
}
