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

export const shipko: TreeData<Ids> = {
  page: Page.Shipko,
  back: { page: Page.Nezdemkovski, label: { ru: 'К древу Нездемковских', en: 'To the Nezdemkovskiy tree' } },
  title: { ru: 'Семья Шипко', en: 'The Shipko Family' },
  intro: {
    ru: 'Родословная Екатерины Нездемковски, урождённой Шипко. Составлена по рассказам семьи, метрическим книгам Крыма с 1873 года и села Бересняги под Каневом с 1798 года и военным документам. Нажмите на цветок, чтобы открыть биографию, документы и источники.',
    en: 'The genealogy of Ekaterina Nezdemkovski, née Shipko, based on family accounts, parish registers of Crimea from 1873 and of the village of Beresnyagi near Kanev from 1798, and military documents. Select a flower to open a biography with its documents and sources.',
  },
  footer: {
    ru: 'Исследование продолжается: родство старших поколений отчасти держится на рассказах семьи. О ныне живущих родственниках, как правило, указаны только имя и родство. По состоянию на 29 декабря 2026 года.',
    en: 'The research continues: kinship in the older generations rests partly on family accounts. For living relatives, as a rule, only the name and relationship are given. As of 29 December 2026.',
  },
  root: PersonId.Ekaterina,
  families: {
    [Family.Shipko]: { name: { ru: 'Шипко', en: 'Shipko' }, colour: Colour.Violet },
    [Family.Shentyabin]: { name: { ru: 'Шентябины', en: 'Shentyabin' }, colour: Colour.Red },
    [Family.Todorov]: { name: { ru: 'Тодоровы', en: 'Todorov' }, colour: Colour.Black },
    [Family.Zaryankin]: { name: { ru: 'Зарянкины', en: 'Zaryankin' }, colour: Colour.Green },
    [Family.Lebedev]: { name: { ru: 'Лебедевы и Живжиры', en: 'Lebedev and Zhivzhir' }, colour: Colour.Ochre },
    [Family.Nezdemkovski]: { name: { ru: 'Нездемковски', en: 'Nezdemkovski' }, colour: Colour.Blue },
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
