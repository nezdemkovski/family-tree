import type { Family, Status } from './types'

export const familyNames: Record<Family, string> = {
  skrynytsia: 'Скриницы',
  nezdemkovski: 'Нездемковские',
  serooki: 'Сероокие',
}

export const statusNames: Record<Status, string> = {
  ok: 'Подтверждено',
  doc: 'Документ',
  fam: 'Со слов мамы',
  maybe: 'Вероятно',
  hyp: 'Предположение',
  open: 'Открытый вопрос',
}

export type FamilyFilter = Family | 'all'
export const familyFilters: Record<FamilyFilter, string> = { all: 'Все', ...familyNames }

// full class names, so that Tailwind can find them
export const familyText: Record<Family, string> = {
  skrynytsia: 'text-red',
  nezdemkovski: 'text-blue',
  serooki: 'text-black',
}
export const familyField: Record<Family, string> = {
  skrynytsia: 'bg-field-red',
  nezdemkovski: 'bg-field-blue',
  serooki: 'bg-field-black',
}
