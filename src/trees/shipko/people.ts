import { Sex, type Union } from 'family-engine'
import { Page } from '../../lib/pages'
import type { PersonData } from '../../tree/types'
import { Family, PersonId, type Ids } from './ids'

export const people: Record<PersonId, PersonData<Ids>> = {
  [PersonId.Ekaterina]: {
    name: { ru: 'Екатерина Нездемковская (Шипко)', en: 'Ekaterina Nezdemkovski (née\u00a0Shipko)' },
    life: {},
    sex: Sex.Female,
    family: Family.Shipko,
    text: { ru: 'Урождённая Шипко.', en: 'Born Shipko.' },
    sources: [],
  },
  [PersonId.Yuri]: {
    name: { ru: 'Юрий Нездемковский', en: 'Yuri Nezdemkovski' },
    life: { birth: '1989' },
    sex: Sex.Male,
    family: Family.Nezdemkovski,
    text: { ru: 'Муж Екатерины.', en: 'Husband of Ekaterina.' },
    sources: [],
    page: Page.Nezdemkovski,
  },
}

export const unions: Union<PersonId>[] = [{ parents: [PersonId.Ekaterina, PersonId.Yuri], children: [] }]
