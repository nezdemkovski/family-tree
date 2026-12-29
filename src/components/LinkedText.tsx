import {
  Fragment,
  use,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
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

type PreviewProps = {
  anchor: HTMLElement
  /** the note of someone without a card, which says all there is to know */
  noteId?: string
  className: string
  onHide: () => void
  children: ReactNode
}
/** Who this is, in short. It lies in the top layer, so neither a dialog nor a table cuts it off. */
function Preview({ anchor, noteId, className, onHide, children }: PreviewProps) {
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

  const isNote = noteId !== undefined
  return (
    <span
      ref={ref}
      id={noteId}
      // a note opened by a tap closes with a tap elsewhere
      popover={isNote ? 'auto' : 'manual'}
      onToggle={(e) => !e.currentTarget.matches(':popover-open') && onHide()}
      role={isNote ? 'tooltip' : undefined}
      aria-hidden={!isNote}
      className={`pointer-events-none fixed inset-auto m-0 w-max max-w-[min(340px,calc(100vw-16px))] rounded-[3px] border-[1.5px] bg-linen px-3 py-2.5 text-start font-sans text-[15px] leading-snug font-semibold text-ink shadow-lg ${className}`}
    >
      {children}
    </span>
  )
}

/** Shows the preview while the pointer or the focus is on the name. */
function usePreview() {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const hide = () => setAnchor(null)
  const handlers = {
    onPointerEnter: (e: PointerEvent<HTMLElement>) => e.pointerType !== Pointer.Touch && setAnchor(e.currentTarget),
    onPointerLeave: hide,
    onFocus: (e: FocusEvent<HTMLElement>) => e.currentTarget.matches(':focus-visible') && setAnchor(e.currentTarget),
    onBlur: hide,
  }
  return { anchor, setAnchor, hide, handlers }
}

/** Not a button: a name wraps and is copied together with the text around it. */
const asButton = (onPress: (e: SyntheticEvent<HTMLElement>) => void) => {
  const press = (e: SyntheticEvent<HTMLElement>) => {
    // the space bar would scroll the page, and a click would tick the question around the name
    e.preventDefault()
    onPress(e)
  }
  return {
    role: 'button',
    tabIndex: 0,
    onClick: press,
    onKeyDown: (e: KeyboardEvent<HTMLElement>) => (e.key === Key.Enter || e.key === Key.Space) && press(e),
  }
}

type MentionProps = { id: string; text: string }

function PersonMention({ id, text }: MentionProps) {
  const { root, families, people, kinshipOf, lifeOf, linkOf } = useTree()
  const openPerson = use(OpenPersonContext)
  const { anchor, hide, handlers } = usePreview()
  const href = linkOf(id)
  const { name, family } = people[id]
  const props = {
    ...handlers,
    className:
      'cursor-pointer underline decoration-dotted decoration-[1.5px] underline-offset-4 hover:decoration-solid',
    children: text,
  }
  const open = () => {
    hide()
    openPerson(id)
  }
  return (
    <>
      {href ? <a href={href} {...props} /> : <span {...asButton(open)} {...props} />}
      {anchor && (
        <Preview anchor={anchor} onHide={hide} className={families[family].border}>
          <span className="grid grid-cols-[40px_1fr] items-center gap-x-3">
            <PersonMark id={id} />
            <span>
              {name}
              <span className="block text-sm font-normal text-soft">
                {[lifeOf(id), kinshipOf(id, root)?.label].filter(Boolean).join(' · ')}
              </span>
            </span>
          </span>
        </Preview>
      )}
    </>
  )
}

/** Someone without a place on the tree has no card, only a note. */
function OutsiderMention({ id, text }: MentionProps) {
  const { name, text: note } = useTree().outsiders[id]
  const noteId = useId()
  const { anchor, setAnchor, hide, handlers } = usePreview()
  return (
    <>
      <span
        {...asButton((e) => setAnchor(e.currentTarget))}
        {...handlers}
        aria-describedby={anchor ? noteId : undefined}
        className="cursor-help underline decoration-dotted decoration-1 underline-offset-4"
      >
        {text}
      </span>
      {anchor && (
        <Preview anchor={anchor} noteId={noteId} onHide={hide} className="border-ink">
          {name}
          <span className="block text-sm font-normal text-soft">{note}</span>
        </Preview>
      )}
    </>
  )
}

/** A text in which people are links. In the card of a person their own name is not one. */
export function LinkedText({ text, except }: { text: string; except?: string }) {
  const { outsiders } = useTree()
  return piecesOf(text).map(({ text, person }, i) => {
    if (person === undefined || person === except) return <Fragment key={i}>{text}</Fragment>
    const Mention = Object.hasOwn(outsiders, person) ? OutsiderMention : PersonMention
    return <Mention key={i} id={person} text={text} />
  })
}
