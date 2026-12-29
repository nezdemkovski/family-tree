import type { ScanData } from '../../tree/types'
import { Family, PersonId, ScanId, SourceId, type Ids } from './ids'

export const scans: ScanData<Ids>[] = [
  {
    file: ScanId.Anna1873,
    year: '1873',
    title: { ru: 'Рождение Анны Шентяпиной', en: 'Birth of Anna Shentyapina' },
    caption: {
      ru: 'Отцом назван «Мелитопольский 2-й гильдии купеческий сын Ермолай Антониев Шентяпин».',
      en: 'The father is “Мелитопольский 2-й гильдии купеческий сын Ермолай Антониев Шентяпин” (Ermolay Antoniev Shentyapin, son of a merchant of the 2nd guild of Melitopol).',
    },
    source: SourceId.Birth1873Anna,
    family: Family.Shentyabin,
    people: [PersonId.AnnaErmolaevna, PersonId.Ermolay, PersonId.Evfrosinia, PersonId.AntonShentyapin],
  },
  {
    file: ScanId.Maria1881,
    year: '1881',
    title: { ru: 'Свадьба Марии Ковалеридзе', en: 'Marriage of Maria Kovaleridze' },
    caption: {
      ru: `26 апреля. Невеста: крестьянка-собственница Полтавской губернии, Роменского уезда, села Ново-Петровского [Мария Корнилиева Ковалеридзе](${PersonId.MariaPopova}), 16 лет.`,
      en: `26 April. The bride is [Maria Kornilieva Kovaleridze](${PersonId.MariaPopova}), a peasant proprietor of the village of Novo-Petrovskoye, Romny district, Poltava province, aged 16.`,
    },
    source: SourceId.Marriage1881Maria,
    family: Family.Shentyabin,
    people: [PersonId.MariaPopova, PersonId.Kornily],
  },
  {
    file: ScanId.Pyotr1881,
    year: '1881',
    title: { ru: 'Пётр Авдеев, поручитель на свадьбе', en: 'Pyotr Avdeev, witness at the wedding' },
    caption: {
      ru: 'Поручители по жениху: «Села Салов государственный крестьянин Пётр Иоаннов Авдеев» и мелитопольский мещанин Василий Самсонов.',
      en: 'The groom’s witnesses are “Села Салов государственный крестьянин Пётр Иоаннов Авдеев” (Pyotr Ioannov Avdeev, a state peasant of the village of Saly) and Vasily Samsonov, a townsman of Melitopol.',
    },
    source: SourceId.Marriage1881Maria,
    family: Family.Shentyabin,
    people: [PersonId.PyotrAvdeev, PersonId.MariaPopova],
  },
  {
    file: ScanId.Emelyan1902,
    year: '1902',
    title: { ru: 'Рождение Емельяна', en: 'Birth of Emelyan' },
    caption: {
      ru: `6 августа. Родители: крестьянин Кременчугского уезда [Николай Константинов Шипка](${PersonId.Nikolay}) и жена его [Лидия Иоаннова](${PersonId.Lidia}).`,
      en: `6 August. The parents are [Nikolay Konstantinov Shipka](${PersonId.Nikolay}), a peasant of Kremenchug district, and his wife [Lidia Ioannova](${PersonId.Lidia}).`,
    },
    source: SourceId.Birth1902Emelyan,
    family: Family.Shipko,
    people: [PersonId.Emelyan, PersonId.Nikolay, PersonId.Lidia, PersonId.KonstantinShipka],
  },
  {
    file: ScanId.Marriage1909,
    year: '1909',
    title: { ru: 'Свадьба Константина и Агриппины', en: 'Marriage of Konstantin and Agrippina' },
    caption: {
      ru: `18 января. Мелитопольский мещанин [Константин Ермолаев Шентяпин](${PersonId.Konstantin}), 27 лет, и крестьянка деревни Шейх-Эли [Агриппина Петрова Авдеева](${PersonId.Agrippina}), 18 лет.`,
      en: `18 January. [Konstantin Ermolaev Shentyapin](${PersonId.Konstantin}), a townsman of Melitopol, aged 27, and [Agrippina Petrova Avdeeva](${PersonId.Agrippina}), a peasant of the village of Sheikh-Eli, aged 18.`,
    },
    source: SourceId.Marriage1909,
    family: Family.Shentyabin,
    people: [PersonId.Konstantin, PersonId.Agrippina],
  },
  {
    file: ScanId.Klavdia1916,
    year: '1916',
    title: {
      ru: 'Село Шведовка в записи о рождении Клавдии',
      en: 'The village of Shvedovka in the birth record of Klavdia',
    },
    caption: {
      ru: `24 января. Отец: «Полтавской губернии, Кременчугского уезда, села Шведовки крестьянин [Николай Константинов Шипка](${PersonId.Nikolay})».`,
      en: `24 January. The father is “Полтавской губернии, Кременчугского уезда, села Шведовки крестьянин [Николай Константинов Шипка](${PersonId.Nikolay})” (a peasant of the village of Shvedovka, Kremenchug district, Poltava province).`,
    },
    source: SourceId.Birth1916Klavdia,
    family: Family.Shipko,
    people: [PersonId.Nikolay, PersonId.KonstantinShipka],
  },
  {
    file: ScanId.Emelyan1943,
    year: '1943',
    title: { ru: 'Приказ о медали «За отвагу»', en: 'Order for the Medal “For Courage”' },
    caption: {
      ru: `26 июля. Телефонист [Емельян Шибко](${PersonId.Emelyan}) форсировал Северный Донец с передовыми отрядами пехоты и обеспечил связь с батареями.`,
      en: `26 July. The telephone operator [Emelyan Shibko](${PersonId.Emelyan}) crossed the Siversky Donets with the leading infantry and kept the batteries connected.`,
    },
    source: SourceId.Order1943,
    family: Family.Shipko,
    people: [PersonId.Emelyan],
  },
  {
    file: ScanId.Emelyan1945,
    year: '1945',
    title: { ru: 'Наградной лист: бои в Берлине', en: 'Award recommendation: the fighting in Berlin' },
    caption: {
      ru: `7 мая. [Емельян](${PersonId.Emelyan}) проложил телефонную линию через Шпрее и исправил под обстрелом 14 повреждений.`,
      en: `7 May. [Emelyan](${PersonId.Emelyan}) laid a telephone line across the Spree and repaired 14 breaks under fire.`,
    },
    source: SourceId.Award1945,
    family: Family.Shipko,
    people: [PersonId.Emelyan],
  },
]
