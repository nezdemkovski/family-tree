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
        text: {
          ru: `У [Николая Константиновича](${PersonId.Nikolay}) родился [Емельян](${PersonId.Emelyan}), у [Федота](${PersonId.Fedot}) [Дмитрий](${PersonId.Dmitry}).`,
          en: `[Emelyan](${PersonId.Emelyan}) was born to [Nikolay Konstantinovich](${PersonId.Nikolay}), and [Dmitry](${PersonId.Dmitry}) to [Fedot](${PersonId.Fedot}).`,
        },
      },
      { events: [EventId.KlavdiaBirth1916] },
      {
        events: [
          EventId.EmelyanCallUp1941,
          { person: PersonId.FyodorFyodorovich, kind: LifeEventKind.Missing },
          EventId.GeorgyCallUp1941,
        ],
        text: {
          ru: `Призвали [Емельяна](${PersonId.Emelyan}) и [Георгия](${PersonId.Georgy}). Пропал без вести [Фёдор Фёдорович](${PersonId.FyodorFyodorovich}).`,
          en: `[Emelyan](${PersonId.Emelyan}) and [Georgy](${PersonId.Georgy}) were called up. [Fyodor Fyodorovich](${PersonId.FyodorFyodorovich}) went missing.`,
        },
      },
      {
        events: [
          { person: PersonId.Georgy, kind: LifeEventKind.Missing },
          { person: PersonId.Dmitry, kind: LifeEventKind.Missing },
        ],
        text: {
          ru: `Пропали без вести [Георгий](${PersonId.Georgy}) и [Дмитрий](${PersonId.Dmitry}).`,
          en: `[Georgy](${PersonId.Georgy}) and [Dmitry](${PersonId.Dmitry}) went missing.`,
        },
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
  {
    family: Family.Todorov,
    title: { ru: 'Тодоровы из Горловки', en: 'The Todorov family of Gorlovka' },
    lead: {
      ru: `Самая неизученная ветвь: она известна только по рассказам семьи. [Егор Тодоров](${PersonId.Egor}), болгарин, в военное время оказался в Горловке, его жену звали [Натальей](${PersonId.NatalyaTodorova}). Ещё родственники жили в Кривом Роге. Документов пока нет.`,
      en: `The least studied branch, known only from family accounts. [Egor Todorov](${PersonId.Egor}), a Bulgarian, found himself in Gorlovka during the war; his wife was called [Natalya](${PersonId.NatalyaTodorova}). Other relatives lived in Krivoy Rog. There are no documents yet.`,
    },
    steps: [],
  },
  {
    family: Family.Zaryankin,
    title: { ru: 'Зарянкины из деревни Бель', en: 'The Zaryankin family of Bel' },
    lead: {
      ru: `Крестьяне деревни Бель, ныне Дубровенский район Витебской области. В старых метрических книгах их писали без фамилии, по отчеству, а в более поздних документах они Зарянкины, Зырянкины и Зорянкины.`,
      en: `Peasants of the village of Bel, now in Dubrovno district, Vitebsk region. Older parish registers gave them no surname, only a patronymic, and later documents call them Zaryankin, Zyryankin and Zoryankin.`,
    },
    steps: [
      {
        events: [{ person: PersonId.TimofeyZaryankin, kind: LifeEventKind.Birth }],
        more: {
          ru: `Его родители [Ипатий Порфирьев](${PersonId.IpatZaryankin}) и [Варвара Васильева](${PersonId.VarvaraZaryankina}), фамилии в записи нет.`,
          en: `His parents were [Ipaty Porfiryev](${PersonId.IpatZaryankin}) and [Varvara Vasilyeva](${PersonId.VarvaraZaryankina}); the record gives no surname.`,
        },
      },
      {
        events: [EventId.TimofeyMarriage1915],
      },
      {
        events: [{ person: PersonId.LidiaZaryankina, kind: LifeEventKind.Birth }],
        more: {
          ru: `Она дочь [Арсентия](${PersonId.ArsentyZaryankin}) и сестра [Евгения](${PersonId.EvgenyZaryankin}).`,
          en: `She was the daughter of [Arsenty](${PersonId.ArsentyZaryankin}) and sister of [Evgeny](${PersonId.EvgenyZaryankin}).`,
        },
      },
      {
        events: [{ person: PersonId.ArsentyZaryankin, kind: LifeEventKind.Death }, EventId.LidiaCallUp1943],
        text: {
          ru: `В июле под Курском убит [Арсентий](${PersonId.ArsentyZaryankin}), ездовой батареи 45-миллиметровых пушек. В сентябре в армию призвали [Лидию](${PersonId.LidiaZaryankina}).`,
          en: `In July [Arsenty](${PersonId.ArsentyZaryankin}), a driver in a battery of 45-mm guns, was killed near Kursk. In September [Lidia](${PersonId.LidiaZaryankina}) was called up.`,
        },
      },
      {
        events: [EventId.LidiaOrder1985],
      },
      {
        events: [{ person: PersonId.LidiaZaryankina, kind: LifeEventKind.Death }],
        more: {
          ru: `Похоронена в Риге: по рассказу семьи, она вышла там замуж ещё в войну.`,
          en: `She is buried in Riga, where, according to the family, she had married during the war.`,
        },
      },
    ],
    scan: ScanId.Lidia1943,
  },
  {
    family: Family.Lebedev,
    title: { ru: 'Живжиры из Бересняг и Лебедевы', en: 'The Zhivzhir family of Beresnyagi and the Lebedevs' },
    lead: {
      ru: `Крестьяне села Бересняги под Каневом. Самый ранний известный предок, [Максим](${PersonId.MaximZhivzhir}), родился в середине XVIII века. Около революции семья уже жила на Кубани, где фамилию писали Живжиренко, Живжиронко и Живжирова.`,
      en: `Peasants of the village of Beresnyagi near Kanev. The earliest known ancestor, [Maxim](${PersonId.MaximZhivzhir}), was born in the middle of the 18th century. By about the time of the Revolution the family was living in Kuban, where the surname was written Zhivzhirenko, Zhivzhironko and Zhivzhirova.`,
    },
    steps: [
      {
        events: [{ person: PersonId.PavelZhivzhir, kind: LifeEventKind.Birth }],
        more: {
          ru: `Его родители [Максим](${PersonId.MaximZhivzhir}) и [Пелагия](${PersonId.PelagiaZhivzhir}).`,
          en: `His parents were [Maxim](${PersonId.MaximZhivzhir}) and [Pelagia](${PersonId.PelagiaZhivzhir}).`,
        },
      },
      {
        events: [{ person: PersonId.MitrofanZhivzhir, kind: LifeEventKind.Birth }],
        more: {
          ru: `Он внук [Павла](${PersonId.PavelZhivzhir}) и сын [Игната](${PersonId.IgnatZhivzhir}).`,
          en: `He was the grandson of [Pavel](${PersonId.PavelZhivzhir}) and son of [Ignat](${PersonId.IgnatZhivzhir}).`,
        },
      },
      {
        events: [EventId.MitrofanMarriage1882],
      },
      {
        events: [{ person: PersonId.Efrem, kind: LifeEventKind.Birth }],
      },
      {
        events: [{ person: PersonId.MitrofanZhivzhir, kind: LifeEventKind.Death }],
      },
      {
        events: [{ person: PersonId.TrofimZhivzhir, kind: LifeEventKind.Birth }],
        more: {
          ru: `Он единоутробный брат [Ефрема](${PersonId.Efrem}).`,
          en: `He was a half-brother of [Efrem](${PersonId.Efrem}) on their mother’s side.`,
        },
      },
      {
        events: [EventId.MariaDerevyankoMarriage1910],
      },
      {
        events: [EventId.EfremCertificate1911],
        more: {
          ru: `Вероятно, это отчим Ефрема, и семья уже переселилась.`,
          en: `He was probably Efrem’s stepfather, and the family had already moved.`,
        },
      },
      {
        events: [{ person: PersonId.MikhailZhivzhir, kind: LifeEventKind.Birth }],
        more: {
          ru: `Он сын [Тимофея](${PersonId.TimofeyZhivzhir}), старшего брата Ефрема. С шести лет рос в Краснодаре у брата отца, вероятно, у [Трофима](${PersonId.TrofimZhivzhir}), а после войны 60 лет жил в Ленинграде.`,
          en: `He was a son of [Timofey](${PersonId.TimofeyZhivzhir}), Efrem’s elder brother. From the age of six he grew up in Krasnodar with his father’s brother, probably [Trofim](${PersonId.TrofimZhivzhir}), and after the war lived in Leningrad for 60 years.`,
        },
      },
      {
        events: [{ person: PersonId.Maria, kind: LifeEventKind.Birth }],
        more: {
          ru: `Её родители Ефрем и [Евдокия Ивановна](${PersonId.Evdokia}).`,
          en: `Her parents were Efrem and [Evdokia Ivanovna](${PersonId.Evdokia}).`,
        },
      },
      {
        events: [EventId.TrofimMedal1944],
      },
      {
        events: [EventId.MariaMarriage1946],
      },
    ],
    scan: ScanId.Zhivzhir1853,
  },
]
