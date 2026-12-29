import type { SearchData } from '../../tree/types'
import { OutsiderId, PersonId } from './ids'

/** Where we have looked. Read it before a new search and add to it afterwards, see AGENTS.md. */
export const searches: SearchData[] = [
  {
    where: { ru: 'FamilySearch, крымские метрики', en: 'FamilySearch, Crimean parish registers' },
    what: {
      ru: `[Леонид Шипко](${PersonId.Leonid}), [Тамара Шинтябина](${PersonId.Tamara})`,
      en: `[Leonid Shipko](${PersonId.Leonid}), [Tamara Shintyabina](${PersonId.Tamara})`,
    },
    result: { ru: 'Записей нет в указателе', en: 'No entries in the index' },
    left: {
      ru: 'Книги 1920-х годов и часть сёл, которых нет в указателе',
      en: 'The books of the 1920s and some of the villages, which are not indexed',
    },
  },
  {
    where: {
      ru: 'FamilySearch, крымские метрики 1878–1881 годов',
      en: 'FamilySearch, Crimean parish registers of 1878–1881',
    },
    what: {
      ru: `Брак [Петра Авдеева](${PersonId.PyotrAvdeev}) и [Анны Корнилиевны](${PersonId.AnnaAvdeeva})`,
      en: `The marriage of [Pyotr Avdeev](${PersonId.PyotrAvdeev}) and [Anna Kornilievna](${PersonId.AnnaAvdeeva})`,
    },
    result: {
      ru: 'Записи нет в указателе и в книге Петровского за январь–апрель 1881 года',
      en: 'No entry in the index or in the Petrovskoye register for January–April 1881',
    },
    left: {
      ru: 'Книг этого села за 1879 и 1880 годы среди просмотренных плёнок нет',
      en: 'The films checked do not include the registers of that village for 1879 and 1880',
    },
  },
  {
    where: {
      ru: 'FamilySearch, запорожские и крымские метрики',
      en: 'FamilySearch, Zaporizhzhia and Crimean parish registers',
    },
    what: {
      ru: `[Антон Шентяпин](${PersonId.AntonShentyapin}), рождение и брак [Ермолая](${PersonId.Ermolay})`,
      en: `[Anton Shentyapin](${PersonId.AntonShentyapin}), the birth and marriage of [Ermolay](${PersonId.Ermolay})`,
    },
    result: { ru: 'Записей нет в указателе', en: 'No entries in the index' },
    left: {
      ru: 'Книги Мелитополя с 1827 года отсняты. Фамилия могла быть записана иначе',
      en: 'The registers of Melitopol from 1827 have been filmed. The surname could have been recorded differently',
    },
  },
  {
    where: { ru: '«Память народа»', en: 'Memory of the People database' },
    what: {
      ru: `[Леонид Емельянович Шипко](${PersonId.Leonid}) или Шибко`,
      en: `[Leonid Emelyanovich Shipko](${PersonId.Leonid}) or Shibko`,
    },
    result: {
      ru: 'Записей нет. Возможно, по возрасту он не подлежал призыву',
      en: 'No entries. He may have been too young to be called up',
    },
  },
  {
    where: { ru: '«Память народа»', en: 'Memory of the People' },
    what: {
      ru: `[Мария Живжир](${PersonId.Maria}) или Лебедева`,
      en: `[Maria Zhivzhir](${PersonId.Maria}) or Lebedeva`,
    },
    result: {
      ru: 'Записей нет. Вольнонаёмных и работников тыла там часто нет',
      en: 'No entries. Civilian staff and workers on the home front are often absent there',
    },
  },
  {
    where: { ru: 'Указатель метрик Краснодарского архива', en: 'Index of parish registers of the Krasnodar archives' },
    what: { ru: 'Живжиры', en: 'The Zhivzhir family' },
    result: {
      ru: 'Записей нет. В указателе около 11 тысяч записей',
      en: 'No entries. The index holds about 11,000 records',
    },
  },
  {
    where: { ru: 'Открытый список болгарских политэмигрантов', en: 'Open list of Bulgarian political emigrants' },
    what: { ru: `[Егор](${PersonId.Egor}) (Георги) Тодоров`, en: `[Egor](${PersonId.Egor}) (Georgi) Todorov` },
    result: { ru: 'Подходящей записи нет', en: 'No matching entry' },
    left: {
      ru: 'Для запроса в болгарский архив нужны отчество или год рождения',
      en: 'A request to the Bulgarian archives needs a patronymic or a year of birth',
    },
  },
  {
    where: {
      ru: '«Память народа» и Книга Памяти Крыма',
      en: 'Memory of the People and the Crimean Book of Memory',
    },
    what: {
      ru: `[Георгий](${PersonId.Georgy}), [Дмитрий](${PersonId.Dmitry}) и [Фёдор Фёдорович](${PersonId.FyodorFyodorovich}) Шипко`,
      en: `[Georgy](${PersonId.Georgy}), [Dmitry](${PersonId.Dmitry}) and [Fyodor Fyodorovich](${PersonId.FyodorFyodorovich}) Shipko`,
    },
    result: {
      ru: 'Даты подтвердились. Найден список 1942 года, где Дмитрий, вероятно, записан как Шибко',
      en: 'The dates are confirmed. A list of 1942 was found where Dmitry is probably recorded as Shibko',
    },
    date: '2026-12-29',
  },
  {
    where: {
      ru: 'FamilySearch, указатель крымских метрик',
      en: 'FamilySearch, index of Crimean parish registers',
    },
    what: {
      ru: `Смерть [Корнилия Ковалеридзе](${PersonId.Kornily}), рождение [Фёдора Фёдоровича](${PersonId.FyodorFyodorovich})`,
      en: `The death of [Kornily Kovaleridze](${PersonId.Kornily}), the birth of [Fyodor Fyodorovich](${PersonId.FyodorFyodorovich})`,
    },
    result: {
      ru: 'Обе даты есть в указателе: 7 марта 1889 года и 1 июля 1912 года. Запись 1912 года прочитана: плёнка 007801138, часть 5, кадр 113, № 55',
      en: 'Both dates are in the index: 7 March 1889 and 1 July 1912. The record of 1912 has been read: film 007801138, item 5, frame 113, no. 55',
    },
    left: { ru: 'Запись 1889 года на снимке не прочитана', en: 'The record of 1889 has not been read on the scan' },
    date: '2026-12-29',
  },
  {
    where: {
      ru: '«Память народа», Книга Памяти Крыма и указатель крымских метрик FamilySearch',
      en: 'Memory of the People, the Crimean Book of Memory and the FamilySearch index of Crimean parish registers',
    },
    what: {
      ru: `Чьи сыновья Аким Николаевич Шипко, 1918 года рождения, и [Иван Фёдорович Шипко](${OutsiderId.IvanFyodorovich}), 1921 года рождения`,
      en: `Whose sons were Akim Nikolaevich Shipko, born in 1918, and [Ivan Fyodorovich Shipko](${OutsiderId.IvanFyodorovich}), born in 1921`,
    },
    result: {
      ru: 'Родство не доказано. Донесения о потерях прочитаны на снимках: ЦАМО, ф. 58, оп. 977521, д. 357, № 5 (Аким) и список, где Иван под № 4. Родителей по имени они не называют. Рождений обоих в указателе нет ни под Шипка, ни под Шипко, ни под Шибка. Иван родом из Пташкина, прежнего Джелькеджи-Эли. То же село стоит в офицерской карточке Фёдора Фёдоровича, 1912 года рождения. Прочитаны и метрики остальных детей Фёдора Константиновича: Александры, 1908 (плёнка 007801119, часть 3, кадр 185, № 55), Евдокии, 1910 (007801097, часть 3, кадр 33, № 38), и Григория, 1917 (007801322, часть 1, кадр 65, № 16). Других детей у него в указателе нет. Возможно, Григорий и есть Григорий Фёдорович Шибко, 1917 года рождения, раненный в 1944 году в 708-м полку. Медаль 1945 года (приказ 16-го корпуса № 66/н), скорее всего, этого же Ивана: совпадают год, военкомат и призыв весной 1944 года. Из 339-й дивизии он ушёл в конце 1944 года, а на базу корпуса пришёл в ноябре. Плен и призыв 1941 года в наградном листе не упомянуты, родители не названы',
      en: 'The kinship is not proved. The loss reports were read on the scans: TsAMO, fond 58, inv. 977521, file 357, no. 5 (Akim), and a list with Ivan as no. 4. They do not name the parents. The index has neither birth under Shipka, Shipko or Shibka. Ivan came from Ptashkino, formerly Dzhelkedzhi-Eli. The officer’s card of Fyodor Fyodorovich, born in 1912, gives the same village. The records of the other children of Fyodor Konstantinovich were read too: Aleksandra, 1908 (film 007801119, item 3, frame 185, no. 55), Evdokia, 1910 (007801097, item 3, frame 33, no. 38), and Grigory, 1917 (007801322, item 1, frame 65, no. 16). The index has no other children of his. Grigory may be the Grigory Fyodorovich Shibko, born in 1917, who was wounded in 1944 in the 708th Regiment. The medal of 1945 (order no. 66/n of the 16th Corps) is most likely this same Ivan’s: the year, the military office and the call-up in spring 1944 agree. He left the 339th Division at the end of 1944 and joined the corps base in November. The award sheet mentions neither captivity nor the call-up of 1941 and does not name the parents',
    },
    left: {
      ru: 'Метрики 1918 года и книги ЗАГС 1921 года, которых нет в указателе. Карточки «Памяти народа» с закрытыми снимками.',
      en: 'The parish registers of 1918 and the civil registers of 1921, which are not indexed. Memory of the People cards with closed scans.',
    },
    date: '2026-12-29',
  },
  {
    where: {
      ru: 'FamilySearch, крымские метрики, фамилия Шибка и Шибко',
      en: 'FamilySearch, Crimean parish registers, surnames Shibka and Shibko',
    },
    what: {
      ru: `Семья [Николая Константиновича](${PersonId.Nikolay})`,
      en: `The family of [Nikolay Konstantinovich](${PersonId.Nikolay})`,
    },
    result: {
      ru: `На снимках прочитаны два его брака: 12 ноября 1893 года с Лидией Иоанновой Давидой (плёнка 007800989, кадр 621) и 14 мая 1906 года, второй, с Анастасией Максимовой Пузырёвой (плёнка 007801056, кадр 106). Между ними, в ноябре 1905 года, умерла Лидия Иоаннова Шибко, 31 года, вероятно, [его первая жена](${PersonId.Lidia}) (плёнка 007801051, кадр 9). В указателе под Шибка есть ещё шестеро детей Николая`,
      en: `Two marriages of his were read on the scans: on 12 November 1893 to Lidia Ioannova Davida (film 007800989, frame 621) and on 14 May 1906, his second, to Anastasia Maximova Puzyreva (film 007801056, frame 106). Between them, in November 1905, Lidia Ioannova Shibko died aged 31, probably [his first wife](${PersonId.Lidia}) (film 007801051, frame 9). Under Shibka the index has six more children of Nikolay`,
    },
    left: {
      ru: 'Записи о детях на снимках не прочитаны. В 1909, 1911 и 1916 годах Анастасия записана Михайловной, а при браке Максимовной',
      en: 'The records of the children have not been read on the scans. In 1909, 1911 and 1916 Anastasia is recorded as Mikhailovna, but at her marriage as Maximovna',
    },
    date: '2026-12-29',
  },
  {
    where: {
      ru: 'FamilySearch, снимки крымских метрик 1844–1916 годов, на которые уже ссылался сайт',
      en: 'FamilySearch, scans of Crimean parish registers of 1844–1916 that the site already cited',
    },
    what: {
      ru: 'Крёстные, поручители и точное написание имён в записях Шипко, Шентябиных и Авдеевых',
      en: 'Godparents, witnesses and the exact spelling of names in the records of the Shipko, Shentyabin and Avdeev families',
    },
    result: {
      ru: `В браке 1871 года (плёнка 007801255, кадр 31) отчество [Якова Авдеева](${OutsiderId.YakovAvdeev}) читается как Еверистиев, а не Евфимов, как в указателе. В 1909 году (плёнка 007801126, кадр 148) крёстной [Екатерины](${PersonId.Ekaterina1909}) была Анна Ермолаева, жена Лавриненко, вероятно, [сестра Константина](${PersonId.AnnaErmolaevna}). Поручителем на свадьбе [Константина](${PersonId.Konstantin}) был Василий Антониев Лавриненко (кадр 154). На той же странице, в браке № 8 Глеба Никифорова и Зиновии Петровой Поповой, поручитель Андрей Петров Авдеев из Шейх-Эли, возможно, брат [Агриппины](${PersonId.Agrippina})`,
      en: `In the marriage of 1871 (film 007801255, frame 31) the patronymic of [Yakov Avdeev](${OutsiderId.YakovAvdeev}) reads Everistiev, not Evfimov as in the index. In 1909 (film 007801126, frame 148) the godmother of [Ekaterina](${PersonId.Ekaterina1909}) was Anna Ermolaeva, the wife of Lavrinenko, probably [Konstantin’s sister](${PersonId.AnnaErmolaevna}). A witness at the wedding of [Konstantin](${PersonId.Konstantin}) was Vasily Antoniev Lavrinenko (frame 154). On the same page, in marriage no. 8 of Gleb Nikiforov and Zinovia Petrova Popova, a witness is Andrey Petrov Avdeev of Sheikh-Eli, possibly a brother of [Agrippina](${PersonId.Agrippina})`,
    },
    left: {
      ru: 'Брак Анны Ермолаевны с Лавриненко, рождение Андрея Петровича Авдеева и рождение Зиновии Поповой не искали',
      en: 'The marriage of Anna Ermolaevna to Lavrinenko and the births of Andrey Petrovich Avdeev and Zinovia Popova have not been looked for',
    },
    date: '2026-12-29',
  },
]
