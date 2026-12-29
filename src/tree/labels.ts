import { Status } from 'family-engine'
import { localize, type Both } from '../i18n'

export const statusNames = localize<Record<Status, Both>>({
  [Status.Confirmed]: { ru: 'Подтверждено', en: 'Confirmed' },
  [Status.Document]: { ru: 'Документ', en: 'Document' },
  [Status.Family]: { ru: 'По данным семьи', en: 'Family testimony' },
  [Status.Likely]: { ru: 'Вероятно', en: 'Likely' },
  [Status.Hypothesis]: { ru: 'Предположение', en: 'Hypothesis' },
  [Status.Open]: { ru: 'Открытый вопрос', en: 'Open question' },
})
