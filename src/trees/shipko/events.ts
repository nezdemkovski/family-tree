import type { FamilyEventData } from '../../tree/types'
import { Family, PersonId, type Ids } from './ids'

// Births and deaths of people on the tree are added from `life` in people.ts.
export const events: FamilyEventData<Ids>[] = [
  {
    date: '1881-04-26',
    text: {
      ru: 'Мария Ковалеридзе обвенчалась с Петром Поповым, поручителем был Пётр Авдеев',
      en: 'Maria Kovaleridze married Pyotr Popov, with Pyotr Avdeev as a witness',
    },
    family: Family.Shentyabin,
    people: [PersonId.MariaPopova, PersonId.PyotrAvdeev],
  },
  {
    date: '1899-02',
    text: {
      ru: 'В Шейх-Эли от кори умерли трое сыновей Петра и Анны Авдеевых',
      en: 'Three sons of Pyotr and Anna Avdeev died of measles in Sheikh-Eli',
    },
    family: Family.Shentyabin,
    people: [PersonId.PyotrAvdeev, PersonId.AnnaAvdeeva],
  },
  {
    date: '1909-01-18',
    text: {
      ru: 'Константин Шентябин обвенчался с Агриппиной Авдеевой',
      en: 'Konstantin Shentyabin married Agrippina Avdeeva',
    },
    family: Family.Shentyabin,
    people: [PersonId.Konstantin, PersonId.Agrippina],
  },
  {
    date: '1941-06',
    text: {
      ru: 'Емельяна Шипко призвал Ленинский военкомат Крыма',
      en: 'Emelyan Shipko was called up by the Leninsky military office in Crimea',
    },
    family: Family.Shipko,
    people: [PersonId.Emelyan],
  },
  {
    date: '1941-10',
    text: { ru: 'Призвали Георгия Шипко', en: 'Georgy Shipko was called up' },
    family: Family.Shipko,
    people: [PersonId.Georgy],
  },
  {
    date: '1943-07-17',
    text: {
      ru: 'Емельян Шипко форсировал Северный Донец и обеспечил связь под обстрелом. За это награждён медалью «За отвагу»',
      en: 'Emelyan Shipko crossed the Siversky Donets and kept the line working under fire. For this he was awarded the Medal “For Courage”',
    },
    family: Family.Shipko,
    people: [PersonId.Emelyan],
  },
  {
    date: '1944-08',
    text: {
      ru: 'Емельян Шипко держал связь при форсировании Вислы и получил вторую медаль «За отвагу»',
      en: 'Emelyan Shipko kept communications open during the crossing of the Vistula and received a second Medal “For Courage”',
    },
    family: Family.Shipko,
    people: [PersonId.Emelyan],
  },
  {
    date: '1945-04',
    text: {
      ru: 'В Берлине Емельян Шипко проложил телефонную линию через Шпрее и с 23 по 30 апреля исправил под обстрелом 14 повреждений',
      en: 'In Berlin Emelyan Shipko laid a telephone line across the Spree and between 23 and 30 April repaired 14 breaks under fire',
    },
    family: Family.Shipko,
    people: [PersonId.Emelyan],
  },
]
