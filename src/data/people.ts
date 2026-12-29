import { Sex, type Union } from 'family-engine'
import { localize } from '../i18n'
import { Family, PersonId, SourceId } from './ids'
import type { Person, PersonData } from './types'

// Places on the tree, generations and kinship are computed from `unions` below.
export const people: Record<PersonId, PersonData> = {
  [PersonId.Gavrilo]: {
    name: { ru: 'Гаврило Скриниченко', en: 'Gavrilo Skrynychenko' },
    life: { married: '1794' },
    sex: Sex.Male,
    family: Family.Skrynytsia,
    text: {
      ru: 'Самый ранний известный предок. В 1794 году, уже вдовцом, обвенчался с Марией Летой. Писари звали его то Скриниченко, то Скрипниченко, а в 1799 году просто «Летин зять». В 1808 году был крёстным у соседей.',
      en: 'The earliest known ancestor. In 1794, already a widower, he married Maria Leta. The scribes called him sometimes Skrynychenko and sometimes Skrypnychenko, and in 1799 simply “Летин зять” (Leta’s son-in-law). In 1808 he was godfather to a neighbour’s child.',
    },
    sources: [SourceId.Reg1794Marriage18, SourceId.Reg1808Godfather, SourceId.Reg1799Baptism52],
  },
  [PersonId.Leta]: {
    name: { ru: 'Мария Лета', en: 'Maria Leta' },
    short: { ru: 'Мария Лета', en: 'Maria Leta' },
    life: { married: '1794' },
    sex: Sex.Female,
    family: Family.Skrynytsia,
    text: {
      ru: 'Дочь Ивана Леты. В записи 1799 года Гаврило назван зятем Леты, поэтому ясно, что Мария и есть мать Ивана.',
      en: 'Daughter of Ivan Leta. A record of 1799 calls Gavrilo the son-in-law of Leta, so it is clear that Maria is the mother of Ivan.',
    },
    sources: [SourceId.Reg1794Marriage18, SourceId.Reg1802Baptism29, SourceId.Reg1799Baptism52],
  },
  [PersonId.Matvey]: {
    name: { ru: 'Матвей Пилипас', en: 'Matvey Pilipas' },
    life: { mentioned: '1817/1835' },
    sex: Sex.Male,
    family: Family.Skrynytsia,
    text: {
      ru: 'Матвей Андреевич. Назван отцом невесты в записи о браке 1821 года, отчество известно из записей 1833 и 1835 годов.',
      en: 'Matvey Andreevich. Named as the bride’s father in the marriage record of 1821; his patronymic is known from records of 1833 and 1835.',
    },
    sources: [SourceId.Reg1821Marriage11, SourceId.IvanChildren, SourceId.PilipasGodparents],
  },
  [PersonId.Feodosia]: {
    name: { ru: 'Феодосия Гавриловна', en: 'Feodosia Gavrilovna' },
    life: { married: '1826-01-29' },
    sex: Sex.Female,
    family: Family.Skrynytsia,
    text: {
      ru: '29 января 1826 года вышла за Онуфрия Безродного. В записи о браке прямо названа сестрой Ивана.',
      en: 'On 29 January 1826 she married Onufry Bezrodny. The marriage record directly names her as the sister of Ivan.',
    },
    sources: [SourceId.Reg1826Marriage10],
  },
  [PersonId.Ivan]: {
    name: { ru: 'Иван Гаврилович Скриниченко', en: 'Ivan Gavrilovich Skrynychenko' },
    life: { birth: '1802' },
    sex: Sex.Male,
    family: Family.Skrynytsia,
    text: {
      ru: 'Крещён 8 мая 1802 года в Успенской церкви. В 1821 году женился на Пелагее Пилипас. К 1864 году его фамилию уже пишут «Скринныця». Иван и его родители подтверждены документами, происхождение Родиона от него остаётся версией.',
      en: 'Baptised on 8 May 1802 in the Church of the Dormition. In 1821 he married Pelageya Pilipas. By 1864 his surname was already being written “Скринныця” (Skrynnytsia). Ivan and his parents are confirmed by documents; Rodion’s descent from him remains a hypothesis.',
    },
    sources: [SourceId.Reg1842Birth22, SourceId.Reg1821Marriage11, SourceId.Reg1802Baptism29, SourceId.Reg1864Death12],
  },
  [PersonId.Pelageya]: {
    name: { ru: 'Пелагея Матвеевна Пилипас', en: 'Pelageya Matveevna Pilipas' },
    life: { birth: '1804~', death: '1864-07-03' },
    sex: Sex.Female,
    family: Family.Skrynytsia,
    text: {
      ru: 'Умерла 3 июля 1864 года, 60 лет. Запись о её смерти связала две формы фамилии, Скриниченко и Скрыница.',
      en: 'Died on 3 July 1864, aged 60. The record of her death linked two forms of the surname, Skrynychenko and Skrynytsia.',
    },
    sources: [SourceId.Reg1821Marriage11, SourceId.Reg1864Death12],
  },
  [PersonId.Dionisiy]: {
    name: { ru: 'Дионисий Иванович Скрыница', en: 'Dionisy Ivanovich Skrynytsia' },
    life: { birth: '1831~' },
    sex: Sex.Male,
    family: Family.Skrynytsia,
    text: {
      ru: 'В 1851 году венчался как Скриниченко, в 1864-м записан Скрыницей. Жена Александра Никифоровна, урождённая Кучер.',
      en: 'In 1851 he was married under the name Skrynychenko; in 1864 he was recorded as Skrynytsia. His wife was Aleksandra Nikiforovna, née Kucher.',
    },
    sources: [SourceId.Reg1851Marriage, SourceId.Reg1864Marriage22],
  },
  [PersonId.Rodion]: {
    name: { ru: 'Родион Иванович Скриница', en: 'Rodion Ivanovich Skrynytsia' },
    life: { birth: '1838/1842', death: '1910-06-24' },
    sex: Sex.Male,
    family: Family.Skrynytsia,
    text: {
      ru: 'Крестьянин из Верблюжки. Пять раз был поручителем на чужих свадьбах. Умер 24 июня 1910 года, по записи ему был 71 год. Отчество Иванович стоит в семи записях.',
      en: 'A peasant from Verbliuzhka. He was a marriage witness at other people’s weddings five times. He died on 24 June 1910, aged 71 according to the record. The patronymic Ivanovich appears in seven records.',
    },
    sources: [SourceId.Reg1906Death48, SourceId.Reg1910Death33, SourceId.RodionWitness],
  },
  [PersonId.Iuliania]: {
    name: { ru: 'Иулиания Кирилловна', en: 'Iuliania Kirillovna' },
    life: { death: '1906-10-10' },
    sex: Sex.Female,
    family: Family.Skrynytsia,
    text: {
      ru: 'Умерла 10 октября 1906 года. Вероятно, мать Павла, хотя могла быть и второй женой Родиона.',
      en: 'Died on 10 October 1906. Probably the mother of Pavel, although she may have been Rodion’s second wife.',
    },
    sources: [SourceId.Reg1891Birth3, SourceId.Reg1906Death48, SourceId.Reg1890Birth37],
  },
  [PersonId.Timofey]: {
    name: { ru: 'Тимофей Литвинов', en: 'Timofey Litvinov' },
    life: {},
    sex: Sex.Male,
    family: Family.Skrynytsia,
    text: {
      ru: 'Известен по отчеству и девичьей фамилии дочери.',
      en: 'Known from his daughter’s patronymic and maiden name.',
    },
    sources: [SourceId.Reg1908Marriage2],
  },
  [PersonId.VasilyStepanovich]: {
    name: { ru: 'Василий Степанович Сероокий', en: 'Vasily Stepanovich Serooki' },
    short: { ru: 'Василий Степанович', en: 'Vasily Stepanovich' },
    life: { birth: '1870~' },
    sex: Sex.Male,
    family: Family.Serooki,
    text: {
      ru: 'Торговал в Григоро-Бригадировке: держал лавку и скупал зерно. В 1923, 1927 и 1930 годах его лишали избирательных прав. Отец Григория, возможно, и Натальи Васильевны.',
      en: 'A trader in Hryhoro-Bryhadyrivka who kept a shop and bought up grain. In 1923, 1927 and 1930 he was deprived of voting rights. Father of Grigory and possibly of Natalya Vasilievna.',
    },
    sources: [
      SourceId.SoloshyneCouncil1923,
      SourceId.ElectionBoard1927,
      SourceId.Rights1927,
      SourceId.Rights1929,
      SourceId.Rights1930,
    ],
  },
  [PersonId.Efrosinya]: {
    name: { ru: 'Ефросинья Максимовна Сероокая', en: 'Efrosinya Maksimovna Serooki' },
    born: { ru: '', en: '' },
    life: { mentioned: '1927/..' },
    sex: Sex.Female,
    family: Family.Serooki,
    text: {
      ru: 'Жена Василия Степановича. В бумагах 1927 года она Пріська, это домашняя форма имени Ефросинья. Когда в 1944-м пропал сын Григорий, разыскивала его из Кривого Рога.',
      en: 'Wife of Vasily Stepanovich. In papers of 1927 she appears as Priska, a familiar form of the name Efrosinya. When her son Grigory went missing in 1944, she searched for him from Kryvyi Rih.',
    },
    sources: [SourceId.GrigoryLosses, SourceId.Rights1927],
  },
  [PersonId.Yakov]: {
    name: { ru: 'Яков Андреевич Нездемковский', en: 'Yakov Andreevich Nezdemkovski' },
    life: { birth: '1895~' },
    sex: Sex.Male,
    family: Family.Nezdemkovski,
    text: {
      ru: 'Рядовой Первой мировой с хутора Исаевка. 4 октября 1915 года, в 20 лет, попал в госпиталь с брюшным тифом. Фамилия редчайшая, а хутор относился к Солошину, родному селу Василия: общий приход и общий сельсовет.',
      en: 'A private in the First World War, from the hamlet of Isaivka. On 4 October 1915, aged 20, he was admitted to hospital with typhoid fever. The surname is extremely rare, and the hamlet belonged to Soloshyne, Vasily’s native village: they shared a parish and a village council.',
    },
    sources: [SourceId.YakovHospital1915, SourceId.SoloshyneCouncil1923, SourceId.SoloshyneResettlement],
  },
  [PersonId.Natalya]: {
    name: { ru: 'Наталья Васильевна Сироока', en: 'Natalya Vasilievna Sirooka' },
    short: { ru: 'Наталья Васильевна', en: 'Natalya Vasilievna' },
    life: { mentioned: '1945' },
    sex: Sex.Female,
    family: Family.Serooki,
    text: {
      ru: 'В 1945 году Василий назвал матерью Наталию Васильевну, то же имя помнит его дочь, Наталья Яковлева. Девичья фамилия известна из семейного рассказа.',
      en: 'In 1945 Vasily named his mother as Natalya Vasilievna, and his daughter, Natalya Yakovleva, remembers the same name. The maiden name is known from a family account.',
    },
    sources: [SourceId.NatalyaAccount, SourceId.Repatriated1945],
  },
  [PersonId.Grigory]: {
    name: { ru: 'Григорий Васильевич Сероокий', en: 'Grigory Vasilievich Serooki' },
    life: { birth: '1906', missing: '1944-06' },
    sex: Sex.Male,
    family: Family.Serooki,
    text: {
      ru: 'В 1930 году его с женой Александрой лишили прав за то, что жили на содержании отца-торговца. В марте 1944-го призван в Кривом Роге, в июне пропал без вести.',
      en: 'In 1930 he and his wife Aleksandra were deprived of voting rights because they were supported by his father, a trader. In March 1944 he was called up in Kryvyi Rih, and in June he went missing in action.',
    },
    sources: [SourceId.GrigoryLosses, SourceId.Rights1929, SourceId.Rights1930],
  },
  [PersonId.Akilina]: {
    name: { ru: 'Акилина Родионовна Поворознюк', en: 'Akilina Rodionovna Povorozniuk' },
    born: { ru: 'Скриница', en: 'Skrynytsia' },
    life: { birth: '1886~' },
    sex: Sex.Female,
    family: Family.Skrynytsia,
    text: {
      ru: 'В 1905 году вышла за Карпа Поворознюка. Крестила старшую дочь Павла, а её муж был поручителем на его свадьбе.',
      en: 'In 1905 she married Karp Povorozniuk. She was godmother to Pavel’s eldest daughter, and her husband was a marriage witness at Pavel’s wedding.',
    },
    sources: [SourceId.Reg1908Marriage2, SourceId.Reg1908Birth84, SourceId.Reg1905Marriage42],
  },
  [PersonId.Maxim]: {
    name: { ru: 'Максим Родионович Скриница', en: 'Maksim Rodionovich Skrynytsia' },
    life: { mentioned: '1895' },
    sex: Sex.Male,
    family: Family.Skrynytsia,
    text: {
      ru: 'В 1895 году у него уже родилась дочь Евдокия, значит он заметно старше Павла.',
      en: 'His daughter Evdokia was born as early as 1895, so he was noticeably older than Pavel.',
    },
    sources: [SourceId.Reg1895Birth53, SourceId.Reg1898Birth39],
  },
  [PersonId.Pavel]: {
    name: { ru: 'Павел Родионович Скриница', en: 'Pavel Rodionovich Skrynytsia' },
    life: { birth: '1888/1889' },
    sex: Sex.Male,
    family: Family.Skrynytsia,
    text: {
      ru: 'Обвенчался 16 января 1908 года в Верблюжке, ему было 19 лет. В 1912 году служил рядовым.',
      en: 'Married on 16 January 1908 in Verbliuzhka, aged 19. In 1912 he was serving as a private.',
    },
    sources: [SourceId.Reg1908Marriage2, SourceId.Reg1908Birth84, SourceId.Reg1912Birth21, SourceId.Reg1918Birth67],
  },
  [PersonId.Paraskeva]: {
    name: { ru: 'Параскева Тимофеевна Литвинова', en: 'Paraskeva Timofeevna Litvinova' },
    life: { birth: '1887/1888' },
    sex: Sex.Female,
    family: Family.Skrynytsia,
    text: {
      ru: 'Вышла за Павла в 20 лет. Женой Павла названа в записях 1908, 1912 и 1913 годов.',
      en: 'Married Pavel at the age of 20. She is named as Pavel’s wife in records of 1908, 1912 and 1913.',
    },
    sources: [SourceId.Reg1908Marriage2, SourceId.Reg1908Birth84, SourceId.Reg1912Birth21, SourceId.Reg1913Birth53],
  },
  [PersonId.Vladimir]: {
    name: { ru: 'Владимир Яковлевич Нездемковский', en: 'Vladimir Yakovlevich Nezdemkovski' },
    life: { birth: '1931-06-06', death: '1961-01-16' },
    sex: Sex.Male,
    family: Family.Nezdemkovski,
    text: {
      ru: 'Похоронен в Сарыагаче. Вероятно, брат Василия: та же редкая фамилия, то же отчество и похожие таблички на памятниках.',
      en: 'Buried in Saryagach (modern Saryagash). Probably Vasily’s brother: the same rare surname, the same patronymic and similar plaques on the gravestones.',
    },
    sources: [SourceId.Gravestones],
  },
  [PersonId.Vasily]: {
    name: { ru: 'Василий Яковлевич Нездемковский', en: 'Vasily Yakovlevich Nezdemkovski' },
    life: { birth: '1919-02-20', death: '2003-02-28' },
    sex: Sex.Male,
    family: Family.Nezdemkovski,
    text: {
      ru: 'Родом из Солошина на Полтавщине. 17 марта 1942 года угнан немцами на принудительные работы. 7 апреля 1945 года освобождён в Австрии и зачислен рядовым. После войны жил в Сарыагаче. В 1985 году награждён орденом Отечественной войны II степени.',
      en: 'Came from Soloshyne in the Poltava region. On 17 March 1942 he was taken by the Germans for forced labour. On 7 April 1945 he was liberated in Austria and enlisted as a private. After the war he lived in Saryagach (modern Saryagash). In 1985 he was awarded the Order of the Patriotic War, 2nd Class.',
    },
    sources: [SourceId.Gravestones, SourceId.VasilyJubilee1985, SourceId.Repatriated1945],
  },
  [PersonId.Maria]: {
    name: { ru: 'Мария Павловна Прокопенко', en: 'Maria Pavlovna Prokopenko' },
    born: { ru: 'Скриница', en: 'Skrynytsia' },
    life: { birth: '1908-11-16' },
    sex: Sex.Female,
    family: Family.Skrynytsia,
    text: {
      ru: 'Родилась 16 ноября 1908 года. По рассказам матери, старшую сестру Клавдии звали Мария Прокопенко. С записью сходятся имя, отец и село.',
      en: 'Born on 16 November 1908. According to Natalya Yakovleva’s account, Klavdia’s elder sister was called Maria Prokopenko. The first name, father and village agree with the record.',
    },
    sources: [SourceId.Reg1908Birth84, SourceId.NatalyaAccount],
  },
  [PersonId.Klavdia]: {
    name: { ru: 'Клавдия Павловна Скриница', en: 'Klavdia Pavlovna Skrynytsia' },
    life: { birth: '1922-02-16', death: '1994-02-16' },
    sex: Sex.Female,
    family: Family.Skrynytsia,
    text: {
      ru: 'Родом из Верблюжки, жила в Сарыагаче. Запись о её рождении в 1922 году предстоит найти.',
      en: 'Came from Verbliuzhka and lived in Saryagach (modern Saryagash). The record of her birth in 1922 has yet to be found.',
    },
    sources: [SourceId.Gravestones, SourceId.NatalyaAccount],
  },
  [PersonId.VasilyPavlovich]: {
    name: { ru: 'Василий Павлович Скриница', en: 'Vasily Pavlovich Skrynytsia' },
    short: { ru: 'Василий Павлович', en: 'Vasily Pavlovich' },
    life: { birth: '1912-05-08', death: '1958-11-28' },
    sex: Sex.Male,
    family: Family.Skrynytsia,
    text: {
      ru: 'Майор интендантской службы. По данным «Бессмертного полка», призван в Кривом Роге 22 июня 1941 года, прошёл Одессу, Сталинград и Прагу. Наталья Яковлева, дочь Клавдии, знала его сына, своего двоюродного брата.',
      en: 'A major in the quartermaster service. According to the Immortal Regiment website, he was called up in Kryvyi Rih on 22 June 1941, and his service took him through Odesa, Stalingrad and Prague. Natalya Yakovleva, Klavdia’s daughter, knew his son, her cousin.',
    },
    sources: [SourceId.NatalyaAccount, SourceId.VasilyPavlovichOfficerCard, SourceId.VasilyPavlovichImmortalRegiment],
  },
  [PersonId.Konstantin]: {
    name: { ru: 'Константин Павлович Скриница', en: 'Konstantin Pavlovich Skrynytsia' },
    life: { birth: '1918-04-25', death: '1942/1943' },
    sex: Sex.Male,
    family: Family.Skrynytsia,
    text: {
      ru: 'Лётчик, лейтенант. Погиб на войне. В его карточке стоит дата гибели 14 июня 1943 года, а в рассказе там же назван 1942-й.',
      en: 'A pilot with the rank of lieutenant. He was killed in the war. His record card gives the date of death as 14 June 1943, while the narrative in the same source gives 1942.',
    },
    sources: [SourceId.NatalyaAccount, SourceId.KonstantinRoadOfMemory],
  },
  [PersonId.Ekaterina]: {
    name: { ru: 'Екатерина Павловна Комиссарова', en: 'Ekaterina Pavlovna Komissarova' },
    born: { ru: 'Скриница', en: 'Skrynytsia' },
    life: {},
    sex: Sex.Female,
    family: Family.Skrynytsia,
    text: { ru: 'Известна со слов матери.', en: 'Known from Natalya Yakovleva’s account.' },
    sources: [SourceId.NatalyaAccount],
  },
  [PersonId.AleksandrPavlovich]: {
    name: { ru: 'Александр Павлович Яковлев', en: 'Aleksandr Pavlovich Yakovlev' },
    life: { birth: '1899-08-18' },
    sex: Sex.Male,
    family: Family.Yakovlev,
    text: {
      ru: 'Самый ранний известный предок в роду Яковлевых. По данным семьи, родился 18 августа 1899 года. В 1931 году семья жила в деревне Ракитинка под Омском. Деревню основали в 1922 году, поэтому место его рождения предстоит установить.',
      en: 'The earliest known ancestor in the Yakovlev family. According to the family, he was born on 18 August 1899. In 1931 the family lived in the village of Rakitinka near Omsk. The village was founded in 1922, so his place of birth remains to be established.',
    },
    sources: [SourceId.OmskApplication2017, SourceId.Rakitinka],
  },
  [PersonId.Varvara]: {
    name: { ru: 'Варвара Сергеевна Яковлева', en: 'Varvara Sergeevna Yakovleva' },
    born: { ru: 'Мельникова', en: 'Melnikova' },
    life: { birth: '1900-12-16' },
    sex: Sex.Female,
    family: Family.Yakovlev,
    text: {
      ru: 'По данным семьи, родилась 16 декабря 1900 года, девичья фамилия Мельникова. Место её рождения предстоит установить.',
      en: 'According to the family, she was born on 16 December 1900, and her maiden name was Melnikova. Her place of birth remains to be established.',
    },
    sources: [SourceId.OmskApplication2017],
  },
  [PersonId.Nikolai]: {
    name: { ru: 'Николай Александрович Яковлев', en: 'Nikolai Aleksandrovich Yakovlev' },
    life: { birth: '1931-07-18', death: '1982-10-06' },
    sex: Sex.Male,
    family: Family.Yakovlev,
    text: {
      ru: 'По данным семьи, родился 18 июля 1931 года в деревне Ракитинка Пушкинского сельсовета, под Омском. К 1958 году жил в Алма-Ате. Умер там 6 октября 1982 года, ему был 51 год.',
      en: 'According to the family, he was born on 18 July 1931 in the village of Rakitinka, Pushkino village council, near Omsk. By 1958 he was living in Alma-Ata (now Almaty). He died there on 6 October 1982, aged 51.',
    },
    sources: [SourceId.OmskApplication2017, SourceId.NikolaiDeath1982, SourceId.AleksandrBirth1958],
  },
  [PersonId.Valentina]: {
    name: { ru: 'Валентина Степановна Яковлева', en: 'Valentina Stepanovna Yakovleva' },
    born: { ru: '', en: '' },
    life: {},
    sex: Sex.Female,
    family: Family.Yakovlev,
    text: { ru: 'Девичья фамилия и годы жизни уточняются.', en: 'Her maiden name and dates are being clarified.' },
    sources: [SourceId.AleksandrBirth1958],
  },
  [PersonId.Aleksandr]: {
    name: { ru: 'Александр Яковлев', en: 'Aleksandr Yakovlev' },
    short: { ru: 'Александр Яковлев', en: 'Aleksandr Yakovlev' },
    life: { birth: '1958' },
    sex: Sex.Male,
    family: Family.Yakovlev,
    text: {
      ru: 'Сын Николая Александровича и Валентины Степановны Яковлевых.',
      en: 'Son of Nikolai Aleksandrovich Yakovlev and Valentina Stepanovna Yakovleva.',
    },
    sources: [SourceId.AleksandrBirth1958],
  },
  [PersonId.NatalyaYakovleva]: {
    name: { ru: 'Наталья Яковлева (Нездемковская)', en: 'Natalya Yakovleva (née\u00a0Nezdemkovski)' },
    short: { ru: 'Наталья Яковлева', en: 'Natalya Yakovleva' },
    life: { birth: '1962' },
    sex: Sex.Female,
    family: Family.Nezdemkovski,
    text: {
      ru: 'С её рассказов началось исследование: Верблюжка, дядя-лётчик, фамилия Сироока и Кривой Рог.',
      en: 'The research began with her accounts: Verbliuzhka, an uncle who was a pilot, the surname Sirooka and Kryvyi Rih.',
    },
    sources: [SourceId.NatalyaAccount],
  },
  [PersonId.Yuri]: {
    name: { ru: 'Юрий Нездемковский', en: 'Yuri Nezdemkovski' },
    life: { birth: '1989-11-27' },
    sex: Sex.Male,
    family: Family.Nezdemkovski,
    text: {
      ru: 'Родился 27 ноября 1989 года в Алматы. Живёт в Праге.',
      en: 'Born on 27 November 1989 in Almaty. Lives in Prague.',
    },
    sources: [],
  },
}

/** The person the tree grows from. */
export const rootId = PersonId.Yuri
export const personIds = Object.keys(people) as PersonId[]
const localized: Record<PersonId, Person> = localize(people)
export const getPerson = (id: PersonId): Person => localized[id]

export const unions: Union<PersonId>[] = [
  { parents: [PersonId.Aleksandr, PersonId.NatalyaYakovleva], children: [PersonId.Yuri] },
  { parents: [PersonId.Nikolai, PersonId.Valentina], children: [PersonId.Aleksandr] },
  { parents: [PersonId.AleksandrPavlovich, PersonId.Varvara], children: [PersonId.Nikolai] },
  { parents: [PersonId.Vasily, PersonId.Klavdia], children: [PersonId.NatalyaYakovleva] },
  { parents: [PersonId.Yakov, PersonId.Natalya], children: [PersonId.Vasily, PersonId.Vladimir] },
  { parents: [PersonId.VasilyStepanovich, PersonId.Efrosinya], children: [PersonId.Natalya, PersonId.Grigory] },
  {
    parents: [PersonId.Pavel, PersonId.Paraskeva],
    children: [PersonId.Klavdia, PersonId.Maria, PersonId.VasilyPavlovich, PersonId.Konstantin, PersonId.Ekaterina],
  },
  { parents: [PersonId.Rodion, PersonId.Iuliania], children: [PersonId.Pavel, PersonId.Akilina, PersonId.Maxim] },
  { parents: [PersonId.Timofey], children: [PersonId.Paraskeva] },
  { parents: [PersonId.Ivan, PersonId.Pelageya], children: [PersonId.Rodion, PersonId.Dionisiy] },
  { parents: [PersonId.Gavrilo, PersonId.Leta], children: [PersonId.Ivan, PersonId.Feodosia] },
  { parents: [PersonId.Matvey], children: [PersonId.Pelageya] },
]
