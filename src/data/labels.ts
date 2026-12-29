import type { Family, Status } from './types'

type FamilyStyle = { name: string; text: string; field: string; stroke: string; border: string }

/** Every family on the page. To add one, add an entry here and its colours in index.css. */
// full class names, so that Tailwind can find them
export const families = {
  skrynytsia: { name: 'Скриницы', text: 'text-red', field: 'bg-field-red', stroke: 'stroke-red', border: 'border-red' },
  nezdemkovski: {
    name: 'Нездемковские',
    text: 'text-blue',
    field: 'bg-field-blue',
    stroke: 'stroke-blue',
    border: 'border-blue',
  },
  serooki: {
    name: 'Сероокие',
    text: 'text-black',
    field: 'bg-field-black',
    stroke: 'stroke-black',
    border: 'border-black',
  },
} satisfies Record<string, FamilyStyle>

export const familyIds = Object.keys(families) as Family[]

export const statusNames: Record<Status, string> = {
  ok: 'Подтверждено',
  doc: 'Документ',
  fam: 'Со слов матери',
  maybe: 'Вероятно',
  hyp: 'Предположение',
  open: 'Открытый вопрос',
}

export type FamilyFilter = Family | 'all'
export const familyFilters = {
  all: 'Все',
  ...Object.fromEntries(familyIds.map((id) => [id, families[id].name])),
} as Record<FamilyFilter, string>
