import { expect, test } from 'bun:test'
import { Sex } from 'family-engine'
import { Colour } from '../src/lib/colours'
import { CELL } from '../src/lib/embroidery'
import { Page } from '../src/lib/pages'
import { LABEL, LayerKind } from '../src/tree/cloth'
import { fold } from '../src/tree/folding'
import { labelOf } from '../src/tree/label'
import { createTree } from '../src/tree/tree'
import type { PersonData, TreeData } from '../src/tree/types'
import { trees } from './trees'

/** Nobody's text touches a neighbour or a thread. Works on any tree, so new relatives need no care. */
function expectToBeReadable(data: TreeData) {
  const { cloth, personIds, labelOf: label } = createTree(data)
  const boxes = personIds.map((id) => {
    const { width, height } = label(id)
    const middle = (cloth.columnOf(id) + 0.5) * CELL
    const top = (cloth.topOf(id) + LABEL) * CELL
    return { id, left: middle - width / 2, right: middle + width / 2, top, bottom: top + height }
  })
  for (const [i, a] of boxes.entries()) {
    expect(a.left, a.id).toBeGreaterThanOrEqual(0)
    expect(a.right, a.id).toBeLessThanOrEqual(cloth.width)
    expect(a.bottom, a.id).toBeLessThanOrEqual(cloth.height)
    for (const b of boxes.slice(i + 1)) {
      const isApart = a.right <= b.left + 0.01 || b.right <= a.left + 0.01 || a.bottom <= b.top || b.bottom <= a.top
      expect(isApart, `${a.id} ${b.id}`).toBe(true)
    }
  }
  const stitches = cloth.layers.flatMap(({ kind, d }) =>
    [...d.matchAll(/M([\d.]+) ([\d.]+)/g)].map(([, x, y]) => ({ kind, x: Number(x), y: Number(y) })),
  )
  for (const { id, left, right, top, bottom } of boxes)
    expect(
      stitches.some(({ x, y }) => x + CELL > left && x < right && y + CELL > top && y < bottom),
      id,
    ).toBe(false)
  // a thread that runs through a flower would show as a stitch in both layers
  const blooms = new Set(stitches.filter((s) => s.kind === LayerKind.Bloom).map(({ x, y }) => `${x} ${y}`))
  expect(stitches.filter((s) => s.kind === LayerKind.Line && blooms.has(`${s.x} ${s.y}`))).toEqual([])
}

test.each(trees)('the tree of %s is readable, folded and whole', (_, data) => {
  expectToBeReadable(data)
  expectToBeReadable(fold(data))
})

/** A made-up family: long and short names, large families, up to three marriages, some without children. */
function madeUp(seed: number): TreeData {
  let state = seed
  const random = (n: number) => {
    state = (state * 48271) % 2147483647
    return state % n
  }
  const words = [
    'Ли',
    'Иван',
    'Александр',
    'Нездемковский',
    'Константиновна',
    'Воскресенская-Преображенская',
    '(née\u00a0Fo)',
  ]
  const lives = [{}, { birth: '1897' }, { birth: '1897~', death: '1944?' }, { birth: '1801', missing: '1944' }]
  const people: Record<string, PersonData> = {}
  const unions: TreeData['unions'] = []
  const add = () => {
    const id = `p${Object.keys(people).length}`
    const name = Array.from({ length: 1 + random(5) }, () => words[random(words.length)]).join(' ')
    people[id] = {
      name: { ru: name, en: name },
      life: lives[random(lives.length)],
      sex: random(2) ? Sex.Male : Sex.Female,
      family: 'all',
      text: { ru: '', en: '' },
      sources: [],
    }
    return id
  }
  const many = (n: number) => Array.from({ length: n }, add)
  const marry = (id: string, depth: number) => {
    for (let i = random(4); i > 0; i--) {
      const children = many(random(4))
      unions.push({ parents: [id, add()], children })
      if (depth) for (const child of children) marry(child, depth - 1)
    }
  }
  const climb = (id: string, depth: number) => {
    const siblings = many(random(4))
    const parents = many(1 + random(2))
    unions.push({ parents, children: [id, ...siblings] })
    for (const sibling of siblings) marry(sibling, 1)
    if (depth) for (const parent of parents) climb(parent, depth - 1)
  }
  const root = add()
  marry(root, 1)
  climb(root, 2)
  const nothing = { ru: '', en: '' }
  return {
    page: Page.Nezdemkovski,
    title: nothing,
    intro: nothing,
    footer: nothing,
    root,
    families: { all: { name: nothing, colour: Colour.Blue } },
    people,
    unions,
  }
}

test.each(Array.from({ length: 60 }, (_, i) => i + 1))('made-up family %i is readable', (seed) =>
  expectToBeReadable(madeUp(seed)),
)

test('a label is cut into lines', () => {
  expect(labelOf('Natalya Yakovleva (née\u00a0Nezdemkovskaya)', 'b. 1962', true)).toMatchObject({
    given: 'Natalya',
    rest: ['Yakovleva', '(Nezdemkovskaya)'],
    life: ['b. 1962'],
  })
  expect(labelOf('Григорий Сероокий', '1906 – пропал в 1944', false).life).toEqual(['1906 –', 'пропал в 1944'])
  expect(labelOf('Матвей Пилипас', 'упомянут в 1817–1835', false).life).toEqual(['упомянут в', '1817–1835'])
  expect(labelOf('Асель Тулегенова', '', false).life).toEqual([])
})
