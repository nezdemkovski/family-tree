import type { Union } from 'family-engine'
import { localize } from '../i18n'
import type { Person, PersonData } from './types'

// Places on the tree, generations and kinship are computed from `unions` below.
const data = {
  gavrilo: {
    name: { ru: 'Гаврило Скриниченко', en: 'Gavrilo Skrynychenko' },
    life: { married: '1794' },
    sex: 'm',
    family: 'skrynytsia',
    text: {
      ru: 'Самый ранний известный предок. В 1794 году, уже вдовцом, обвенчался с Марией Летой. Писари звали его то Скриниченко, то Скрипниченко, а в 1799 году просто «Летин зять». В 1808 году был крёстным у соседей.',
      en: 'The earliest known ancestor. In 1794, already a widower, he married Maria Leta. The scribes called him sometimes Skrynychenko and sometimes Skrypnychenko, and in 1799 simply “Летин зять” (Leta’s son-in-law). In 1808 he was godfather to a neighbour’s child.',
    },
    sources: ['reg-1794-marriage-18', 'reg-1808-godfather', 'reg-1799-baptism-52'],
  },
  leta: {
    name: { ru: 'Мария Лета', en: 'Maria Leta' },
    short: { ru: 'Мария Лета', en: 'Maria Leta' },
    life: { married: '1794' },
    sex: 'f',
    family: 'skrynytsia',
    text: {
      ru: 'Дочь Ивана Леты. В записи 1799 года Гаврило назван зятем Леты, поэтому ясно, что Мария и есть мать Ивана.',
      en: 'Daughter of Ivan Leta. A record of 1799 calls Gavrilo the son-in-law of Leta, so it is clear that Maria is the mother of Ivan.',
    },
    sources: ['reg-1794-marriage-18', 'reg-1802-baptism-29', 'reg-1799-baptism-52'],
  },
  matvey: {
    name: { ru: 'Матвей Пилипас', en: 'Matvey Pilipas' },
    life: { mentioned: '1817/1835' },
    sex: 'm',
    family: 'skrynytsia',
    text: {
      ru: 'Матвей Андреевич. Назван отцом невесты в записи о браке 1821 года, отчество известно из записей 1833 и 1835 годов.',
      en: 'Matvey Andreevich. Named as the bride’s father in the marriage record of 1821; his patronymic is known from records of 1833 and 1835.',
    },
    sources: ['reg-1821-marriage-11', 'ivan-children', 'pilipas-godparents'],
  },
  feodosia: {
    name: { ru: 'Феодосия Гавриловна', en: 'Feodosia Gavrilovna' },
    life: { married: '1826-01-29' },
    sex: 'f',
    family: 'skrynytsia',
    text: {
      ru: '29 января 1826 года вышла за Онуфрия Безродного. В записи о браке прямо названа сестрой Ивана.',
      en: 'On 29 January 1826 she married Onufry Bezrodny. The marriage record directly names her as the sister of Ivan.',
    },
    sources: ['reg-1826-marriage-10'],
  },
  ivan: {
    name: { ru: 'Иван Гаврилович Скриниченко', en: 'Ivan Gavrilovich Skrynychenko' },
    life: { birth: '1802' },
    sex: 'm',
    family: 'skrynytsia',
    text: {
      ru: 'Крещён 8 мая 1802 года в Успенской церкви. В 1821 году женился на Пелагее Пилипас. К 1864 году его фамилию уже пишут «Скринныця». Иван и его родители подтверждены документами, происхождение Родиона от него остаётся версией.',
      en: 'Baptised on 8 May 1802 in the Church of the Dormition. In 1821 he married Pelageya Pilipas. By 1864 his surname was already being written “Скринныця” (Skrynnytsia). Ivan and his parents are confirmed by documents; Rodion’s descent from him remains a hypothesis.',
    },
    sources: ['reg-1842-birth-22', 'reg-1821-marriage-11', 'reg-1802-baptism-29', 'reg-1864-death-12'],
  },
  pelageya: {
    name: { ru: 'Пелагея Матвеевна Пилипас', en: 'Pelageya Matveevna Pilipas' },
    life: { birth: '1804~', death: '1864-07-03' },
    sex: 'f',
    family: 'skrynytsia',
    text: {
      ru: 'Умерла 3 июля 1864 года, 60 лет. Запись о её смерти связала две формы фамилии, Скриниченко и Скрыница.',
      en: 'Died on 3 July 1864, aged 60. The record of her death linked two forms of the surname, Skrynychenko and Skrynytsia.',
    },
    sources: ['reg-1821-marriage-11', 'reg-1864-death-12'],
  },
  dionisiy: {
    name: { ru: 'Дионисий Иванович Скрыница', en: 'Dionisy Ivanovich Skrynytsia' },
    life: { birth: '1831~' },
    sex: 'm',
    family: 'skrynytsia',
    text: {
      ru: 'В 1851 году венчался как Скриниченко, в 1864-м записан Скрыницей. Жена Александра Никифоровна, урождённая Кучер.',
      en: 'In 1851 he was married under the name Skrynychenko; in 1864 he was recorded as Skrynytsia. His wife was Aleksandra Nikiforovna, née Kucher.',
    },
    sources: ['reg-1851-marriage', 'reg-1864-marriage-22'],
  },
  rodion: {
    name: { ru: 'Родион Иванович Скриница', en: 'Rodion Ivanovich Skrynytsia' },
    life: { birth: '1838/1842', death: '1910-06-24' },
    sex: 'm',
    family: 'skrynytsia',
    text: {
      ru: 'Крестьянин из Верблюжки. Пять раз был поручителем на чужих свадьбах. Умер 24 июня 1910 года, по записи ему был 71 год. Отчество Иванович стоит в семи записях.',
      en: 'A peasant from Verbliuzhka. He was a marriage witness at other people’s weddings five times. He died on 24 June 1910, aged 71 according to the record. The patronymic Ivanovich appears in seven records.',
    },
    sources: ['reg-1906-death-48', 'reg-1910-death-33', 'rodion-witness'],
  },
  iuliania: {
    name: { ru: 'Иулиания Кирилловна', en: 'Iuliania Kirillovna' },
    life: { death: '1906-10-10' },
    sex: 'f',
    family: 'skrynytsia',
    text: {
      ru: 'Умерла 10 октября 1906 года. Вероятно, мать Павла, хотя могла быть и второй женой Родиона.',
      en: 'Died on 10 October 1906. Probably the mother of Pavel, although she may have been Rodion’s second wife.',
    },
    sources: ['reg-1891-birth-3', 'reg-1906-death-48', 'reg-1890-birth-37'],
  },
  timofey: {
    name: { ru: 'Тимофей Литвинов', en: 'Timofey Litvinov' },
    life: {},
    sex: 'm',
    family: 'skrynytsia',
    text: {
      ru: 'Известен по отчеству и девичьей фамилии дочери.',
      en: 'Known from his daughter’s patronymic and maiden name.',
    },
    sources: ['reg-1908-marriage-2'],
  },
  vasst: {
    name: { ru: 'Василий Степанович Сероокий', en: 'Vasily Stepanovich Serooki' },
    short: { ru: 'Василий Степанович', en: 'Vasily Stepanovich' },
    life: { birth: '1870~' },
    sex: 'm',
    family: 'serooki',
    text: {
      ru: 'Торговал в Григоро-Бригадировке: держал лавку и скупал зерно. В 1923, 1927 и 1930 годах его лишали избирательных прав. Отец Григория, возможно, и Натальи Васильевны.',
      en: 'A trader in Hryhoro-Bryhadyrivka who kept a shop and bought up grain. In 1923, 1927 and 1930 he was deprived of voting rights. Father of Grigory and possibly of Natalya Vasilievna.',
    },
    sources: ['soloshyne-council-1923', 'election-board-1927', 'rights-1927', 'rights-1929', 'rights-1930'],
  },
  efros: {
    name: { ru: 'Ефросинья Максимовна Сероокая', en: 'Efrosinya Maksimovna Serooki' },
    born: { ru: '', en: '' },
    life: { mentioned: '1927/..' },
    sex: 'f',
    family: 'serooki',
    text: {
      ru: 'Жена Василия Степановича. В бумагах 1927 года она Пріська, это домашняя форма имени Ефросинья. Когда в 1944-м пропал сын Григорий, разыскивала его из Кривого Рога.',
      en: 'Wife of Vasily Stepanovich. In papers of 1927 she appears as Priska, a familiar form of the name Efrosinya. When her son Grigory went missing in 1944, she searched for him from Kryvyi Rih.',
    },
    sources: ['grigory-losses', 'rights-1927'],
  },
  yakov: {
    name: { ru: 'Яков Андреевич Нездемковский', en: 'Yakov Andreevich Nezdemkovski' },
    life: { birth: '1895~' },
    sex: 'm',
    family: 'nezdemkovski',
    text: {
      ru: 'Рядовой Первой мировой с хутора Исаевка. 4 октября 1915 года, в 20 лет, попал в госпиталь с брюшным тифом. Фамилия редчайшая, а хутор относился к Солошину, родному селу Василия: общий приход и общий сельсовет.',
      en: 'A private in the First World War, from the hamlet of Isaivka. On 4 October 1915, aged 20, he was admitted to hospital with typhoid fever. The surname is extremely rare, and the hamlet belonged to Soloshyne, Vasily’s native village: they shared a parish and a village council.',
    },
    sources: ['yakov-hospital-1915', 'soloshyne-council-1923', 'soloshyne-resettlement'],
  },
  natalya: {
    name: { ru: 'Наталья Васильевна Сироока', en: 'Natalya Vasilievna Sirooka' },
    short: { ru: 'Наталья Васильевна', en: 'Natalya Vasilievna' },
    life: { mentioned: '1945' },
    sex: 'f',
    family: 'serooki',
    text: {
      ru: 'В 1945 году Василий назвал матерью Наталию Васильевну, то же имя помнит его дочь, Наталья Яковлева. Девичья фамилия известна из семейного рассказа.',
      en: 'In 1945 Vasily named his mother as Natalya Vasilievna, and his daughter, Natalya Yakovleva, remembers the same name. The maiden name is known from a family account.',
    },
    sources: ['natalya-account', 'repatriated-1945'],
  },
  grigory: {
    name: { ru: 'Григорий Васильевич Сероокий', en: 'Grigory Vasilievich Serooki' },
    life: { birth: '1906', missing: '1944-06' },
    sex: 'm',
    family: 'serooki',
    text: {
      ru: 'В 1930 году его с женой Александрой лишили прав за то, что жили на содержании отца-торговца. В марте 1944-го призван в Кривом Роге, в июне пропал без вести.',
      en: 'In 1930 he and his wife Aleksandra were deprived of voting rights because they were supported by his father, a trader. In March 1944 he was called up in Kryvyi Rih, and in June he went missing in action.',
    },
    sources: ['grigory-losses', 'rights-1929', 'rights-1930'],
  },
  akilina: {
    name: { ru: 'Акилина Родионовна Поворознюк', en: 'Akilina Rodionovna Povorozniuk' },
    born: { ru: 'Скриница', en: 'Skrynytsia' },
    life: { birth: '1886~' },
    sex: 'f',
    family: 'skrynytsia',
    text: {
      ru: 'В 1905 году вышла за Карпа Поворознюка. Крестила старшую дочь Павла, а её муж был поручителем на его свадьбе.',
      en: 'In 1905 she married Karp Povorozniuk. She was godmother to Pavel’s eldest daughter, and her husband was a marriage witness at Pavel’s wedding.',
    },
    sources: ['reg-1908-marriage-2', 'reg-1908-birth-84', 'reg-1905-marriage-42'],
  },
  maxim: {
    name: { ru: 'Максим Родионович Скриница', en: 'Maksim Rodionovich Skrynytsia' },
    life: { mentioned: '1895' },
    sex: 'm',
    family: 'skrynytsia',
    text: {
      ru: 'В 1895 году у него уже родилась дочь Евдокия, значит он заметно старше Павла.',
      en: 'His daughter Evdokia was born as early as 1895, so he was noticeably older than Pavel.',
    },
    sources: ['reg-1895-birth-53', 'reg-1898-birth-39'],
  },
  pavel: {
    name: { ru: 'Павел Родионович Скриница', en: 'Pavel Rodionovich Skrynytsia' },
    life: { birth: '1888/1889' },
    sex: 'm',
    family: 'skrynytsia',
    text: {
      ru: 'Обвенчался 16 января 1908 года в Верблюжке, ему было 19 лет. В 1912 году служил рядовым.',
      en: 'Married on 16 January 1908 in Verbliuzhka, aged 19. In 1912 he was serving as a private.',
    },
    sources: ['reg-1908-marriage-2', 'reg-1908-birth-84', 'reg-1912-birth-21', 'reg-1918-birth-67'],
  },
  paraskeva: {
    name: { ru: 'Параскева Тимофеевна Литвинова', en: 'Paraskeva Timofeevna Litvinova' },
    life: { birth: '1887/1888' },
    sex: 'f',
    family: 'skrynytsia',
    text: {
      ru: 'Вышла за Павла в 20 лет. Женой Павла названа в записях 1908, 1912 и 1913 годов.',
      en: 'Married Pavel at the age of 20. She is named as Pavel’s wife in records of 1908, 1912 and 1913.',
    },
    sources: ['reg-1908-marriage-2', 'reg-1908-birth-84', 'reg-1912-birth-21', 'reg-1913-birth-53'],
  },
  vladimir: {
    name: { ru: 'Владимир Яковлевич Нездемковский', en: 'Vladimir Yakovlevich Nezdemkovski' },
    life: { birth: '1931-06-06', death: '1961-01-16' },
    sex: 'm',
    family: 'nezdemkovski',
    text: {
      ru: 'Похоронен в Сарыагаче. Вероятно, брат Василия: та же редкая фамилия, то же отчество и похожие таблички на памятниках.',
      en: 'Buried in Saryagach (modern Saryagash). Probably Vasily’s brother: the same rare surname, the same patronymic and similar plaques on the gravestones.',
    },
    sources: ['gravestones'],
  },
  vasily: {
    name: { ru: 'Василий Яковлевич Нездемковский', en: 'Vasily Yakovlevich Nezdemkovski' },
    life: { birth: '1919-02-20', death: '2003-02-28' },
    sex: 'm',
    family: 'nezdemkovski',
    text: {
      ru: 'Родом из Солошина на Полтавщине. 17 марта 1942 года угнан немцами на принудительные работы. 7 апреля 1945 года освобождён в Австрии и зачислен рядовым. После войны жил в Сарыагаче. В 1985 году награждён орденом Отечественной войны II степени.',
      en: 'Came from Soloshyne in the Poltava region. On 17 March 1942 he was taken by the Germans for forced labour. On 7 April 1945 he was liberated in Austria and enlisted as a private. After the war he lived in Saryagach (modern Saryagash). In 1985 he was awarded the Order of the Patriotic War, 2nd Class.',
    },
    sources: ['gravestones', 'vasily-jubilee-1985', 'repatriated-1945'],
  },
  maria: {
    name: { ru: 'Мария Павловна Прокопенко', en: 'Maria Pavlovna Prokopenko' },
    born: { ru: 'Скриница', en: 'Skrynytsia' },
    life: { birth: '1908-11-16' },
    sex: 'f',
    family: 'skrynytsia',
    text: {
      ru: 'Родилась 16 ноября 1908 года. По рассказам матери, старшую сестру Клавдии звали Мария Прокопенко. С записью сходятся имя, отец и село.',
      en: 'Born on 16 November 1908. According to Natalya Yakovleva’s account, Klavdia’s elder sister was called Maria Prokopenko. The first name, father and village agree with the record.',
    },
    sources: ['reg-1908-birth-84', 'natalya-account'],
  },
  klavdia: {
    name: { ru: 'Клавдия Павловна Скриница', en: 'Klavdia Pavlovna Skrynytsia' },
    life: { birth: '1922-02-16', death: '1994-02-16' },
    sex: 'f',
    family: 'skrynytsia',
    text: {
      ru: 'Родом из Верблюжки, жила в Сарыагаче. Запись о её рождении в 1922 году предстоит найти.',
      en: 'Came from Verbliuzhka and lived in Saryagach (modern Saryagash). The record of her birth in 1922 has yet to be found.',
    },
    sources: ['gravestones', 'natalya-account'],
  },
  vasp: {
    name: { ru: 'Василий Павлович Скриница', en: 'Vasily Pavlovich Skrynytsia' },
    short: { ru: 'Василий Павлович', en: 'Vasily Pavlovich' },
    life: { birth: '1912-05-08', death: '1958-11-28' },
    sex: 'm',
    family: 'skrynytsia',
    text: {
      ru: 'Майор интендантской службы. По данным «Бессмертного полка», призван в Кривом Роге 22 июня 1941 года, прошёл Одессу, Сталинград и Прагу. Наталья Яковлева, дочь Клавдии, знала его сына, своего двоюродного брата.',
      en: 'A major in the quartermaster service. According to the Immortal Regiment website, he was called up in Kryvyi Rih on 22 June 1941, and his service took him through Odesa, Stalingrad and Prague. Natalya Yakovleva, Klavdia’s daughter, knew his son, her cousin.',
    },
    sources: ['natalya-account', 'vasily-pavlovich-officer-card', 'vasily-pavlovich-immortal-regiment'],
  },
  konst: {
    name: { ru: 'Константин Павлович Скриница', en: 'Konstantin Pavlovich Skrynytsia' },
    life: { birth: '1918-04-25', death: '1942/1943' },
    sex: 'm',
    family: 'skrynytsia',
    text: {
      ru: 'Лётчик, лейтенант. Погиб на войне. В его карточке стоит дата гибели 14 июня 1943 года, а в рассказе там же назван 1942-й.',
      en: 'A pilot with the rank of lieutenant. He was killed in the war. His record card gives the date of death as 14 June 1943, while the narrative in the same source gives 1942.',
    },
    sources: ['natalya-account', 'konstantin-road-of-memory'],
  },
  ekat: {
    name: { ru: 'Екатерина Павловна Комиссарова', en: 'Ekaterina Pavlovna Komissarova' },
    born: { ru: 'Скриница', en: 'Skrynytsia' },
    life: {},
    sex: 'f',
    family: 'skrynytsia',
    text: { ru: 'Известна со слов матери.', en: 'Known from Natalya Yakovleva’s account.' },
    sources: ['natalya-account'],
  },
  nikolai: {
    name: { ru: 'Николай Александрович Яковлев', en: 'Nikolai Aleksandrovich Yakovlev' },
    life: { birth: '1931', death: '1982-10-06' },
    sex: 'm',
    family: 'yakovlev',
    text: {
      ru: 'Умер 6 октября 1982 года в Алма-Ате, ему был 51 год. По данным семьи, родом из Томска или Омска.',
      en: 'Died on 6 October 1982 in Alma-Ata (now Almaty), aged 51. According to the family, he came from Tomsk or Omsk.',
    },
    sources: ['nikolai-death-1982', 'aleksandr-birth-1958'],
  },
  valentina: {
    name: { ru: 'Валентина Степановна Яковлева', en: 'Valentina Stepanovna Yakovlev' },
    born: { ru: '', en: '' },
    life: {},
    sex: 'f',
    family: 'yakovlev',
    text: { ru: 'Девичья фамилия и годы жизни уточняются.', en: 'Her maiden name and dates are being clarified.' },
    sources: ['aleksandr-birth-1958'],
  },
  papa: {
    name: { ru: 'Александр Яковлев', en: 'Aleksandr Yakovlev' },
    short: { ru: 'Александр Яковлев', en: 'Aleksandr Yakovlev' },
    life: { birth: '1958' },
    sex: 'm',
    family: 'yakovlev',
    text: {
      ru: 'Отцовская линия родословной будет дополнена.',
      en: 'The paternal line of the genealogy is to be extended.',
    },
    sources: [],
  },
  mama: {
    name: { ru: 'Наталья Яковлева (Нездемковская)', en: 'Natalya Yakovleva (née\u00a0Nezdemkovski)' },
    short: { ru: 'Наталья Яковлева', en: 'Natalya Yakovleva' },
    life: { birth: '1962' },
    sex: 'f',
    family: 'nezdemkovski',
    text: {
      ru: 'С её рассказов началось исследование: Верблюжка, дядя-лётчик, фамилия Сироока и Кривой Рог.',
      en: 'The research began with her accounts: Verbliuzhka, an uncle who was a pilot, the surname Sirooka and Kryvyi Rih.',
    },
    sources: ['natalya-account'],
  },
  me: {
    name: { ru: 'Юрий Нездемковский', en: 'Yuri Nezdemkovski' },
    life: { birth: '1989-11-27' },
    sex: 'm',
    family: 'nezdemkovski',
    text: {
      ru: 'Родился 27 ноября 1989 года в Алматы. Живёт в Праге.',
      en: 'Born on 27 November 1989 in Almaty. Lives in Prague.',
    },
    sources: [],
  },
} satisfies Record<string, PersonData>

export type PersonId = keyof typeof data

/** The person the tree grows from. */
export const rootId = 'me' satisfies PersonId
export const personIds = Object.keys(data) as PersonId[]
export const people: Record<PersonId, PersonData> = data
const localized: Record<PersonId, Person> = localize(people)
export const getPerson = (id: PersonId): Person => localized[id]

export const unions: Union<PersonId>[] = [
  { parents: ['papa', 'mama'], children: ['me'] },
  { parents: ['nikolai', 'valentina'], children: ['papa'] },
  { parents: ['vasily', 'klavdia'], children: ['mama'] },
  { parents: ['yakov', 'natalya'], children: ['vasily', 'vladimir'] },
  { parents: ['vasst', 'efros'], children: ['natalya', 'grigory'] },
  { parents: ['pavel', 'paraskeva'], children: ['klavdia', 'maria', 'vasp', 'konst', 'ekat'] },
  { parents: ['rodion', 'iuliania'], children: ['pavel', 'akilina', 'maxim'] },
  { parents: ['timofey'], children: ['paraskeva'] },
  { parents: ['ivan', 'pelageya'], children: ['rodion', 'dionisiy'] },
  { parents: ['gavrilo', 'leta'], children: ['ivan', 'feodosia'] },
  { parents: ['matvey'], children: ['pelageya'] },
]
