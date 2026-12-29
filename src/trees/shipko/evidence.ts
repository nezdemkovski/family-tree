import { ClaimKind, Status } from 'family-engine'
import type { EvidenceData } from '../../tree/types'
import { OutsiderId, PersonId, SourceId, type Ids } from './ids'

// Why we believe that two people are related. An entry without a kind is about something else.
export const evidence: EvidenceData<Ids>[] = [
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Anatoly, PersonId.Alla],
    child: PersonId.Andrey,
    reason: {
      ru: `По рассказу семьи, отчество [Андрея](${PersonId.Andrey}) согласуется.`,
      en: `From the family account. [Andrey](${PersonId.Andrey})’s patronymic agrees with it.`,
    },
    status: Status.Family,
    sources: [SourceId.FamilyAccount],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.FyodorZaryankin, PersonId.Elena],
    child: PersonId.Natalya,
    reason: {
      ru: `По рассказу семьи, отчество [Натальи](${PersonId.Natalya}) согласуется.`,
      en: `From the family account. [Natalya](${PersonId.Natalya})’s patronymic agrees with it.`,
    },
    status: Status.Family,
    sources: [SourceId.FamilyAccount],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Leonid, PersonId.Tamara],
    child: PersonId.Anatoly,
    reason: {
      ru: `По рассказу семьи, отчество [Анатолия](${PersonId.Anatoly}) согласуется.`,
      en: `From the family account. [Anatoly](${PersonId.Anatoly})’s patronymic agrees with it.`,
    },
    status: Status.Family,
    sources: [SourceId.FamilyAccount],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Egor],
    child: PersonId.Alla,
    reason: {
      ru: `По рассказу семьи. Имя отца взято из отчества [Аллы](${PersonId.Alla}).`,
      en: `From the family account. The father’s first name is taken from [Alla](${PersonId.Alla})’s patronymic.`,
    },
    status: Status.Family,
    sources: [SourceId.FamilyAccount],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Maria],
    child: PersonId.Elena,
    reason: { ru: 'По рассказу семьи.', en: 'From the family account.' },
    status: Status.Family,
    sources: [SourceId.FamilyAccount],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Efrem],
    child: PersonId.Maria,
    reason: {
      ru: `Семья назвала отчество и девичью фамилию [Марии](${PersonId.Maria}).`,
      en: `The family gave [Maria](${PersonId.Maria})’s patronymic and maiden name.`,
    },
    status: Status.Family,
    sources: [SourceId.FamilyAccount],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Emelyan],
    child: PersonId.Leonid,
    reason: {
      ru: 'Семья подтвердила отчество Емельянович. Другого Емельяна Шипко в районе не найдено, возраст подходит. Запись, где названы оба, предстоит найти.',
      en: 'The family confirmed the patronymic Emelyanovich. No other Emelyan Shipko has been found in the district, and his age fits. A record that names both has yet to be found.',
    },
    status: Status.Likely,
    sources: [SourceId.FamilyAccount, SourceId.Birth1902Emelyan, SourceId.EmelyanRoadOfMemory],
  },
  {
    kind: ClaimKind.Couple,
    couple: [PersonId.Nikolay, PersonId.Lidia],
    reason: { ru: 'Запись о браке 12 ноября 1893 года.', en: 'The marriage record of 12 November 1893.' },
    status: Status.Document,
    sources: [SourceId.Marriage1893Nikolay],
  },
  {
    title: {
      ru: `Лидия Шибко (умерла в 1905 году) ↔ [Лидия Ивановна](${PersonId.Lidia})`,
      en: `Lidia Shibko (died in 1905) ↔ [Lidia Ivanovna](${PersonId.Lidia})`,
    },
    reason: {
      ru: `Совпадают имя, отчество, возраст и Келебердинская волость. Через полгода [Николай](${PersonId.Nikolay}) женился вторым браком, обе записи сделал один священник. Мужа запись о смерти не называет. В указателе она стоит под 1908 годом, но в книге указан 1905-й.`,
      en: `The first name, patronymic, age and Keleberda volost agree. Half a year later [Nikolay](${PersonId.Nikolay}) married for the second time, and the same priest made both records. The death record does not name her husband. The index puts it under 1908, but the register says 1905.`,
    },
    status: Status.Likely,
    sources: [SourceId.Death1905Lidia, SourceId.Marriage1893Nikolay, SourceId.Marriage1906Nikolay],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Nikolay, PersonId.Lidia],
    child: PersonId.Emelyan,
    reason: {
      ru: 'Оба родителя названы в метрической записи 1902 года. В военных документах совпадают имя, отчество, год рождения и район.',
      en: 'Both parents are named in the parish record of 1902. Military documents agree on the first name, patronymic, year of birth and district.',
    },
    status: Status.Confirmed,
    sources: [SourceId.Birth1902Emelyan, SourceId.Award1945, SourceId.EmelyanRoadOfMemory],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.KonstantinShipka],
    child: PersonId.Nikolay,
    reason: {
      ru: 'Отчество «Константинов» стоит в записях 1902 и 1916 годов.',
      en: 'The records of 1902 and 1916 both give the patronymic Konstantinov.',
    },
    status: Status.Confirmed,
    sources: [SourceId.Birth1902Emelyan, SourceId.Birth1916Klavdia],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.KonstantinShipka],
    child: PersonId.Pyotr,
    reason: {
      ru: `В записи 1897 года [Пётр Константинов Шипка](${PersonId.Pyotr}) назван крестьянином той же Келебердинской волости. Братья крестили детей друг у друга.`,
      en: `The record of 1897 calls [Pyotr Konstantinov Shipka](${PersonId.Pyotr}) a peasant of the same Keleberda volost. The brothers were godfathers to one another’s children.`,
    },
    status: Status.Confirmed,
    sources: [SourceId.Birth1897Georgy, SourceId.Birth1902Emelyan],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.KonstantinShipka],
    child: PersonId.Fedot,
    reason: {
      ru: `В записи 1902 года указана та же Келебердинская волость. Крёстным его сына был [Даниил Константинов Шипка](${PersonId.Daniil}).`,
      en: `The record of 1902 gives the same Keleberda volost. The godfather of his son was [Daniil Konstantinov Shipka](${PersonId.Daniil}).`,
    },
    status: Status.Confirmed,
    sources: [SourceId.Birth1902Dmitry],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.KonstantinShipka],
    child: PersonId.Fyodor,
    reason: {
      ru: `Назван Феодором Константиновым Шипкой в четырёх записях. В 1908 и 1910 годах он крестьянин деревни Шведовки, как и [Николай](${PersonId.Nikolay}). В 1917 году крёстный его сына [Феодот Константинов Шипка](${PersonId.Fedot}).`,
      en: `Named as Feodor Konstantinov Shipka in four records. In 1908 and 1910 he is a peasant of the village of Shvedovka, like [Nikolay](${PersonId.Nikolay}). In 1917 his son’s godfather is [Feodot Konstantinov Shipka](${PersonId.Fedot}).`,
    },
    status: Status.Confirmed,
    sources: [
      SourceId.Birth1908Aleksandra,
      SourceId.Birth1910Evdokia,
      SourceId.Birth1917Grigory,
      SourceId.Birth1916Klavdia,
    ],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.KonstantinShipka],
    child: PersonId.Daniil,
    reason: {
      ru: `Назван [Даниилом Константиновым Шипкой](${PersonId.Daniil}) в записи 1902 года, где он крёстный у сына [Федота](${PersonId.Fedot}).`,
      en: `Named as [Daniil Konstantinov Shipka](${PersonId.Daniil}) in the record of 1902, where he is godfather to [Fedot](${PersonId.Fedot})’s son.`,
    },
    status: Status.Document,
    sources: [SourceId.Birth1902Dmitry, SourceId.IndexShipka],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.KonstantinShipka],
    child: PersonId.Vasily,
    reason: {
      ru: `Назван [Василием Константиновым Шипкой](${PersonId.Vasily}) в записи 1897 года, где он крёстный у сына [Петра](${PersonId.Pyotr}). В 1911 году Василий Шибка назван крестьянином села Шведовки, как и [Николай](${PersonId.Nikolay}), но без отчества.`,
      en: `Named as [Vasily Konstantinov Shipka](${PersonId.Vasily}) in the record of 1897, where he is godfather to [Pyotr](${PersonId.Pyotr})’s son. In 1911 Vasily Shibka is called a peasant of the village of Shvedovka, like [Nikolay](${PersonId.Nikolay}), but without a patronymic.`,
    },
    status: Status.Document,
    sources: [SourceId.Birth1897Georgy, SourceId.Birth1911Aleksandr, SourceId.IndexShipka],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Pyotr],
    child: PersonId.Georgy,
    reason: {
      ru: 'Имя, отчество, год и местность совпадают в метрике и в списке военкомата.',
      en: 'The first name, patronymic, year and area agree in the parish record and in the military office list.',
    },
    status: Status.Confirmed,
    sources: [SourceId.Birth1897Georgy, SourceId.GeorgyLosses],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Fedot],
    child: PersonId.Dmitry,
    reason: {
      ru: 'Имя, редкое отчество и год совпадают в метрике и в Книге Памяти.',
      en: 'The first name, the rare patronymic and the year agree in the parish record and in the Book of Memory.',
    },
    status: Status.Confirmed,
    sources: [SourceId.Birth1902Dmitry, SourceId.CrimeaMemoryBook],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Nikolay, PersonId.Lidia],
    child: PersonId.AndreyNikolaevich,
    reason: {
      ru: `В метрике 1904 года родители названы. С человеком из списка военкомата совпадают имя, отчество, год и место, Семь Колодезей.`,
      en: `The record of 1904 names the parents. The first name, patronymic, year and place, Sem Kolodezei, agree with the man in the military office list.`,
    },
    status: Status.Likely,
    sources: [SourceId.Birth1904AndreyNikolaevich, SourceId.AndreyLosses],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Fedot],
    child: PersonId.AndreyFedotovich,
    reason: {
      ru: `Имя, редкое отчество, год и район совпадают в метрике и в военных документах.`,
      en: `The first name, the rare patronymic, the year and the district agree in the parish record and in the military documents.`,
    },
    status: Status.Confirmed,
    sources: [SourceId.Birth1904AndreyFedotovich, SourceId.AndreyAward1945],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Fyodor],
    child: PersonId.FyodorFyodorovich,
    reason: {
      ru: 'Имя, отчество, год и местность совпадают в метрике, в Книге Памяти и в офицерской карточке.',
      en: 'The first name, patronymic, year and area agree in the parish record, the Book of Memory and the officer’s card.',
    },
    status: Status.Confirmed,
    sources: [SourceId.Birth1912Fyodor, SourceId.CrimeaMemoryBook, SourceId.FyodorOfficerCard],
  },
  {
    title: {
      ru: `[Иван Фёдорович Шипко](${OutsiderId.IvanFyodorovich}) ↔ [Фёдор Константинович](${PersonId.Fyodor})`,
      en: `[Ivan Fyodorovich Shipko](${OutsiderId.IvanFyodorovich}) ↔ [Fyodor Konstantinovich](${PersonId.Fyodor})`,
    },
    reason: {
      ru: `Вероятно, сын. У [Ивана](${OutsiderId.IvanFyodorovich}) и [Фёдора Фёдоровича](${PersonId.FyodorFyodorovich}) одна редкая фамилия, одно отчество и одно село: Пташкино до 1948 года называлось Джелькеджи-Эли, в 1926 году там жили 135 человек. Имён родителей [Ивана](${OutsiderId.IvanFyodorovich}) документы не называют. Доказать родство может запись ЗАГС 1921 года или рассказ его семьи.`,
      en: `Probably a son. [Ivan](${OutsiderId.IvanFyodorovich}) and [Fyodor Fyodorovich](${PersonId.FyodorFyodorovich}) share a rare surname, a patronymic and a village: Ptashkino was called Dzhelkedzhi-Eli until 1948, and 135 people lived there in 1926. The documents do not name [Ivan](${OutsiderId.IvanFyodorovich})’s parents. A civil register entry of 1921 or an account from his family could prove the kinship.`,
    },
    status: Status.Likely,
    sources: [SourceId.IvanPortrait, SourceId.IvanLosses, SourceId.FyodorOfficerCard, SourceId.Ptashkino],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Konstantin],
    child: PersonId.Tamara,
    reason: {
      ru: `Семья назвала отчество Константиновна и помнит брата [Николая](${PersonId.Nikolay1915}). В метриках того же района есть [Константин](${PersonId.Konstantin}) с сыном [Николаем](${PersonId.Nikolay1915}). Запись, где названы [Тамара](${PersonId.Tamara}) и [Константин](${PersonId.Konstantin}), предстоит найти.`,
      en: `The family gave the patronymic Konstantinovna and remembers a brother, [Nikolay](${PersonId.Nikolay1915}). Parish registers of the same district have a [Konstantin](${PersonId.Konstantin}) with a son named [Nikolay](${PersonId.Nikolay1915}). A record that names both [Tamara](${PersonId.Tamara}) and [Konstantin](${PersonId.Konstantin}) has yet to be found.`,
    },
    status: Status.Likely,
    sources: [SourceId.FamilyAccount, SourceId.Birth1915Nikolay],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Agrippina],
    child: PersonId.Tamara,
    reason: {
      ru: `Она была женой [Константина](${PersonId.Konstantin}), и по возрасту подходит. Имени матери [Тамары](${PersonId.Tamara}) семья не называла.`,
      en: `She was the wife of [Konstantin](${PersonId.Konstantin}), and her age fits. The family has not given the name of [Tamara](${PersonId.Tamara})’s mother.`,
    },
    status: Status.Hypothesis,
    sources: [SourceId.Marriage1909, SourceId.Birth1890Agrippina],
  },
  {
    kind: ClaimKind.Couple,
    couple: [PersonId.Konstantin, PersonId.Agrippina],
    reason: { ru: 'Запись о браке 18 января 1909 года.', en: 'The marriage record of 18 January 1909.' },
    status: Status.Document,
    sources: [SourceId.Marriage1909],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Konstantin, PersonId.Agrippina],
    child: PersonId.Ekaterina1909,
    reason: {
      ru: 'Оба родителя названы в записи о рождении 1909 года.',
      en: 'Both parents are named in the birth record of 1909.',
    },
    status: Status.Document,
    sources: [SourceId.Birth1909Ekaterina],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Konstantin, PersonId.Agrippina],
    child: PersonId.Nadezhda,
    reason: {
      ru: 'Оба родителя названы в записи о рождении 1911 года.',
      en: 'Both parents are named in the birth record of 1911.',
    },
    status: Status.Document,
    sources: [SourceId.Birth1911Nadezhda],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Konstantin, PersonId.Agrippina],
    child: PersonId.Maria1912,
    reason: {
      ru: 'Оба родителя названы в записи о рождении 1912 года.',
      en: 'Both parents are named in the birth record of 1912.',
    },
    status: Status.Document,
    sources: [SourceId.Birth1912Maria],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Konstantin, PersonId.Agrippina],
    child: PersonId.Aleksandr,
    reason: {
      ru: 'Оба родителя названы в записи о рождении 1913 года.',
      en: 'Both parents are named in the birth record of 1913.',
    },
    status: Status.Document,
    sources: [SourceId.Birth1913Aleksandr],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Konstantin, PersonId.Agrippina],
    child: PersonId.Nikolay1915,
    reason: {
      ru: 'Оба родителя названы в записи о рождении 1915 года.',
      en: 'Both parents are named in the birth record of 1915.',
    },
    status: Status.Document,
    sources: [SourceId.Birth1915Nikolay],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Ermolay, PersonId.Evfrosinia],
    child: PersonId.Konstantin,
    reason: {
      ru: 'Родители названы в записи о рождении 1881 года. Отчество, сословие и возраст совпадают с записью о браке 1909 года.',
      en: 'The parents are named in the birth record of 1881. The patronymic, estate and age agree with the marriage record of 1909.',
    },
    status: Status.Confirmed,
    sources: [SourceId.Birth1881Konstantin, SourceId.Marriage1909],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Ermolay, PersonId.Evfrosinia],
    child: PersonId.AnnaErmolaevna,
    reason: {
      ru: 'Оба родителя названы в записи о рождении 1873 года.',
      en: 'Both parents are named in the birth record of 1873.',
    },
    status: Status.Document,
    sources: [SourceId.Birth1873Anna],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Ermolay, PersonId.Evfrosinia],
    child: PersonId.FyodorErmolaevich,
    reason: {
      ru: `Указатель метрик, 1886 год. В 1911 году он крёстный у дочери [Константина](${PersonId.Konstantin}). Скан 1886 года предстоит прочитать.`,
      en: `Index of parish registers, 1886. In 1911 he was godfather to [Konstantin](${PersonId.Konstantin})’s daughter. The scan of 1886 has yet to be read.`,
    },
    status: Status.Document,
    sources: [SourceId.IndexShentyapin, SourceId.Birth1911Nadezhda],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Ermolay, PersonId.Evfrosinia],
    child: PersonId.GeorgyErmolaevich,
    reason: {
      ru: 'Отчество и редкая фамилия в записи о браке 1911 года, по указателю метрик. Скан предстоит прочитать.',
      en: 'The patronymic and the rare surname in the marriage entry of 1911, according to the index of parish registers. The scan has yet to be read.',
    },
    status: Status.Likely,
    sources: [SourceId.IndexShentyapin],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.AntonShentyapin],
    child: PersonId.Ermolay,
    reason: {
      ru: `В записи 1873 года [Ермолай](${PersonId.Ermolay}) назван Антониевым и купеческим сыном.`,
      en: `The record of 1873 gives [Ermolay](${PersonId.Ermolay})’s patronymic as Antoniev and calls him a merchant’s son.`,
    },
    status: Status.Document,
    sources: [SourceId.Birth1873Anna],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.PyotrAvdeev, PersonId.AnnaAvdeeva],
    child: PersonId.Agrippina,
    reason: {
      ru: `Родители названы в записи о рождении 1890 года. Имя, отчество и возраст совпадают с записью о браке 1909 года. В 1896 году [Пётр](${PersonId.PyotrAvdeev}) с женой [Анной](${PersonId.AnnaAvdeeva}) записан в той же деревне Шейх-Эли.`,
      en: `The parents are named in the birth record of 1890. The first name, patronymic and age agree with the marriage record of 1909. In 1896 [Pyotr](${PersonId.PyotrAvdeev}) and his wife [Anna](${PersonId.AnnaAvdeeva}) were recorded in the same village of Sheikh-Eli.`,
    },
    status: Status.Confirmed,
    sources: [SourceId.Birth1890Agrippina, SourceId.Marriage1909, SourceId.Birth1896Anna],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Kornily],
    child: PersonId.MariaPopova,
    reason: {
      ru: `Совпадают редкая фамилия, отчество и деревня Новопетровка. Запись о рождении [Марии](${PersonId.MariaPopova}) предстоит найти.`,
      en: `The rare surname, the patronymic and the village of Novopetrovka agree. The record of [Maria](${PersonId.MariaPopova})’s birth has yet to be found.`,
    },
    status: Status.Likely,
    sources: [SourceId.Marriage1881Maria, SourceId.Birth1888Georgy],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Kornily],
    child: PersonId.AnnaAvdeeva,
    reason: {
      ru: `[Пётр Авдеев](${PersonId.PyotrAvdeev}) был поручителем на свадьбе [Марии Корнилиевны Ковалеридзе](${PersonId.MariaPopova}), а она крестила его дочь. Редкое отчество и приход те же. Девичья фамилия [Анны](${PersonId.AnnaAvdeeva}) нигде не названа, а в приходе жил и Корнилий Зяблов.`,
      en: `[Pyotr Avdeev](${PersonId.PyotrAvdeev}) was a witness at the wedding of [Maria Kornilievna Kovaleridze](${PersonId.MariaPopova}), and she was godmother to his daughter. The rare patronymic and the parish are the same. No record gives [Anna](${PersonId.AnnaAvdeeva})’s maiden name, and a Kornily Zyablov also lived in the parish.`,
    },
    status: Status.Hypothesis,
    sources: [SourceId.Marriage1881Maria, SourceId.Birth1881Lyubov, SourceId.IndexKovaleridze],
  },
  {
    title: {
      ru: `[Иван Евфимович Авдеев](${OutsiderId.IvanAvdeev}) ↔ [Пётр](${PersonId.PyotrAvdeev})`,
      en: `[Ivan Evfimovich Avdeev](${OutsiderId.IvanAvdeev}) ↔ [Pyotr](${PersonId.PyotrAvdeev})`,
    },
    reason: {
      ru: `Совпадают фамилия, отчество и село Салы. В 1863 году Иван записан переселенцем из Курской губернии. Возможно, отец [Петра](${PersonId.PyotrAvdeev}), но у Ивана мог быть и другой сын Пётр.`,
      en: `The surname, the patronymic and the village of Saly agree. In 1863 Ivan was recorded as a settler from Kursk province. Possibly [Pyotr](${PersonId.PyotrAvdeev})’s father, but Ivan may have had a different son named Pyotr.`,
    },
    status: Status.Hypothesis,
    sources: [SourceId.Birth1863Lyubov, SourceId.Birth1878Konstantin, SourceId.Birth1881Lyubov],
  },
  {
    title: {
      ru: `[Алексей Живжир](${OutsiderId.AlekseyZhivzhir}) (1912) ↔ [Мария](${PersonId.Maria})`,
      en: `[Aleksey Zhivzhir](${OutsiderId.AlekseyZhivzhir}) (1912) ↔ [Maria](${PersonId.Maria})`,
    },
    reason: {
      ru: 'Редкая фамилия, то же отчество Ефремович и тот же район Кубани. Возможно, старший брат.',
      en: 'A rare surname, the same patronymic Efremovich and the same district of the Kuban region. Possibly an elder brother.',
    },
    status: Status.Hypothesis,
    sources: [SourceId.AlekseyZhivzhir],
  },
]
