import type { Graph, Step } from './graph'

export type Sex = 'm' | 'f'
/** Russian needs the genitive to chain terms: «отец мужа дочери». English chains with possessives. */
type Term = { ru: string; ruOf: string; en: string }

const bySex = (sex: Sex, m: Term, f: Term) => (sex === 'm' ? m : f)
const term = (ru: string, ruOf: string, en: string): Term => ({ ru, ruOf, en })
const prefix = (t: Term, ru: string, en: string): Term => term(ru + t.ru, ru + t.ruOf, en + t.en)

const parent = (s: Sex) => bySex(s, term('отец', 'отца', 'father'), term('мать', 'матери', 'mother'))
const child = (s: Sex) => bySex(s, term('сын', 'сына', 'son'), term('дочь', 'дочери', 'daughter'))
const partner = (s: Sex) => bySex(s, term('муж', 'мужа', 'husband'), term('жена', 'жены', 'wife'))
const sibling = (s: Sex) => bySex(s, term('брат', 'брата', 'brother'), term('сестра', 'сестры', 'sister'))
const uncle = (s: Sex) => bySex(s, term('дядя', 'дяди', 'uncle'), term('тётя', 'тёти', 'aunt'))
const nephew = (s: Sex) =>
  bySex(s, term('племянник', 'племянника', 'nephew'), term('племянница', 'племянницы', 'niece'))

/** 2 is a grandparent, 3 a great-grandparent and so on. */
const ancestor = (n: number, s: Sex) =>
  n === 1
    ? parent(s)
    : prefix(
        bySex(s, term('дед', 'деда', 'grandfather'), term('бабушка', 'бабушки', 'grandmother')),
        'пра'.repeat(n - 2),
        'great-'.repeat(n - 2),
      )
const descendant = (n: number, s: Sex) =>
  n === 1
    ? child(s)
    : prefix(
        bySex(s, term('внук', 'внука', 'grandson'), term('внучка', 'внучки', 'granddaughter')),
        'пра'.repeat(n - 2),
        'great-'.repeat(n - 2),
      )

const degreesRu = ['', '', 'двоюродн', 'троюродн', 'четвероюродн', 'пятиюродн', 'шестиюродн', 'семиюродн']
const degreesEn = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth']
const removed = ['', ' once removed', ' twice removed', ' three times removed', ' four times removed']

/** «двоюродный дядя»: Russian names the generation, English counts how far it is removed. */
function cousin(degree: number, base: Term, s: Sex, cousinDegree: number, distance: number): Term {
  const stem = degreesRu[degree] ?? `${degree}-юродн`
  return {
    ru: `${stem}${s === 'm' ? 'ый' : 'ая'} ${base.ru}`,
    ruOf: `${stem}${s === 'm' ? 'ого' : 'ой'} ${base.ruOf}`,
    en: `${degreesEn[cousinDegree] ?? `${cousinDegree}th`} cousin${removed[distance] ?? ` ${distance} times removed`}`,
  }
}

/**
 * What A is to B when A is `a` generations below their common ancestor and B is `b` below.
 * `near` is the sex of the ancestor of B who is a sibling of A.
 */
function blood(a: number, b: number, sex: Sex, near: Sex): Term {
  if (a === 0) return ancestor(b, sex)
  if (b === 0) return descendant(a, sex)
  if (a === 1 && b === 1) return sibling(sex)
  if (a === 1 && b === 2) return uncle(sex)
  if (a === 1) {
    const of = ancestor(b - 1, near)
    const who = sibling(sex)
    return term(`${who.ru} ${of.ruOf}`, `${who.ruOf} ${of.ruOf}`, `${of.en}’s ${who.en}`)
  }
  if (b === 1) {
    if (a === 2) return nephew(sex)
    const [ru, ruOf] = sex === 'm' ? ['ый ', 'ого '] : ['ая ', 'ой ']
    const n = nephew(sex)
    const stem = `${'пра'.repeat(a - 3)}внучат`
    return term(stem + ru + n.ru, stem + ruOf + n.ruOf, `${'great-'.repeat(a - 2)}${n.en}`)
  }
  const closest = Math.min(a, b)
  const distance = Math.abs(a - b)
  if (distance === 0) return cousin(closest, sibling(sex), sex, closest - 1, 0)
  if (distance === 1) return cousin(closest, a < b ? uncle(sex) : nephew(sex), sex, closest - 1, 1)
  const base = a < b ? ancestor(distance, sex) : descendant(distance, sex)
  return cousin(closest + 1, base, sex, closest - 1, distance)
}

/** What the first person of the path is to the last one. */
function describe<Id>(from: Id, steps: Step<Id>[], sexOf: (id: Id) => Sex): Term {
  const terms: Term[] = []
  let at = from
  for (let i = 0; i < steps.length;) {
    const start = at
    if (steps[i].kind === 'partner') {
      terms.push(partner(sexOf(start)))
      at = steps[i++].to
      continue
    }
    let up = 0
    let down = 0
    let near = start
    while (steps[i]?.kind === 'up') {
      at = steps[i++].to
      up++
    }
    while (steps[i]?.kind === 'down') {
      at = steps[i++].to
      if (!down++) near = at
    }
    terms.push(blood(up, down, sexOf(start), sexOf(near)))
  }
  return terms.reduceRight((rest, t) => term(`${t.ru} ${rest.ruOf}`, `${t.ruOf} ${rest.ruOf}`, `${rest.en}’s ${t.en}`))
}

/** 0: sure, 1: likely, 2: a guess. */
export type Doubt = 0 | 1 | 2
const doubtPrefix = { ru: ['', 'вероятно, ', 'возможно, '], en: ['', 'probably ', 'possibly '] }

export type Kinship<Id> = { ru: string; en: string; doubt: Doubt; path: Id[] }

/**
 * Kinship of any two people. A chain is as reliable as its weakest link, and the reliability of a
 * link is written on the person it adds to the tree: on the parent for the direct line of the root,
 * on both for a brother or sister of an ancestor.
 */
export function createKinship<Id>(
  graph: Graph<Id>,
  root: Id,
  sexOf: (id: Id) => Sex,
  doubtOf: (id: Id) => Doubt,
): (from: Id, to: Id) => Kinship<Id> | null {
  const line = graph.lineOf(root)
  const linkDoubt = (parentId: Id, childId: Id) => {
    if (line.has(childId)) return doubtOf(parentId)
    return Math.max(doubtOf(childId), line.has(parentId) ? doubtOf(parentId) : 0) as Doubt
  }

  return (from, to) => {
    if (from === to) return null
    const steps = graph.pathBetween(from, to)
    if (!steps) return null
    const path = [from, ...steps.map((s) => s.to)]
    const doubts = steps.flatMap(({ kind }, i): Doubt[] => {
      const [here, next] = [path[i], path[i + 1]]
      if (kind === 'partner') return []
      // siblings are linked to each other directly, whatever is known about their parents
      if (kind === 'up' && steps[i + 1]?.kind === 'down')
        return [here, path[i + 2]].filter((id) => !line.has(id)).map(doubtOf)
      if (kind === 'down' && steps[i - 1]?.kind === 'up') return []
      return [kind === 'up' ? linkDoubt(next, here) : linkDoubt(here, next)]
    })
    const doubt = Math.max(0, ...doubts) as Doubt
    const { ru, en } = describe(from, steps, sexOf)
    return { ru: doubtPrefix.ru[doubt] + ru, en: doubtPrefix.en[doubt] + en, doubt, path }
  }
}
