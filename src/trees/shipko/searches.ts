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
      ru: `На снимках прочитаны два его брака: 12 ноября 1893 года с Лидией Иоанновой Давидой (плёнка 007800989, кадр 621) и 14 мая 1906 года, второй, с Анастасией Максимовой Пузырёвой (плёнка 007801056, кадр 106). Между ними, в ноябре 1905 года, умерла Лидия Иоаннова Шибко, 31 года, вероятно, [его первая жена](${PersonId.Lidia}) (плёнка 007801051, кадр 9). Прочитаны записи о детях: Косьма, 1894, Мариамна, 1896, Александра, 1900, Андрей, 1904, Евфросиния, 1908, Марфа, 1909, и Александр, 1911. Четверо из них умерли в первый год: Косьма, Александра, Евфросиния и Александр. Плёнки и кадры указаны в источниках`,
      en: `Two marriages of his were read on the scans: on 12 November 1893 to Lidia Ioannova Davida (film 007800989, frame 621) and on 14 May 1906, his second, to Anastasia Maximova Puzyreva (film 007801056, frame 106). Between them, in November 1905, Lidia Ioannova Shibko died aged 31, probably [his first wife](${PersonId.Lidia}) (film 007801051, frame 9). The records of the children were read: Kosma, 1894, Mariamna, 1896, Aleksandra, 1900, Andrey, 1904, Evfrosinia, 1908, Marfa, 1909, and Aleksandr, 1911. Four of them died in their first year: Kosma, Aleksandra, Evfrosinia and Aleksandr. The films and frames are given in the sources`,
    },
    left: {
      ru: 'Дальнейшая судьба Мариамны и Марфы неизвестна. Анастасия записана Максимовной при браке, Ивановной в 1908 году и Михайловной в 1909, 1911 и 1916 годах',
      en: 'What became of Mariamna and Marfa is unknown. Anastasia is recorded as Maximovna at her marriage, as Ioannovna in 1908 and as Mikhailovna in 1909, 1911 and 1916',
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
      ru: `В браке 1871 года (плёнка 007801255, кадр 31) отчество [Якова Авдеева](${OutsiderId.YakovAvdeev}) читается как Еверистиев, а не Евфимов, как в указателе. В 1909 году (плёнка 007801126, кадр 148) крёстной [Екатерины](${PersonId.Ekaterina1909}) была Анна Ермолаева, жена Лавриненко, вероятно, [сестра Константина](${PersonId.AnnaErmolaevna}). Поручителем на свадьбе [Константина](${PersonId.Konstantin}) был Василий Антониев Лавриненко (кадр 154). На той же странице, в браке № 8 Глеба Никифорова и Зиновии Петровой Поповой, поручитель Андрей Петров Авдеев из Шейх-Эли, возможно, брат [Агриппины](${PersonId.Agrippina}). Найден и брак [Анны](${PersonId.AnnaErmolaevna}) с Василием Лавриненко, январь 1894 года (плёнка 007800994, часть 2, кадр 38, № 1). Число на снимке похоже на 9, в указателе 2. Рождения Андрея Петровича Авдеева в указателе нет`,
      en: `In the marriage of 1871 (film 007801255, frame 31) the patronymic of [Yakov Avdeev](${OutsiderId.YakovAvdeev}) reads Everistiev, not Evfimov as in the index. In 1909 (film 007801126, frame 148) the godmother of [Ekaterina](${PersonId.Ekaterina1909}) was Anna Ermolaeva, the wife of Lavrinenko, probably [Konstantin’s sister](${PersonId.AnnaErmolaevna}). A witness at the wedding of [Konstantin](${PersonId.Konstantin}) was Vasily Antoniev Lavrinenko (frame 154). On the same page, in marriage no. 8 of Gleb Nikiforov and Zinovia Petrova Popova, a witness is Andrey Petrov Avdeev of Sheikh-Eli, possibly a brother of [Agrippina](${PersonId.Agrippina}). The marriage of [Anna](${PersonId.AnnaErmolaevna}) to Vasily Lavrinenko, January 1894, was found too (film 007800994, item 2, frame 38, no. 1). The day looks like 9 on the scan, while the index has 2. The index has no birth of Andrey Petrovich Avdeev`,
    },
    left: {
      ru: 'По указателю, Зиновия, дочь Петра Григорьева Попова и Марии Корнилиевой, родилась 1 ноября 1887 года (3Q9M-CS9F-PQRZ-4). Эта запись и записи о пятерых детях Лавриненко на снимках не прочитаны',
      en: 'According to the index, Zinovia, daughter of Pyotr Grigoryev Popov and Maria Kornilieva, was born on 1 November 1887 (3Q9M-CS9F-PQRZ-4). This record and those of the five Lavrinenko children have not been read on the scans',
    },
    date: '2026-12-29',
  },
  {
    where: {
      ru: '«Память народа», фамилии Шипко и Шибко, Крымская АССР',
      en: 'Memory of the People, surnames Shipko and Shibko, Crimean ASSR',
    },
    what: {
      ru: `Сыновья и внуки [Константина Шипки](${PersonId.KonstantinShipka}) в военных документах`,
      en: `Sons and grandsons of [Konstantin Shipka](${PersonId.KonstantinShipka}) in military documents`,
    },
    result: {
      ru: `Найдены [Андрей Николаевич](${PersonId.AndreyNikolaevich}), 1904 года рождения (ЦАМО, ф. 58, оп. 18004, д. 449, № 16), и [Андрей Федотович](${PersonId.AndreyFedotovich}), 1904 года рождения (ф. 33, оп. 686196, д. 2283). О [Григории Фёдоровиче](${OutsiderId.GrigoryFyodorovich}) Шибко, 1917 года рождения, есть госпитальные карточки 1944 года: призван в Коми АССР, 708-й полк, ранен, в июле уволен по болезни. Ким Николаевич Шибко, 1918 года рождения, из Керчи, погиб в морской пехоте в сентябре 1941 года (ф. 1787, оп. 2, д. 66, № 21). Близкий родственник назван Шибко Никола…, конец строки обрезан. Родство не доказано`,
      en: `[Andrey Nikolaevich](${PersonId.AndreyNikolaevich}), born in 1904 (TsAMO, fond 58, inv. 18004, file 449, no. 16), and [Andrey Fedotovich](${PersonId.AndreyFedotovich}), born in 1904 (fond 33, inv. 686196, file 2283), were found. [Grigory Fyodorovich](${OutsiderId.GrigoryFyodorovich}) Shibko, born in 1917, has hospital cards of 1944: called up in the Komi ASSR, 708th Regiment, wounded, discharged for health reasons in July. Kim Nikolaevich Shibko of Kerch, born in 1918, was killed in the naval infantry in September 1941 (fond 1787, inv. 2, file 66, no. 21). The next of kin is given as Shibko Nikola…, the end of the line is cut off. The kinship is not proved`,
    },
    left: {
      ru: 'Снимки госпитальных карточек Григория закрыты. Документы Анатолия Григорьевича, 1925 года рождения, и Виталия Георгиевича, 1924 года рождения, на снимках не прочитаны',
      en: 'The scans of Grigory’s hospital cards are closed. The documents of Anatoly Grigoryevich, born in 1925, and Vitaly Georgievich, born in 1924, have not been read on the scans',
    },
    date: '2026-12-29',
  },
  {
    where: {
      ru: '«Память народа», фамилия Тодоров',
      en: 'Memory of the People, surname Todorov',
    },
    what: {
      ru: `[Егор Тодоров](${PersonId.Egor}) и другие Тодоровы из Горловки`,
      en: `[Egor Todorov](${PersonId.Egor}) and other Todorovs of Gorlovka`,
    },
    result: {
      ru: 'Егора или Георгия Тодорова, связанного с Горловкой, среди просмотренных записей нет. Но Тодоровы жили там и до войны: Степан Васильевич, 1910 года рождения, и Иван Назарович, 1910 года рождения, из Новогорловки, Иван Фёдорович, 1915 года рождения, с шахты № 8. Все трое погибли на фронте. Степана в 1944 году призвал Ольшанский военкомат Одесской области, а в Ольшанке жили болгары-переселенцы. Родство с Егором не доказано',
      en: 'Among the entries viewed there is no Egor or Georgy Todorov linked to Gorlovka. But Todorovs lived there before the war too: Stepan Vasilyevich, born in 1910, and Ivan Nazarovich, born in 1910, of Novogorlovka, and Ivan Fyodorovich, born in 1915, of mine no. 8. All three were killed at the front. Stepan was called up in 1944 by the Olshanka military office of Odessa region, and Olshanka was a settlement of Bulgarian colonists. Their kinship with Egor is not proved',
    },
    left: {
      ru: 'По месту рождения «Сталинская область» просмотрены все пять страниц. По имени Егор просмотрена первая страница, по имени Георгий первые три. Нужны отчество или год рождения Егора',
      en: 'All five pages for the birthplace “Stalino region” were viewed, but only the first page for the name Egor and the first three for Georgy. Egor’s patronymic or year of birth is needed',
    },
    date: '2026-12-29',
  },
  {
    where: {
      ru: 'Открытый список жертв политических репрессий в СССР',
      en: 'Open List of victims of political repression in the USSR',
    },
    what: {
      ru: `[Егор](${PersonId.Egor}) или Георгий Тодоров`,
      en: `[Egor](${PersonId.Egor}) or Georgy Todorov`,
    },
    result: {
      ru: 'Егора Тодорова нет. Прочитаны карточки двух Георгиев. Георгий Иванович, 1920 года рождения, был на спецпоселении, его дело хранится в Одесской области. Георгий Петрович, 1894 года рождения, из села Стыла, записан греком и жил в Сталино. Горловка в карточках не названа',
      en: 'There is no Egor Todorov. The entries of two Georgys were read. Georgy Ivanovich, born in 1920, was sent to a special settlement, and his file is kept in Odessa region. Georgy Petrovich, born in 1894, of the village of Styla, is recorded as a Greek and lived in Stalino. Neither entry mentions Gorlovka',
    },
    date: '2026-12-29',
  },
  {
    where: {
      ru: '«Память народа», записи и деревья FamilySearch, общий поиск в интернете',
      en: 'Memory of the People, FamilySearch records and trees, general web search',
    },
    what: {
      ru: `Семья и взрослые сыновья [Егора Тодорова](${PersonId.Egor})`,
      en: `The family and grown-up sons of [Egor Todorov](${PersonId.Egor})`,
    },
    result: {
      ru: 'Тодоровых с отчеством Егорович или Георгиевич из Горловки не найдено. В деревьях FamilySearch подходящего Егора или Георги нет. По запросу «Тодоров, Горловка» указатель выдаёт крымские метрики других Тодоровых, связи с Егором не видно',
      en: 'No Todorov with the patronymic Egorovich or Georgievich from Gorlovka was found. The FamilySearch trees have no matching Egor or Georgi. For “Todorov, Gorlovka” the index returns Crimean parish records of other Todorovs, with no visible link to Egor',
    },
    left: {
      ru: 'Просмотрены только первые страницы результатов. Полные имена родителей должна дать запись о рождении ребёнка Егора, её могут запросить родственники',
      en: 'Only the first pages of results were viewed. The birth record of a child of Egor should give the full names of both parents, and relatives can request it',
    },
    date: '2026-12-29',
  },
  {
    where: {
      ru: '«Реабілітовані історією», Днепропетровская область, книга 2; «Болгари Кіровоградщини — жертви комуністичного терору» (2024); общий поиск в интернете',
      en: '“Rehabilitated by History”, Dnipropetrovsk region, book 2; “Bulgarians of the Kirovohrad Region, Victims of Communist Terror” (2024); general web search',
    },
    what: {
      ru: `[Наталья Тодорова](${PersonId.NatalyaTodorova}) и Тодоровы из Кривого Рога`,
      en: `[Natalya Todorova](${PersonId.NatalyaTodorova}) and the Todorovs of Krivoy Rog`,
    },
    result: {
      ru: 'Наталья не найдена. В днепропетровской книге один Тодоров: Илья Ананьевич, 1888 года рождения, болгарин родом из Болгарии, расстрелян в 1938 году. Он жил в Солонянском районе. В кировоградской книге трое из Ольшанского района: Антон Яковлевич, Василий Петрович и Демьян Яковлевич. Ни Кривой Рог, ни Горловка у них не названы, родство не доказано',
      en: 'Natalya was not found. The Dnipropetrovsk book has one Todorov: Ilya Ananyevich, born in 1888, a Bulgarian from Bulgaria, shot in 1938. He lived in Solone district. The Kirovohrad book has three from Olshanka district: Anton Yakovlevich, Vasily Petrovich and Demyan Yakovlevich. Neither Krivoy Rog nor Gorlovka is mentioned for them, and no kinship is proved',
    },
    left: {
      ru: 'Другие книги по Днепропетровской области. «Память народа» по месту рождения «Кривой Рог» и деревья FamilySearch не открылись',
      en: 'The other books on Dnipropetrovsk region. Memory of the People for the birthplace Krivoy Rog and the FamilySearch trees did not open',
    },
    date: '2026-12-29',
  },
  {
    where: { ru: 'Общий поиск в интернете', en: 'General web search' },
    what: {
      ru: `[Прасковья](${PersonId.Praskovya}) и [Иван](${PersonId.IvanMilanchenko}) Миланченко, конезавод № 33`,
      en: `[Praskovya](${PersonId.Praskovya}) and [Ivan](${PersonId.IvanMilanchenko}) Milanchenko, stud farm no. 33`,
    },
    result: {
      ru: 'Людей не нашли. Место установлено: конзавод № 33 — прежнее название посёлка Восход Новокубанского района. По журналу «Золотой мустанг», конный завод «Восход» получил этот номер в 1924 году',
      en: 'The people were not found. The place is identified: Konzavod No. 33 is the former name of the settlement of Voskhod, Novokubansk district. According to the magazine Zolotoy Mustang, the Voskhod stud farm was given this number in 1924',
    },
    left: {
      ru: '«Память народа» по фамилиям Миланченко, Миланченков и Мильченко. Похозяйственные книги посёлка Восход',
      en: 'Memory of the People for the surnames Milanchenko, Milanchenkov and Milchenko. The household books of the settlement of Voskhod',
    },
    date: '2026-12-29',
  },
  {
    where: {
      ru: 'Русская и немецкая Википедия, форум ВГД, 1812w.ru, von-meck.info, общий поиск в интернете',
      en: 'Russian and German Wikipedia, the VGD forum, 1812w.ru, von-meck.info, general web search',
    },
    what: {
      ru: 'Шентябины среди потомков Жаннет (Иоганны Вильгельмины) фон Поссе, дочери Евфросинии Ульрики фон Липхарт',
      en: 'Shentyabins among the descendants of Jeannette (Johanna Wilhelmine) von Posse, daughter of Euphrosyne Ulrike von Liphart',
    },
    result: {
      ru: 'Не найдены ни под одним написанием фамилии. Нет и связи с Мелитополем или Крымом. Известные потомки жили в основном в Прибалтике, их супруги: Левиз, Энгельгардт, Пфайль, Вёрман, Цёккель, фон Мекк, Глазенап',
      en: 'None were found under any spelling of the surname, and no link with Melitopol or Crimea either. The known descendants lived mostly in the Baltic provinces, and their spouses were Löwis, Engelhardt, Pfeil, Wöhrmann, Zoeckell, von Meck and Glasenapp',
    },
    left: {
      ru: `В Geni у Елизаветы Пфайль указан один ребёнок, Альма, в замужестве фон Майдель, у Анны Юлианны Энгельгардт трое, у Александра детей нет. Имена остальных там скрыты, их потомки не прослежены. В Родоводе внуков нет. Справочник балтийских рыцарств не прочитан. Не известны жена [Антона Шентяпина](${PersonId.AntonShentyapin}) и девичья фамилия [Евфросинии Илларионовны](${PersonId.Evfrosinia})`,
      en: `Geni lists one child of Elisabeth Pfeil, Alma, married von Maydell, three of Anna Juliane Engelhardt and none of Alexander. The other names are hidden there, and their descendants have not been traced. Rodovid has no grandchildren. The handbook of the Baltic nobility has not been read. The wife of [Anton Shentyapin](${PersonId.AntonShentyapin}) and the maiden name of [Evfrosinia Illarionovna](${PersonId.Evfrosinia}) are unknown`,
    },
    date: '2026-12-30',
  },
  {
    where: {
      ru: `«Память народа», указатель метрик FamilySearch и метрики Бересняг: Государственный архив Черкасской области, ф. 931, оп. 1, д. 1555, 1814, 1839, 1855, 1867, 1959а, 2017, 2033, 2065, 2077, 2093, 2110 и 2131`,
      en: `Memory of the People, the FamilySearch index and the registers of Beresnyagi: State Archives of Cherkasy Region, fond 931, opis 1, dela 1555, 1814, 1839, 1855, 1867, 1959а, 2017, 2033, 2065, 2077, 2093, 2110 and 2131`,
    },
    what: {
      ru: `[Ефрем](${PersonId.Efrem}) и дядя [Трофим](${PersonId.TrofimZhivzhir}), фамилии Живжир, Живжиров, Живжиренко и Живжиронко`,
      en: `[Efrem](${PersonId.Efrem}) and uncle [Trofim](${PersonId.TrofimZhivzhir}), surnames Zhivzhir, Zhivzhirov, Zhivzhirenko and Zhivzhironko`,
    },
    result: {
      ru: `Найден Трофим Митрофанович Живжиренко из Бересняг, призванный в Краснодаре. Рождение Ефрема нашлось под искажённой фамилией Жугир: 28 января 1889 года, Бересняги, родители [Митрофан Игнатьев](${PersonId.MitrofanZhivzhir}) и [Мария Филиппова](${PersonId.MariaTkachenko}). На полях отметка о метрике, высланной в 1911 году на Кубань. По метрикам и росписям линия прослежена до [Максима Живжира](${PersonId.MaximZhivzhir}), родившегося около 1758 года. Рождения Трофима в указателе нет ни под одним из написаний Живжир, Жевжир, Жавжир и Жугир. Рождения в Береснягах прочитаны подряд с января 1889 по 13 сентября 1894 года (д. 1555, снимки 154–236) за февраль–декабрь 1896 года (д. 1814, снимки 139–150), за 1897 год (д. 1839, снимки 4–21), 1898-й (д. 1855, снимки 4–19) и 1899-й (д. 1867, снимки 3–20). Там и нашёлся Трофим: он родился 19 сентября 1899 года, мать Мария Филиппова Живжир, отец не назван. Остальные семь Трофимов из других семей, в том числе Трофим Живжир 1898 года, сын Павла Романова. Смерти за сентябрь–декабрь 1899 года (д. 1867, снимки 34–38) просмотрены, Трофима там нет. Неонилы, дочери Митрофана, умершей в 1894 году в два года, среди рождений тоже нет, так что часть детей могли крестить в другом приходе. Браки Бересняг прочитаны подряд за 1907–1918 годы, всего 85: 1907 (д. 1959а, снимки 394–396), 1908 (д. 2017, плёнка 7807854, снимки 841–843), 1909 (д. 2033, плёнка 7807849, снимки 134–135), 1910 (д. 1959а, снимки 454–456), 1911 (д. 2065, плёнка 7807867, снимок 943), 1912 (д. 2077, плёнка 7819005, снимки 419–421), 1913 (д. 2093, плёнка 7818483, снимки 719–721), 1914 (д. 2110, плёнка 7819024, снимки 145–148), 1915, 1917 и 1918 (д. 1959а, снимки 561, 590–591 и 592–597). В 1916 году браков не было, это сказано в годовой ведомости (д. 2131, плёнка 7807869, снимок 12). Ефрема среди женихов нет. Зато нашёлся второй брак его матери: 10 ноября 1910 года она вышла за [Василия Деревянко](${OutsiderId.VasilyDerevyanko}), на чьё имя через год выдали метрику Ефрема. В приказе 256-го стрелкового полка № 8/н от 14 февраля 1944 года сверена запись о Трофиме, п. 4 (ЦАМО, ф. 33, оп. 686044, д. 3893, снимок 324).`,
      en: `Trofim Mitrofanovich Zhivzhirenko of Beresnyagi, called up in Krasnodar, was found. Efrem’s birth turned up under the garbled surname Zhugir: 28 January 1889, Beresnyagi, parents [Mitrofan Ignatyev](${PersonId.MitrofanZhivzhir}) and [Maria Filippova](${PersonId.MariaTkachenko}). A note in the margin mentions a certificate sent to Kuban in 1911. Registers and confession lists trace the line back to [Maxim Zhivzhir](${PersonId.MaximZhivzhir}), born about 1758. The index has no birth of Trofim under any of the spellings Zhivzhir, Zhevzhir, Zhavzhir and Zhugir. The births of Beresnyagi were read page by page from January 1889 to 13 September 1894 (delo 1555, images 154–236) for February to December 1896 (delo 1814, images 139–150), for 1897 (delo 1839, images 4–21), 1898 (delo 1855, images 4–19) and 1899 (delo 1867, images 3–20). That is where Trofim turned up: he was born on 19 September 1899 to Maria Filippova Zhivzhir, and the father is not named. The other seven Trofims are from other families, among them a Trofim Zhivzhir of 1898, son of Pavel Romanov. The deaths of September to December 1899 (delo 1867, images 34–38) were checked, and Trofim is not among them. The birth of Mitrofan’s daughter Neonila, who died in 1894 aged two, is missing as well, so some of the children may have been baptised in another parish. The marriages of Beresnyagi were read page by page for 1907–1918, 85 in all: 1907 (delo 1959а, images 394–396), 1908 (delo 2017, film 7807854, images 841–843), 1909 (delo 2033, film 7807849, images 134–135), 1910 (delo 1959а, images 454–456), 1911 (delo 2065, film 7807867, image 943), 1912 (delo 2077, film 7819005, images 419–421), 1913 (delo 2093, film 7818483, images 719–721), 1914 (delo 2110, film 7819024, images 145–148), 1915, 1917 and 1918 (delo 1959а, images 561, 590–591 and 592–597). There were no marriages in 1916, as the yearly summary states (delo 2131, film 7807869, image 12). Efrem is not among the grooms. But his mother’s second marriage turned up: on 10 November 1910 she married [Vasily Derevyanko](${OutsiderId.VasilyDerevyanko}), in whose name Efrem’s certificate was issued a year later. Item 4 for Trofim was verified in the 256th Rifle Regiment’s order no. 8/n of 14 February 1944 (TsAMO, fond 33, opis 686044, file 3893, image 324).`,
    },
    left: {
      ru: `Не прочитаны рождения Бересняг с 14 сентября 1894 до конца 1895 года (в каталоге FamilySearch это д. 1802 и 1815) и за январь 1896 года (листа нет на снимках), а также книги соседних приходов. Имена в первых январских записях 1897 и 1899 годов оторваны. Отец Трофима неизвестен. Брак Ефрема с [Евдокией Ивановной](${PersonId.Evdokia}) не найден: на очереди метрики Кубани, они описаны отдельной записью. Не найдены браки [Игната](${PersonId.IgnatZhivzhir}) и [Павла](${PersonId.PavelZhivzhir}). Росписи до 1801 года не просмотрены. Снимки двух других наградных приказов Трофима не прочитаны`,
      en: `The births of Beresnyagi from 14 September 1894 to the end of 1895 (dela 1802 and 1815 in the FamilySearch catalog) and for January 1896 (the leaf is not among the images) have not been read, nor have the books of neighbouring parishes. The names in the first January entries of 1897 and 1899 are torn off. Trofim’s father is unknown. The marriage of Efrem and [Evdokia Ivanovna](${PersonId.Evdokia}) has not been found: the registers of Kuban come next and have an entry of their own. The marriages of [Ignat](${PersonId.IgnatZhivzhir}) and [Pavel](${PersonId.PavelZhivzhir}) have not been found. Confession lists before 1801 have not been searched. The scans of Trofim’s two other award orders have not been read`,
    },
    date: '2026-12-30',
  },
  {
    where: {
      ru: '«Память народа» и книги о железнодорожных войсках на militera.lib.ru',
      en: 'Memory of the People and books on the railway troops at militera.lib.ru',
    },
    what: {
      ru: `Военный путь 2-го отдельного восстановительного железнодорожного батальона, где служил [Михаил Живжир](${PersonId.MikhailZhivzhir})`,
      en: `The war path of the 2nd Separate Railway Restoration Battalion, in which [Mikhail Zhivzhir](${PersonId.MikhailZhivzhir}) served`,
    },
    result: {
      ru: 'В «Памяти народа» батальон числится в действующей армии с 22 июня 1941 по 9 мая 1945 года, но точек на карте нет. По наградным листам, в 1941 году батальон подрывал пути на участках Сольцы – Батецкая и Гряды – Большая Вишера. Весной 1942 года он был у Мясного Бора и строил узкоколейку до Новой Керести, с июня строил дорогу Любытино – Неболчи. В мае 1943 года его снайперы воевали в полосе 191-й дивизии, в октябре он восстанавливал линию Андреево – Ирса. В карточке награждения 1944 года назван 3-й Прибалтийский фронт. А. М. Крюков, командир батальона с февраля 1945 года, пишет о мосте через Дунай в Будапеште, Секешфехерваре, Лепшене и станции Кёрменд, где батальон встретил победу',
      en: 'Memory of the People lists the battalion in the active army from 22 June 1941 to 9 May 1945, but shows no points on the map. According to the award sheets, in 1941 the battalion demolished track on the Soltsy–Batetskaya and Gryady–Bolshaya Vishera sections. In the spring of 1942 it was at Myasnoy Bor and built a narrow-gauge line to Novaya Kerest; from June it built the Lyubytino–Nebolchi railway. In May 1943 its snipers fought in the sector of the 191st Division, and in October it restored the Andreevo–Irsa line. An award record of 1944 names the 3rd Baltic Front. A. M. Kryukov, commander of the battalion from February 1945, writes of the Danube bridge in Budapest, of Székesfehérvár, Lepsény and Körmend station, where the battalion met victory',
    },
    left: {
      ru: 'Просмотрен список всех 42 наградных документов, прочитано восемь листов. Листы 1944 года не выложены (ЦАМО, ф. 33, оп. 717028, д. 631, 634, 639, 641). Крюков пишет, что 11-я бригада в 1944 году восстанавливала линии Батецкая – Дно, Петсери – Тарту и Абрене – Гулбене, но какой участок достался 2-му батальону, неизвестно. О 1945–1948 годах сведений нет',
      en: 'The list of all 42 award documents was viewed and eight sheets were read. The sheets of 1944 are not online (TsAMO, fond 33, opis 717028, dela 631, 634, 639, 641). Kryukov writes that in 1944 the 11th Brigade restored the Batetskaya–Dno, Petseri–Tartu and Abrene–Gulbene lines, but which section fell to the 2nd Battalion is unknown. There is nothing on 1945–1948',
    },
    date: '2026-12-30',
  },
  {
    where: { ru: 'База «Бессмертного полка», moypolk.ru', en: 'Immortal Regiment database, moypolk.ru' },
    what: { ru: 'Живжир, Живжиров, Живжиренко и Зарянкин', en: 'Zhivzhir, Zhivzhirov, Zhivzhirenko and Zaryankin' },
    result: {
      ru: 'Живжиров нет ни в одном написании. Из Зарянкиных есть Константин Михайлович (1911, Калуга), Яков Григорьевич (1904, Смоленская область) и Андрей Илларионович (1920, Ивантеевка). Никто из них не записан уроженцем Бели',
      en: 'There are no Zhivzhirs in any spelling. The Zaryankins there are Konstantin Mikhailovich (1911, Kaluga), Yakov Grigoryevich (1904, Smolensk region) and Andrey Illarionovich (1920, Ivanteevka). None of them is recorded as born in Bel',
    },
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Общий поиск в интернете, «Победители» и база могил gravlov.com',
      en: 'General web search, Pobediteli (“The Victors”) and the grave database gravlov.com',
    },
    what: {
      ru: `Публикации о [Михаиле Живжире](${PersonId.MikhailZhivzhir}) и место его захоронения`,
      en: `Publications about [Mikhail Zhivzhir](${PersonId.MikhailZhivzhir}) and his place of burial`,
    },
    result: {
      ru: 'Он есть в списках ветеранов Санкт-Петербурга на начало 2005 года, день рождения тот же. Статей, некролога и авторских свидетельств на его имя поиск не дал. На gravlov.com фамилии Живжир нет, но там только четыре кладбища Петербурга, это проект «Еврейское кладбище»',
      en: 'He is in the lists of St Petersburg veterans as of early 2005, with the same birthday. The search turned up no articles, obituary or inventor’s certificates in his name. The surname Zhivzhir is not on gravlov.com, but that covers only four cemeteries of St Petersburg, as part of a Jewish cemetery project',
    },
    left: {
      ru: 'Место захоронения неизвестно, открытого общего реестра кладбищ Петербурга не нашлось. Сайт «кладбищароссии.рф» не открылся.',
      en: 'The place of burial is unknown, and no open general register of St Petersburg cemeteries was found. The site кладбищароссии.рф did not open.',
    },
    date: '2026-12-30',
  },
  {
    where: {
      ru: '«Память народа», галерея «Дорога памяти» и Книга памяти блокадного Ленинграда',
      en: 'Memory of the People, the Road of Memory gallery and the Book of Memory of besieged Leningrad',
    },
    what: {
      ru: `Сыновья [Тимофея Живжира](${PersonId.TimofeyZhivzhir}): Артемий, Адриан, Фёдор, Афанасий и [Михаил](${PersonId.MikhailZhivzhir})`,
      en: `The sons of [Timofey Zhivzhir](${PersonId.TimofeyZhivzhir}): Artemy, Adrian, Fyodor, Afanasy and [Mikhail](${PersonId.MikhailZhivzhir})`,
    },
    result: {
      ru: `Найден Михаил: карточка военкомата, орден 1985 года, фотография и рассказ о жизни. День рождения, село и отчество совпали с метрикой. Просмотрены все 45 результатов на фамилию Живжир, уроженцы Бересняг с этой фамилией и все Тимофеевичи из Бересняг, а также написания Живжиров, Живжиренко и Жевжир с отчеством Тимофеевич. Других сыновей Тимофея нет. Из Бересняг есть ещё Антон Иванович (1904), Пётр Павлович (1911), Николай Демидович (1907) и Кирилл Павлович (1894) из других семей`,
      en: `Mikhail was found: an enlistment office card, an order of 1985, a photograph and an account of his life. The birthday, village and patronymic agree with the register. All 45 results for the surname Zhivzhir were checked, along with everyone of that surname born in Beresnyagi, every Timofeevich born there, and the spellings Zhivzhirov, Zhivzhirenko and Zhevzhir with the patronymic Timofeevich. Timofey’s other sons are not there. Others from Beresnyagi are Anton Ivanovich (1904), Pyotr Pavlovich (1911), Nikolay Demidovich (1907) and Kirill Pavlovich (1894), from other families`,
    },
    left: {
      ru: 'Не установлено, у какого именно брата отца рос Михаил и кто прислал рассказ в галерею. Из восьми сыновей, о которых там сказано, в метриках найдены пять',
      en: 'It is not established which of his father’s brothers Mikhail grew up with, or who sent the account to the gallery. Of the eight sons it mentions, five have been found in the registers',
    },
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Рождения Бересняг за 1901–1918 годы: Государственный архив Черкасской области, ф. 931, оп. 1, д. 1898, 1915, 1928, 1938, 1959а и 2131, и книга Шандры за 1914 год: ЦГИАК, ф. 127, оп. 1079, д. 633',
      en: 'Births of Beresnyagi for 1901–1918: State Archives of Cherkasy Region, fond 931, opis 1, dela 1898, 1915, 1928, 1938, 1959а and 2131, and the Shandra register for 1914: TsDIAK, fond 127, opis 1079, delo 633',
    },
    what: {
      ru: `Дети Живжиров, прежде всего [Тимофея, сына Митрофана](${PersonId.MitrofanZhivzhir})`,
      en: `Children of the Zhivzhirs, above all of [Timofey, son of Mitrofan](${PersonId.MitrofanZhivzhir})`,
    },
    result: {
      ru: 'Прочитаны д. 1898, снимки 92–103, д. 1915, снимки 576–586, д. 1928, снимки 665–674, д. 1938, снимки 261–273, д. 1959а, снимки 338–588 (рождения), и д. 2131, снимки 917–923. У Тимофея и Софии Павловой нашлись пять сыновей: Артемий, Адриан, Фёдор, Афанасий и Михаил. Дочерей у них в этих книгах нет. Фёдора крестили в соседней Шандре. Дети есть ещё у Диомида Иосифова, Ивана и Симеона Максимовых, Павла Романова, Петра Иосифова, Даниила Игнатьева и Игната Живжиров. Четырёх детей в указателе FamilySearch нет: это Матрона и Иоанн, 1908, Ольга и Стефан, 1918. На полях отмечены свидетельства, выданные в 1946–1968 годах: Михаилу Тимофееву, Агрипине Игнатовой, Анастасии и Николаю Диомидовым, Марфе, Параскеве и Неониле Симеоновым',
      en: 'Read: delo 1898, images 92–103, delo 1915, images 576–586, delo 1928, images 665–674, delo 1938, images 261–273, delo 1959а, images 338–588 (births), and delo 2131, images 917–923. Timofey and Sofia Pavlova had five sons: Artemy, Adrian, Fyodor, Afanasy and Mikhail. These books show no daughters of theirs. Fyodor was baptised in neighbouring Shandra. Children were also born to Diomid Iosifov, Ivan and Simeon Maximov, Pavel Romanov, Pyotr Iosifov, Daniil Ignatyev and Ignat Zhivzhir. Four children are missing from the FamilySearch index: Matrona and Ioann, 1908, and Olga and Stefan, 1918. Margin notes record certificates issued in 1946–1968 to Mikhail Timofeyev, Agripina Ignatova, Anastasia and Nikolai Diomidov, and Marfa, Paraskeva and Neonila Simeonova',
    },
    left: {
      ru: 'Книги за 1900 год в каталоге FamilySearch нет. На снимках не хватает первых январских записей 1901, 1902 и 1903 годов, первые листы 1909 и 1911 годов порваны. Из Шандры открыт только снимок с Фёдором, а там могли крестить и других детей. Брак Тимофея с Софией Павловой не найден. Помета у записи Артемия не разобрана',
      en: 'The FamilySearch catalog has no register for 1900. The first January entries of 1901, 1902 and 1903 are missing from the images, and the first leaves of 1909 and 1911 are torn. Of Shandra only the image with Fyodor was opened, though other children may have been baptised there. The marriage of Timofey and Sofia Pavlova has not been found. The note beside Artemy’s record has not been deciphered',
    },
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Страница села Бересняги на beket.com.ua, форум ВГД и общий поиск в интернете',
      en: 'The page of Beresnyagi on beket.com.ua, the VGD forum and general web search',
    },
    what: {
      ru: `Потомки боковых линий Живжиров: [Тимофея, сына Митрофана](${PersonId.MitrofanZhivzhir}), [Трофима](${PersonId.TrofimZhivzhir}) и детей [Ефрема](${PersonId.Efrem})`,
      en: `Descendants of the side lines of the Zhivzhirs: [Timofey, son of Mitrofan](${PersonId.MitrofanZhivzhir}), [Trofim](${PersonId.TrofimZhivzhir}) and the children of [Efrem](${PersonId.Efrem})`,
    },
    result: {
      ru: 'На странице села есть комментарий 2014 года от правнучки Живжиров из Бересняг. К какой из семей она относится, не установлено. По Трофиму и детям Ефрема ничего не нашлось',
      en: 'The village page has a comment of 2014 by a great-granddaughter of Zhivzhirs of Beresnyagi. Which of the families she belongs to is not established. Nothing turned up on Trofim or the children of Efrem',
    },
    left: {
      ru: 'Рождения с 1901 года прочитаны, они описаны отдельной записью. Сыновья Тимофея проверены в «Памяти народа», об этом отдельная запись',
      en: 'The births from 1901 on have been read and have an entry of their own. Timofey’s sons have been checked in Memory of the People and have an entry of their own',
    },
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'Каталог FamilySearch, сайт архива Гулькевичского района и электронный каталог Государственного архива Краснодарского края, ф. 801, оп. 2 и 11',
      en: 'The FamilySearch catalog, the website of the Gulkevichi district archive and the online catalog of the State Archives of Krasnodar Region, fond 801, opisi 2 and 11',
    },
    what: {
      ru: `Брак [Ефрема](${PersonId.Efrem}) и [Евдокии Ивановны](${PersonId.Evdokia}), метрики села Новомихайловского`,
      en: `The marriage of [Efrem](${PersonId.Efrem}) and [Evdokia Ivanovna](${PersonId.Evdokia}), registers of the village of Novomikhailovskoe`,
    },
    result: {
      ru: 'Книги целы. Браки Николаевской церкви села Новомихайловского: 1910 год (оп. 11, д. 16), 1911–1912 (д. 17), 1913 (д. 18), 1914 (д. 19), 1915–1916 (д. 20). По каталогу эти дела отсканированы полностью, но снимки открываются только после входа через Госуслуги, поэтому сами записи не прочитаны. В открытом указателе браков, около 5,5 тысячи записей, фамилии на «Живж» нет. В каталоге FamilySearch этих книг не нашлось',
      en: 'The books survive. Marriages of St Nicholas church in Novomikhailovskoe: 1910 (opis 11, delo 16), 1911–1912 (delo 17), 1913 (delo 18), 1914 (delo 19), 1915–1916 (delo 20). The catalog says these dela are scanned in full, but the images open only after signing in through the Russian state portal Gosuslugi, so the records themselves have not been read. The open marriage index, about 5,500 entries, has no surname beginning with Zhivzh. The FamilySearch catalog does not list these books',
    },
    left: {
      ru: 'Прочитать браки в д. 16–20, начиная с д. 17. Если Ефрема там нет, то книгу 1917 года и брачные обыски 1918 года (д. 21), затем соседние приходы: станция Гулькевичи (д. 33–36) и Отрадо-Ольгинское (д. 38–41)',
      en: 'Read the marriages in dela 16–20, starting with delo 17. If Efrem is not there, then the book of 1917 with the marriage inquests of 1918 (delo 21), and after that the neighbouring parishes: Gulkevichi station (dela 33–36) and Otrado-Olginskoe (dela 38–41)',
    },
    date: '2026-12-30',
  },
  {
    where: { ru: `«Память народа»`, en: `Memory of the People` },
    what: {
      ru: `[Михаил Стефанович Лебедев](${PersonId.MikhailLebedev}), [Иван Миланченко](${PersonId.IvanMilanchenko}), [Евгений Арсентьевич Зарянкин](${PersonId.EvgenyZaryankin}), Тодоровы из Кривого Рога`,
      en: `[Mikhail Stefanovich Lebedev](${PersonId.MikhailLebedev}), [Ivan Milanchenko](${PersonId.IvanMilanchenko}), [Evgeny Arsentyevich Zaryankin](${PersonId.EvgenyZaryankin}), the Todorovs of Krivoy Rog`,
    },
    result: {
      ru: `Доказанных совпадений нет. Из Лебедевых ближе всех к Кубани Михаил Стефанович, 1915 года рождения, из Веселовского района Ростовской области, награждённый за оборону Кавказа, но родство не доказано. Среди просмотренных Миланченко нет уроженцев Кубани. Евгения Арсентьевича Зарянкина нет. По запросу «Тодоров, Кривой Рог» записей нет`,
      en: `No proved matches. Of the Lebedevs, the closest to the Kuban is Mikhail Stefanovich, born in 1915, of Vesyoly district, Rostov region, decorated for the defence of the Caucasus, but no kinship is proved. None of the Milanchenkos viewed was born in the Kuban. There is no Evgeny Arsentyevich Zaryankin. “Todorov, Krivoy Rog” gives no entries`,
    },
    left: {
      ru: `Просмотрены первые страницы результатов. Нужны годы рождения Лебедева и Миланченко`,
      en: `Only the first pages of results were viewed. The years of birth of Lebedev and Milanchenko are needed`,
    },
    date: '2026-12-30',
  },
  {
    where: {
      ru: `FamilySearch, «Офицеры русской императорской армии» (ria1914.info), общий поиск в интернете`,
      en: `FamilySearch, Officers of the Russian Imperial Army (ria1914.info), general web search`,
    },
    what: {
      ru: `Шентябины на службе в Петербурге, Домника Гончарова, жена [Георгия](${PersonId.GeorgyErmolaevich})`,
      en: `Shentyabins serving in St Petersburg; Domnika Goncharova, wife of [Georgy](${PersonId.GeorgyErmolaevich})`,
    },
    result: {
      ru: `Шентябиных в Петербурге не найдено. Среди офицеров нет Шентяпина, Шентябина и Шиндяпина. Домника, вероятно, родилась 6 января 1893 года в Таврической губернии у Лукиана Георгиева Гончарова и Елены Петровой. Связи с семьёй жены Пушкина не видно`,
      en: `No Shentyabins were found in St Petersburg. The officers’ database has no Shentyapin, Shentyabin or Shindyapin. Domnika was probably born on 6 January 1893 in Taurida province to Lukian Georgiev Goncharov and Elena Petrova. No link with the family of Pushkin’s wife is visible`,
    },
    left: {
      ru: `База «Памяти героев Великой войны» не открылась, а солдат и унтер-офицеров нужно искать в ней. Справочники «Весь Петербург» не просмотрены. Полк можно определить по семейным фотографиям в форме`,
      en: `The database of heroes of the Great War did not open, and it is the place to look for soldiers and non-commissioned officers. The directories “All Petersburg” have not been checked. Family photographs in uniform may identify the regiment`,
    },
    date: '2026-12-30',
  },
  {
    where: { ru: `«Память народа», Зарянкины из деревни Бель`, en: `Memory of the People, the Zaryankins of Bel` },
    what: {
      ru: `[Арсентий](${PersonId.ArsentyZaryankin}), [Евгений](${PersonId.EvgenyZaryankin}), [Лидия](${PersonId.LidiaZaryankina}) и [Софья](${PersonId.SofyaArsentyevna}), написания Зарянкин, Зорянкин и Зырянкин`,
      en: `[Arsenty](${PersonId.ArsentyZaryankin}), [Evgeny](${PersonId.EvgenyZaryankin}), [Lidia](${PersonId.LidiaZaryankina}) and [Sofya](${PersonId.SofyaArsentyevna}), spellings Zaryankin, Zoryankin and Zyryankin`,
    },
    result: {
      ru: `Найдены донесение о гибели Арсентия в июле 1943 года (ЦАМО, ф. 58, оп. 18001, д. 919), карточка Лидии (Молотовский пересыльный пункт, оп. 568112, д. 32, стр. 537) и её награда 1985 года под фамилией Бареева. О Евгении и Софье записей нет. Из Бели воевали и Илья Николаевич, Фома Максимович, Иван, Василий и Семён Ефимовичи, Фёдор Иванович Зарянкины, родство с ними не установлено. В ОБД «Мемориал» сверена лицевая сторона карточки Лидии от 2 сентября 1943 года, снимок 552, запись 30055583. Оборот не проверялся.`,
      en: `Found the report of Arsenty’s death in July 1943 (TsAMO, fond 58, opis 18001, delo 919), Lidia’s card (Molotov transit point, opis 568112, delo 32, page 537) and her award of 1985 under the surname Bareeva. There are no records of Evgeny and Sofya. Other Zaryankins of Bel also served: Ilya Nikolaevich, Foma Maksimovich, Ivan, Vasily and Semyon Efimovich, and Fyodor Ivanovich; no kinship with them is established. The front of Lidia’s card dated 2 September 1943 was verified in OBD Memorial, image 552, record 30055583. The reverse was not checked.`,
    },
    left: {
      ru: `Путь Лидии после 3 сентября 1943 года и её воинская часть`,
      en: `Lidia’s path after 3 September 1943 and her unit`,
    },
    date: '2026-12-30',
  },
  {
    where: { ru: `Cemety, захоронения Латвии`, en: `Cemety, burials in Latvia` },
    what: {
      ru: `[Лидия](${PersonId.LidiaZaryankina}), фамилия Бареева, и её муж`,
      en: `[Lidia](${PersonId.LidiaZaryankina}), surname Bareeva, and her husband`,
    },
    result: {
      ru: `Одна Лидия Бареева: 23 апреля 1922 — 19 декабря 2016, Болдерайское кладбище в Риге, есть фотография могилы. На этом кладбище Бареевых-мужчин в базе нет, четверо похоронены на других, связь с ними не видна. Сверена полная фотография BKI-26-000-0943 из карточки 1915568, сектор 26.`,
      en: `One Lidija Barejeva: 23 April 1922 – 19 December 2016, Bolderāja cemetery in Riga, with a photograph of the grave. The database has no men named Barejevs in that cemetery; four are buried elsewhere, with no visible link. The full photograph BKI-26-000-0943 was checked against record 1915568, section 26.`,
    },
    left: {
      ru: `Запись о браке в рижском ЗАГСе. В базе есть не все кладбища`,
      en: `The marriage record in the Riga civil registry. The database does not cover every cemetery`,
    },
    link: 'https://cemety.lv/public/deceaseds/1915568?type=deceased',
    date: '2026-12-30',
  },
  {
    where: { ru: `Метрики и переписи деревни Бель`, en: `Parish registers and censuses of the village of Bel` },
    what: {
      ru: `Предки [Арсентия](${PersonId.ArsentyZaryankin}), отец [Ипат](${PersonId.IpatZaryankin})`,
      en: `Ancestors of [Arsenty](${PersonId.ArsentyZaryankin}), his father [Ipat](${PersonId.IpatZaryankin})`,
    },
    result: {
      ru: `Бель относилась к Хоминскому приходу. По описям фонда 2301 Национального исторического архива Беларуси, в Минске лежат его браки за 1825–1860 годы (оп. 2, д. 178), рождения за 1849–1859 годы (д. 179) и книги 1875–1885 годов (д. 32–35, 147, 148). Снимков в сети не нашлось. В указателе FamilySearch Зарянкиных из Могилёвской губернии нет`,
      en: `Bel belonged to the Khomino parish. According to the inventories of fond 2301 of the National Historical Archives of Belarus, Minsk holds its marriages for 1825–1860 (opis 2, file 178), births for 1849–1859 (file 179) and the registers of 1875–1885 (files 32–35, 147, 148). No images were found online. The FamilySearch index has no Zaryankins of Mogilev province`,
    },
    left: {
      ru: `Сами книги в Минске, ревизские сказки и перепись 1925 года не прочитаны. Метрики за 1884–1915 годы нашлись в Смоленском архиве`,
      en: `The registers in Minsk, the census lists and the 1925 census have not been read. Registers for 1884–1915 turned up in the Smolensk archives`,
    },
    date: '2026-12-30',
  },
  {
    where: {
      ru: `Союз возрождения родословных традиций, потери Могилёвской губернии 1914–1918 годов`,
      en: `Union for the Revival of Genealogical Traditions, casualties of Mogilev province, 1914–1918`,
    },
    what: { ru: `Зарянкины, буква З целиком`, en: `Zaryankins, the whole letter З` },
    result: {
      ru: `Зарянкиных нет. Есть «Зырянкин Феокт. Ник.» из Горецкого уезда, ранен 23 декабря 1914 года, связь с семьёй не видна`,
      en: `No Zaryankins. There is Feoktist Nik. Zyryankin of Gorki district, wounded on 23 December 1914, with no visible link to the family`,
    },
    left: {
      ru: `База «Памяти героев Великой войны» не открылась из-за ошибки сертификата`,
      en: `The database of heroes of the Great War did not open because of a certificate error`,
    },
    link: 'https://svrt.ru/1914/mogilev/1914-mogilev-z.pdf',
    date: '2026-12-30',
  },
  {
    where: {
      ru: `Книга «Память. Дубровенский район» и базы репрессированных`,
      en: `The book “Memory. Dubrovno District” and databases of the repressed`,
    },
    what: { ru: `Зарянкины из деревни Бель`, en: `Zaryankins of the village of Bel` },
    result: {
      ru: `В тексте книги 1 (1997) Зарянкины есть только среди погибших: [Арсентий](${PersonId.ArsentyZaryankin}), Василий и Семён Ефимовичи, Илья Николаевич (стр. 379), и Александр Гаврилович, умерший от ран в 1940 году. Среди репрессированных района, в книге и в мартирологе сайта «Витебские Куропаты», их нет. На с. 378 начинается список деревни Бель. Все четыре строки на с. 379 сверены со сканом (с. 378 PDF). Для Арсентия указан май 1945 года, что расходится с донесением о гибели в июле 1943 года.`,
      en: `In the text of book 1 (1997) Zaryankins appear only among the fallen: [Arsenty](${PersonId.ArsentyZaryankin}), Vasily and Semyon Efimovich, Ilya Nikolaevich (p. 379), and Aleksandr Gavrilovich, who died of wounds in 1940. They are not among the repressed of the district, either in the book or in the list of the Vitebsk Kurapaty site. The Bel list starts on p. 378. All four entries on p. 379 were checked against PDF page 378. The date given for Arsenty, May 1945, conflicts with the report of his death in July 1943.`,
    },
    left: {
      ru: `Книга 2 (1996) не найдена в сети, база «Мемориала» не открылась`,
      en: `Book 2 (1996) has not been found online, and the Memorial database did not open`,
    },
    date: '2026-12-30',
  },
  {
    where: {
      ru: `Яндекс, поиск по архивам: метрики Оршанского уезда (ГАСО, ф. 48)`,
      en: `Yandex archive search: parish registers of Orsha district (State Archives of Smolensk Region, fond 48)`,
    },
    what: {
      ru: `Зарянкины из Бели, [Ипатий](${PersonId.IpatZaryankin}), [Арсентий](${PersonId.ArsentyZaryankin}), написания Зарянкин, Заранкин, Зорянкин и Зырянкин`,
      en: `The Zaryankins of Bel, [Ipaty](${PersonId.IpatZaryankin}), [Arsenty](${PersonId.ArsentyZaryankin}), spellings Zaryankin, Zarankin, Zoryankin and Zyryankin`,
    },
    result: {
      ru: `Найдены [Ипатий Порфирьев](${PersonId.IpatZaryankin}) с женой [Варварой Васильевой](${PersonId.VarvaraZaryankina}), их дети и брак [Тимофея](${PersonId.TimofeyZaryankin}) 1915 года. Прочитаны только расшифровки в поиске за 1884, 1886, 1887, 1890, 1891, 1893, 1896, 1898, 1900, 1903, 1905, 1907 и 1915 годы. Рождения и брака Арсентия в них нет`,
      en: `Found [Ipaty Porfiryev](${PersonId.IpatZaryankin}) and his wife [Varvara Vasilyeva](${PersonId.VarvaraZaryankina}), their children and the marriage of [Timofey](${PersonId.TimofeyZaryankin}) in 1915. Only the transcriptions shown by the search were read, for 1884, 1886, 1887, 1890, 1891, 1893, 1896, 1898, 1900, 1903, 1905, 1907 and 1915. They do not show Arsenty’s birth or marriage`,
    },
    left: {
      ru: `Сами снимки открываются только после входа в Яндекс. Книг за 1894, 1895 и 1897 годы в поиске не видно`,
      en: `The images open only after signing in to Yandex. The registers for 1894, 1895 and 1897 do not appear in the search`,
    },
    link: 'https://yandex.ru/archive',
    date: '2026-12-30',
  },
  {
    where: { ru: `Партизаны Беларуси, partizany.by`, en: `Partisans of Belarus, partizany.by` },
    what: { ru: `Зарянкины`, en: `Zaryankins` },
    result: {
      ru: `Среди 27 похожих фамилий на первой странице Зарянкиных из Бели нет`,
      en: `No Zaryankins of Bel on the first page of 27 similar surnames`,
    },
    left: { ru: `База пополняется`, en: `The database is still growing` },
    link: 'https://partizany.by/',
    date: '2026-12-30',
  },
  {
    where: {
      ru: `Архив Аролзен и полнотекстовый поиск FamilySearch`,
      en: `Arolsen Archives and FamilySearch full-text search`,
    },
    what: {
      ru: `Зарянкины, угнанные в Германию или упомянутые в текстах`,
      en: `Zaryankins taken to Germany or mentioned in texts`,
    },
    result: {
      ru: `FamilySearch ничего не нашёл. Поиск Аролзена не сработал: сайт сообщает о неполадках`,
      en: `FamilySearch found nothing. The Arolsen search did not work: the site reports technical problems`,
    },
    left: {
      ru: `Повторить поиск в Аролзене, когда его починят, по написаниям Sarjankin, Sarankin и Zarankin`,
      en: `Repeat the Arolsen search once it is repaired, with the spellings Sarjankin, Sarankin and Zarankin`,
    },
    link: 'https://collections.arolsen-archives.org/',
    date: '2026-12-30',
  },
  {
    where: {
      ru: `Метрики Хоминской церкви вне Яндекса: каталог FamilySearch, hryc.by, nashipredki.com, сайт Смоленского архива`,
      en: `Khomino church registers outside Yandex: the FamilySearch catalogue, hryc.by, nashipredki.com, the Smolensk archives’ website`,
    },
    what: {
      ru: `Снимки книг о семье [Ипатия](${PersonId.IpatZaryankin}) и книги за 1894, 1895 и 1897 годы`,
      en: `Images of the registers about the family of [Ipaty](${PersonId.IpatZaryankin}) and the registers for 1894, 1895 and 1897`,
    },
    result: {
      ru: `Снимков нет. Из православных приходов Горецкого уезда в FamilySearch нашлись только Ничипоровичи. На hryc.by Зарянкиных из Бели нет, есть лишь описания минских дел. Смоленский архив показывает оцифрованные книги в читальном зале и перечисляет годы: 1877–1887, 1890, 1891, 1893, 1896, 1898, 1900, 1902, 1903, 1905, 1907, 1914 и 1915. Книг за 1894, 1895 и 1897 годы в перечне нет`,
      en: `No images. Of the Orthodox parishes of Gorki district, FamilySearch showed only Nichiporovichi. hryc.by has no Zaryankins of Bel, only descriptions of the Minsk files. The Smolensk archives show the digitised registers in their reading room and list the years: 1877–1887, 1890, 1891, 1893, 1896, 1898, 1900, 1902, 1903, 1905, 1907, 1914 and 1915. The registers for 1894, 1895 and 1897 are not on the list`,
    },
    left: {
      ru: `Часть сведений hryc.by видна только после входа на сайт`,
      en: `Some details on hryc.by are visible only after signing in`,
    },
    link: 'https://gaso-smolensk.ru/chitalnyj-zal/porjadok-ispolzovanija-arhivnyh-dokumentov/',
    date: '2026-12-30',
  },
  {
    where: {
      ru: 'ЦГИАК Украины, ф. 127, оп. 1015, д. 140. Исповедная роспись Богуславского уезда 1801 года',
      en: 'TsDIAK of Ukraine, fond 127, opis 1015, file 140. Confession list of Boguslav district, 1801',
    },
    what: {
      ru: `Продолжение записи о дворе [Максима Живжира](${PersonId.MaximZhivzhir})`,
      en: `Continuation of [Maxim Zhivzhir](${PersonId.MaximZhivzhir})’s household entry`,
    },
    result: {
      ru: `На снимке 565 справа внизу запись заканчивается Артёмом № 171. На снимке 566 слева вверху за ним идёт [Павел](${PersonId.PavelZhivzhir}) № 172. Обе части совпадают с прежней вырезкой. В FamilySearch им соответствуют снимки 570 и 571 по ссылкам семейного архива.`,
      en: `Image 565 ends at lower right with Artyom, no. 171. Image 566 continues at upper left with [Pavel](${PersonId.PavelZhivzhir}), no. 172. Both parts match the earlier clipping. The family archive cites FamilySearch images 570 and 571.`,
    },
    left: {
      ru: 'Снимки 562–575 проверены для поиска разворотов. Остальные дворы не разбирались.',
      en: 'Images 562–575 were screened to locate the entry. Other households were not transcribed.',
    },
    link: 'https://archium.cdiak.archives.gov.ua/file-viewer/33938/#file-1605851',
    date: '2026-12-30',
  },
]
