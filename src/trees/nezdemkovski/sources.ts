import type { SourceData } from '../../tree/types'
import { OutsiderId, PersonId, SourceId } from './ids'

// The number shown on the page is the place in this list. «Там же» refers to the entry above it.
export const sources: Record<SourceId, SourceData> = {
  [SourceId.Reg1908Marriage2]: {
    text: {
      ru: 'Метрическая книга Верблюжки, 1908, брак № 2. Госархив Кировоградской области, ф. 147, оп. 1, спр. 33, кадр 43.',
      en: 'Verbliuzhka parish register, 1908, marriage no. 2. State Archives of Kirovohrad Region, fond 147, inv. 1, file 33, frame 43.',
    },
    links: [{ href: 'http://archium.krop.archives.gov.ua/file-viewer/522', label: 'archium.krop.archives.gov.ua' }],
  },
  [SourceId.Reg1908Birth84]: {
    text: { ru: 'То же дело, рождение № 84 (жен.), кадр 38.', en: 'Same file, birth no. 84 (female), frame 38.' },
    links: [{ href: 'http://archium.krop.archives.gov.ua/file-viewer/522', label: 'archium.krop.archives.gov.ua' }],
  },
  [SourceId.Reg1905Marriage42]: {
    text: {
      ru: 'Метрическая книга Верблюжки, 1905, брак № 42. Ф. 147, оп. 1, спр. 30, кадр 56.',
      en: 'Verbliuzhka parish register, 1905, marriage no. 42. Fond 147, inv. 1, file 30, frame 56.',
    },
    links: [{ href: 'http://archium.krop.archives.gov.ua/file-viewer/519', label: 'archium.krop.archives.gov.ua' }],
  },
  [SourceId.Reg1912Birth21]: {
    text: { ru: '1912, рождение № 21 (муж.). Спр. 36, кадр 12.', en: '1912, birth no. 21 (male). File 36, frame 12.' },
    links: [{ href: 'http://archium.krop.archives.gov.ua/file-viewer/525', label: 'archium.krop.archives.gov.ua' }],
  },
  [SourceId.Reg1913Birth53]: {
    text: {
      ru: '1913, рождение № 53 (жен.). Спр. 37, кадр 21.',
      en: '1913, birth no. 53 (female). File 37, frame 21.',
    },
    links: [{ href: 'http://archium.krop.archives.gov.ua/file-viewer/526', label: 'archium.krop.archives.gov.ua' }],
  },
  [SourceId.Reg1918Birth67]: {
    text: {
      ru: '1918, рождение № 67 (жен.). Спр. 40, кадр 85.',
      en: '1918, birth no. 67 (female). File 40, frame 85.',
    },
    links: [{ href: 'http://archium.krop.archives.gov.ua/file-viewer/529', label: 'archium.krop.archives.gov.ua' }],
  },
  [SourceId.Gravestones]: {
    text: {
      ru: `Таблички на памятниках [Клавдии Павловны](${PersonId.Klavdia}), [Василия Яковлевича](${PersonId.Vasily}) и [Владимира Яковлевича](${PersonId.Vladimir}), семейные фото 3 августа 2011 года.`,
      en: `Plaques on the gravestones of [Klavdia Pavlovna](${PersonId.Klavdia}), [Vasily Yakovlevich](${PersonId.Vasily}) and [Vladimir Yakovlevich](${PersonId.Vladimir}), family photographs of 3 August 2011.`,
    },
    links: [],
  },
  [SourceId.FamilyTree]: {
    text: {
      ru: `Семейное древо, которое ведёт [Юрий Нездемковски](${PersonId.Yuri}), по состоянию на декабрь 2026 года.`,
      en: `The family tree kept by [Yuri Nezdemkovski](${PersonId.Yuri}), as of December 2026.`,
    },
    links: [],
  },
  [SourceId.NatalyaAccount]: {
    text: {
      ru: `Рассказы [Натальи Яковлевой](${PersonId.NatalyaYakovleva}), 2026 год.`,
      en: `[Natalya Yakovleva](${PersonId.NatalyaYakovleva})’s account, 2026.`,
    },
    links: [],
  },
  [SourceId.Reg1891Birth3]: {
    text: { ru: '1891, рождение № 3 (муж.). Спр. 18, кадр 5.', en: '1891, birth no. 3 (male). File 18, frame 5.' },
    links: [{ href: 'http://archium.krop.archives.gov.ua/file-viewer/507', label: 'archium.krop.archives.gov.ua' }],
  },
  [SourceId.Reg1895Birth53]: {
    text: {
      ru: '1895, рождение № 53 (жен.). Спр. 21, кадр 27.',
      en: '1895, birth no. 53 (female). File 21, frame 27.',
    },
    links: [{ href: 'http://archium.krop.archives.gov.ua/file-viewer/510', label: 'archium.krop.archives.gov.ua' }],
  },
  [SourceId.VasilyPavlovichOfficerCard]: {
    text: {
      ru: `Скрыница [Василий Павлович](${PersonId.VasilyPavlovich}), офицерская карточка.`,
      en: `[Vasily Pavlovich Skrynytsia](${PersonId.VasilyPavlovich}), officer’s card.`,
    },
    links: [{ href: 'https://poisk.re/person/officers/8159221', label: 'poisk.re' }],
  },
  [SourceId.VasilyPavlovichImmortalRegiment]: {
    text: {
      ru: `[Скриница Василий Павлович](${PersonId.VasilyPavlovich}), «Бессмертный полк».`,
      en: `[Vasily Pavlovich Skrynytsia](${PersonId.VasilyPavlovich}), the Immortal Regiment website.`,
    },
    links: [{ href: 'https://www.moypolk.ru/soldier/skrinica-vasiliy-pavlovich-1', label: 'moypolk.ru' }],
  },
  [SourceId.KonstantinRoadOfMemory]: {
    text: {
      ru: `[Скриница Константин Павлович](${PersonId.Konstantin}), «Дорога памяти».`,
      en: `[Konstantin Pavlovich Skrynytsia](${PersonId.Konstantin}), the Road of Memory database.`,
    },
    links: [{ href: 'https://1418museum.ru/heroes/71146656/', label: '1418museum.ru' }],
  },
  [SourceId.YakovHospital1915]: {
    text: {
      ru: `Нездымковский [Яков Андреевич](${PersonId.Yakov}), госпитальная карточка 4 октября 1915 года. РГВИА, картотека бюро учёта потерь, ящик 2416-Н.`,
      en: `[Yakov Andreevich](${PersonId.Yakov}) “Нездымковский” (Nezdymkovski), hospital card of 4 October 1915. Russian State Military Historical Archive (RGVIA), card index of the casualty records bureau, box 2416-N.`,
    },
    links: [{ href: 'https://gwar.mil.ru/heroes/chelovek_gospital22006167/', label: 'gwar.mil.ru' }],
  },
  [SourceId.SerookiWw1Cards]: {
    text: {
      ru: 'Сероокие Озерской волости: Дмитрий Андреевич, Иван Нестерович, Фёдор Тимофеевич, карточки Первой мировой.',
      en: 'Men named Serooki from Ozera volost (rural district): Dmitry Andreevich, Ivan Nesterovich and Fyodor Timofeevich, First World War cards.',
    },
    links: [{ href: 'https://gwar.mil.ru/', label: 'gwar.mil.ru' }],
  },
  [SourceId.ParfenyChildren]: {
    text: {
      ru: `Дети [Парфения Скриницы](${OutsiderId.ParfenySkrynytsia}): 1889, спр. 16, кадр 25, и 1894, спр. 20, кадр 34.`,
      en: `Children of [Parfeny Skrynytsia](${OutsiderId.ParfenySkrynytsia}): 1889, file 16, frame 25, and 1894, file 20, frame 34.`,
    },
    links: [{ href: 'http://archium.krop.archives.gov.ua/file-viewer/505', label: 'archium.krop.archives.gov.ua' }],
  },
  [SourceId.VasilyJubilee1985]: {
    text: {
      ru: `[Нездемковский Василий Яковлевич](${PersonId.Vasily}), юбилейная картотека, орден Отечественной войны II степени, 6 апреля 1985 года.`,
      en: `[Vasily Yakovlevich Nezdemkovskiy](${PersonId.Vasily}), jubilee award card index, Order of the Patriotic War, 2nd Class, 6 April 1985.`,
    },
    links: [{ href: 'https://poisk.re/awards/anniversaries/1512806958', label: 'poisk.re' }],
  },
  [SourceId.Reg1906Death48]: {
    text: { ru: '1906, смерть № 48 (жен.). Спр. 31, кадр 98.', en: '1906, death no. 48 (female). File 31, frame 98.' },
    links: [{ href: 'http://archium.krop.archives.gov.ua/file-viewer/520', label: 'archium.krop.archives.gov.ua' }],
  },
  [SourceId.Reg1910Death33]: {
    text: { ru: '1910, смерть № 33 (муж.). Спр. 35, кадр 85.', en: '1910, death no. 33 (male). File 35, frame 85.' },
    links: [{ href: 'http://archium.krop.archives.gov.ua/file-viewer/524', label: 'archium.krop.archives.gov.ua' }],
  },
  [SourceId.RodionWitness]: {
    text: {
      ru: 'Поручители на браках: 1889 № 26 (спр. 16, кадр 52), 1893 № 14 и № 18 (спр. 19, кадры 140–141), 1894 № 19 (спр. 20, кадр 50), 1895 № 29 (спр. 21, кадр 55).',
      en: 'Marriage witnesses: 1889 no. 26 (file 16, frame 52), 1893 no. 14 and no. 18 (file 19, frames 140–141), 1894 no. 19 (file 20, frame 50), 1895 no. 29 (file 21, frame 55).',
    },
    links: [{ href: 'http://archium.krop.archives.gov.ua/file-viewer/508', label: 'archium.krop.archives.gov.ua' }],
  },
  [SourceId.Reg1842Birth22]: {
    text: {
      ru: '1842, рождение № 22 (муж.). Спр. 12, кадр 117.',
      en: '1842, birth no. 22 (male). File 12, frame 117.',
    },
    links: [{ href: 'http://archium.krop.archives.gov.ua/file-viewer/501', label: 'archium.krop.archives.gov.ua' }],
  },
  [SourceId.Reg1836Birth3]: {
    text: {
      ru: '1836, рождение № 3 (жен.). Спр. 10, кадр 105.',
      en: '1836, birth no. 3 (female). File 10, frame 105.',
    },
    links: [{ href: 'http://archium.krop.archives.gov.ua/file-viewer/499', label: 'archium.krop.archives.gov.ua' }],
  },
  [SourceId.Reg1889DeathSofia]: {
    text: {
      ru: `1889, смерть Софии, дочери [Родиона](${PersonId.Rodion}). Спр. 16, кадр 76.`,
      en: `1889, death of Sofia, daughter of [Rodion](${PersonId.Rodion}). File 16, frame 76.`,
    },
    links: [{ href: 'http://archium.krop.archives.gov.ua/file-viewer/505', label: 'archium.krop.archives.gov.ua' }],
  },
  [SourceId.Reg1890Birth37]: {
    text: {
      ru: `1890, рождение № 37 (жен.), крёстная [Иулиания Кирилловна](${PersonId.Iuliania}). Спр. 17, кадр 114.`,
      en: `1890, birth no. 37 (female), godmother [Iuliania Kirillovna](${PersonId.Iuliania}). File 17, frame 114.`,
    },
    links: [{ href: 'http://archium.krop.archives.gov.ua/file-viewer/506', label: 'archium.krop.archives.gov.ua' }],
  },
  [SourceId.Reg1898Birth39]: {
    text: { ru: '1898, рождение № 39 (муж.). Спр. 24, кадр 23.', en: '1898, birth no. 39 (male). File 24, frame 23.' },
    links: [{ href: 'http://archium.krop.archives.gov.ua/file-viewer/513', label: 'archium.krop.archives.gov.ua' }],
  },
  [SourceId.Reg1821Marriage11]: {
    text: {
      ru: '1821, брак № 11, Успенская церковь. Спр. 3, кадр 171.',
      en: '1821, marriage no. 11, Church of the Dormition. File 3, frame 171.',
    },
    links: [{ href: 'http://archium.krop.archives.gov.ua/file-viewer/492', label: 'archium.krop.archives.gov.ua' }],
  },
  [SourceId.Reg1826Marriage10]: {
    text: {
      ru: `1826, брак № 10, и рождения детей [Феодосии](${PersonId.Feodosia}) 1832 и 1833 годов. Спр. 10, кадры 7, 59 и 84.`,
      en: `1826, marriage no. 10, and the births of [Feodosia](${PersonId.Feodosia})’s children in 1832 and 1833. File 10, frames 7, 59 and 84.`,
    },
    links: [{ href: 'http://archium.krop.archives.gov.ua/file-viewer/499', label: 'archium.krop.archives.gov.ua' }],
  },
  [SourceId.IvanChildren]: {
    text: {
      ru: `Дети [Ивана](${PersonId.Ivan}) и [Пелагеи](${PersonId.Pelageya}): Анна 1829 и 1831, Любовь 1833. Спр. 10, кадры 27, 147 и 82.`,
      en: `Children of [Ivan](${PersonId.Ivan}) and [Pelageya](${PersonId.Pelageya}): Anna 1829 and 1831, Lyubov 1833. File 10, frames 27, 147 and 82.`,
    },
    links: [{ href: 'http://archium.krop.archives.gov.ua/file-viewer/499', label: 'archium.krop.archives.gov.ua' }],
  },
  [SourceId.PilipasGodparents]: {
    text: {
      ru: `1834 и 1835, крёстные Феодосия Матвеевна и [Матвей Андреевич Пилипас](${PersonId.Matvey}). Спр. 4, кадры 98 и 104.`,
      en: `1834 and 1835, godparents Feodosia Matveevna and [Matvey Andreevich Pilipas](${PersonId.Matvey}). File 4, frames 98 and 104.`,
    },
    links: [{ href: 'http://archium.krop.archives.gov.ua/file-viewer/493', label: 'archium.krop.archives.gov.ua' }],
  },
  [SourceId.Reg1794Marriage18]: {
    text: {
      ru: '1794, брак № 18, Успенская церковь. Спр. 1, кадр 60.',
      en: '1794, marriage no. 18, Church of the Dormition. File 1, frame 60.',
    },
    links: [{ href: 'http://archium.krop.archives.gov.ua/file-viewer/490', label: 'archium.krop.archives.gov.ua' }],
  },
  [SourceId.Reg1808Godfather]: {
    text: {
      ru: `1808, крёстный [Гаврило](${PersonId.Gavrilo}), два экземпляра записи. Спр. 2, кадры 88 и 103.`,
      en: `1808, godfather [Gavrilo](${PersonId.Gavrilo}), two copies of the record. File 2, frames 88 and 103.`,
    },
    links: [{ href: 'http://archium.krop.archives.gov.ua/file-viewer/491', label: 'archium.krop.archives.gov.ua' }],
  },
  [SourceId.IlyaFamily]: {
    text: {
      ru: 'Семья Ильи Скрипниченко: 1785–1792, спр. 1, кадры 49, 26 и 36; 1807, спр. 2, кадр 60.',
      en: 'Family of Ilya Skrypnychenko: 1785–1792, file 1, frames 49, 26 and 36; 1807, file 2, frame 60.',
    },
    links: [{ href: 'http://archium.krop.archives.gov.ua/file-viewer/490', label: 'archium.krop.archives.gov.ua' }],
  },
  [SourceId.OdesaRegisterList]: {
    text: {
      ru: 'Перечень метрических книг Верблюжки в Одесском архиве, ф. 37.',
      en: 'List of Verbliuzhka parish registers in the Odesa archive, fond 37.',
    },
    links: [{ href: 'https://rodovoyegnezdo.narod.ru/Kherson/Alexandria_Uezd.html', label: 'rodovoyegnezdo.narod.ru' }],
  },
  [SourceId.OdesaFond37]: {
    text: {
      ru: 'Госархив Одесской области, ф. 37, оп. 3: список дел и номера плёнок.',
      en: 'State Archives of Odesa Region, fond 37, inv. 3: list of files and film numbers.',
    },
    links: [
      {
        href: 'https://uk.wikisource.org/wiki/%D0%90%D1%80%D1%85%D1%96%D0%B2:%D0%94%D0%90%D0%9E%D0%9E/37/3',
        label: 'uk.wikisource.org',
      },
    ],
  },
  [SourceId.Reg1802Baptism29]: {
    text: {
      ru: '1802, крещение № 29, Успенская церковь. Госархив Одесской области, ф. 37, оп. 3, спр. 85, л. 383 об. Плёнка 005683510, кадр 410.',
      en: '1802, baptism no. 29, Church of the Dormition. State Archives of Odesa Region, fond 37, inv. 3, file 85, fol. 383 verso. Film 005683510, frame 410.',
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-9937-WSP1', label: 'familysearch.org' }],
  },
  [SourceId.Reg1799Baptism52]: {
    text: {
      ru: '1799, крещение № 52. Там же, спр. 70, л. 354 об. Плёнка 005683366, кадр 358. Крещение Евдокии, 1796, № 12: спр. 59, л. 286 об., плёнка 005683338, кадр 298.',
      en: '1799, baptism no. 52. Ibid., file 70, fol. 354 verso. Film 005683366, frame 358. Baptism of Evdokia, 1796, no. 12: file 59, fol. 286 verso, film 005683338, frame 298.',
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3QS7-8937-3X57', label: 'familysearch.org' }],
  },
  [SourceId.Reg1864Death12]: {
    text: {
      ru: '1864, смерть № 12 (жен.), Николаевская церковь. Госархив Одесской области, ф. 37, оп. 3, спр. 1478, л. 61 об. Плёнка 112246571, кадр 47.',
      en: '1864, death no. 12 (female), Church of St Nicholas. State Archives of Odesa Region, fond 37, inv. 3, file 1478, fol. 61 verso. Film 112246571, frame 47.',
    },
    links: [{ href: 'https://www.familysearch.org/ark:/61903/3:1:3QHV-YQLQ-17ZC', label: 'familysearch.org' }],
  },
  [SourceId.Reg1851Marriage]: {
    text: {
      ru: '1851, брак 4 ноября. Госархив Кировоградской области, ф. 147, оп. 1, спр. 14, кадр 60.',
      en: '1851, marriage of 4 November. State Archives of Kirovohrad Region, fond 147, inv. 1, file 14, frame 60.',
    },
    links: [{ href: 'http://archium.krop.archives.gov.ua/file-viewer/503', label: 'archium.krop.archives.gov.ua' }],
  },
  [SourceId.Reg1864Marriage22]: {
    text: {
      ru: `1864, брак № 22, поручитель [Дионисий Скрыница](${PersonId.Dionisiy}), спр. 1478, л. 52, кадр 38. Рождения № 45 и 46, крёстная [Александра Никифоровна](${OutsiderId.AleksandraKucher}), л. 19 об., кадр 19.`,
      en: `1864, marriage no. 22, marriage witness [Dionisy Skrynytsia](${PersonId.Dionisiy}), file 1478, fol. 52, frame 38. Births no. 45 and 46, godmother [Aleksandra Nikiforovna](${OutsiderId.AleksandraKucher}), fol. 19 verso, frame 19.`,
    },
    links: [
      { href: 'https://www.familysearch.org/ark:/61903/3:1:3QHJ-TQLQ-17D2', label: 'familysearch.org' },
      { href: 'https://www.familysearch.org/ark:/61903/3:1:3QHN-5QLQ-17D6', label: 'familysearch.org' },
    ],
  },
  [SourceId.Repatriated1945]: {
    text: {
      ru: 'Именной список репатриированных военнослужащих 235-го запасного стрелкового полка, 1945, № 93. ЦАМО, ф. 58, оп. 18003, д. 1480.',
      en: 'Nominal roll of repatriated servicemen of the 235th Reserve Rifle Regiment, 1945, no. 93. Central Archives of the Russian Ministry of Defence (TsAMO), fond 58, inv. 18003, file 1480.',
    },
    links: [
      {
        href: 'https://pamyat-naroda.ru/heroes/memorial-chelovek_dopolnitelnoe_donesenie76350484/',
        label: 'pamyat-naroda.ru',
      },
    ],
  },
  [SourceId.SoloshyneParish]: {
    text: {
      ru: 'Солошине: приход и история села, статья Википедии.',
      en: 'Soloshyne: the parish and the history of the village, Wikipedia article.',
    },
    links: [
      {
        href: 'https://uk.wikipedia.org/wiki/%D0%A1%D0%BE%D0%BB%D0%BE%D1%88%D0%B8%D0%BD%D0%B5',
        label: 'uk.wikipedia.org',
      },
    ],
  },
  [SourceId.ReserveList1945]: {
    text: {
      ru: 'Именной список выбывших из 235-го запасного стрелкового полка в 49-ю дивизию, 2 мая 1945 года, № 7. ЦАМО, ф. 8528, оп. 251265, д. 9.',
      en: 'Nominal roll of men sent from the 235th Reserve Rifle Regiment to the 49th Division, 2 May 1945, no. 7. Central Archives of the Russian Ministry of Defence (TsAMO), fond 8528, inv. 251265, file 9.',
    },
    links: [
      {
        href: 'https://pamyat-naroda.ru/heroes/memorial-chelovek_vpp2001819794/',
        label: 'pamyat-naroda.ru',
      },
    ],
  },
  [SourceId.ViktorNezdiykovskiRecords]: {
    text: {
      ru: `[Нездийковский Виктор Яковлевич](${OutsiderId.ViktorNezdiykovski}): письмо отдела кадров войск связи от октября 1950 года, ЦАМО, ф. 33, оп. 594262, д. 92, и карточка награждения 1985 года.`,
      en: `[Viktor Yakovlevich Nezdiykovski](${OutsiderId.ViktorNezdiykovski}): a letter from the Signal Troops personnel department, October 1950, Central Archives of the Russian Ministry of Defence (TsAMO), fond 33, inv. 594262, file 92, and the award card of 1985.`,
    },
    links: [{ href: 'https://pamyat-naroda.ru/heroes/person-hero93442938/', label: 'pamyat-naroda.ru' }],
  },
  [SourceId.Medal1945]: {
    text: {
      ru: `Нездамковский [Василий Яковлевич](${PersonId.Vasily}), медаль «За победу над Германией», 619-й полк 203-й дивизии.`,
      en: `[Vasily Yakovlevich](${PersonId.Vasily}) “Нездамковский” (Nezdamkovski), Medal “For the Victory over Germany”, 619th Regiment, 203rd Division.`,
    },
    links: [
      { href: 'https://pamyat-naroda.ru/heroes/podvig-chelovek_nagrazhdenie1535052742/', label: 'pamyat-naroda.ru' },
    ],
  },
  [SourceId.PoltavaSovietFonds]: {
    text: {
      ru: 'Госархив Полтавской области, перечень советских фондов 5001–6000.',
      en: 'State Archives of Poltava Region, list of Soviet-era fonds 5001–6000.',
    },
    links: [
      {
        href: 'https://uk.wikisource.org/wiki/%D0%90%D1%80%D1%85%D1%96%D0%B2:%D0%94%D0%90%D0%9F%D0%9E/%D0%A0/5001%E2%80%936000',
        label: 'uk.wikisource.org',
      },
    ],
  },
  [SourceId.GrigoryLosses]: {
    text: {
      ru: `[Сероокий Григорий Васильевич](${PersonId.Grigory}), уточнение потерь по Кривому Рогу, № 75. ЦАМО, ф. 58, оп. 977520, д. 677.`,
      en: `[Grigory Vasilievich Serooki](${PersonId.Grigory}), revised casualty records for Kryvyi Rih, no. 75. TsAMO, fond 58, inv. 977520, file 677.`,
    },
    links: [
      {
        href: 'https://pamyat-naroda.ru/heroes/memorial-chelovek_dopolnitelnoe_donesenie64252401/',
        label: 'pamyat-naroda.ru',
      },
    ],
  },
  [SourceId.Leonid1942]: {
    text: {
      ru: `[Сероокий Леонид Васильевич](${OutsiderId.LeonidSerooki}), 1899 года рождения, список 44-го запасного стрелкового полка, 1942, № 55. ЦАМО.`,
      en: `[Leonid Vasilievich Serooki](${OutsiderId.LeonidSerooki}), born in 1899, list of the 44th Reserve Rifle Regiment, 1942, no. 55. TsAMO.`,
    },
    links: [{ href: 'https://pamyat-naroda.ru/heroes/memorial-chelovek_vpp1990492571/', label: 'pamyat-naroda.ru' }],
  },
  [SourceId.DamageSoloshyne]: {
    text: {
      ru: 'Акты об ущербе жителям Солошинского сельсовета, 1944. Госархив Полтавской области, Р-3388, оп. 1, д. 581.',
      en: 'War damage reports for residents of the Soloshyne village council, 1944. State Archives of Poltava Region, R-3388, inv. 1, file 581.',
    },
    links: [
      {
        href: 'https://e-resource.poltava.archives.gov.ua/file-viewer/3063',
        label: 'e-resource.poltava.archives.gov.ua',
      },
    ],
  },
  [SourceId.DamageBryhadyrivka]: {
    text: {
      ru: 'Акты об ущербе жителям Григоро-Бригадировского сельсовета, 1944. Там же, д. 564.',
      en: 'War damage reports for residents of the Hryhoro-Bryhadyrivka village council, 1944. Ibid., file 564.',
    },
    links: [
      {
        href: 'https://e-resource.poltava.archives.gov.ua/file-viewer/3047',
        label: 'e-resource.poltava.archives.gov.ua',
      },
    ],
  },
  [SourceId.DamageOzera]: {
    text: {
      ru: 'Акты об ущербе жителям Озерского сельсовета, 1944. Там же, д. 576.',
      en: 'War damage reports for residents of the Ozera village council, 1944. Ibid., file 576.',
    },
    links: [
      {
        href: 'https://e-resource.poltava.archives.gov.ua/file-viewer/3058',
        label: 'e-resource.poltava.archives.gov.ua',
      },
    ],
  },
  [SourceId.DamageKyshenky]: {
    text: {
      ru: 'Акты об ущербе жителям остальных сельсоветов Кишеньковского района, 1944. Там же, д. 563–583. Двор Сироокой в Просяниковке: д. 579, л. 170.',
      en: 'War damage reports for residents of the other village councils of Kyshenky district, 1944. Ibid., files 563–583. The Sirooka household in Prosianykivka: file 579, fol. 170.',
    },
    links: [
      {
        href: 'https://e-resource.poltava.archives.gov.ua/file-viewer/3061',
        label: 'e-resource.poltava.archives.gov.ua',
      },
    ],
  },
  [SourceId.SoloshyneCouncil1923]: {
    text: {
      ru: 'Выборы в Солошинский сельсовет и список лишённых прав, октябрь 1923. Госархив Полтавской области, Р-2038, оп. 1, д. 76, л. 20–23.',
      en: 'Elections to the Soloshyne village council and list of people deprived of voting rights, October 1923. State Archives of Poltava Region, R-2038, inv. 1, file 76, fol. 20–23.',
    },
    links: [
      {
        href: 'https://e-resource.poltava.archives.gov.ua/file-viewer/10339',
        label: 'e-resource.poltava.archives.gov.ua',
      },
    ],
  },
  [SourceId.ElectionBoard1927]: {
    text: {
      ru: 'Протокол Кишеньковского райизбиркома, февраль 1927: отказ Василию Ст., бывшему торговцу. Там же, д. 368, л. 52.',
      en: 'Minutes of the Kyshenky district electoral commission, February 1927: refusal issued to Vasily St., a former trader. Ibid., file 368, fol. 52.',
    },
    links: [
      {
        href: 'https://e-resource.poltava.archives.gov.ua/file-viewer/10634',
        label: 'e-resource.poltava.archives.gov.ua',
      },
    ],
  },
  [SourceId.Rights1927]: {
    text: {
      ru: `Переписка о правах [Василия Степановича](${PersonId.VasilyStepanovich}) и его жены, 1927. Р-2038, оп. 4, д. 25, л. 1224–1225.`,
      en: `Correspondence on the voting rights of [Vasily Stepanovich](${PersonId.VasilyStepanovich}) and his wife, 1927. R-2038, inv. 4, file 25, fol. 1224–1225.`,
    },
    links: [
      {
        href: 'https://e-resource.poltava.archives.gov.ua/file-viewer/11821',
        label: 'e-resource.poltava.archives.gov.ua',
      },
    ],
  },
  [SourceId.Rights1929]: {
    text: {
      ru: 'Письмо о возвращении прав Г. В. и В. С. Сирооким, 26 августа 1929. Р-2038, оп. 1, д. 699, л. 76.',
      en: 'Letter on the restoration of voting rights to G. V. and V. S. Sirooki, 26 August 1929. R-2038, inv. 1, file 699, fol. 76.',
    },
    links: [
      {
        href: 'https://e-resource.poltava.archives.gov.ua/file-viewer/10965',
        label: 'e-resource.poltava.archives.gov.ua',
      },
    ],
  },
  [SourceId.Rights1930]: {
    text: {
      ru: `Протоколы о [Василии Степановиче](${PersonId.VasilyStepanovich}) и Грицьке Васильевиче Сирооких, май–сентябрь 1930. Р-2038, оп. 4, д. 50, л. 43, 133–146.`,
      en: `Minutes concerning [Vasily Stepanovich](${PersonId.VasilyStepanovich}) and Hrytsko Vasilievich Sirooki, May–September 1930. R-2038, inv. 4, file 50, fol. 43, 133–146.`,
    },
    links: [
      {
        href: 'https://e-resource.poltava.archives.gov.ua/file-viewer/11846',
        label: 'e-resource.poltava.archives.gov.ua',
      },
    ],
  },
  [SourceId.Disenfranchised1924]: {
    text: {
      ru: 'Списки лишённых прав Солошинского и Озёрского сельсоветов, 1924–1925. Р-2038, оп. 1, д. 135.',
      en: 'Lists of people deprived of voting rights, Soloshyne and Ozera village councils, 1924–1925. R-2038, inv. 1, file 135.',
    },
    links: [
      {
        href: 'https://e-resource.poltava.archives.gov.ua/file-viewer/10399',
        label: 'e-resource.poltava.archives.gov.ua',
      },
    ],
  },
  [SourceId.SoloshyneResettlement]: {
    text: {
      ru: 'Солошино: переселение из зоны затопления в начале 1960-х к хутору Исаевка (Пыдановка), хутор в приходе Солошина. Украинская Википедия, статья «Солошине».',
      en: 'Soloshyne: resettlement from the flood zone in the early 1960s to the hamlet of Isaivka (Pydanivka), the hamlet in the parish of Soloshyne. Ukrainian Wikipedia, article “Солошине” (Soloshyne).',
    },
    links: [
      {
        href: 'https://uk.wikipedia.org/wiki/%D0%A1%D0%BE%D0%BB%D0%BE%D1%88%D0%B8%D0%BD%D0%B5',
        label: 'uk.wikipedia.org',
      },
    ],
  },
  [SourceId.NikolaiDeath1982]: {
    text: {
      ru: `Свидетельство о смерти [Николая Александровича Яковлева](${PersonId.Nikolai}), Алма-Ата, 1982 год. Семейный архив.`,
      en: `Death certificate of [Nikolai Aleksandrovich Yakovlev](${PersonId.Nikolai}), Alma-Ata (now Almaty), 1982. Family archive.`,
    },
    links: [],
  },
  [SourceId.AleksandrBirth1958]: {
    text: {
      ru: `Свидетельство о рождении [Александра Яковлева](${PersonId.Aleksandr}), Алма-Ата, 1958 год, повторное, выдано в 1966 году. Семейный архив.`,
      en: `Birth certificate of [Aleksandr Yakovlev](${PersonId.Aleksandr}), Alma-Ata (now Almaty), 1958, a duplicate issued in 1966. Family archive.`,
    },
    links: [],
  },
  [SourceId.OmskApplication2017]: {
    text: {
      ru: `Заявление о справке о рождении [Николая Александровича Яковлева](${PersonId.Nikolai}) в Исторический архив Омской области, 4 мая 2017 года. Семейный архив.`,
      en: `Application to the Historical Archive of Omsk Region for a certificate of the birth of [Nikolai Aleksandrovich Yakovlev](${PersonId.Nikolai}), 4 May 2017. Family archive.`,
    },
    links: [],
  },
  [SourceId.Rakitinka]: {
    text: {
      ru: 'Ракитинка Пушкинского сельского поселения: основана в 1922 году, в 1928 году 27 хозяйств. Русская Википедия.',
      en: 'Rakitinka in the Pushkino rural settlement: founded in 1922, 27 households in 1928. Russian Wikipedia.',
    },
    links: [
      {
        href: 'https://ru.wikipedia.org/wiki/%D0%A0%D0%B0%D0%BA%D0%B8%D1%82%D0%B8%D0%BD%D0%BA%D0%B0_(%D0%9F%D1%83%D1%88%D0%BA%D0%B8%D0%BD%D1%81%D0%BA%D0%BE%D0%B5_%D1%81%D0%B5%D0%BB%D1%8C%D1%81%D0%BA%D0%BE%D0%B5_%D0%BF%D0%BE%D1%81%D0%B5%D0%BB%D0%B5%D0%BD%D0%B8%D0%B5)',
        label: 'ru.wikipedia.org',
      },
    ],
  },
}
