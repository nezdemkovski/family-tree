import type { StoryData } from '../../tree/types'
import { Family, ScanId, type Ids } from './ids'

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
          ru: 'У Петра Константиновича родился Георгий, крёстным стал брат Василий.',
          en: 'Georgy was born to Pyotr Konstantinovich. His brother Vasily was the godfather.',
        },
      },
      {
        year: '1902',
        text: {
          ru: 'У Николая Константиновича родился Емельян, у Федота Дмитрий.',
          en: 'Emelyan was born to Nikolay Konstantinovich, and Dmitry to Fedot.',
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
          ru: 'Призвали Емельяна и Георгия. В августе пропал без вести Фёдор Фёдорович.',
          en: 'Emelyan and Georgy were called up. Fyodor Fyodorovich went missing in August.',
        },
      },
      { year: '1944', text: { ru: 'Пропали без вести Георгий и Дмитрий.', en: 'Georgy and Dmitry went missing.' } },
      {
        year: '1945',
        text: {
          ru: 'Емельян дошёл до Берлина и держал связь через Шпрее.',
          en: 'Emelyan reached Berlin and kept the telephone line across the Spree working.',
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
          ru: 'Ермолай Антонович записан купеческим сыном 2-й гильдии.',
          en: 'Ermolay Antonovich was recorded as the son of a merchant of the 2nd guild.',
        },
      },
      {
        year: '1881',
        text: {
          ru: 'Родился Константин. Его отец записан уже мещанином.',
          en: 'Konstantin was born. His father was by now recorded as a townsman.',
        },
      },
      {
        year: '1909',
        text: {
          ru: 'Константин обвенчался с Агриппиной Авдеевой из деревни Шейх-Эли.',
          en: 'Konstantin married Agrippina Avdeeva of the village of Sheikh-Eli.',
        },
      },
      {
        year: '1915',
        text: {
          ru: 'Родился Николай, пятый ребёнок в семье.',
          en: 'Nikolay, the fifth child of the family, was born.',
        },
      },
      {
        year: '1994',
        text: {
          ru: 'По данным семьи, умерла Тамара Константиновна.',
          en: 'According to the family, Tamara Konstantinovna died.',
        },
      },
    ],
    scan: ScanId.Marriage1909,
  },
]
