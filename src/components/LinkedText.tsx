import {
  Fragment,
  use,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type PointerEvent,
  type SyntheticEvent,
} from 'react'
import { piecesOf } from '../lib/personLinks'
import { useTree } from '../tree/tree'
import { OpenPersonContext } from './PersonLink'
import { PersonMark } from './PersonMark'

/** A pointer that cannot hover: a tap goes straight to the card. */
enum Pointer {
  Touch = 'touch',
}
enum Key {
  Enter = 'Enter',
  Space = ' ',
}
const GAP = 6
const EDGE = 8

/** Who this is, in short. It lies in the top layer, so neither a dialog nor a table cuts it off. */
function Preview({ id, anchor }: { id: string; anchor: HTMLElement }) {
  const { root, families, people, kinshipOf, lifeOf } = useTree()
  const ref = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    const card = ref.current!
    card.showPopover()
    const name = anchor.getBoundingClientRect()
    const { width, height } = card.getBoundingClientRect()
    const below = name.bottom + GAP
    const fits = below + height <= innerHeight - EDGE
    card.style.top = `${fits ? below : name.top - GAP - height}px`
    card.style.left = `${Math.max(EDGE, Math.min(name.left, document.documentElement.clientWidth - width - EDGE))}px`
  }, [anchor])

  const { name, family } = people[id]
  const role = kinshipOf(id, root)?.label
  return (
    <span
      ref={ref}
      popover="manual"
      aria-hidden="true"
      className={`pointer-events-none fixed inset-auto m-0 w-max max-w-[min(340px,calc(100vw-16px))] rounded-[3px] border-[1.5px] bg-linen px-3 py-2.5 text-start font-sans text-ink shadow-lg ${families[family].border}`}
    >
      <span className="grid grid-cols-[40px_1fr] items-center gap-x-3">
        <PersonMark id={id} />
        <span className="text-[15px] leading-snug font-semibold">
          {name}
          <span className="block text-sm font-normal text-soft">{[lifeOf(id), role].filter(Boolean).join(' · ')}</span>
        </span>
      </span>
    </span>
  )
}

/** Not a button: a name wraps and is copied together with the text around it. */
function PersonMention({ id, text }: { id: string; text: string }) {
  const href = useTree().linkOf(id)
  const openPerson = use(OpenPersonContext)
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const hide = () => setAnchor(null)
  const open = (e: SyntheticEvent) => {
    // the space bar would scroll the page, and a click would tick the question around the name
    e.preventDefault()
    hide()
    openPerson(id)
  }
  const props = {
    onPointerEnter: (e: PointerEvent<HTMLElement>) => e.pointerType !== Pointer.Touch && setAnchor(e.currentTarget),
    onPointerLeave: hide,
    onFocus: (e: FocusEvent<HTMLElement>) => e.currentTarget.matches(':focus-visible') && setAnchor(e.currentTarget),
    onBlur: hide,
    className:
      'cursor-pointer underline decoration-dotted decoration-[1.5px] underline-offset-4 hover:decoration-solid',
    children: text,
  }
  return (
    <>
      {href ? (
        <a href={href} {...props} />
      ) : (
        <span
          role="button"
          tabIndex={0}
          onClick={open}
          onKeyDown={(e) => (e.key === Key.Enter || e.key === Key.Space) && open(e)}
          {...props}
        />
      )}
      {anchor && <Preview id={id} anchor={anchor} />}
    </>
  )
}

/** A text in which people are links. In the card of a person their own name is not one. */
export function LinkedText({ text, except }: { text: string; except?: string }) {
  return piecesOf(text).map(({ text, person }, i) => (
    <Fragment key={i}>
      {person === undefined || person === except ? text : <PersonMention id={person} text={text} />}
    </Fragment>
  ))
}
