import { LifeEventKind } from 'family-engine'
import type { StoryData } from '../../tree/types'
import { EventId, Family, PersonId, ScanId, type Ids } from './ids'

export const stories: StoryData<Ids>[] = [
  {
    family: Family.Skrynytsia,
    title: { ru: 'Скриницы из Верблюжки', en: 'The Skrynytsia family of Verbliuzhka' },
    lead: {
      ru: `Крестьянская семья из Верблюжки: [Гаврило](${PersonId.Gavrilo}), [Иван](${PersonId.Ivan}), [Родион](${PersonId.Rodion}), [Павел](${PersonId.Pavel}), [Клавдия](${PersonId.Klavdia}). К 1864 году фамилию Скриниченко стали записывать как Скрыница, позднее Скриница.`,
      en: `A peasant family from Verbliuzhka: [Gavrilo](${PersonId.Gavrilo}), [Ivan](${PersonId.Ivan}), [Rodion](${PersonId.Rodion}), [Pavel](${PersonId.Pavel}), [Klavdia](${PersonId.Klavdia}). By 1864 the surname Skrynychenko was being recorded as Skrynytsia, spelt “Скрыница” and later “Скриница”.`,
    },
    steps: [
      { events: [EventId.GavriloMarriage1794] },
      {
        events: [EventId.IvanMarriage1821],
        more: {
          ru: `Он сын [Гаврилы](${PersonId.Gavrilo}) и [Марии](${PersonId.Leta}).`,
          en: `He was the son of [Gavrilo](${PersonId.Gavrilo}) and [Maria](${PersonId.Leta}).`,
        },
      },
      { events: [EventId.PelageyaDeath1864] },
      {
        events: [EventId.PavelMarriage1908],
        more: { ru: `Он сын [Родиона](${PersonId.Rodion}).`, en: `He was the son of [Rodion](${PersonId.Rodion}).` },
      },
      {
        events: [{ person: PersonId.Klavdia, kind: LifeEventKind.Birth }],
        more: {
          ru: `Она младшая сестра майора [Василия](${PersonId.VasilyPavlovich}) и лётчика [Константина](${PersonId.Konstantin}).`,
          en: `She was the younger sister of Major [Vasily](${PersonId.VasilyPavlovich}) and the pilot [Konstantin](${PersonId.Konstantin}).`,
        },
      },
    ],
    scan: ScanId.MarriagePavelParaskevaAct21908,
  },
  {
    family: Family.Nezdemkovski,
    title: { ru: 'Нездемковские с хутора Исаевка', en: 'The Nezdemkovskiy family of the hamlet of Isaivka' },
    lead: {
      ru: 'Семья происходит с Полтавщины, из села Солошино и соседнего хутора Исаевка. В 1923 году на хуторе числилось тридцать избирателей.',
      en: 'The family comes from the Poltava region, from the village of Soloshyne and the neighbouring hamlet of Isaivka. In 1923 the hamlet had thirty registered voters.',
    },
    steps: [
      { events: [EventId.YakovHospital1915], more: { ru: 'Ему было 20 лет.', en: 'He was 20 years old.' } },
      { events: [EventId.VasilyBirth1919] },
      { events: [EventId.VasilyForcedLabour1942] },
      { events: [EventId.VasilyLiberated1945] },
      {
        events: [EventId.VasilyOrder1985],
        more: {
          ru: 'Он жил в это время в Сарыагаче.',
          en: 'He was living in Saryagach (modern Saryagash) at the time.',
        },
      },
    ],
    scan: ScanId.VasilySoloshino1945,
  },
  {
    family: Family.Serooki,
    title: {
      ru: 'Сероокие, торговцы из Григоро-Бригадировки',
      en: 'The Serooki family, traders from Hryhoro-Bryhadyrivka',
    },
    lead: {
      ru: `«Бувший великий крамарь, експортник, мавший універсальну лавку та хлібну ссипку». Так сельсовет в 1930 году описал [Василия Степановича](${PersonId.VasilyStepanovich}), вероятного деда [Василия Нездемковского](${PersonId.Vasily}).`,
      en: `“Бувший великий крамарь, експортник, мавший універсальну лавку та хлібну ссипку” (A former big merchant and exporter who had a general store and a grain purchasing business). This is how the village council described [Vasily Stepanovich](${PersonId.VasilyStepanovich}), the probable grandfather of [Vasily Nezdemkovskiy](${PersonId.Vasily}), in 1930.`,
    },
    steps: [
      {
        events: [EventId.RightsLost1923],
        more: { ru: 'В списке он назван «спекулянтом».', en: 'The list calls him a “спекулянт” (speculator).' },
      },
      {
        events: [EventId.RightsRestored1927],
        more: { ru: 'До этого он получил отказ.', en: 'An earlier request had been refused.' },
      },
      {
        events: [EventId.RightsLost1930],
        more: {
          ru: `[Григорий](${PersonId.Grigory}) был его сыном.`,
          en: `[Grigory](${PersonId.Grigory}) was his son.`,
        },
      },
      { events: [EventId.GrigoryMissing1944] },
    ],
    scan: ScanId.VasilyStepanovichKramar1930,
  },
]
