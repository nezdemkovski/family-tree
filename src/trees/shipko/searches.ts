import type { SearchData } from '../../tree/types'
import { PersonId } from './ids'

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
]
