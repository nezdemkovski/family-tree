import type { Both } from '../../i18n'
import type { DoubtData, SearchData, TodoData } from '../../tree/types'
import { SourceId, type Ids } from './ids'

export const questions: Both[] = [
  {
    ru: 'Какие год и место рождения указаны в документах Леонида Емельяновича? Известно ли в семье, что его отец служил связистом и дошёл до Берлина?',
    en: 'What year and place of birth do Leonid Emelyanovich’s documents give? Does the family know that his father was a telephone operator who reached Berlin?',
  },
  {
    ru: 'Когда и где родилась Тамара Константиновна? Звали ли её мать Агриппиной Авдеевой?',
    en: 'When and where was Tamara Konstantinovna born? Was her mother’s name Agrippina Avdeeva?',
  },
  {
    ru: 'Известна ли в семье фамилия Кавалеридзе или рассказ о переезде предков из Курской губернии?',
    en: 'Does the family know the surname Kavaleridze, or a story of ancestors who moved from Kursk province?',
  },
  {
    ru: 'Известны ли в семье братья и сёстры Тамары: Екатерина, Надежда, Мария, Александр, Николай и Василий?',
    en: 'Does the family know of Tamara’s brothers and sisters: Ekaterina, Nadezhda, Maria, Aleksandr, Nikolay and Vasily?',
  },
  {
    ru: 'Как звали отца Фёдора Зарянкина? Сохранились ли фотографии могил в деревне Бель?',
    en: 'What was the name of Fyodor Zaryankin’s father? Are there any photographs of the graves in the village of Bel?',
  },
  {
    ru: 'Был ли у Марии Живжир старший брат Алексей? Как звали её мать?',
    en: 'Did Maria Zhivzhir have an elder brother, Aleksey? What was her mother’s name?',
  },
  {
    ru: 'Чем занималась Мария Ефремовна во время войны? Сохранились ли документы или награды?',
    en: 'What did Maria Efremovna do during the war? Have any documents or awards survived?',
  },
  {
    ru: 'Какими были отчество, год и место рождения Егора Тодорова? Как звали мать Аллы?',
    en: 'What were Egor Todorov’s patronymic, year and place of birth? What was the name of Alla’s mother?',
  },
  {
    ru: 'Сохранилась ли газетная статья о Шипко, руководителе колхоза в районе Щёлкино? В каком году она вышла?',
    en: 'Has the newspaper article about a Shipko who headed a collective farm near Shcholkino survived? In which year was it published?',
  },
]

export const todos: TodoData[] = [
  {
    title: { ru: 'Зональный государственный архив в Орше', en: 'Zonal State Archives in Orsha' },
    text: {
      ru: 'Похозяйственные книги Бельского сельсовета за 1944–1960 годы, фонд 763. В них семьи записаны по дворам, с годами рождения. Там может быть семья Фёдора Зарянкина.',
      en: 'Household books of the Bel village council for 1944–1960, fond 763. They list families by household with years of birth, and may include the family of Fyodor Zaryankin.',
    },
    link: { href: 'https://fk.archives.gov.by/fond/15460/', label: { ru: 'Фонд 763:', en: 'Fond 763:' } },
  },
  {
    title: { ru: 'Архивный отдел Ленинского района Крыма', en: 'Archives of the Leninsky district of Crimea' },
    text: {
      ru: 'Сведения о Шипко, руководителе колхоза, и похозяйственные книги с семьёй Емельяна и Леонида.',
      en: 'Information about a Shipko who headed a collective farm, and household books with the family of Emelyan and Leonid.',
    },
  },
  {
    title: { ru: 'Государственный архив Республики Крым', en: 'State Archives of the Republic of Crimea' },
    text: {
      ru: 'Метрические книги села Петровское Феодосийского уезда за 1879 и 1880 годы, фонд 142. В них может быть запись о браке Петра Авдеева с девичьей фамилией Анны. На FamilySearch эти годы не найдены.',
      en: 'Parish registers of the village of Petrovskoye, Feodosia district, for 1879 and 1880, fond 142. They may hold the marriage record of Pyotr Avdeev with Anna’s maiden name. These years have not been found on FamilySearch.',
    },
  },
  {
    title: { ru: 'Таврическая казённая палата', en: 'Taurida Treasury Chamber' },
    text: {
      ru: 'Государственный архив Республики Крым, фонд 68. Казённые палаты вели ревизии и учёт купцов, поэтому здесь могут быть сведения об Антоне Шентяпине: ревизские сказки Мелитополя за 1850 и 1858 годы и списки купцов. Фондов мелитопольской думы, ратуши и мещанской управы нет в перечнях ни крымского, ни запорожского архива.',
      en: 'State Archives of the Republic of Crimea, fond 68. Treasury chambers kept the tax censuses and the registers of merchants, so it may hold information about Anton Shentyapin: the census lists of Melitopol for 1850 and 1858 and lists of merchants. Neither the Crimean nor the Zaporizhzhia archives list a fond of the Melitopol town council or of its board of townsmen.',
    },
  },
  {
    title: { ru: 'Государственный архив Запорожской области', en: 'State Archives of Zaporizhzhia Region' },
    text: {
      ru: 'Фонд 262, мелитопольский уездный землемер, 1790–1905 годы: дела о городских участках. Фонды 241 и 246: метрические книги Мелитополя, где могут быть брак Ермолая и смерть Антона.',
      en: 'Fond 262, the Melitopol district land surveyor, 1790–1905: files on town plots. Fonds 241 and 246: parish registers of Melitopol, which may hold the marriage of Ermolay and the death of Anton.',
    },
    link: {
      href: 'https://archivzp.gov.ua/?option=com_content&view=article&id=789',
      label: { ru: 'Описи:', en: 'Inventories:' },
    },
  },
  {
    title: { ru: 'ЗАГС', en: 'Civil registry' },
    text: {
      ru: 'Записи о смерти Тамары (1994) и Леонида (около 2006, Смоленская область). В них обычно указаны год и место рождения.',
      en: 'Death records of Tamara (1994) and Leonid (around 2006, Smolensk region). They usually give the year and place of birth.',
    },
  },
]

export const doubts: DoubtData<Ids>[] = [
  {
    title: { ru: 'Сословие Шентябиных.', en: 'The estate of the Shentyabins.' },
    text: {
      ru: 'По рассказам семьи, они были дворянами. В метриках Ермолай записан купеческим сыном, затем мещанином, Константин мещанином, его жена крестьянкой. В списке дворянских родов Таврической губернии фамилии нет.',
      en: 'According to family accounts, they were nobles. Parish registers record Ermolay as a merchant’s son and then as a townsman, Konstantin as a townsman and his wife as a peasant. The surname is absent from the list of noble families of Taurida province.',
    },
    sources: [SourceId.Birth1873Anna, SourceId.Birth1881Konstantin, SourceId.Marriage1909, SourceId.NobleFamilies],
  },
  {
    title: { ru: 'Другие Шентяпины.', en: 'Other Shentyapins.' },
    text: {
      ru: 'К Мелитополю были приписаны и мещане Фёдор Петрович и Артемий Андреевич Шентябины. В Мелитопольском уезде жил государственный крестьянин Илья Фёдорович, записанный в 1844 году Шиндяпиным, а в 1857 году Шинтяпиным. Фамилия редкая, но родство с купцом Антоном не установлено.',
      en: 'The townsmen Fyodor Petrovich and Artemy Andreevich Shentyabin were registered in Melitopol too. A state peasant of Melitopol district, Ilya Fyodorovich, was recorded as Shindyapin in 1844 and as Shintyapin in 1857. The surname is rare, but no kinship with the merchant Anton has been established.',
    },
    sources: [
      SourceId.Birth1844Yakov,
      SourceId.Birth1857Agafia,
      SourceId.Birth1875Agrippina,
      SourceId.Marriage1877Artemy,
      SourceId.IndexShentyapinMelitopol,
    ],
  },
  {
    title: { ru: 'Другой Константин.', en: 'Another Konstantin.' },
    text: {
      ru: 'Известен и Константин Антонович Шинтябин, 1910 года рождения, из Джанкойского района. Он мог быть отцом Тамары, если она родилась около 1930 года или позже. Ответит год её рождения.',
      en: 'There was also a Konstantin Antonovich Shintyabin, born in 1910, of Dzhankoi district. He could be Tamara’s father if she was born around 1930 or later. The year of her birth will settle this.',
    },
    sources: [SourceId.KonstantinAntonovich],
  },
  {
    title: { ru: 'Два Петра Авдеевых.', en: 'Two men named Pyotr Avdeev.' },
    text: {
      ru: 'В 1878 году Пётр Иванович Авдеев из той же Салынской волости, 18 лет, женился на Елене Черноморцевой, а в 1879 году у них родился сын. Дальше этой пары в указателе нет, а с 1881 года в нём появляются дети Петра и Анны. Это мог быть первый брак того же человека или его тёзка.',
      en: 'In 1878 a Pyotr Ivanovich Avdeev of the same Saly volost, aged 18, married Elena Chernomortseva, and in 1879 they had a son. The couple then disappears from the index, and from 1881 it lists the children of Pyotr and Anna. This could be an earlier marriage of the same man, or a namesake.',
    },
    sources: [SourceId.Marriage1878Pyotr, SourceId.Birth1879Ioann, SourceId.Birth1881Lyubov],
  },
  {
    title: { ru: 'Откуда пришли Авдеевы.', en: 'Where the Avdeevs came from.' },
    text: {
      ru: 'Иван Евфимович Авдеев из Салов в 1863 году записан переселенцем из Курской губернии. Яков Евфимович, вероятно, его брат, в 1871 году записан крестьянином Корочанского уезда. Родство обоих с Петром предстоит доказать.',
      en: 'Ivan Evfimovich Avdeev of Saly was recorded in 1863 as a settler from Kursk province. Yakov Evfimovich, probably his brother, was recorded in 1871 as a peasant of Korocha district. The kinship of both with Pyotr has yet to be proved.',
    },
    sources: [SourceId.Birth1863Lyubov, SourceId.Birth1878Konstantin, SourceId.Marriage1871Yakov],
  },
  {
    title: { ru: 'Скульптор Кавалеридзе.', en: 'The sculptor Kavaleridze.' },
    text: {
      ru: 'Иван Кавалеридзе родился в 1887 году на хуторе Ладанском, нынешней Новопетровке, и крещён в Перекоповке. Корнилий записан крестьянином Новопетровки Перекоповской волости. Фамилия и место совпадают, родство не проверено.',
      en: 'Ivan Kavaleridze was born in 1887 in the hamlet of Ladansky, now Novopetrivka, and baptised in Perekopivka. Kornily was recorded as a peasant of Novopetrovka, Perekopovka volost. The surname and the place agree, but the kinship has not been checked.',
    },
    sources: [SourceId.SculptorKavaleridze, SourceId.Birth1888Georgy],
  },
  {
    title: { ru: 'Ранение Емельяна.', en: 'Emelyan’s wound.' },
    text: {
      ru: 'В приказе июля 1943 года сказано, что ранений он не имеет. В листе 1944 года он записан раненым, в листе 1945 года тяжело раненным в Крыму 16 января 1942 года.',
      en: 'The order of July 1943 says that he had no wounds. The recommendation of 1944 lists him as wounded, and that of 1945 as severely wounded in Crimea on 16 January 1942.',
    },
    sources: [SourceId.Order1943, SourceId.Award1944, SourceId.Award1945],
  },
  {
    title: { ru: 'Шипко или Шибко.', en: 'Shipko or Shibko.' },
    text: {
      ru: 'В метриках фамилия написана «Шипка», в военных документах Емельяна «Шибко». Имя, отчество, год рождения и район совпадают.',
      en: 'Parish registers spell the surname “Шипка” (Shipka), and Emelyan’s military documents “Шибко” (Shibko). The first name, patronymic, year of birth and district agree.',
    },
    sources: [SourceId.Birth1902Emelyan, SourceId.Award1945, SourceId.EmelyanRoadOfMemory],
  },
  {
    title: { ru: 'Какая Бель.', en: 'Which Bel.' },
    text: {
      ru: 'По рассказам семьи, деревня находится под Гомелем, в Дубровском районе. По документам Зарянкины жили в Бели Дубровенского района Витебской области. Ответит адрес кладбища или фотография могилы.',
      en: 'According to family accounts, the village is near Gomel, in Dubrovsky district. In documents the Zaryankins lived in Bel, Dubrovno district, Vitebsk region. The address of the cemetery or a photograph of the grave will settle this.',
    },
    sources: [SourceId.FamilyAccount, SourceId.ArsenLosses],
  },
]

export const searches: SearchData[] = [
  {
    where: { ru: 'FamilySearch, крымские метрики', en: 'FamilySearch, Crimean parish registers' },
    what: { ru: 'Леонид Шипко, Тамара Шинтябина', en: 'Leonid Shipko, Tamara Shintyabina' },
    result: {
      ru: 'Записей нет. Книги 1920-х годов и часть сёл не проиндексированы',
      en: 'No entries. The books of the 1920s and some of the villages are not indexed',
    },
  },
  {
    where: { ru: 'FamilySearch, крымские метрики 1878–1881 годов', en: 'FamilySearch, Crimean parish registers of 1878–1881' },
    what: { ru: 'Брак Петра Авдеева и Анны Корнилиевны', en: 'The marriage of Pyotr Avdeev and Anna Kornilievna' },
    result: {
      ru: 'Записи нет в указателе и в книге Петровского за январь–апрель 1881 года. Книг этого села за 1879 и 1880 годы среди просмотренных плёнок нет',
      en: 'No entry in the index or in the Petrovskoye register for January–April 1881. The films checked do not include the registers of that village for 1879 and 1880',
    },
  },
  {
    where: { ru: 'FamilySearch, запорожские и крымские метрики', en: 'FamilySearch, Zaporizhzhia and Crimean parish registers' },
    what: { ru: 'Антон Шентяпин, рождение и брак Ермолая', en: 'Anton Shentyapin, the birth and marriage of Ermolay' },
    result: {
      ru: 'Записей нет в указателе. Книги Мелитополя с 1827 года отсняты, но фамилия могла быть записана иначе',
      en: 'No entries in the index. The registers of Melitopol from 1827 have been filmed, but the surname could have been recorded differently',
    },
  },
  {
    where: { ru: '«Память народа»', en: 'Memory of the People database' },
    what: { ru: 'Леонид Емельянович Шипко или Шибко', en: 'Leonid Emelyanovich Shipko or Shibko' },
    result: {
      ru: 'Записей нет. Возможно, по возрасту он не подлежал призыву',
      en: 'No entries. He may have been too young to be called up',
    },
  },
  {
    where: { ru: '«Память народа»', en: 'Memory of the People' },
    what: { ru: 'Мария Живжир или Лебедева', en: 'Maria Zhivzhir or Lebedeva' },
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
    what: { ru: 'Егор (Георги) Тодоров', en: 'Egor (Georgi) Todorov' },
    result: {
      ru: 'Подходящей записи нет. Для запроса в болгарский архив нужны отчество или год рождения',
      en: 'No matching entry. A request to the Bulgarian archives needs a patronymic or a year of birth',
    },
  },
]
