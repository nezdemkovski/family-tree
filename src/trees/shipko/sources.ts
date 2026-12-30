import type { SourceData } from '../../tree/types'
import { OutsiderId, PersonId, SourceId } from './ids'

// The number shown on the page is the place in this list.
export const sources: Record<SourceId, SourceData> = {
  [SourceId.FamilyAccount]: {
    text: {
      ru: 'Рассказ семьи, записан 28 и 29 декабря 2026 года.',
      en: 'Family account, recorded on 28 and 29 December 2026.',
    },
    links: [],
  },
  [SourceId.Birth1897Georgy]: {
    text: {
      ru: `Метрическая запись о рождении [Георгия Шипки](${PersonId.Georgy}), 20 января 1897 года. Государственный архив Республики Крым, плёнка FamilySearch 007801009, кадр 743.`,
      en: `Birth record of [Georgy Shipka](${PersonId.Georgy}), 20 January 1897. State Archives of the Republic of Crimea, FamilySearch film 007801009, frame 743.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-PW8B-H', label: 'familysearch.org' }],
  },
  [SourceId.Birth1902Dmitry]: {
    text: {
      ru: 'Метрическая запись о рождении Димитрия Шипки, 20 октября 1902 года. Государственный архив Республики Крым, плёнка FamilySearch 007801046, кадр 324.',
      en: 'Birth record of Dimitry Shipka, 20 October 1902. State Archives of the Republic of Crimea, FamilySearch film 007801046, frame 324.',
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-PQWK-R', label: 'familysearch.org' }],
  },
  [SourceId.Birth1902Emelyan]: {
    text: {
      ru: `Метрическая запись о рождении [Емельяна Шипки](${PersonId.Emelyan}), 6 августа 1902 года. Государственный архив Республики Крым, плёнка FamilySearch 007801046, кадр 220.`,
      en: `Birth record of [Emelyan Shipka](${PersonId.Emelyan}), 6 August 1902. State Archives of the Republic of Crimea, FamilySearch film 007801046, frame 220.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-PQST-C', label: 'familysearch.org' }],
  },
  [SourceId.Birth1916Klavdia]: {
    text: {
      ru: `Метрическая запись о рождении [Клавдии Шипки](${OutsiderId.KlavdiaShipka}), 24 января 1916 года. Государственный архив Республики Крым, плёнка FamilySearch 007801415, кадр 1028.`,
      en: `Birth record of [Klavdia Shipka](${OutsiderId.KlavdiaShipka}), 24 January 1916. State Archives of the Republic of Crimea, FamilySearch film 007801415, frame 1028.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-GQ3B-P', label: 'familysearch.org' }],
  },
  [SourceId.IndexShipka]: {
    text: {
      ru: 'Указатель крымских метрик FamilySearch, фамилия Шипка: 25 записей.',
      en: 'FamilySearch index of Crimean parish registers, surname Shipka: 25 entries.',
    },
    links: [
      {
        href: 'https://www.familysearch.org/en/search/record/results?f.collectionId=3743680&q.surname=%D0%A8%D0%B8%D0%BF%D0%BA%D0%B0&q.surname.exact=on',
        label: 'familysearch.org',
      },
    ],
  },
  [SourceId.Marriage1893Nikolay]: {
    text: {
      ru: `Метрическая запись о браке [Николая Шипки](${PersonId.Nikolay}) и [Лидии Давиды](${PersonId.Lidia}), 12 ноября 1893 года. Государственный архив Республики Крым, плёнка FamilySearch 007800989, кадр 621.`,
      en: `Marriage record of [Nikolay Shipka](${PersonId.Nikolay}) and [Lidia Davida](${PersonId.Lidia}), 12 November 1893. State Archives of the Republic of Crimea, FamilySearch film 007800989, frame 621.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-FQZV-H', label: 'familysearch.org' }],
  },
  [SourceId.Death1905Lidia]: {
    text: {
      ru: `Метрическая запись о смерти [Лидии Шибко](${PersonId.Lidia}), 26 ноября 1905 года. Государственный архив Республики Крым, плёнка FamilySearch 007801051, кадр 9.`,
      en: `Death record of [Lidia Shibko](${PersonId.Lidia}), 26 November 1905. State Archives of the Republic of Crimea, FamilySearch film 007801051, frame 9.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-RSPF-B', label: 'familysearch.org' }],
  },
  [SourceId.Marriage1906Nikolay]: {
    text: {
      ru: `Метрическая запись о браке [Николая Шипки](${PersonId.Nikolay}) и Анастасии Пузырёвой, 14 мая 1906 года. Государственный архив Республики Крым, плёнка FamilySearch 007801056, кадр 106.`,
      en: `Marriage record of [Nikolay Shipka](${PersonId.Nikolay}) and Anastasia Puzyreva, 14 May 1906. State Archives of the Republic of Crimea, FamilySearch film 007801056, frame 106.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-X3SX-V', label: 'familysearch.org' }],
  },
  [SourceId.IndexShibka]: {
    text: {
      ru: `Указатель крымских метрик FamilySearch, фамилия Шибка: дети [Николая Константиновича](${PersonId.Nikolay}).`,
      en: `FamilySearch index of Crimean parish registers, surname Shibka: the children of [Nikolay Konstantinovich](${PersonId.Nikolay}).`,
    },
    links: [
      {
        href: 'https://www.familysearch.org/en/search/record/results?f.collectionId=3743680&q.surname=%D0%A8%D0%B8%D0%B1%D0%BA%D0%B0',
        label: 'familysearch.org',
      },
    ],
  },
  [SourceId.CrimeaMemoryBook]: {
    text: {
      ru: 'Книга Памяти Крыма, том 2, по электронной копии: Шипко, Шентябины.',
      en: 'Crimean Book of Memory, volume 2, electronic copy: Shipko, Shentyabin.',
    },
    links: [{ href: 'https://memory-book.ua/search', label: 'memory-book.ua' }],
  },
  [SourceId.GeorgyLosses]: {
    text: {
      ru: `Список Ленинского райвоенкомата о потерях: [Шипко Георгий Петрович](${PersonId.Georgy}). ЦАМО, ф. 58, оп. 18004, д. 120.`,
      en: `List of losses of the Leninsky district military office: [Georgy Petrovich Shipko](${PersonId.Georgy}). Central Archives of the Ministry of Defence (TsAMO), fond 58, inv. 18004, file 120.`,
    },
    links: [
      {
        href: 'https://pamyat-naroda.ru/heroes/memorial-chelovek_dopolnitelnoe_donesenie56896400/',
        label: 'pamyat-naroda.ru',
      },
    ],
  },
  [SourceId.DmitryCaptivity]: {
    text: {
      ru: `Именной список бывших военнопленных из спецлагерей НКВД, направленных в 26-ю запасную бригаду в Моздок, не позднее 26 марта 1942 года: [Шибко Дмитрий Федотович](${PersonId.Dmitry}), № 23. ЦАМО, ф. 58, оп. 818883, д. 1486.`,
      en: `List of former prisoners of war sent from NKVD special camps to the 26th Reserve Brigade in Mozdok, no later than 26 March 1942: [Dmitry Fedotovich Shibko](${PersonId.Dmitry}), no. 23. TsAMO, fond 58, inv. 818883, file 1486.`,
    },
    links: [
      {
        href: 'https://pamyat-naroda.ru/heroes/memorial-chelovek_dopolnitelnoe_donesenie81608370/',
        label: 'pamyat-naroda.ru',
      },
    ],
  },
  [SourceId.FyodorLosses]: {
    text: {
      ru: `«Память народа», пять документов: [Шипко Фёдор Фёдорович](${PersonId.FyodorFyodorovich}), 1912 года рождения. Среди них приказ об исключении из списков, ЦАМО, ф. 33, оп. 11458, д. 262.`,
      en: `Memory of the People, five documents: [Fyodor Fyodorovich Shipko](${PersonId.FyodorFyodorovich}), born in 1912. They include the order striking him off the lists, TsAMO, fond 33, inv. 11458, file 262.`,
    },
    links: [{ href: 'https://pamyat-naroda.ru/heroes/person-hero91062060/', label: 'pamyat-naroda.ru' }],
  },
  [SourceId.AkimLosses]: {
    text: {
      ru: 'Список Ленинского райвоенкомата о потерях: Шипко Аким Николаевич, 1918 года рождения, № 5. ЦАМО, ф. 58, оп. 977521, д. 357.',
      en: 'List of losses of the Leninsky district military office: Akim Nikolaevich Shipko, born in 1918, no. 5. TsAMO, fond 58, inv. 977521, file 357.',
    },
    links: [
      {
        href: 'https://pamyat-naroda.ru/heroes/memorial-chelovek_dopolnitelnoe_donesenie66825179/',
        label: 'pamyat-naroda.ru',
      },
    ],
  },
  [SourceId.IvanLosses]: {
    text: {
      ru: '«Память народа», два документа: Шипко Иван Фёдорович, 1921 года рождения. Во втором, списке части 1944 года, он записан как Шитко, ЦАМО, ф. 1656, оп. 2, д. 145а.',
      en: 'Memory of the People, two documents: Ivan Fyodorovich Shipko, born in 1921. The second, a unit list of 1944, records him as Shitko, TsAMO, fond 1656, inv. 2, file 145a.',
    },
    links: [{ href: 'https://pamyat-naroda.ru/heroes/person-hero125267870/', label: 'pamyat-naroda.ru' }],
  },
  [SourceId.IvanPortrait]: {
    text: {
      ru: 'Фотография и наградная карточка Ивана Фёдоровича Шипко, 1921–2001. «Память народа» и «Дорога памяти», орден Отечественной войны II степени, место рождения Пташкино.',
      en: 'Photograph and award card of Ivan Fyodorovich Shipko, 1921–2001. Memory of the People and Road of Memory, Order of the Patriotic War, 2nd class, born in Ptashkino.',
    },
    links: [
      { href: 'https://pamyat-naroda.ru/heroes/person-hero89565980/', label: 'pamyat-naroda.ru' },
      { href: 'https://1418museum.ru/heroes/71446490/', label: '1418museum.ru' },
    ],
  },
  [SourceId.IvanAward1945]: {
    text: {
      ru: 'Приказ 16-го стрелкового корпуса № 66/н, 6 июня 1945 года: Шипко Иван Фёдорович, 1921 года рождения, № 59. ЦАМО, «Память народа».',
      en: 'Order no. 66/n of the 16th Rifle Corps, 6 June 1945: Ivan Fyodorovich Shipko, born in 1921, no. 59. TsAMO, Memory of the People.',
    },
    links: [
      { href: 'https://pamyat-naroda.ru/heroes/podvig-chelovek_nagrazhdenie29668055/', label: 'pamyat-naroda.ru' },
    ],
  },
  [SourceId.Birth1894Kosma]: {
    text: {
      ru: `Метрическая запись о рождении Косьмы Шибки, 1 ноября 1894 года, № 120. Государственный архив Республики Крым, плёнка FamilySearch 007800994, часть 4, кадр 145.`,
      en: `Birth record of Kosma Shibka, 1 November 1894, no. 120. State Archives of the Republic of Crimea, FamilySearch film 007800994, item 4, frame 145.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-RSYJ-X', label: 'familysearch.org' }],
  },
  [SourceId.Death1894Kosma]: {
    text: {
      ru: `Метрическая запись о смерти Косьмы Шибки, 27 ноября 1894 года, № 73. Государственный архив Республики Крым, плёнка FamilySearch 007800994, часть 4, кадр 197.`,
      en: `Death record of Kosma Shibka, 27 November 1894, no. 73. State Archives of the Republic of Crimea, FamilySearch film 007800994, item 4, frame 197.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-R3MQ-3', label: 'familysearch.org' }],
  },
  [SourceId.Birth1896Mariamna]: {
    text: {
      ru: `Метрическая запись о рождении Мариамны Шибки, 15 февраля 1896 года, № 20. Государственный архив Республики Крым, плёнка FamilySearch 007801003, часть 1, кадр 117.`,
      en: `Birth record of Mariamna Shibka, 15 February 1896, no. 20. State Archives of the Republic of Crimea, FamilySearch film 007801003, item 1, frame 117.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-F7SD-Z', label: 'familysearch.org' }],
  },
  [SourceId.Birth1900Aleksandra]: {
    text: {
      ru: `Метрическая запись о рождении Александры Шибки, 11 марта 1900 года, № 38. Государственный архив Республики Крым, плёнка FamilySearch 007801032, часть 3, кадр 94.`,
      en: `Birth record of Aleksandra Shibka, 11 March 1900, no. 38. State Archives of the Republic of Crimea, FamilySearch film 007801032, item 3, frame 94.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-R3GC', label: 'familysearch.org' }],
  },
  [SourceId.Death1900Aleksandra]: {
    text: {
      ru: `Метрическая запись о смерти Александры Шибки, 21 апреля 1900 года, № 17. Государственный архив Республики Крым, плёнка FamilySearch 007801032, часть 3, кадр 170.`,
      en: `Death record of Aleksandra Shibka, 21 April 1900, no. 17. State Archives of the Republic of Crimea, FamilySearch film 007801032, item 3, frame 170.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-R3FJ', label: 'familysearch.org' }],
  },
  [SourceId.Birth1904AndreyNikolaevich]: {
    text: {
      ru: `Метрическая запись о рождении [Андрея Шибки](${PersonId.AndreyNikolaevich}), 16 августа 1904 года, № 104. Государственный архив Республики Крым, плёнка FamilySearch 007801063, часть 4, кадр 329.`,
      en: `Birth record of [Andrey Shibka](${PersonId.AndreyNikolaevich}), 16 August 1904, no. 104. State Archives of the Republic of Crimea, FamilySearch film 007801063, item 4, frame 329.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-59XK-P', label: 'familysearch.org' }],
  },
  [SourceId.Birth1904AndreyFedotovich]: {
    text: {
      ru: `Метрическая запись о рождении [Андрея Шипки](${PersonId.AndreyFedotovich}), 14 ноября 1904 года, № 95. Государственный архив Республики Крым, плёнка FamilySearch 007801063, часть 4, кадр 234.`,
      en: `Birth record of [Andrey Shipka](${PersonId.AndreyFedotovich}), 14 November 1904, no. 95. State Archives of the Republic of Crimea, FamilySearch film 007801063, item 4, frame 234.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-59FC-S', label: 'familysearch.org' }],
  },
  [SourceId.Birth1908Evfrosinia]: {
    text: {
      ru: `Метрическая запись о рождении Евфросинии Шибки, 13 февраля 1908 года, № 11. Государственный архив Республики Крым, плёнка FamilySearch 007801123, часть 3, кадр 8.`,
      en: `Birth record of Evfrosinia Shibka, 13 February 1908, no. 11. State Archives of the Republic of Crimea, FamilySearch film 007801123, item 3, frame 8.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-R341-F', label: 'familysearch.org' }],
  },
  [SourceId.Death1908Evfrosinia]: {
    text: {
      ru: `Метрическая запись о смерти Евфросинии Шибки, 2 октября 1908 года, № 31. Государственный архив Республики Крым, плёнка FamilySearch 007801123, часть 3, кадр 65.`,
      en: `Death record of Evfrosinia Shibka, 2 October 1908, no. 31. State Archives of the Republic of Crimea, FamilySearch film 007801123, item 3, frame 65.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-R3ZN-T', label: 'familysearch.org' }],
  },
  [SourceId.Birth1909Marfa]: {
    text: {
      ru: `Метрическая запись о рождении Марфы Шипки, 4 июля 1909 года, № 54. Государственный архив Республики Крым, плёнка FamilySearch 007801126, часть 1, кадр 31.`,
      en: `Birth record of Marfa Shipka, 4 July 1909, no. 54. State Archives of the Republic of Crimea, FamilySearch film 007801126, item 1, frame 31.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-G9N6-S', label: 'familysearch.org' }],
  },
  [SourceId.Birth1911Aleksandr]: {
    text: {
      ru: `Метрическая запись о рождении Александра Шибки, 30 августа 1911 года, № 59. Государственный архив Республики Крым, плёнка FamilySearch 007801115, часть 4, кадр 122.`,
      en: `Birth record of Aleksandr Shibka, 30 August 1911, no. 59. State Archives of the Republic of Crimea, FamilySearch film 007801115, item 4, frame 122.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-PSSW-4', label: 'familysearch.org' }],
  },
  [SourceId.Death1911Aleksandr]: {
    text: {
      ru: `Метрическая запись о смерти Александра Шибки, 27 сентября 1911 года, № 48. Государственный архив Республики Крым, плёнка FamilySearch 007801115, часть 4, кадр 164.`,
      en: `Death record of Aleksandr Shibka, 27 September 1911, no. 48. State Archives of the Republic of Crimea, FamilySearch film 007801115, item 4, frame 164.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-PS74-T', label: 'familysearch.org' }],
  },
  [SourceId.Marriage1894Anna]: {
    text: {
      ru: `Метрическая запись о браке [Анны Шентябиной](${PersonId.AnnaErmolaevna}) и Василия Лавриненко, январь 1894 года, № 1. Государственный архив Республики Крым, плёнка FamilySearch 007800994, часть 2, кадр 38.`,
      en: `Marriage record of [Anna Shentyabina](${PersonId.AnnaErmolaevna}) and Vasily Lavrinenko, January 1894, no. 1. State Archives of the Republic of Crimea, FamilySearch film 007800994, item 2, frame 38.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-RSBR-8', label: 'familysearch.org' }],
  },
  [SourceId.AndreyLosses]: {
    text: {
      ru: `Именной список Керченского горвоенкомата о военнослужащих, с которыми потеряна связь: [Шипко Андрей Николаевич](${PersonId.AndreyNikolaevich}), № 16. ЦАМО, ф. 58, оп. 18004, д. 449.`,
      en: `List of the Kerch city military office of servicemen with whom contact was lost: [Andrey Nikolaevich Shipko](${PersonId.AndreyNikolaevich}), no. 16. TsAMO, fond 58, inv. 18004, file 449.`,
    },
    links: [
      {
        href: 'https://pamyat-naroda.ru/heroes/memorial-chelovek_dopolnitelnoe_donesenie58226540/',
        label: 'pamyat-naroda.ru',
      },
    ],
  },
  [SourceId.AndreyAward1945]: {
    text: {
      ru: `Наградной лист к ордену Славы III степени, 25 января 1945 года: [Шибко Андрей Федотович](${PersonId.AndreyFedotovich}). ЦАМО, ф. 33, оп. 686196, д. 2283.`,
      en: `Award sheet for the Order of Glory, 3rd class, 25 January 1945: [Andrey Fedotovich Shibko](${PersonId.AndreyFedotovich}). TsAMO, fond 33, inv. 686196, file 2283.`,
    },
    links: [
      { href: 'https://pamyat-naroda.ru/heroes/podvig-chelovek_nagrazhdenie24177521/', label: 'pamyat-naroda.ru' },
    ],
  },
  [SourceId.Birth1908Aleksandra]: {
    text: {
      ru: 'Метрическая запись о рождении Александры Шипки, 30 июля 1908 года, № 55. Государственный архив Республики Крым, плёнка FamilySearch 007801119, часть 3, кадр 185.',
      en: 'Birth record of Aleksandra Shipka, 30 July 1908, no. 55. State Archives of the Republic of Crimea, FamilySearch film 007801119, item 3, frame 185.',
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-GGPM', label: 'familysearch.org' }],
  },
  [SourceId.Birth1910Evdokia]: {
    text: {
      ru: 'Метрическая запись о рождении Евдокии Шипки, 7 июня 1910 года, № 38. Государственный архив Республики Крым, плёнка FamilySearch 007801097, часть 3, кадр 33.',
      en: 'Birth record of Evdokia Shipka, 7 June 1910, no. 38. State Archives of the Republic of Crimea, FamilySearch film 007801097, item 3, frame 33.',
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-R9P6-5', label: 'familysearch.org' }],
  },
  [SourceId.Birth1912Fyodor]: {
    text: {
      ru: `Метрическая запись о рождении [Фёдора Шипки](${PersonId.FyodorFyodorovich}), 1 июля 1912 года, № 55. Государственный архив Республики Крым, плёнка FamilySearch 007801138, часть 5, кадр 113.`,
      en: `Birth record of [Fyodor Shipka](${PersonId.FyodorFyodorovich}), 1 July 1912, no. 55. State Archives of the Republic of Crimea, FamilySearch film 007801138, item 5, frame 113.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-F79B-1', label: 'familysearch.org' }],
  },
  [SourceId.Birth1917Grigory]: {
    text: {
      ru: 'Метрическая запись о рождении Григория Шипки, 4 апреля 1917 года, № 16. Государственный архив Республики Крым, плёнка FamilySearch 007801322, часть 1, кадр 65.',
      en: 'Birth record of Grigory Shipka, 4 April 1917, no. 16. State Archives of the Republic of Crimea, FamilySearch film 007801322, item 1, frame 65.',
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9N-N3C1-7', label: 'familysearch.org' }],
  },
  [SourceId.FyodorOfficerCard]: {
    text: {
      ru: `Учётно-послужная карточка [Фёдора Фёдоровича Шипко](${PersonId.FyodorFyodorovich}), картотека ЦАМО.`,
      en: `Service record card of [Fyodor Fyodorovich Shipko](${PersonId.FyodorFyodorovich}), TsAMO card index.`,
    },
    links: [{ href: 'https://pamyat-naroda.ru/heroes/kld-card_uchet_officer13873291/', label: 'pamyat-naroda.ru' }],
  },
  [SourceId.Ptashkino]: {
    text: {
      ru: 'Село Пташкино, до 1948 года Джелькеджи-Эли. Население в 1926 году 135 человек.',
      en: 'The village of Ptashkino, Dzhelkedzhi-Eli until 1948. Its population in 1926 was 135.',
    },
    links: [
      {
        href: 'https://ru.wikipedia.org/wiki/%D0%9F%D1%82%D0%B0%D1%88%D0%BA%D0%B8%D0%BD%D0%BE',
        label: 'ru.wikipedia.org',
      },
    ],
  },
  [SourceId.Order1943]: {
    text: {
      ru: `Приказ 99-го армейского пушечного артиллерийского полка № 15/н, 26 июля 1943 года: [Шибко Емельян Николаевич](${PersonId.Emelyan}). ЦАМО, ф. 33, оп. 717037, д. 425.`,
      en: `Order no. 15/n of the 99th Army Gun Artillery Regiment, 26 July 1943: [Emelyan Nikolaevich Shibko](${PersonId.Emelyan}). TsAMO, fond 33, inv. 717037, file 425.`,
    },
    links: [
      { href: 'https://pamyat-naroda.ru/heroes/podvig-chelovek_nagrazhdenie45581552/', label: 'pamyat-naroda.ru' },
    ],
  },
  [SourceId.Award1944]: {
    text: {
      ru: `Наградной лист 43-й гвардейской пушечной артиллерийской бригады, август 1944 года: [Шибко Емельян Николаевич](${PersonId.Emelyan}). ЦАМО, ф. 33, оп. 690155, д. 3952.`,
      en: `Award recommendation of the 43rd Guards Gun Artillery Brigade, August 1944: [Emelyan Nikolaevich Shibko](${PersonId.Emelyan}). TsAMO, fond 33, inv. 690155, file 3952.`,
    },
    links: [
      { href: 'https://pamyat-naroda.ru/heroes/podvig-chelovek_nagrazhdenie33943678/', label: 'pamyat-naroda.ru' },
    ],
  },
  [SourceId.Award1945]: {
    text: {
      ru: `Наградной лист 43-й гвардейской пушечной артиллерийской бригады, 7 мая 1945 года: [Шибко Емельян Николаевич](${PersonId.Emelyan}). ЦАМО, ф. 33, оп. 686196, д. 6943.`,
      en: `Award recommendation of the 43rd Guards Gun Artillery Brigade, 7 May 1945: [Emelyan Nikolaevich Shibko](${PersonId.Emelyan}). TsAMO, fond 33, inv. 686196, file 6943.`,
    },
    links: [
      { href: 'https://pamyat-naroda.ru/heroes/podvig-chelovek_nagrazhdenie28380271/', label: 'pamyat-naroda.ru' },
    ],
  },
  [SourceId.EmelyanRoadOfMemory]: {
    text: {
      ru: `«Дорога памяти»: [Шибко Емельян Николаевич](${PersonId.Emelyan}), 1902 года рождения, деревня Коп-Кипчак.`,
      en: `Road of Memory database: [Emelyan Nikolaevich Shibko](${PersonId.Emelyan}), born in 1902, village of Kop-Kipchak.`,
    },
    links: [{ href: 'https://1418museum.ru/heroes/51681519/', label: '1418museum.ru' }],
  },
  [SourceId.Birth1844Yakov]: {
    text: {
      ru: `Метрическая запись о рождении Якова, сына [Ильи Шиндяпина](${OutsiderId.IlyaFyodorovich}), 15 октября 1844 года. Государственный архив Запорожской области, плёнка FamilySearch 007812468, кадр 391.`,
      en: `Birth record of Yakov, son of [Ilya Shindyapin](${OutsiderId.IlyaFyodorovich}), 15 October 1844. State Archives of Zaporizhzhia Region, FamilySearch film 007812468, frame 391.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9Y-VSZQ-R', label: 'familysearch.org' }],
  },
  [SourceId.Birth1857Agafia]: {
    text: {
      ru: `Метрическая запись о рождении Агафии, дочери [Ильи Шинтяпина](${OutsiderId.IlyaFyodorovich}), 10 февраля 1857 года. Государственный архив Запорожской области, плёнка FamilySearch 007789808, кадр 432.`,
      en: `Birth record of Agafia, daughter of [Ilya Shintyapin](${OutsiderId.IlyaFyodorovich}), 10 February 1857. State Archives of Zaporizhzhia Region, FamilySearch film 007789808, frame 432.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9M-QS67-B', label: 'familysearch.org' }],
  },
  [SourceId.Birth1873Anna]: {
    text: {
      ru: `Метрическая запись о рождении [Анны Шентяпиной](${PersonId.AnnaErmolaevna}), 21 января 1873 года. Государственный архив Республики Крым, плёнка FamilySearch 007800909, кадр 645.`,
      en: `Birth record of [Anna Shentyapina](${PersonId.AnnaErmolaevna}), 21 January 1873. State Archives of the Republic of Crimea, FamilySearch film 007800909, frame 645.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-LXLP', label: 'familysearch.org' }],
  },
  [SourceId.Birth1875Agrippina]: {
    text: {
      ru: `Метрическая запись о рождении Агриппины, дочери [Фёдора Шентябина](${OutsiderId.FyodorPetrovich}), 22 июня 1875 года. Государственный архив Республики Крым, плёнка FamilySearch 007801266, кадр 86.`,
      en: `Birth record of Agrippina, daughter of [Fyodor Shentyabin](${OutsiderId.FyodorPetrovich}), 22 June 1875. State Archives of the Republic of Crimea, FamilySearch film 007801266, frame 86.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-RW5K-Q', label: 'familysearch.org' }],
  },
  [SourceId.Marriage1877Artemy]: {
    text: {
      ru: `Метрическая запись о браке [Артемия Шентябина](${OutsiderId.ArtemyAndreevich}), 11 ноября 1877 года. Государственный архив Республики Крым, плёнка FamilySearch 007801271, кадр 195.`,
      en: `Marriage record of [Artemy Shentyabin](${OutsiderId.ArtemyAndreevich}), 11 November 1877. State Archives of the Republic of Crimea, FamilySearch film 007801271, frame 195.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9N-XSM1-M', label: 'familysearch.org' }],
  },
  [SourceId.Birth1881Konstantin]: {
    text: {
      ru: `Метрическая запись о рождении [Константина Шентябина](${PersonId.Konstantin}), 19 сентября 1881 года. Государственный архив Республики Крым, плёнка FamilySearch 007800917, кадр 1057.`,
      en: `Birth record of [Konstantin Shentyabin](${PersonId.Konstantin}), 19 September 1881. State Archives of the Republic of Crimea, FamilySearch film 007800917, frame 1057.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-5Q59-N', label: 'familysearch.org' }],
  },
  [SourceId.Birth1890Agrippina]: {
    text: {
      ru: `Метрическая запись о рождении [Агриппины Авдеевой](${PersonId.Agrippina}), 15 июня 1890 года. Государственный архив Республики Крым, плёнка FamilySearch 007800964, кадр 163.`,
      en: `Birth record of [Agrippina Avdeeva](${PersonId.Agrippina}), 15 June 1890. State Archives of the Republic of Crimea, FamilySearch film 007800964, frame 163.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-53LR-T', label: 'familysearch.org' }],
  },
  [SourceId.Birth1863Lyubov]: {
    text: {
      ru: `Метрическая запись о рождении Любови, дочери [Ивана Авдеева](${OutsiderId.IvanAvdeev}), 6 марта 1863 года. Государственный архив Республики Крым, плёнка FamilySearch 007801254, кадр 379.`,
      en: `Birth record of Lyubov, daughter of [Ivan Avdeev](${OutsiderId.IvanAvdeev}), 6 March 1863. State Archives of the Republic of Crimea, FamilySearch film 007801254, frame 379.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-G3NP-Z', label: 'familysearch.org' }],
  },
  [SourceId.Marriage1871Yakov]: {
    text: {
      ru: `Метрическая запись о браке [Якова Авдеева](${OutsiderId.YakovAvdeev}) и Ирины Соколовской, 7 ноября 1871 года. Государственный архив Республики Крым, плёнка FamilySearch 007801255, кадр 31.`,
      en: `Marriage record of [Yakov Avdeev](${OutsiderId.YakovAvdeev}) and Irina Sokolovskaya, 7 November 1871. State Archives of the Republic of Crimea, FamilySearch film 007801255, frame 31.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-P7PV-N', label: 'familysearch.org' }],
  },
  [SourceId.Birth1878Konstantin]: {
    text: {
      ru: `Метрическая запись о рождении Константина, сына [Ивана Авдеева](${OutsiderId.IvanAvdeev}), 7 августа 1878 года. Государственный архив Республики Крым, плёнка FamilySearch 007800915, кадр 963.`,
      en: `Birth record of Konstantin, son of [Ivan Avdeev](${OutsiderId.IvanAvdeev}), 7 August 1878. State Archives of the Republic of Crimea, FamilySearch film 007800915, frame 963.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-2131', label: 'familysearch.org' }],
  },
  [SourceId.Marriage1878Pyotr]: {
    text: {
      ru: `Метрическая запись о браке [Петра Авдеева](${OutsiderId.PyotrIvanovichAvdeev}) и Елены Черноморцевой, 5 ноября 1878 года. Государственный архив Республики Крым, плёнка FamilySearch 007800916, кадр 198.`,
      en: `Marriage record of [Pyotr Avdeev](${OutsiderId.PyotrIvanovichAvdeev}) and Elena Chernomortseva, 5 November 1878. State Archives of the Republic of Crimea, FamilySearch film 007800916, frame 198.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-LSTN-H', label: 'familysearch.org' }],
  },
  [SourceId.Birth1879Ioann]: {
    text: {
      ru: 'Метрическая запись о рождении Иоанна, сына Петра и Елены Авдеевых, 9 сентября 1879 года. Государственный архив Республики Крым, плёнка FamilySearch 007800900, кадр 123.',
      en: 'Birth record of Ioann, son of Pyotr and Elena Avdeev, 9 September 1879. State Archives of the Republic of Crimea, FamilySearch film 007800900, frame 123.',
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-G4GR-T', label: 'familysearch.org' }],
  },
  [SourceId.Marriage1881Maria]: {
    text: {
      ru: `Метрическая запись о браке [Петра Попова](${OutsiderId.PyotrPopov}) и [Марии Ковалеридзе](${PersonId.MariaPopova}), 26 апреля 1881 года. Государственный архив Республики Крым, плёнка FamilySearch 007800917, кадр 934.`,
      en: `Marriage record of [Pyotr Popov](${OutsiderId.PyotrPopov}) and [Maria Kovaleridze](${PersonId.MariaPopova}), 26 April 1881. State Archives of the Republic of Crimea, FamilySearch film 007800917, frame 934.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-5QG6-3', label: 'familysearch.org' }],
  },
  [SourceId.Birth1881Lyubov]: {
    text: {
      ru: `Метрическая запись о рождении Любови, дочери [Петра](${PersonId.PyotrAvdeev}) и [Анны Авдеевых](${PersonId.AnnaAvdeeva}), 16 сентября 1881 года. Государственный архив Республики Крым, плёнка FamilySearch 007800917, кадр 917.`,
      en: `Birth record of Lyubov, daughter of [Pyotr](${PersonId.PyotrAvdeev}) and [Anna Avdeev](${PersonId.AnnaAvdeeva}), 16 September 1881. State Archives of the Republic of Crimea, FamilySearch film 007800917, frame 917.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-5QG4-R', label: 'familysearch.org' }],
  },
  [SourceId.Birth1888Georgy]: {
    text: {
      ru: 'Метрическая запись о рождении Георгия Ковалеридзе, 27 сентября 1888 года. Государственный архив Республики Крым, плёнка FamilySearch 007800969, кадр 8.',
      en: 'Birth record of Georgy Kovaleridze, 27 September 1888. State Archives of the Republic of Crimea, FamilySearch film 007800969, frame 8.',
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9N-ZSWS-Q', label: 'familysearch.org' }],
  },
  [SourceId.Birth1896Anna]: {
    text: {
      ru: `Метрическая запись о рождении Анны, дочери [Петра](${PersonId.PyotrAvdeev}) и [Анны Авдеевых](${PersonId.AnnaAvdeeva}), 5 июля 1896 года. Государственный архив Республики Крым, плёнка FamilySearch 007801003, кадр 137.`,
      en: `Birth record of Anna, daughter of [Pyotr](${PersonId.PyotrAvdeev}) and [Anna Avdeev](${PersonId.AnnaAvdeeva}), 5 July 1896. State Archives of the Republic of Crimea, FamilySearch film 007801003, frame 137.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-F7SH-5', label: 'familysearch.org' }],
  },
  [SourceId.Deaths1899]: {
    text: {
      ru: `Метрические записи о смерти сыновей [Петра Авдеева](${PersonId.PyotrAvdeev}), февраль 1899 года. Государственный архив Республики Крым, плёнка FamilySearch 007801028, кадр 533.`,
      en: `Death records of the sons of [Pyotr Avdeev](${PersonId.PyotrAvdeev}), February 1899. State Archives of the Republic of Crimea, FamilySearch film 007801028, frame 533.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-F3PF-Z', label: 'familysearch.org' }],
  },
  [SourceId.IndexAvdeev]: {
    text: {
      ru: `Указатель крымских метрик FamilySearch: дети [Петра](${PersonId.PyotrAvdeev}) и [Анны Авдеевых](${PersonId.AnnaAvdeeva}).`,
      en: `FamilySearch index of Crimean parish registers: children of [Pyotr](${PersonId.PyotrAvdeev}) and [Anna Avdeev](${PersonId.AnnaAvdeeva}).`,
    },
    links: [
      {
        href: 'https://www.familysearch.org/en/search/record/results?f.collectionId=3743680&q.surname=%D0%90%D0%B2%D0%B4%D0%B5%D0%B5%D0%B2&q.motherGivenName=%D0%90%D0%BD%D0%BD%D0%B0+%D0%9A%D0%BE%D1%80%D0%BD%D0%B8%D0%BB%D0%B8%D0%B5%D0%B2%D0%B0',
        label: 'familysearch.org',
      },
    ],
  },
  [SourceId.IndexKovaleridze]: {
    text: {
      ru: 'Указатель метрик FamilySearch, фамилии Ковалеридзе и Кавалеридзе.',
      en: 'FamilySearch index of parish registers, surnames Kovaleridze and Kavaleridze.',
    },
    links: [
      {
        href: 'https://www.familysearch.org/en/search/record/results?q.surname=%D0%9A%D0%BE%D0%B2%D0%B0%D0%BB%D0%B5%D1%80%D0%B8%D0%B4%D0%B7%D0%B5',
        label: 'familysearch.org',
      },
    ],
  },
  [SourceId.SculptorKavaleridze]: {
    text: {
      ru: `Википедия: [Иван Кавалеридзе](${OutsiderId.IvanKavaleridze}), скульптор и режиссёр.`,
      en: `Wikipedia (in Ukrainian): [Ivan Kavaleridze](${OutsiderId.IvanKavaleridze}), sculptor and film director.`,
    },
    links: [
      {
        href: 'https://uk.wikipedia.org/wiki/%D0%9A%D0%B0%D0%B2%D0%B0%D0%BB%D0%B5%D1%80%D1%96%D0%B4%D0%B7%D0%B5_%D0%86%D0%B2%D0%B0%D0%BD_%D0%9F%D0%B5%D1%82%D1%80%D0%BE%D0%B2%D0%B8%D1%87',
        label: 'uk.wikipedia.org',
      },
    ],
  },
  [SourceId.Marriage1909]: {
    text: {
      ru: `Метрическая запись о браке [Константина Шентяпина](${PersonId.Konstantin}) и [Агриппины Авдеевой](${PersonId.Agrippina}), 18 января 1909 года. Государственный архив Республики Крым, плёнка FamilySearch 007801126, кадр 154.`,
      en: `Marriage record of [Konstantin Shentyapin](${PersonId.Konstantin}) and [Agrippina Avdeeva](${PersonId.Agrippina}), 18 January 1909. State Archives of the Republic of Crimea, FamilySearch film 007801126, frame 154.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-G9FG-G', label: 'familysearch.org' }],
  },
  [SourceId.Birth1909Ekaterina]: {
    text: {
      ru: `Метрическая запись о рождении [Екатерины Шентябиной](${PersonId.Ekaterina1909}), 29 ноября 1909 года. Государственный архив Республики Крым, плёнка FamilySearch 007801126, кадр 148.`,
      en: `Birth record of [Ekaterina Shentyabina](${PersonId.Ekaterina1909}), 29 November 1909. State Archives of the Republic of Crimea, FamilySearch film 007801126, frame 148.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-G9FR-T', label: 'familysearch.org' }],
  },
  [SourceId.Birth1911Nadezhda]: {
    text: {
      ru: 'Метрическая запись о рождении Надежды Шендяпиной, 4 февраля 1911 года. Государственный архив Республики Крым, плёнка FamilySearch 007801115, кадр 583.',
      en: 'Birth record of Nadezhda Shendyapina, 4 February 1911. State Archives of the Republic of Crimea, FamilySearch film 007801115, frame 583.',
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-PSWL-G', label: 'familysearch.org' }],
  },
  [SourceId.Birth1912Maria]: {
    text: {
      ru: 'Метрическая запись о рождении Марии Шентяпиной, 3 августа 1912 года. Государственный архив Республики Крым, плёнка FamilySearch 007801138, кадр 924.',
      en: 'Birth record of Maria Shentyapina, 3 August 1912. State Archives of the Republic of Crimea, FamilySearch film 007801138, frame 924.',
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-F7M5-X', label: 'familysearch.org' }],
  },
  [SourceId.Birth1913Aleksandr]: {
    text: {
      ru: 'Метрическая запись о рождении Александра Шиндяпина, 12 декабря 1913 года. Государственный архив Республики Крым, плёнка FamilySearch 007801411, кадр 196.',
      en: 'Birth record of Aleksandr Shindyapin, 12 December 1913. State Archives of the Republic of Crimea, FamilySearch film 007801411, frame 196.',
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9F-RHKS-W', label: 'familysearch.org' }],
  },
  [SourceId.Birth1915Nikolay]: {
    text: {
      ru: `Метрическая запись о рождении [Николая Шентябина](${PersonId.Nikolay1915}), 6 декабря 1915 года. Государственный архив Республики Крым, плёнка FamilySearch 007801418, кадр 679.`,
      en: `Birth record of [Nikolay Shentyabin](${PersonId.Nikolay1915}), 6 December 1915. State Archives of the Republic of Crimea, FamilySearch film 007801418, frame 679.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9N-V425', label: 'familysearch.org' }],
  },
  [SourceId.IndexShentyapin]: {
    text: {
      ru: 'Указатель крымских метрик FamilySearch, фамилии Шентябин, Шинтябин, Шентяпин, Шендяпин и Шиндяпин.',
      en: 'FamilySearch index of Crimean parish registers, surnames Shentyabin, Shintyabin, Shentyapin, Shendyapin and Shindyapin.',
    },
    links: [
      {
        href: 'https://www.familysearch.org/en/search/record/results?f.collectionId=3743680&q.surname=%D0%A8%D0%B5%D0%BD%D1%82%D1%8F%D0%BF%D0%B8%D0%BD',
        label: 'familysearch.org',
      },
      {
        href: 'https://www.familysearch.org/en/search/record/results?f.collectionId=3743680&q.surname=%D0%A8%D0%B5%D0%BD%D1%82%D1%8F%D0%B1%D0%B8%D0%BD',
        label: 'familysearch.org',
      },
    ],
  },
  [SourceId.IndexShentyapinMelitopol]: {
    text: {
      ru: 'Указатель запорожских метрик FamilySearch, фамилии Шентяпин, Шентябин, Шинтяпин и Шиндяпин.',
      en: 'FamilySearch index of Zaporizhzhia parish registers, surnames Shentyapin, Shentyabin, Shintyapin and Shindyapin.',
    },
    links: [
      {
        href: 'https://www.familysearch.org/en/search/record/results?f.collectionId=4135959&q.surname=%D0%A8%D0%B5%D0%BD%D1%82%D1%8F%D0%B1%D0%B8%D0%BD',
        label: 'familysearch.org',
      },
    ],
  },
  [SourceId.KonstantinAntonovich]: {
    text: {
      ru: `«Память народа»: [Константин Антонович Шинтябин](${OutsiderId.KonstantinAntonovich}), 1910 года рождения, Джанкойский военкомат.`,
      en: `Memory of the People database: [Konstantin Antonovich Shintyabin](${OutsiderId.KonstantinAntonovich}), born in 1910, Dzhankoi military office.`,
    },
    links: [
      {
        href: 'https://pamyat-naroda.ru/heroes/?adv_search=y&last_name=%D0%A8%D0%B5%D0%BD%D1%82%D1%8F%D0%B1%D0%B8%D0%BD&first_name=%D0%9A%D0%BE%D0%BD%D1%81%D1%82%D0%B0%D0%BD%D1%82%D0%B8%D0%BD&group=all&page=1&grouppersons=1',
        label: 'pamyat-naroda.ru',
      },
    ],
  },
  [SourceId.NobleFamilies]: {
    text: {
      ru: 'Википедия: список дворянских родов Таврической губернии.',
      en: 'Wikipedia (in Russian): list of noble families of Taurida province.',
    },
    links: [
      {
        href: 'https://ru.wikipedia.org/wiki/%D0%A1%D0%BF%D0%B8%D1%81%D0%BE%D0%BA_%D0%B4%D0%B2%D0%BE%D1%80%D1%8F%D0%BD%D1%81%D0%BA%D0%B8%D1%85_%D1%80%D0%BE%D0%B4%D0%BE%D0%B2_%D0%A2%D0%B0%D0%B2%D1%80%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%BE%D0%B9_%D0%B3%D1%83%D0%B1%D0%B5%D1%80%D0%BD%D0%B8%D0%B8',
        label: 'ru.wikipedia.org',
      },
    ],
  },
  [SourceId.ArsenLosses]: {
    text: {
      ru: 'Список потерь по Дубровенскому району: Зарянкин Арсен Ипатович, деревня Бель. ЦАМО.',
      en: 'List of losses for Dubrovno district: Arsen Ipatovich Zaryankin, village of Bel. TsAMO.',
    },
    links: [
      {
        href: 'https://pamyat-naroda.ru/heroes/memorial-chelovek_dopolnitelnoe_donesenie73273791/',
        label: 'pamyat-naroda.ru',
      },
    ],
  },
  [SourceId.BelRadzima]: {
    text: { ru: 'Radzima.net, страница деревни Бель.', en: 'Radzima.net, page of the village of Bel.' },
    links: [{ href: 'https://www.radzima.net/ru/miejsce/bel_1.html', label: 'radzima.net' }],
  },
  [SourceId.AlekseyZhivzhir]: {
    text: {
      ru: `«Память народа»: [Живжир Алексей Ефремович](${OutsiderId.AlekseyZhivzhir}), 1912 года рождения, Гулькевичский район.`,
      en: `Memory of the People database: [Aleksey Efremovich Zhivzhir](${OutsiderId.AlekseyZhivzhir}), born in 1912, Gulkevichi district.`,
    },
    links: [{ href: 'https://pamyat-naroda.ru/heroes/person-hero98799999/', label: 'pamyat-naroda.ru' }],
  },
  [SourceId.Birth1798Pavel]: {
    text: {
      ru: `Рождение Павла, сына Максима Жавжира и Пелагии, Бересняги, 30 мая 1798 года, № 11. Метрическая книга 1798–1824 годов, шифр 155-1-1.`,
      en: `Birth of Pavel, son of Maxim Zhavzhir and Pelagia, Beresnyagi, 30 May 1798, no. 11. Parish register of 1798–1824, reference 155-1-1.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CSS3-BWHN-Y', label: 'familysearch.org' }],
  },
  [SourceId.List1801Zhivzhir]: {
    text: {
      ru: `Исповедная роспись Богуславского уезда за 1801 год, двор Максима Живжира. ЦГИАК Украины, ф. 127, оп. 1015, д. 140, снимки 570 и 571.`,
      en: `Confession list of Boguslav district for 1801, household of Maxim Zhivzhir. Central State Historical Archives of Ukraine in Kyiv, fond 127, opis 1015, delo 140, images 570 and 571.`,
    },
    links: [
      { href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9L-4QFF-K', label: 'familysearch.org' },
      { href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9L-4QFK-N', label: 'familysearch.org' },
    ],
  },
  [SourceId.List1853Zhivzhir]: {
    text: {
      ru: `Исповедная роспись Богуславского уезда за 1853 год, двор Павла Максимова Живжира. ЦГИАК Украины, ф. 127, оп. 1015, д. 464а, снимок 691.`,
      en: `Confession list of Boguslav district for 1853, household of Pavel Maximov Zhivzhir. Central State Historical Archives of Ukraine in Kyiv, fond 127, opis 1015, delo 464a, image 691.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3QHJ-FQZR-NST8', label: 'familysearch.org' }],
  },
  [SourceId.Birth1862Mitrofan]: {
    text: {
      ru: `Рождение Митрофана, сына Игната Павлова Живжира и Харитины Тимофеевой, Бересняги, 4 июня 1862 года. ЦГИАК Украины, ф. 127, оп. 1012, д. 3414, снимок 28.`,
      en: `Birth of Mitrofan, son of Ignat Pavlov Zhivzhir and Kharitina Timofeyeva, Beresnyagi, 4 June 1862. Central State Historical Archives of Ukraine in Kyiv, fond 127, opis 1012, delo 3414, image 28.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:9396-GPCC-G', label: 'familysearch.org' }],
  },
  [SourceId.List1882Zhivzhir]: {
    text: {
      ru: `Исповедная роспись Бересняг за 1882 год, семья Игната Павлова Живжира. ЦГИАК Украины, ф. 127, оп. 1015, д. 1205, снимок 17.`,
      en: `Confession list of Beresnyagi for 1882, family of Ignat Pavlov Zhivzhir. Central State Historical Archives of Ukraine in Kyiv, fond 127, opis 1015, delo 1205, image 17.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-99V4-MGG9', label: 'familysearch.org' }],
  },
  [SourceId.Marriage1882Mitrofan]: {
    text: {
      ru: `Брак Митрофана Игнатьева Живжира и Марии Филипповой Ткаченковой, Бересняги, 24 октября 1882 года. Государственный архив Черкасской области, ф. 931, оп. 1, д. 1629, снимок 34.`,
      en: `Marriage of Mitrofan Ignatyev Zhivzhir and Maria Filippova Tkachenkova, Beresnyagi, 24 October 1882. State Archives of Cherkasy Region, fond 931, opis 1, delo 1629, image 34.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9T-5QW5-V', label: 'familysearch.org' }],
  },
  [SourceId.Birth1889Efrem]: {
    text: {
      ru: `Рождение Ефрема, сына Митрофана Игнатьева и Марии Филипповой, Бересняги, 28 января 1889 года, с пометкой 1911 года. Государственный архив Черкасской области, ф. 931, оп. 1, д. 1555, снимок 154.`,
      en: `Birth of Efrem, son of Mitrofan Ignatyev and Maria Filippova, Beresnyagi, 28 January 1889, with a note of 1911. State Archives of Cherkasy Region, fond 931, opis 1, delo 1555, image 154.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9T-X9MD-1', label: 'familysearch.org' }],
  },
  [SourceId.Death1896Mitrofan]: {
    text: {
      ru: `Смерть Митрофана Игнатьева Живжира, Бересняги, 15 февраля 1896 года. Государственный архив Черкасской области, ф. 931, оп. 1, д. 1814, снимок 157.`,
      en: `Death of Mitrofan Ignatyev Zhivzhir, Beresnyagi, 15 February 1896. State Archives of Cherkasy Region, fond 931, opis 1, delo 1814, image 157.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9L-R378-3', label: 'familysearch.org' }],
  },
  [SourceId.Birth1899Trofim]: {
    text: {
      ru: `Рождение Трофима, незаконнорождённого сына Марии Филипповой Живжир, Бересняги, 19 сентября 1899 года, № 20. Государственный архив Черкасской области, ф. 931, оп. 1, д. 1867, снимок 16.`,
      en: `Birth of Trofim, illegitimate son of Maria Filippova Zhivzhir, Beresnyagi, 19 September 1899, no. 20. State Archives of Cherkasy Region, fond 931, opis 1, delo 1867, image 16.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9G-W9ZW-B', label: 'familysearch.org' }],
  },
  [SourceId.BirthsBeresnyagi1889]: {
    text: {
      ru: `Рождения прихода Бересняг с января 1889 по 13 сентября 1894 года и с февраля 1896 по декабрь 1899 года, прочитаны подряд. Государственный архив Черкасской области, ф. 931, оп. 1, д. 1555, снимки 154–236, д. 1814, снимки 139–150, д. 1839, снимки 4–21, д. 1855, снимки 4–19, и д. 1867, снимки 3–20.`,
      en: `Births in the parish of Beresnyagi from January 1889 to 13 September 1894 and from February 1896 to December 1899, read page by page. State Archives of Cherkasy Region, fond 931, opis 1, delo 1555, images 154–236, delo 1814, images 139–150, delo 1839, images 4–21, delo 1855, images 4–19, and delo 1867, images 3–20.`,
    },
    links: [
      { href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9T-X9MD-1', label: '1889–1894' },
      { href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9L-R3SY-2', label: '1896' },
      { href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9L-1QXP-H', label: '1897' },
      { href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9G-79F8-R', label: '1898' },
      { href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9G-W98D-4', label: '1899' },
    ],
  },
  [SourceId.Marriage1910Maria]: {
    text: {
      ru: `Второй брак Марии Филипповой Живжир с Василием Лаврентьевым Деревянко, Бересняги, 10 ноября 1910 года, № 6. Государственный архив Черкасской области, ф. 931, оп. 1, д. 1959а, снимок 455.`,
      en: `Second marriage of Maria Filippova Zhivzhir, to Vasily Lavrentyev Derevyanko, Beresnyagi, 10 November 1910, no. 6. State Archives of Cherkasy Region, fond 931, opis 1, delo 1959а, image 455.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9G-M8ZT', label: 'familysearch.org' }],
  },
  [SourceId.MarriagesBeresnyagi1907]: {
    text: {
      ru: `Браки прихода Бересняг за 1907–1918 годы, прочитаны подряд. Государственный архив Черкасской области, ф. 931, оп. 1, д. 1959а, 2017, 2033, 2065, 2077, 2093, 2110 и 2131.`,
      en: `Marriages in the parish of Beresnyagi for 1907–1918, read page by page. State Archives of Cherkasy Region, fond 931, opis 1, dela 1959а, 2017, 2033, 2065, 2077, 2093, 2110 and 2131.`,
    },
    links: [
      { href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9G-MCBG', label: '1907' },
      { href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9G-MCN3', label: '1917' },
      { href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9G-MCFY', label: '1918' },
      { href: 'https://www.familysearch.org/en/search/catalog/koha:829124', label: 'catalog' },
    ],
  },
  [SourceId.Birth1916Afanasy]: {
    text: {
      ru: `Рождение Афанасия, сына Тимофея Митрофанова Живжира и Софии Павловой, Бересняги, 24 октября 1916 года, № 12. Государственный архив Черкасской области, ф. 931, оп. 1, д. 2131, плёнка 7807868, снимок 922.`,
      en: `Birth of Afanasy, son of Timofey Mitrofanov Zhivzhir and Sofia Pavlova, Beresnyagi, 24 October 1916, no. 12. State Archives of Cherkasy Region, fond 931, opis 1, delo 2131, film 7807868, image 922.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9G-HS2G-1', label: 'familysearch.org' }],
  },
  [SourceId.Birth1914Fyodor]: {
    text: {
      ru: `Рождение Фёдора, сына Тимофея Митрофанова Живжира из Бересняг и Софии Павловой, Михайловская церковь села Шандра, 2 сентября 1914 года, № 32. Центральный государственный исторический архив Украины в Киеве, ф. 127, оп. 1079, д. 633, плёнка 5682211, снимок 197.`,
      en: `Birth of Fyodor, son of Timofey Mitrofanov Zhivzhir of Beresnyagi and Sofia Pavlova, church of St Michael in the village of Shandra, 2 September 1914, no. 32. Central State Historical Archives of Ukraine in Kyiv, fond 127, opis 1079, delo 633, film 5682211, image 197.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-L937-MXJN', label: 'familysearch.org' }],
  },
  [SourceId.Birth1918Mikhail]: {
    text: {
      ru: `Рождение Михаила, сына Тимофея Митрофанова Живжира и Софии, Бересняги, 21 ноября 1918 года, № 20. Государственный архив Черкасской области, ф. 931, оп. 1, д. 1959а, плёнка 7807845, снимок 586.`,
      en: `Birth of Mikhail, son of Timofey Mitrofanov Zhivzhir and Sofia, Beresnyagi, 21 November 1918, no. 20. State Archives of Cherkasy Region, fond 931, opis 1, delo 1959а, film 7807845, image 586.`,
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9G-MCNQ', label: 'familysearch.org' }],
  },
  [SourceId.MikhailCard1989]: {
    text: {
      ru: `Алфавитная карточка учёта участника войны: Живжир Михаил Тимофеевич, 1918 года рождения. Красносельский военкомат Ленинграда, 15 марта 1989 года. «Память народа».`,
      en: `Index card of a war veteran: Mikhail Timofeevich Zhivzhir, born in 1918. Krasnoselsky enlistment office, Leningrad, 15 March 1989. Memory of the People database.`,
    },
    links: [
      { href: 'https://pamyat-naroda.ru/heroes/rvk-chelovek_voenkomat30311967/', label: 'pamyat-naroda.ru' },
      { href: 'https://blockade.spb.ru/card/?id=10950944&source=main', label: 'blockade.spb.ru' },
    ],
  },
  [SourceId.MikhailAward1985]: {
    text: {
      ru: `Живжир Михаил Тимофеевич, 1918 года рождения, село Бересняги: орден Отечественной войны II степени, № 80 от 6 апреля 1985 года. ЦАМО, юбилейная картотека награждений, шкаф 18, ящик 9.`,
      en: `Mikhail Timofeevich Zhivzhir, born in 1918, village of Beresnyagi: Order of the Patriotic War, 2nd class, no. 80 of 6 April 1985. TsAMO, jubilee award index, cabinet 18, drawer 9.`,
    },
    links: [
      {
        href: 'https://pamyat-naroda.ru/heroes/podvig-chelovek_yubileinaya_kartoteka1511967760/',
        label: 'pamyat-naroda.ru',
      },
    ],
  },
  [SourceId.MikhailGallery]: {
    text: {
      ru: `Галерея «Дорога памяти»: Живжир Михаил Тимофеевич, 21 ноября 1918 – 14 июля 2012, фотография и рассказ о жизни. Прислано в галерею, вероятно, его семьёй.`,
      en: `Road of Memory gallery: Mikhail Timofeevich Zhivzhir, 21 November 1918 – 14 July 2012, a photograph and an account of his life. Probably sent to the gallery by his family.`,
    },
    links: [
      { href: 'https://1418museum.ru/heroes/70236639/', label: '1418museum.ru' },
      { href: 'https://pamyat-naroda.ru/heroes/sm-person_doroga70236639/', label: 'pamyat-naroda.ru' },
    ],
  },
  [SourceId.MikhailVeterans2005]: {
    text: {
      ru: '«Победители», списки ветеранов Санкт-Петербурга на начало 2005 года: Живжир Михаил Тимофеевич, 21 ноября 1918 года рождения.',
      en: 'Pobediteli (“The Victors”), lists of St Petersburg veterans as of early 2005: Mikhail Timofeevich Zhivzhir, born on 21 November 1918.',
    },
    links: [
      {
        href: 'https://www.pobediteli.ru/russia/severo-zapad/st-peterburg/zh/zhech-zhim/index.html',
        label: 'pobediteli.ru',
      },
    ],
  },
  [SourceId.Battalion1942]: {
    text: {
      ru: 'Наградной лист старшего сержанта Григория Яковлевича Захорошко, помощника командира минно-подрывного взвода 2-го отдельного восстановительного железнодорожного батальона 11-й железнодорожной бригады, медаль «За отвагу», 24 ноября 1942 года. «Память народа».',
      en: 'Award sheet of Senior Sergeant Grigory Yakovlevich Zakhoroshko, assistant commander of the demolition platoon of the 2nd Separate Railway Restoration Battalion, 11th Railway Brigade: medal “For Courage”, 24 November 1942. Memory of the People database.',
    },
    links: [
      {
        href: 'https://pamyat-naroda.ru/heroes/podvig-chelovek_nagrazhdenie12065358/',
        label: 'pamyat-naroda.ru',
      },
    ],
  },
  [SourceId.Battalion1943]: {
    text: {
      ru: 'Наградные листы 2-го отдельного восстановительного железнодорожного батальона: ефрейтор П. А. Шкарупа, красноармейцы В. М. Митин и П. Е. Паничев, приказ по 11-й железнодорожной бригаде № 10/н от 28 октября 1943 года, и лейтенант Т. Ф. Бучнев, приказ по 2-й ударной армии от 9 мая 1942 года. «Память народа».',
      en: 'Award sheets of the 2nd Separate Railway Restoration Battalion: Corporal P. A. Shkarupa, Privates V. M. Mitin and P. E. Panichev, order of the 11th Railway Brigade no. 10/n of 28 October 1943, and Lieutenant T. F. Buchnev, order of the 2nd Shock Army of 9 May 1942. Memory of the People database.',
    },
    links: [
      { href: 'https://pamyat-naroda.ru/heroes/podvig-chelovek_nagrazhdenie26695282/', label: 'Шкарупа' },
      { href: 'https://pamyat-naroda.ru/heroes/podvig-chelovek_nagrazhdenie26695284/', label: 'Митин' },
      { href: 'https://pamyat-naroda.ru/heroes/podvig-chelovek_nagrazhdenie26695285/', label: 'Паничев' },
      { href: 'https://pamyat-naroda.ru/heroes/podvig-chelovek_nagrazhdenie10854544/', label: 'Бучнев' },
      { href: 'https://pamyat-naroda.ru/heroes/podvig-chelovek_nagrazhdenie1563227407/', label: 'Дмитриченко, 1944' },
    ],
  },
  [SourceId.BattalionKryukov]: {
    text: {
      ru: 'А. М. Крюков, «Пути и тревоги», глава «У синих вод Дуная». Воспоминания командира 2-го отдельного восстановительного железнодорожного батальона в 1945 году.',
      en: 'A. M. Kryukov, “Puti i trevogi” (Tracks and Alarms), chapter “By the Blue Waters of the Danube”. Memoirs of the commander of the 2nd Separate Railway Restoration Battalion in 1945.',
    },
    links: [{ href: 'http://militera.lib.ru/memo/russian/krukov_am/10.html', label: 'militera.lib.ru' }],
  },
  [SourceId.BirthsBeresnyagi1901]: {
    text: {
      ru: `Рождения прихода Бересняг за 1901–1918 годы, прочитаны подряд. Государственный архив Черкасской области, ф. 931, оп. 1, д. 1898, 1915, 1928, 1938, 1959а и 2131. Артемий, сын Тимофея Живжира, 20 июня 1910 года, д. 1959а, снимок 448. Адриан, его брат, 26 августа 1912 года, там же, снимок 486.`,
      en: `Births in the parish of Beresnyagi for 1901–1918, read page by page. State Archives of Cherkasy Region, fond 931, opis 1, dela 1898, 1915, 1928, 1938, 1959а and 2131. Artemy, son of Timofey Zhivzhir, 20 June 1910, delo 1959а, image 448. Adrian, his brother, 26 August 1912, same delo, image 486.`,
    },
    links: [
      { href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9G-M88B', label: '1910' },
      { href: 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS9G-MCPD', label: '1912' },
      { href: 'https://www.familysearch.org/en/search/catalog/koha:829124', label: 'catalog' },
    ],
  },
  [SourceId.Bogoroditskoe1908]: {
    text: {
      ru: `Богородицкое товарищество 67 домохозяев у селения Новомихайловского, 1908 год, среди фамилий Деревянко и Ткаченко. РГИА, ф. 592, оп. 15, д. 1835, по описи.`,
      en: `Bogoroditskoe partnership of 67 householders near the village of Novomikhailovskoe, 1908, with Derevyanko and Tkachenko among the surnames. Russian State Historical Archive, fond 592, opis 15, delo 1835, from the inventory.`,
    },
    links: [{ href: 'https://inv.velikie.org/doc/did529/', label: 'inv.velikie.org' }],
  },
  [SourceId.IndexZhivzhir]: {
    text: {
      ru: 'Указатель киевских и черкасских метрик FamilySearch, фамилия Живжир: 180 записей. Встречаются и написания Жевжир, Жавжир, Жугир, Живмюр.',
      en: 'FamilySearch index of Kyiv and Cherkasy parish registers, surname Zhivzhir: 180 entries. The spellings Zhevzhir, Zhavzhir, Zhugir and Zhivmyur also occur.',
    },
    links: [
      {
        href: 'https://www.familysearch.org/en/search/record/results?q.surname=%D0%96%D0%B8%D0%B2%D0%B6%D0%B8%D1%80&q.surname.exact=on',
        label: 'familysearch.org',
      },
    ],
  },
  [SourceId.Birth1924Maria]: {
    text: {
      ru: `Повторное свидетельство о рождении [Марии Живжиронко](${PersonId.Maria}), запись № 121 от 8 сентября 1924 года. Выдано Гулькевичским бюро ЗАГС 18 мая, вероятно, 1953 года. Семейный архив.`,
      en: `Duplicate birth certificate of [Maria Zhivzhironko](${PersonId.Maria}), entry no. 121 of 8 September 1924. Issued by the Gulkevichi registry office on 18 May, probably in 1953. Family archive.`,
    },
    links: [],
  },
  [SourceId.Marriage1946Maria]: {
    text: {
      ru: `Свидетельство о браке № 156 от 3 марта 1946 года: [Михаил Лебедев](${PersonId.MikhailLebedev}) и [Мария Живжирова](${PersonId.Maria}). Семейный архив.`,
      en: `Marriage certificate no. 156 of 3 March 1946: [Mikhail Lebedev](${PersonId.MikhailLebedev}) and [Maria Zhivzhirova](${PersonId.Maria}). Family archive.`,
    },
    links: [],
  },
  [SourceId.Passport1980Maria]: {
    text: {
      ru: `Паспорт [Марии Ефремовны Лебедевой](${PersonId.Maria}), выдан в Новом Узене 27 февраля 1980 года. Семейный архив.`,
      en: `Passport of [Maria Efremovna Lebedeva](${PersonId.Maria}), issued in Novy Uzen on 27 February 1980. Family archive.`,
    },
    links: [],
  },
  [SourceId.LowisWikipedia]: {
    text: {
      ru: 'Википедия: Фёдор Фёдорович Левиз, раздел о семье.',
      en: 'Wikipedia (in Russian): Friedrich von Löwis of Menar, section on his family.',
    },
    links: [
      {
        href: 'https://ru.wikipedia.org/wiki/%D0%9B%D0%B5%D0%B2%D0%B8%D0%B7,_%D0%A4%D1%91%D0%B4%D0%BE%D1%80_%D0%A4%D1%91%D0%B4%D0%BE%D1%80%D0%BE%D0%B2%D0%B8%D1%87',
        label: 'ru.wikipedia.org',
      },
    ],
  },
  [SourceId.LowisForum]: {
    text: {
      ru: 'Форум «Всероссийское генеалогическое древо»: немецкие родственники Натальи Гончаровой.',
      en: 'All-Russia Family Tree forum: the German relatives of Natalia Goncharova.',
    },
    links: [{ href: 'https://forum.vgd.ru/39/145651/', label: 'forum.vgd.ru' }],
  },
  [SourceId.Award1944Trofim]: {
    text: {
      ru: 'Живжиренко Трофим Митрофанович, приказ 256-го стрелкового полка № 8/н от 14 февраля 1944 года. ЦАМО, ф. 33, оп. 686044, д. 3893, и учётная карточка награждённого.',
      en: 'Trofim Mitrofanovich Zhivzhirenko, order no. 8/n of the 256th Rifle Regiment, 14 February 1944. TsAMO, fond 33, opis 686044, delo 3893, and his award index card.',
    },
    links: [{ href: 'https://pamyat-naroda.ru/heroes/person-hero74863167/', label: 'pamyat-naroda.ru' }],
  },
  [SourceId.ArsentyLosses1943]: {
    text: {
      ru: `Донесение о потерях 143-й стрелковой дивизии, июль 1943 года, № 64: Зорянкин Арсентий Ипатович. ЦАМО, ф. 58, оп. 18001, д. 919.`,
      en: `Casualty report of the 143rd Rifle Division, July 1943, no. 64: Arsenty Ipatovich Zoryankin. TsAMO, fond 58, opis 18001, delo 919.`,
    },
    links: [
      { href: 'https://pamyat-naroda.ru/heroes/memorial-chelovek_donesenie53406759/', label: 'pamyat-naroda.ru' },
    ],
  },
  [SourceId.LidiaCard1943]: {
    text: {
      ru: `Регистрационная карточка Молотовского военно-пересыльного пункта, 2 сентября 1943 года: Зырянкина Лидия Арсентьевна. ЦАМО, оп. 568112, д. 32.`,
      en: `Registration card of the Molotov military transit point, 2 September 1943: Lidia Arsentyevna Zyryankina. TsAMO, opis 568112, delo 32.`,
    },
    links: [{ href: 'https://pamyat-naroda.ru/heroes/memorial-chelovek_vpp30055583/', label: 'pamyat-naroda.ru' }],
  },
  [SourceId.LidiaAward1985]: {
    text: {
      ru: `Юбилейная картотека: Бареева Лидия Арсентьевна, 1922 года рождения, Дубровенский район, орден Отечественной войны II степени, 6 апреля 1985 года.`,
      en: `Jubilee award index: Lidia Arsentyevna Bareeva, born in 1922, Dubrovno district, Order of the Patriotic War, 2nd class, 6 April 1985.`,
    },
    links: [
      {
        href: 'https://pamyat-naroda.ru/heroes/podvig-chelovek_yubileinaya_kartoteka1510818945/',
        label: 'pamyat-naroda.ru',
      },
    ],
  },
  [SourceId.LidiaGrave]: {
    text: {
      ru: `Латвийская база захоронений Cemety: Лидия Бареева, 23 апреля 1922 — 19 декабря 2016, Болдерайское кладбище, Рига, сектор 26.`,
      en: `Latvian burial database Cemety: Lidija Barejeva, 23 April 1922 – 19 December 2016, Bolderāja cemetery, Riga, sector 26.`,
    },
    links: [{ href: 'https://cemety.lv/public/deceaseds/1915568?type=deceased', label: 'cemety.lv' }],
  },
  [SourceId.BelParish]: {
    text: {
      ru: `Форум ВГД, список селений Холбнянской волости: Бель, Хоминский православный приход, 66 дворов и 483 жителя.`,
      en: `VGD forum, list of the settlements of Kholbnya volost: Bel, Khomino Orthodox parish, 66 households and 483 residents.`,
    },
    links: [{ href: 'https://forum.vgd.ru/post/4409/117803/p3657607.htm', label: 'forum.vgd.ru' }],
  },
  [SourceId.Birth1886Ipaty]: {
    text: {
      ru: `Запись о рождении 1886 года, родители Ипатий Парфенов и Варвара Васильева из Бели. ГАСО, ф. 48, оп. 2, д. 1945, скан 29, по расшифровке Яндекса.`,
      en: `Birth record of 1886, parents Ipaty Parfenov and Varvara Vasilyeva of Bel. State Archives of Smolensk Region, fond 48, opis 2, delo 1945, scan 29, from the Yandex transcription.`,
    },
    links: [
      { href: 'https://yandex.ru/archive/catalog/083f34d0-16e8-4d2c-8301-0781426593fc/29', label: 'yandex.ru/archive' },
    ],
  },
  [SourceId.Birth1891Timofey]: {
    text: {
      ru: `Запись о рождении Тимофея, сына Ипатия Порфирьева и Варвары Васильевой, 1891 год, Хоминская церковь. ГАСО, ф. 48, оп. 3, д. 375, скан 794, по расшифровке Яндекса.`,
      en: `Birth record of Timofey, son of Ipaty Porfiryev and Varvara Vasilyeva, 1891, Khomino church. State Archives of Smolensk Region, fond 48, opis 3, delo 375, scan 794, from the Yandex transcription.`,
    },
    links: [
      {
        href: 'https://yandex.ru/archive/catalog/55fead46-3552-4cf3-89da-eb4b914704aa/794',
        label: 'yandex.ru/archive',
      },
    ],
  },
  [SourceId.Birth1893Prokhor]: {
    text: {
      ru: `Записи о рождении и смерти Прохора, сына Ипатия Порфирьева, 1893 год, Хоминская церковь. ГАСО, ф. 48, оп. 3, д. 377, скан 369, 396, по расшифровке Яндекса.`,
      en: `Birth and death records of Prokhor, son of Ipaty Porfiryev, 1893, Khomino church. State Archives of Smolensk Region, fond 48, opis 3, delo 377, scan 369, 396, from the Yandex transcription.`,
    },
    links: [
      {
        href: 'https://yandex.ru/archive/catalog/0d030989-6f78-4a34-ab52-724bb1b0b1d3/369',
        label: 'yandex.ru/archive',
      },
      {
        href: 'https://yandex.ru/archive/catalog/0d030989-6f78-4a34-ab52-724bb1b0b1d3/396',
        label: 'yandex.ru/archive',
      },
    ],
  },
  [SourceId.Birth1907Evfimy]: {
    text: {
      ru: `Запись о рождении Иоанна, сына Евфимия Ипатова и Агафии Григорьевой из Бели, 1907 год. ГАСО, ф. 48, оп. 4, д. 718, скан 479, по расшифровке Яндекса.`,
      en: `Birth record of Ioann, son of Evfimy Ipatov and Agafia Grigoryeva of Bel, 1907. State Archives of Smolensk Region, fond 48, opis 4, delo 718, scan 479, from the Yandex transcription.`,
    },
    links: [
      {
        href: 'https://yandex.ru/archive/catalog/a2c8041e-d0b3-4b45-933d-62f1138a75ca/479',
        label: 'yandex.ru/archive',
      },
    ],
  },
  [SourceId.Marriage1915Timofey]: {
    text: {
      ru: `Брак Тимофея Ипатова Зырянкина из Бели, июль 1915 года, и запись, где он поручитель. ГАСО, ф. 48, оп. 4, д. 720, скан 407, 405, по расшифровке Яндекса.`,
      en: `Marriage of Timofey Ipatov Zyryankin of Bel, July 1915, and a record naming him as a witness. State Archives of Smolensk Region, fond 48, opis 4, delo 720, scan 407, 405, from the Yandex transcription.`,
    },
    links: [
      {
        href: 'https://yandex.ru/archive/catalog/606c5f15-9a44-4448-89d1-2524404f0d18/407',
        label: 'yandex.ru/archive',
      },
      {
        href: 'https://yandex.ru/archive/catalog/606c5f15-9a44-4448-89d1-2524404f0d18/405',
        label: 'yandex.ru/archive',
      },
    ],
  },
  [SourceId.Birth1891Pyotr]: {
    text: {
      ru: `Запись о рождении Петра, сына Сергея Порфирова и Домникии Герасимовой из Бели, 1891 год, с пометкой 1909 года по прошению Петра Зарянкина. ГАСО, ф. 48, оп. 3, д. 375, скан 797, по расшифровке Яндекса.`,
      en: `Birth record of Pyotr, son of Sergey Porfirov and Domnikia Gerasimova of Bel, 1891, with a note of 1909 at the request of Pyotr Zaryankin. State Archives of Smolensk Region, fond 48, opis 3, delo 375, scan 797, from the Yandex transcription.`,
    },
    links: [
      {
        href: 'https://yandex.ru/archive/catalog/55fead46-3552-4cf3-89da-eb4b914704aa/797',
        label: 'yandex.ru/archive',
      },
    ],
  },
  [SourceId.DubrovnoMemory]: {
    text: {
      ru: `«Памяць. Дубровенскі раён», книга 1, Минск, 1997, стр. 379, список погибших деревни Бель.`,
      en: `“Памяць. Дубровенскі раён” (Memory. Dubrovno District), book 1, Minsk, 1997, p. 379, list of the fallen of the village of Bel.`,
    },
    links: [{ href: 'https://archive.org/details/bel-enc-pamiac', label: 'archive.org' }],
  },
}
