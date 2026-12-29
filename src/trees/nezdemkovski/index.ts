import { Colour } from '../../lib/colours'
import { Page } from '../../lib/pages'
import type { TreeData } from '../../tree/types'
import { events } from './events'
import { evidence } from './evidence'
import { Family, PersonId, type Ids } from './ids'
import { map } from './map'
import { doubts, questions, todos } from './notes'
import { outsiders } from './outsiders'
import { people, unions } from './people'
import { scans } from './scans'
import { searches } from './searches'
import { sources } from './sources'
import { stories } from './stories'

export const nezdemkovski: TreeData<Ids> = {
  page: Page.Nezdemkovski,
  title: { ru: 'Семейное древо', en: 'Family Tree' },
  intro: {
    ru: 'Родословная составлена по архивным документам с 1794 года. Нажмите на цветок, чтобы открыть биографию, документы и источники.',
    en: 'A genealogy based on archive records dating back to 1794. Select a flower to open a biography with its documents and sources.',
  },
  footer: {
    ru: 'Исследование продолжается: отдельные записи могли быть пропущены и на просмотренных страницах. О ныне живущих родственниках указаны только имя, год рождения и родство. По состоянию на 29 декабря 2026 года.',
    en: 'The research continues: single entries may have been missed even on the pages already examined. For living relatives, only the name, year of birth and relationship are given. As of 29 December 2026.',
  },
  root: PersonId.Yuri,
  families: {
    [Family.Skrynytsia]: { name: { ru: 'Скриницы', en: 'Skrynytsia' }, colour: Colour.Red },
    [Family.Nezdemkovski]: { name: { ru: 'Нездемковские', en: 'Nezdemkovskiy' }, colour: Colour.Blue },
    [Family.Serooki]: { name: { ru: 'Сероокие', en: 'Serooki' }, colour: Colour.Black },
    [Family.Yakovlev]: { name: { ru: 'Яковлевы', en: 'Yakovlev' }, colour: Colour.Green },
    [Family.Shipko]: { name: { ru: 'Шипко', en: 'Shipko' }, colour: Colour.Violet },
  },
  people,
  outsiders,
  unions,
  evidence,
  events,
  stories,
  map,
  scans,
  sources,
  questions,
  todos,
  doubts,
  searches,
}
