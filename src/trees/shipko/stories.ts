import type { StoryData } from '../../tree/types'
import { Family, PersonId, ScanId, type Ids } from './ids'

export const stories: StoryData<Ids>[] = [
  {
    family: Family.Shipko,
    title: { ru: 'Шипко с Керченского полуострова', en: 'The Shipko family of the Kerch Peninsula' },
    lead: {
      ru: 'Крестьянская семья из села Шведовка под Кременчугом. К 1890-м годам шестеро братьев жили в Крыму, в деревнях вокруг Семи Колодезей. В церковных книгах фамилию писали «Шипка».',
      en: 'A peasant family from the village of Shvedovka near Kremenchug. By the 1890s six brothers were living in Crimea, in the villages around Sem Kolodezei. Parish registers spelt the surname “Шипка” (Shipka).',
    },
    steps: [
      {
        year: '1897',
        text: {
          ru: `У [Петра Константиновича](${PersonId.Pyotr}) родился [Георгий](${PersonId.Georgy}), крёстным стал брат [Василий](${PersonId.Vasily}).`,
          en: `[Georgy](${PersonId.Georgy}) was born to [Pyotr Konstantinovich](${PersonId.Pyotr}). His brother [Vasily](${PersonId.Vasily}) was the godfather.`,
        },
      },
      {
        year: '1902',
        text: {
          ru: `У [Николая Константиновича](${PersonId.Nikolay}) родился [Емельян](${PersonId.Emelyan}), у [Федота](${PersonId.Fedot}) [Дмитрий](${PersonId.Dmitry}).`,
          en: `[Emelyan](${PersonId.Emelyan}) was born to [Nikolay Konstantinovich](${PersonId.Nikolay}), and [Dmitry](${PersonId.Dmitry}) to [Fedot](${PersonId.Fedot}).`,
        },
      },
      {
        year: '1916',
        text: {
          ru: 'В записи о рождении Клавдии названо родное село отца, Шведовка.',
          en: 'The birth record of Klavdia names her father’s home village, Shvedovka.',
        },
      },
      {
        year: '1941',
        text: {
          ru: `Призвали [Емельяна](${PersonId.Emelyan}) и [Георгия](${PersonId.Georgy}). В августе пропал без вести [Фёдор Фёдорович](${PersonId.FyodorFyodorovich}).`,
          en: `[Emelyan](${PersonId.Emelyan}) and [Georgy](${PersonId.Georgy}) were called up. [Fyodor Fyodorovich](${PersonId.FyodorFyodorovich}) went missing in August.`,
        },
      },
      {
        year: '1944',
        text: {
          ru: `Пропали без вести [Георгий](${PersonId.Georgy}) и [Дмитрий](${PersonId.Dmitry}).`,
          en: `[Georgy](${PersonId.Georgy}) and [Dmitry](${PersonId.Dmitry}) went missing.`,
        },
      },
      {
        year: '1945',
        text: {
          ru: `[Емельян](${PersonId.Emelyan}) дошёл до Берлина и держал связь через Шпрее.`,
          en: `[Emelyan](${PersonId.Emelyan}) reached Berlin and kept the telephone line across the Spree working.`,
        },
      },
    ],
    scan: ScanId.Emelyan1945,
  },
  {
    family: Family.Shentyabin,
    title: { ru: 'Шентябины из Мелитополя', en: 'The Shentyabin family of Melitopol' },
    lead: {
      ru: 'Купеческая, затем мещанская семья из Мелитополя, жившая в Крыму. Одну и ту же фамилию записывали как Шентябин, Шентяпин, Шендяпин и Шиндяпин.',
      en: 'A family of merchants and later townsmen of Melitopol who lived in Crimea. The same surname was recorded as Shentyabin, Shentyapin, Shendyapin and Shindyapin.',
    },
    steps: [
      {
        year: '1873',
        text: {
          ru: `[Ермолай Антонович](${PersonId.Ermolay}) записан купеческим сыном 2-й гильдии.`,
          en: `[Ermolay Antonovich](${PersonId.Ermolay}) was recorded as the son of a merchant of the 2nd guild.`,
        },
      },
      {
        year: '1881',
        text: {
          ru: `Родился [Константин](${PersonId.Konstantin}). Его отец записан уже мещанином.`,
          en: `[Konstantin](${PersonId.Konstantin}) was born. His father was by now recorded as a townsman.`,
        },
      },
      {
        year: '1909',
        text: {
          ru: `[Константин](${PersonId.Konstantin}) обвенчался с [Агриппиной Авдеевой](${PersonId.Agrippina}) из деревни Шейх-Эли.`,
          en: `[Konstantin](${PersonId.Konstantin}) married [Agrippina Avdeeva](${PersonId.Agrippina}) of the village of Sheikh-Eli.`,
        },
      },
      {
        year: '1915',
        text: {
          ru: `Родился [Николай](${PersonId.Nikolay1915}), пятый ребёнок в семье.`,
          en: `[Nikolay](${PersonId.Nikolay1915}), the fifth child of the family, was born.`,
        },
      },
      {
        year: '1994',
        text: {
          ru: `По данным семьи, умерла [Тамара Константиновна](${PersonId.Tamara}).`,
          en: `According to the family, [Tamara Konstantinovna](${PersonId.Tamara}) died.`,
        },
      },
    ],
    scan: ScanId.Marriage1909,
  },
]
