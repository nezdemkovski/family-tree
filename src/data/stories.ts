import { localize } from '../i18n'
import { Family, ScanId } from './ids'
import type { Story, StoryData } from './types'

export const stories: Story[] = localize<StoryData[]>([
  {
    family: Family.Skrynytsia,
    title: { ru: 'Скриницы из Верблюжки', en: 'The Skrynytsia family of Verbliuzhka' },
    lead: {
      ru: 'Крестьянская семья из Верблюжки: Гаврило, Иван, Родион, Павел, Клавдия. К 1864 году фамилию Скриниченко стали записывать как Скрыница, позднее Скриница.',
      en: 'A peasant family from Verbliuzhka: Gavrilo, Ivan, Rodion, Pavel, Klavdia. By 1864 the surname Skrynychenko was being recorded as Skrynytsia, spelt “Скрыница” and later “Скриница”.',
    },
    steps: [
      {
        year: '1794',
        text: { ru: 'Гаврило Скриниченко обвенчался с Марией Летой.', en: 'Gavrilo Skrynychenko married Maria Leta.' },
      },
      {
        year: '1821',
        text: { ru: 'Их сын Иван женился на Пелагее Пилипас.', en: 'Their son Ivan married Pelageya Pilipas.' },
      },
      {
        year: '1864',
        text: {
          ru: 'Умерла Пелагея. Её муж записан уже под фамилией «Скринныця».',
          en: 'Pelageya died. Her husband was by now recorded under the surname “Скринныця” (Skrynnytsia).',
        },
      },
      {
        year: '1908',
        text: {
          ru: 'Павел, сын Родиона, обвенчался с Параскевой Литвиновой.',
          en: 'Pavel, son of Rodion, married Paraskeva Litvinova.',
        },
      },
      {
        year: '1922',
        text: {
          ru: 'Родилась Клавдия, младшая сестра майора Василия и лётчика Константина.',
          en: 'Klavdia was born, the younger sister of Major Vasily and the pilot Konstantin.',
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
          ru: 'Рядовой Яков Нездемковский, 20 лет, поступил в госпиталь с брюшным тифом.',
          en: 'Private Yakov Nezdemkovski, aged 20, was admitted to hospital with typhoid fever.',
        },
      },
      { year: '1919', text: { ru: 'В Солошине родился Василий.', en: 'Vasily was born in Soloshyne.' } },
      {
        year: '1942',
        text: {
          ru: '17 марта Василий угнан немцами на принудительные работы.',
          en: 'On 17 March Vasily was taken by the Germans for forced labour.',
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
      ru: '«Бувший великий крамарь, експортник, мавший універсальну лавку та хлібну ссипку». Так сельсовет в 1930 году описал Василия Степановича, вероятного деда Василия Нездемковского.',
      en: '“Бувший великий крамарь, експортник, мавший універсальну лавку та хлібну ссипку” (A former big merchant and exporter who had a general store and a grain purchasing business). This is how the village council described Vasily Stepanovich, the probable grandfather of Vasily Nezdemkovski, in 1930.',
    },
    steps: [
      {
        year: '1923',
        text: {
          ru: 'Василий Степанович лишён избирательных прав, в списке назван «спекулянтом».',
          en: 'Vasily Stepanovich was deprived of voting rights and listed as a “спекулянт” (speculator).',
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
          ru: 'Вновь лишён прав вместе с сыном Григорием.',
          en: 'He was again deprived of voting rights, together with his son Grigory.',
        },
      },
      {
        year: '1944',
        text: {
          ru: 'Григорий пропал без вести. Его разыскивала мать из Кривого Рога.',
          en: 'Grigory went missing in action. His mother searched for him from Kryvyi Rih.',
        },
      },
    ],
    scan: ScanId.VasilyStepanovichKramar1930,
  },
])
