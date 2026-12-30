import type { OutsiderData } from '../../tree/types'
import { OutsiderId } from './ids'

// People who are named in the texts but have no place on the tree. The note says who they are.
export const outsiders: Record<OutsiderId, OutsiderData> = {
  [OutsiderId.IvanLeta]: {
    name: { ru: 'Иван Лета', en: 'Ivan Leta' },
    text: {
      ru: 'Отец Марии, тесть Гаврилы Скриниченко.',
      en: 'Father of Maria and father-in-law of Gavrilo Skrynychenko.',
    },
  },
  [OutsiderId.OnufryBezrodny]: {
    name: { ru: 'Онуфрий Безродный', en: 'Onufry Bezrodny' },
    text: {
      ru: 'Муж Феодосии, сестры Ивана Скриниченко. В 1832 и 1833 годах у них родились дети.',
      en: 'Husband of Feodosia, the sister of Ivan Skrynychenko. Children were born to them in 1832 and 1833.',
    },
  },
  [OutsiderId.AleksandraKucher]: {
    name: { ru: 'Александра Никифоровна Кучер', en: 'Aleksandra Nikiforovna Kucher' },
    text: {
      ru: 'Жена Дионисия Скриниченко. В 1864 году дважды записана крёстной.',
      en: 'Wife of Dionisy Skrynychenko. Recorded as a godmother twice in 1864.',
    },
  },
  [OutsiderId.KarpPovorozniuk]: {
    name: { ru: 'Карп Поворознюк', en: 'Karp Povorozniuk' },
    text: {
      ru: 'Муж Акилины, дочери Родиона Скриницы. Был поручителем на свадьбе Павла Скриницы.',
      en: 'Husband of Akilina, the daughter of Rodion Skrynytsia. He was a witness at the wedding of Pavel Skrynytsia.',
    },
  },
  [OutsiderId.ParfenySkrynytsia]: {
    name: { ru: 'Парфений Степанович Скриница', en: 'Parfeny Stepanovich Skrynytsia' },
    text: {
      ru: 'Житель Верблюжки, вероятно, из другой ветви Скриниц. Его дети записаны в 1889 и 1894 годах.',
      en: 'A resident of Verbliuzhka, probably from another branch of the Skrynytsia family. His children were recorded in 1889 and 1894.',
    },
  },
  [OutsiderId.LeonidSerooki]: {
    name: { ru: 'Леонид Васильевич Сероокий', en: 'Leonid Vasilievich Serooki' },
    text: {
      ru: 'Родился в 1899 году, из того же села, что и Григорий. Возможно, его брат.',
      en: 'Born in 1899, from the same village as Grigory. Possibly his brother.',
    },
  },
  [OutsiderId.ZakharSerooki]: {
    name: { ru: 'Захар Васильевич Сероокий', en: 'Zakhar Vasilievich Serooki' },
    text: {
      ru: 'Родился в 1900 году, из того же села, что и Григорий. Возможно, его брат.',
      en: 'Born in 1900, from the same village as Grigory. Possibly his brother.',
    },
  },
  [OutsiderId.StepanEsin]: {
    name: { ru: 'Степан Есин', en: 'Stepan Esin' },
    text: {
      ru: 'Отец Валентины Степановны Яковлевой. Известен только по её отчеству и девичьей фамилии.',
      en: 'Father of Valentina Stepanovna Yakovleva. Known only from her patronymic and birth surname.',
    },
  },
  [OutsiderId.ViktorNezdiykovski]: {
    name: { ru: 'Виктор Яковлевич Нездийковский', en: 'Viktor Yakovlevich Nezdiykovski' },
    text: {
      ru: 'Офицер связи, родился в 1919 году в Солошине, как и Василий Нездемковский. Возможно, родственник.',
      en: 'A signals officer born in 1919 in Soloshyne, like Vasily Nezdemkovskiy. Possibly a relative.',
    },
  },
}
