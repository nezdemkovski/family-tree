import type { Bilingual } from './text'

export enum Sex {
  Male = 'm',
  Female = 'f',
}
/** Russian needs the genitive to chain terms: «отец мужа дочери». English chains with possessives. */
export type Term = Bilingual & { ruOf: string }

const term = (ru: string, ruOf: string, en: string): Term => ({ ru, ruOf, en })

export const words = {
  parent: { [Sex.Male]: term('отец', 'отца', 'father'), [Sex.Female]: term('мать', 'матери', 'mother') },
  child: { [Sex.Male]: term('сын', 'сына', 'son'), [Sex.Female]: term('дочь', 'дочери', 'daughter') },
  partner: { [Sex.Male]: term('муж', 'мужа', 'husband'), [Sex.Female]: term('жена', 'жены', 'wife') },
  sibling: { [Sex.Male]: term('брат', 'брата', 'brother'), [Sex.Female]: term('сестра', 'сестры', 'sister') },
  uncle: { [Sex.Male]: term('дядя', 'дяди', 'uncle'), [Sex.Female]: term('тётя', 'тёти', 'aunt') },
  nephew: {
    [Sex.Male]: term('племянник', 'племянника', 'nephew'),
    [Sex.Female]: term('племянница', 'племянницы', 'niece'),
  },
  grandparent: {
    [Sex.Male]: term('дед', 'деда', 'grandfather'),
    [Sex.Female]: term('бабушка', 'бабушки', 'grandmother'),
  },
  grandchild: {
    [Sex.Male]: term('внук', 'внука', 'grandson'),
    [Sex.Female]: term('внучка', 'внучки', 'granddaughter'),
  },
  stepParent: {
    [Sex.Male]: term('отчим', 'отчима', 'stepfather'),
    [Sex.Female]: term('мачеха', 'мачехи', 'stepmother'),
  },
  stepChild: {
    [Sex.Male]: term('пасынок', 'пасынка', 'stepson'),
    [Sex.Female]: term('падчерица', 'падчерицы', 'stepdaughter'),
  },
} satisfies Record<string, Record<Sex, Term>>

/** Puts a Russian adjective before a term: «приёмный отец», «бывшая жена», «двоюродный дядя». */
export function qualify(t: Term, sex: Sex, stem: string, en: string): Term {
  const soft = /[жчшщ]$/.test(stem)
  const [ru, ruOf] = sex === Sex.Male ? [soft ? 'ий' : 'ый', soft ? 'его' : 'ого'] : ['ая', soft ? 'ей' : 'ой']
  return term(`${stem}${ru} ${t.ru}`, `${stem}${ruOf} ${t.ruOf}`, en)
}

/** The first is what someone is to a person, the second is what that person is to the next: «отец мужа». */
export const chain = (t: Term, of: Term): Term =>
  term(`${t.ru} ${of.ruOf}`, `${t.ruOf} ${of.ruOf}`, `${of.en}’s ${t.en}`)

/** One «пра» and one «great-» for every generation beyond the second. */
function great(n: number, t: Term): Term {
  const ru = 'пра'.repeat(n)
  return term(ru + t.ru, ru + t.ruOf, 'great-'.repeat(n) + t.en)
}
const ancestor = (n: number, sex: Sex) => (n === 1 ? words.parent[sex] : great(n - 2, words.grandparent[sex]))
const descendant = (n: number, sex: Sex) => (n === 1 ? words.child[sex] : great(n - 2, words.grandchild[sex]))

const degreesRu = ['', '', 'двоюродн', 'троюродн', 'четвероюродн', 'пятиюродн', 'шестиюродн', 'семиюродн']
const degreesEn = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth']
const removed = ['', ' once removed', ' twice removed', ' three times removed', ' four times removed']

/** «двоюродный дядя»: Russian names the generation, English counts how far it is removed. */
function cousin(degree: number, base: Term, sex: Sex, cousinDegree: number, distance: number): Term {
  const nth = degreesEn[cousinDegree] ?? `${cousinDegree}th`
  const en = `${nth} cousin${removed[distance] ?? ` ${distance} times removed`}`
  return qualify(base, sex, degreesRu[degree] ?? `${degree}-юродн`, en)
}

/**
 * What A is to B when A is `a` generations below their common ancestor and B is `b` below.
 * `near` is the sex of the ancestor of B who is a sibling of A.
 */
export function bloodTerm(a: number, b: number, sex: Sex, near: Sex): Term {
  if (a === 0) return ancestor(b, sex)
  if (b === 0) return descendant(a, sex)
  if (a === 1 && b === 1) return words.sibling[sex]
  if (a === 1 && b === 2) return words.uncle[sex]
  if (a === 1) return chain(words.sibling[sex], ancestor(b - 1, near))
  if (a === 2 && b === 1) return words.nephew[sex]
  if (b === 1) {
    const nephew = words.nephew[sex]
    return qualify(nephew, sex, `${'пра'.repeat(a - 3)}внучат`, 'great-'.repeat(a - 2) + nephew.en)
  }
  const closest = Math.min(a, b)
  const distance = Math.abs(a - b)
  if (distance === 0) return cousin(closest, words.sibling[sex], sex, closest - 1, 0)
  if (distance === 1) return cousin(closest, (a < b ? words.uncle : words.nephew)[sex], sex, closest - 1, 1)
  const base = a < b ? ancestor(distance, sex) : descendant(distance, sex)
  return cousin(closest + 1, base, sex, closest - 1, distance)
}
