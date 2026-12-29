import { Colour } from '../../lib/colours'
import { Page } from '../../lib/pages'
import type { TreeData } from '../../tree/types'
import { Family, PersonId, type Ids } from './ids'
import { people, unions } from './people'

export const shipko: TreeData<Ids> = {
  page: Page.Shipko,
  back: { page: Page.Nezdemkovski, label: { ru: 'К древу Нездемковских', en: 'To the Nezdemkovski tree' } },
  title: { ru: 'Семья Шипко', en: 'The Shipko Family' },
  intro: {
    ru: 'Древо начинается с Екатерины Нездемковской, урождённой Шипко. Сведения о её родителях и предках будут добавлены.',
    en: 'The tree begins with Ekaterina Nezdemkovski, née Shipko. Her parents and ancestors are to be added.',
  },
  footer: {
    ru: 'О ныне живущих родственниках указаны только имя, год рождения и родство.',
    en: 'For living relatives, only the name, year of birth and relationship are given.',
  },
  root: PersonId.Ekaterina,
  families: {
    [Family.Shipko]: { name: { ru: 'Шипко', en: 'Shipko' }, colour: Colour.Violet },
    [Family.Nezdemkovski]: { name: { ru: 'Нездемковские', en: 'Nezdemkovski' }, colour: Colour.Blue },
  },
  people,
  unions,
}
