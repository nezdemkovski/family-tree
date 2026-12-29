import type { FamilyEventData } from '../../tree/types'
import { EventId, Family, OutsiderId, PersonId, SourceId, type Ids } from './ids'

// Births and deaths of people on the tree are added from `life` in people.ts.
export const events: Record<EventId, FamilyEventData<Ids>> = {
  [EventId.MariaMarriage1881]: {
    date: '1881-04-26',
    text: {
      ru: `[Мария Ковалеридзе](${PersonId.MariaPopova}) обвенчалась с [Петром Поповым](${OutsiderId.PyotrPopov}), поручителем был [Пётр Авдеев](${PersonId.PyotrAvdeev})`,
      en: `[Maria Kovaleridze](${PersonId.MariaPopova}) married [Pyotr Popov](${OutsiderId.PyotrPopov}), with [Pyotr Avdeev](${PersonId.PyotrAvdeev}) as a witness`,
    },
    family: Family.Shentyabin,
    people: [PersonId.MariaPopova, PersonId.PyotrAvdeev],
    sources: [SourceId.Marriage1881Maria],
  },
  [EventId.AvdeevDeaths1899]: {
    date: '1899-02',
    text: {
      ru: `В Шейх-Эли от кори умерли трое сыновей [Петра](${PersonId.PyotrAvdeev}) и [Анны Авдеевых](${PersonId.AnnaAvdeeva})`,
      en: `Three sons of [Pyotr](${PersonId.PyotrAvdeev}) and [Anna Avdeev](${PersonId.AnnaAvdeeva}) died of measles in Sheikh-Eli`,
    },
    family: Family.Shentyabin,
    people: [PersonId.PyotrAvdeev, PersonId.AnnaAvdeeva],
    sources: [SourceId.Deaths1899],
  },
  [EventId.KonstantinMarriage1909]: {
    date: '1909-01-18',
    text: {
      ru: `[Константин Шентябин](${PersonId.Konstantin}) обвенчался с [Агриппиной Авдеевой](${PersonId.Agrippina})`,
      en: `[Konstantin Shentyabin](${PersonId.Konstantin}) married [Agrippina Avdeeva](${PersonId.Agrippina})`,
    },
    family: Family.Shentyabin,
    people: [PersonId.Konstantin, PersonId.Agrippina],
    sources: [SourceId.Marriage1909],
  },
  [EventId.KlavdiaBirth1916]: {
    date: '1916-01-24',
    text: {
      ru: `Родилась [Клавдия](${OutsiderId.KlavdiaShipka}), дочь [Николая Константиновича](${PersonId.Nikolay}). В записи названо его родное село, Шведовка`,
      en: `[Klavdia](${OutsiderId.KlavdiaShipka}), daughter of [Nikolay Konstantinovich](${PersonId.Nikolay}), was born. The record names his home village, Shvedovka`,
    },
    family: Family.Shipko,
    people: [PersonId.Nikolay],
    sources: [SourceId.Birth1916Klavdia],
  },
  [EventId.EmelyanCallUp1941]: {
    date: '1941-06',
    text: {
      ru: `[Емельяна Шипко](${PersonId.Emelyan}) призвал Ленинский военкомат Крыма`,
      en: `[Emelyan Shipko](${PersonId.Emelyan}) was called up by the Leninsky military office in Crimea`,
    },
    family: Family.Shipko,
    people: [PersonId.Emelyan],
    sources: [SourceId.Award1945, SourceId.EmelyanRoadOfMemory],
  },
  [EventId.GeorgyCallUp1941]: {
    date: '1941-10',
    text: {
      ru: `Призвали [Георгия Шипко](${PersonId.Georgy})`,
      en: `[Georgy Shipko](${PersonId.Georgy}) was called up`,
    },
    family: Family.Shipko,
    people: [PersonId.Georgy],
    sources: [SourceId.GeorgyLosses],
  },
  [EventId.EmelyanDonets1943]: {
    date: '1943-07-17',
    text: {
      ru: `[Емельян Шипко](${PersonId.Emelyan}) форсировал Северный Донец и обеспечил связь под обстрелом. За это награждён медалью «За отвагу»`,
      en: `[Emelyan Shipko](${PersonId.Emelyan}) crossed the Siversky Donets and kept the line working under fire. For this he was awarded the Medal “For Courage”`,
    },
    family: Family.Shipko,
    people: [PersonId.Emelyan],
    sources: [SourceId.Order1943],
  },
  [EventId.EmelyanVistula1944]: {
    date: '1944-08',
    text: {
      ru: `[Емельян Шипко](${PersonId.Emelyan}) держал связь при форсировании Вислы и получил вторую медаль «За отвагу»`,
      en: `[Emelyan Shipko](${PersonId.Emelyan}) kept communications open during the crossing of the Vistula and received a second Medal “For Courage”`,
    },
    family: Family.Shipko,
    people: [PersonId.Emelyan],
    sources: [SourceId.Award1944],
  },
  [EventId.EmelyanBerlin1945]: {
    date: '1945-04',
    text: {
      ru: `В Берлине [Емельян Шипко](${PersonId.Emelyan}) проложил телефонную линию через Шпрее и с 23 по 30 апреля исправил под обстрелом 14 повреждений`,
      en: `In Berlin [Emelyan Shipko](${PersonId.Emelyan}) laid a telephone line across the Spree and between 23 and 30 April repaired 14 breaks under fire`,
    },
    family: Family.Shipko,
    people: [PersonId.Emelyan],
    sources: [SourceId.Award1945],
  },
  [EventId.MariaMarriage1946]: {
    date: '1946-03-03',
    text: {
      ru: `[Мария Живжир](${PersonId.Maria}) вышла замуж за [Михаила Лебедева](${PersonId.MikhailLebedev})`,
      en: `[Maria Zhivzhir](${PersonId.Maria}) married [Mikhail Lebedev](${PersonId.MikhailLebedev})`,
    },
    family: Family.Lebedev,
    people: [PersonId.Maria, PersonId.MikhailLebedev],
    sources: [SourceId.Marriage1946Maria],
  },
}
