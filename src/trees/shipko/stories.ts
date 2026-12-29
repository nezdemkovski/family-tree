import { LifeEventKind } from 'family-engine'
import type { StoryData } from '../../tree/types'
import { EventId, Family, PersonId, ScanId, type Ids } from './ids'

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
        events: [{ person: PersonId.Georgy, kind: LifeEventKind.Birth }],
        more: {
          ru: `Он сын [Петра Константиновича](${PersonId.Pyotr}), крёстным стал брат отца, [Василий](${PersonId.Vasily}).`,
          en: `He was the son of [Pyotr Konstantinovich](${PersonId.Pyotr}). His father’s brother [Vasily](${PersonId.Vasily}) was the godfather.`,
        },
      },
      {
        events: [
          { person: PersonId.Emelyan, kind: LifeEventKind.Birth },
          { person: PersonId.Dmitry, kind: LifeEventKind.Birth },
        ],
        more: {
          ru: `[Емельян](${PersonId.Emelyan}) — сын [Николая Константиновича](${PersonId.Nikolay}), [Дмитрий](${PersonId.Dmitry}) — сын [Федота](${PersonId.Fedot}).`,
          en: `[Emelyan](${PersonId.Emelyan}) was the son of [Nikolay Konstantinovich](${PersonId.Nikolay}), and [Dmitry](${PersonId.Dmitry}) of [Fedot](${PersonId.Fedot}).`,
        },
      },
      { events: [EventId.KlavdiaBirth1916] },
      {
        events: [
          EventId.EmelyanCallUp1941,
          { person: PersonId.FyodorFyodorovich, kind: LifeEventKind.Missing },
          EventId.GeorgyCallUp1941,
        ],
      },
      {
        events: [
          { person: PersonId.Georgy, kind: LifeEventKind.Missing },
          { person: PersonId.Dmitry, kind: LifeEventKind.Missing },
        ],
      },
      { events: [EventId.EmelyanBerlin1945] },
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
        events: [{ person: PersonId.AnnaErmolaevna, kind: LifeEventKind.Birth }],
        more: {
          ru: `Её отец, [Ермолай Антонович](${PersonId.Ermolay}), записан купеческим сыном 2-й гильдии.`,
          en: `Her father, [Ermolay Antonovich](${PersonId.Ermolay}), was recorded as the son of a merchant of the 2nd guild.`,
        },
      },
      {
        events: [{ person: PersonId.Konstantin, kind: LifeEventKind.Birth }],
        more: { ru: 'Его отец записан уже мещанином.', en: 'His father was by now recorded as a townsman.' },
      },
      {
        events: [EventId.KonstantinMarriage1909],
        more: { ru: 'Она из деревни Шейх-Эли.', en: 'She was from the village of Sheikh-Eli.' },
      },
      {
        events: [{ person: PersonId.Nikolay1915, kind: LifeEventKind.Birth }],
        more: { ru: 'Он пятый ребёнок в семье.', en: 'He was the fifth child of the family.' },
      },
      {
        events: [{ person: PersonId.Tamara, kind: LifeEventKind.Death }],
        more: { ru: 'Год известен со слов семьи.', en: 'The year is known from the family.' },
      },
    ],
    scan: ScanId.Marriage1909,
  },
]
