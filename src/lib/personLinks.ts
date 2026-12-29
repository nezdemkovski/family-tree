/** A stretch of text, with the id of the person it names, on the tree or outside it. */
export type Piece = { text: string; person?: string }

const link = /\[([^\]]+)\]\(([\w-]+)\)/g

export const personLink = (id: string, text: string) => `[${text}](${id})`

/** «Их сын [Иван](ivan) женился», cut at the links. */
export function piecesOf(text: string): Piece[] {
  const pieces: Piece[] = []
  let at = 0
  for (const { 0: whole, 1: name, 2: person, index } of text.matchAll(link)) {
    if (index > at) pieces.push({ text: text.slice(at, index) })
    pieces.push({ text: name, person })
    at = index + whole.length
  }
  if (at < text.length) pieces.push({ text: text.slice(at) })
  return pieces
}

/** The same text without links, for places that cannot show them. */
export const withoutLinks = (text: string) => text.replace(link, '$1')

/**
 * Keeps the link only where a person is named for the first time. Make one for a part of the page
 * in each render, and pass the texts in the order in which they are read.
 */
export function firstMentions() {
  const seen = new Set<string>()
  return (text: string) =>
    text.replace(link, (whole, name: string, person: string) => {
      if (seen.has(person)) return name
      seen.add(person)
      return whole
    })
}
