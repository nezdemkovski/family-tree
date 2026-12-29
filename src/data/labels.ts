import { localize, type Both } from '../i18n'
import type { Family, Status } from './types'

type FamilyStyle = { name: Both; text: string; field: string; stroke: string; border: string }

/** Every family on the page. To add one, add an entry here and its colours in index.css. */
// full class names, so that Tailwind can find them
export const families = localize({
  skrynytsia: {
    name: { ru: 'Скриницы', en: 'Skrynytsia' },
    text: 'text-red',
    field: 'bg-field-red',
    stroke: 'stroke-red',
    border: 'border-red',
  },
  nezdemkovski: {
    name: { ru: 'Нездемковские', en: 'Nezdemkovski' },
    text: 'text-blue',
    field: 'bg-field-blue',
    stroke: 'stroke-blue',
    border: 'border-blue',
  },
  serooki: {
    name: { ru: 'Сероокие', en: 'Serooki' },
    text: 'text-black',
    field: 'bg-field-black',
    stroke: 'stroke-black',
    border: 'border-black',
  },
  yakovlev: {
    name: { ru: 'Яковлевы', en: 'Yakovlev' },
    text: 'text-green',
    field: 'bg-field-green',
    stroke: 'stroke-green',
    border: 'border-green',
  },
} satisfies Record<string, FamilyStyle>)

export const familyIds = Object.keys(families) as Family[]

export const statusNames: Record<Status, string> = localize({
  ok: { ru: 'Подтверждено', en: 'Confirmed' },
  doc: { ru: 'Документ', en: 'Document' },
  fam: { ru: 'По данным семьи', en: 'Family testimony' },
  maybe: { ru: 'Вероятно', en: 'Likely' },
  hyp: { ru: 'Предположение', en: 'Hypothesis' },
  open: { ru: 'Открытый вопрос', en: 'Open question' },
})

export type FamilyFilter = Family | 'all'
/** Filter buttons for the families that occur in a list. */
export function familyFilters(items: { family: Family }[]) {
  const present = familyIds.filter((id) => items.some((item) => item.family === id))
  return {
    all: localize({ ru: 'Все', en: 'All' }),
    ...Object.fromEntries(present.map((id) => [id, families[id].name])),
  } as Record<FamilyFilter, string>
}
