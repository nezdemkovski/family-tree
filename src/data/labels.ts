import { Status } from 'family-engine'
import { localize, type Both } from '../i18n'
import { Family } from './ids'

type FamilyStyle = { name: Both; text: string; field: string; stroke: string; border: string }

/** Every family on the page. To add one, add it to `Family` in ids.ts, an entry here and its colours in index.css. */
// full class names, so that Tailwind can find them
export const families = localize<Record<Family, FamilyStyle>>({
  [Family.Skrynytsia]: {
    name: { ru: 'Скриницы', en: 'Skrynytsia' },
    text: 'text-red',
    field: 'bg-field-red',
    stroke: 'stroke-red',
    border: 'border-red',
  },
  [Family.Nezdemkovski]: {
    name: { ru: 'Нездемковские', en: 'Nezdemkovski' },
    text: 'text-blue',
    field: 'bg-field-blue',
    stroke: 'stroke-blue',
    border: 'border-blue',
  },
  [Family.Serooki]: {
    name: { ru: 'Сероокие', en: 'Serooki' },
    text: 'text-black',
    field: 'bg-field-black',
    stroke: 'stroke-black',
    border: 'border-black',
  },
  [Family.Yakovlev]: {
    name: { ru: 'Яковлевы', en: 'Yakovlev' },
    text: 'text-green',
    field: 'bg-field-green',
    stroke: 'stroke-green',
    border: 'border-green',
  },
})

export const familyIds = Object.values(Family)

export const statusNames = localize<Record<Status, Both>>({
  [Status.Confirmed]: { ru: 'Подтверждено', en: 'Confirmed' },
  [Status.Document]: { ru: 'Документ', en: 'Document' },
  [Status.Family]: { ru: 'По данным семьи', en: 'Family testimony' },
  [Status.Likely]: { ru: 'Вероятно', en: 'Likely' },
  [Status.Hypothesis]: { ru: 'Предположение', en: 'Hypothesis' },
  [Status.Open]: { ru: 'Открытый вопрос', en: 'Open question' },
})

export enum AnyFamily {
  All = 'all',
}
export type FamilyFilter = Family | AnyFamily
/** Filter buttons for the families that occur in a list. */
export function familyFilters(items: { family: Family }[]) {
  const present = familyIds.filter((id) => items.some((item) => item.family === id))
  return {
    [AnyFamily.All]: localize({ ru: 'Все', en: 'All' }),
    ...Object.fromEntries(present.map((id) => [id, families[id].name])),
  } as Record<FamilyFilter, string>
}
