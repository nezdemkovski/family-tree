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
    title: { ru: 'Другой Константин.', en: 'Another Konstantin.' },
    text: {
      ru: 'Известен и Константин Антонович Шинтябин, 1910 года рождения, из Джанкойского района. Он мог быть отцом Тамары, если она родилась около 1930 года или позже. Ответит год её рождения.',
      en: 'There was also a Konstantin Antonovich Shintyabin, born in 1910, of Dzhankoi district. He could be Tamara’s father if she was born around 1930 or later. The year of her birth will settle this.',
    },
    sources: [SourceId.KonstantinAntonovich],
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
