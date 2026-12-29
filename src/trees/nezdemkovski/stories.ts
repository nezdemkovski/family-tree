import type { StoryData } from '../../tree/types'
import { Family, PersonId, ScanId, type Ids } from './ids'

export const stories: StoryData<Ids>[] = [
  {
    family: Family.Skrynytsia,
    title: { ru: 'Скриницы из Верблюжки', en: 'The Skrynytsia family of Verbliuzhka' },
    lead: {
      ru: `Крестьянская семья из Верблюжки: [Гаврило](${PersonId.Gavrilo}), [Иван](${PersonId.Ivan}), [Родион](${PersonId.Rodion}), [Павел](${PersonId.Pavel}), [Клавдия](${PersonId.Klavdia}). К 1864 году фамилию Скриниченко стали записывать как Скрыница, позднее Скриница.`,
      en: `A peasant family from Verbliuzhka: [Gavrilo](${PersonId.Gavrilo}), [Ivan](${PersonId.Ivan}), [Rodion](${PersonId.Rodion}), [Pavel](${PersonId.Pavel}), [Klavdia](${PersonId.Klavdia}). By 1864 the surname Skrynychenko was being recorded as Skrynytsia, spelt “Скрыница” and later “Скриница”.`,
    },
    steps: [
      {
        year: '1794',
        text: {
          ru: `[Гаврило Скриниченко](${PersonId.Gavrilo}) обвенчался с [Марией Летой](${PersonId.Leta}).`,
          en: `[Gavrilo Skrynychenko](${PersonId.Gavrilo}) married [Maria Leta](${PersonId.Leta}).`,
        },
      },
      {
        year: '1821',
        text: {
          ru: `Их сын [Иван](${PersonId.Ivan}) женился на [Пелагее Пилипас](${PersonId.Pelageya}).`,
          en: `Their son [Ivan](${PersonId.Ivan}) married [Pelageya Pilipas](${PersonId.Pelageya}).`,
        },
      },
      {
        year: '1864',
        text: {
          ru: `Умерла [Пелагея](${PersonId.Pelageya}). Её муж записан уже под фамилией «Скринныця».`,
          en: `[Pelageya](${PersonId.Pelageya}) died. Her husband was by now recorded under the surname “Скринныця” (Skrynnytsia).`,
        },
      },
      {
        year: '1908',
        text: {
          ru: `[Павел](${PersonId.Pavel}), сын [Родиона](${PersonId.Rodion}), обвенчался с [Параскевой Литвиновой](${PersonId.Paraskeva}).`,
          en: `[Pavel](${PersonId.Pavel}), son of [Rodion](${PersonId.Rodion}), married [Paraskeva Litvinova](${PersonId.Paraskeva}).`,
        },
      },
      {
        year: '1922',
        text: {
          ru: `Родилась [Клавдия](${PersonId.Klavdia}), младшая сестра майора [Василия](${PersonId.VasilyPavlovich}) и лётчика [Константина](${PersonId.Konstantin}).`,
          en: `[Klavdia](${PersonId.Klavdia}) was born, the younger sister of Major [Vasily](${PersonId.VasilyPavlovich}) and the pilot [Konstantin](${PersonId.Konstantin}).`,
        },
      },
    ],
    scan: ScanId.MarriagePavelParaskevaAct21908,
  },
  {
    family: Family.Nezdemkovski,
    title: { ru: 'Нездемковские с хутора Исаевка', en: 'The Nezdemkovski family of the hamlet of Isaivka' },
    lead: {
      ru: 'Семья происходит с Полтавщины, из села Солошино и соседнего хутора Исаевка. В 1923 году на хуторе числилось тридцать избирателей.',
      en: 'The family comes from the Poltava region, from the village of Soloshyne and the neighbouring hamlet of Isaivka. In 1923 the hamlet had thirty registered voters.',
    },
    steps: [
      {
        year: '1915',
        text: {
          ru: `Рядовой [Яков Нездемковский](${PersonId.Yakov}), 20 лет, поступил в госпиталь с брюшным тифом.`,
          en: `Private [Yakov Nezdemkovski](${PersonId.Yakov}), aged 20, was admitted to hospital with typhoid fever.`,
        },
      },
      {
        year: '1919',
        text: {
          ru: `В Солошине родился [Василий](${PersonId.Vasily}).`,
          en: `[Vasily](${PersonId.Vasily}) was born in Soloshyne.`,
        },
      },
      {
        year: '1942',
        text: {
          ru: `17 марта [Василий](${PersonId.Vasily}) угнан немцами на принудительные работы.`,
          en: `On 17 March [Vasily](${PersonId.Vasily}) was taken by the Germans for forced labour.`,
        },
      },
      {
        year: '1945',
        text: {
          ru: '7 апреля освобождён в Австрии и зачислен в запасной стрелковый полк.',
          en: 'On 7 April he was liberated in Austria and enlisted in a reserve rifle regiment.',
        },
      },
      {
        year: '1985',
        text: {
          ru: 'Награждён орденом Отечественной войны II степени. Жил в это время в Сарыагаче.',
          en: 'He was awarded the Order of the Patriotic War, 2nd Class. He was living in Saryagach (modern Saryagash) at the time.',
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
      en: `“Бувший великий крамарь, експортник, мавший універсальну лавку та хлібну ссипку” (A former big merchant and exporter who had a general store and a grain purchasing business). This is how the village council described [Vasily Stepanovich](${PersonId.VasilyStepanovich}), the probable grandfather of [Vasily Nezdemkovski](${PersonId.Vasily}), in 1930.`,
    },
    steps: [
      {
        year: '1923',
        text: {
          ru: `[Василий Степанович](${PersonId.VasilyStepanovich}) лишён избирательных прав, в списке назван «спекулянтом».`,
          en: `[Vasily Stepanovich](${PersonId.VasilyStepanovich}) was deprived of voting rights and listed as a “спекулянт” (speculator).`,
        },
      },
      {
        year: '1927',
        text: {
          ru: 'После первого отказа права возвращены ему, а затем и жене.',
          en: 'After an initial refusal, voting rights were restored to him and then to his wife.',
        },
      },
      {
        year: '1930',
        text: {
          ru: `Вновь лишён прав вместе с сыном [Григорием](${PersonId.Grigory}).`,
          en: `He was again deprived of voting rights, together with his son [Grigory](${PersonId.Grigory}).`,
        },
      },
      {
        year: '1944',
        text: {
          ru: `[Григорий](${PersonId.Grigory}) пропал без вести. Его разыскивала мать из Кривого Рога.`,
          en: `[Grigory](${PersonId.Grigory}) went missing in action. His mother searched for him from Kryvyi Rih.`,
        },
      },
    ],
    scan: ScanId.VasilyStepanovichKramar1930,
  },
]
