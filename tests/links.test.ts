import { describe, expect, test } from 'bun:test'
import { firstMentions, piecesOf, withoutLinks } from '../src/lib/personLinks'
import { createTree } from '../src/tree/tree'
import { gedcomOf } from '../src/tree/gedcom'
import { trees } from './trees'

test('a text is cut at its links', () => {
  const text = 'Их сын [Иван](ivan) женился на [Пелагее Пилипас](pelageya).'
  expect(piecesOf(text)).toEqual([
    { text: 'Их сын ' },
    { text: 'Иван', person: 'ivan' },
    { text: ' женился на ' },
    { text: 'Пелагее Пилипас', person: 'pelageya' },
    { text: '.' },
  ])
  expect(withoutLinks(text)).toBe('Их сын Иван женился на Пелагее Пилипас.')
})
test('brackets of a record are not a link', () => {
  expect(piecesOf('«Скрынычен[ко]» (Skrynychen[ko])')).toEqual([{ text: '«Скрынычен[ко]» (Skrynychen[ko])' }])
})

test('only the first mention of a person is a link', () => {
  const first = firstMentions()
  expect(first('[Иван](ivan) и [Пелагея](pelageya), сын [Ивана](ivan)')).toBe(
    '[Иван](ivan) и [Пелагея](pelageya), сын Ивана',
  )
  expect(first('[Родион](rodion), сын [Пелагеи](pelageya)')).toBe('[Родион](rodion), сын Пелагеи')
  expect(firstMentions()('[Иван](ivan)')).toBe('[Иван](ivan)')
})

/** These are shown as plain text: in headings, buttons, labels of pictures and on the map. */
const plainFields = ['name', 'short', 'born', 'where', 'now', 'years', 'label', 'intro', 'footer']
const plainTitles = ['scans', 'stories', 'todos']

describe.each(trees)('links in the texts of %s', (_, data) => {
  const texts: { path: string[]; ru: string; en: string }[] = []
  const collect = (value: unknown, path: string[]) => {
    if (typeof value !== 'object' || value === null) return
    if ('ru' in value && 'en' in value) texts.push({ path, ru: String(value.ru), en: String(value.en) })
    else for (const [key, item] of Object.entries(value)) collect(item, [...path, key])
  }
  collect(data, [])
  const linksOf = (text: string) => [...new Set(piecesOf(text).flatMap((p) => p.person ?? []))].toSorted()

  const { people, outsiders = {} } = data
  const known = [...Object.keys(people), ...Object.keys(outsiders)]
  test('nobody is both on the tree and outside it', () => {
    expect(new Set(known).size).toBe(known.length)
  })
  test('everyone outside the tree is named somewhere', () => {
    const named = new Set(texts.flatMap(({ ru }) => linksOf(ru)))
    for (const id of Object.keys(outsiders)) expect(named, id).toContain(id)
  })
  test('lead to people we know', () => {
    for (const { path, ru, en } of texts)
      for (const id of [...linksOf(ru), ...linksOf(en)]) expect(known, path.join('.')).toContain(id)
  })
  test('are the same in both languages', () => {
    for (const { path, ru, en } of texts) expect(linksOf(en), path.join('.')).toEqual(linksOf(ru))
  })
  test('stand only where the page can show them', () => {
    for (const { path, ru } of texts) {
      const field = path.at(-1)!
      const isPlain =
        plainFields.includes(field) ||
        path.length === 1 ||
        path[0] === 'outsiders' ||
        (field === 'title' && plainTitles.includes(path[0]))
      if (isPlain) expect(linksOf(ru), path.join('.')).toEqual([])
    }
  })
  test('do not reach GEDCOM', () => {
    expect(gedcomOf(createTree(data))).not.toContain('](')
  })
})
