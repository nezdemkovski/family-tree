import { useEffect, useEffectEvent, useRef, useState } from 'react'

const PARAM = 'person'

export const addressOfPerson = (id: string) => `?${new URLSearchParams({ [PARAM]: id })}`
export const personIn = (search: string) => new URLSearchParams(search).get(PARAM)

/** How many steps back the page without a card is. Nothing after a direct link: there is no such page. */
type CardState = { depth?: number } | null
const depthNow = () => (history.state as CardState)?.depth

/**
 * The person whose card is open. The address of the page names them, so a card can be sent as a link
 * and the Back button closes it. `onMove` is called when Back or Forward changes the card.
 */
export function usePersonAddress(hasCard: (id: string) => boolean, onMove: () => void) {
  const read = () => {
    const id = personIn(location.search)
    return id !== null && hasCard(id) ? id : null
  }
  const [person, setPerson] = useState(read)
  const depth = useRef(depthNow())
  const follow = useEffectEvent(() => {
    const next = read()
    // a click on a footnote in the card is a step too, and the browser gives it no state
    if (next !== null && next === person && history.state === null && depth.current)
      history.replaceState({ depth: depth.current + 1 } satisfies CardState, '')
    depth.current = depthNow()
    if (next === person) return
    setPerson(next)
    onMove()
  })
  useEffect(() => {
    const listener = () => follow()
    addEventListener('popstate', listener)
    return () => removeEventListener('popstate', listener)
  }, [])

  const open = (id: string) => {
    if (id === person) return
    depth.current = person === null ? 1 : depth.current && depth.current + 1
    history.pushState({ depth: depth.current } satisfies CardState, '', addressOfPerson(id))
    setPerson(id)
  }
  const close = () => {
    // stepping back leaves no closed cards behind for the Back button to open again
    if (depth.current) history.go(-depth.current)
    else history.replaceState(null, '', location.pathname)
    depth.current = undefined
    setPerson(null)
  }
  return { person, open, close }
}
