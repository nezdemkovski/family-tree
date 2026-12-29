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
    file: ScanId.Emelyan1902,
    year: '1902',
    title: { ru: 'Рождение Емельяна', en: 'Birth of Emelyan' },
    caption: {
      ru: '6 августа. Родители: крестьянин Кременчугского уезда Николай Константинов Шипка и жена его Лидия Иоаннова.',
      en: '6 August. The parents are Nikolay Konstantinov Shipka, a peasant of Kremenchug district, and his wife Lidia Ioannova.',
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
      ru: '18 января. Мелитопольский мещанин Константин Ермолаев Шентяпин, 27 лет, и крестьянка деревни Шейх-Эли Агриппина Петрова Авдеева, 18 лет.',
      en: '18 January. Konstantin Ermolaev Shentyapin, a townsman of Melitopol, aged 27, and Agrippina Petrova Avdeeva, a peasant of the village of Sheikh-Eli, aged 18.',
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
      ru: '24 января. Отец: «Полтавской губернии, Кременчугского уезда, села Шведовки крестьянин Николай Константинов Шипка».',
      en: '24 January. The father is “Полтавской губернии, Кременчугского уезда, села Шведовки крестьянин Николай Константинов Шипка” (a peasant of the village of Shvedovka, Kremenchug district, Poltava province).',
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
      ru: '26 июля. Телефонист Емельян Шибко форсировал Северный Донец с передовыми отрядами пехоты и обеспечил связь с батареями.',
      en: '26 July. The telephone operator Emelyan Shibko crossed the Siversky Donets with the leading infantry and kept the batteries connected.',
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
      ru: '7 мая. Емельян проложил телефонную линию через Шпрее и исправил под обстрелом 14 повреждений.',
      en: '7 May. Emelyan laid a telephone line across the Spree and repaired 14 breaks under fire.',
    },
    source: SourceId.Award1945,
    family: Family.Shipko,
    people: [PersonId.Emelyan],
  },
]
