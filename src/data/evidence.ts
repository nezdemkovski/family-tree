import type { EvidenceData } from './types'

// Why we believe that two people are related. The certainty shown on the tree, in the cards and in
// the table of evidence all comes from here. An entry with a title is about something else.
export const evidenceData: EvidenceData[] = [
  {
    parents: ['vasily', 'klavdia'],
    child: 'mama',
    reason: {
      ru: 'По рассказу самой Натальи Яковлевой. Подтвердить родство могут документы о рождении и браке.',
      en: 'From the account of Natalya Yakovleva herself. Birth and marriage documents could confirm the relationship.',
    },
    status: 'fam',
    sources: ['natalya-account'],
  },
  {
    parents: ['nikolai', 'valentina'],
    child: 'papa',
    reason: {
      ru: 'Оба родителя названы в свидетельстве о рождении сына.',
      en: 'Both parents are named in their son’s birth certificate.',
    },
    status: 'doc',
    sources: ['aleksandr-birth-1958'],
  },
  {
    siblings: ['vasp', 'klavdia'],
    reason: {
      ru: 'Наталья Яковлева, дочь Клавдии, узнала его на фотографии и подтвердила, что знала его сына, своего двоюродного брата. В офицерской карточке место рождения — Верблюжка.',
      en: 'Natalya Yakovleva, Klavdia’s daughter, recognised him in a photograph and confirmed that she had known his son, her cousin. His officer’s record card gives Verbliuzhka as the place of birth.',
    },
    status: 'ok',
    sources: ['natalya-account', 'vasily-pavlovich-officer-card', 'vasily-pavlovich-immortal-regiment'],
  },
  {
    parents: ['pavel'],
    child: 'klavdia',
    reason: {
      ru: 'Сходятся отчество, фамилия, Верблюжка и старшая сестра Мария. Запись о рождении Клавдии в 1922 году предстоит найти.',
      en: 'The patronymic, the surname, Verbliuzhka and the elder sister Maria all agree. The record of Klavdia’s birth in 1922 has yet to be found.',
    },
    status: 'maybe',
    sources: ['reg-1908-birth-84', 'gravestones', 'natalya-account'],
  },
  {
    parents: ['paraskeva'],
    child: 'klavdia',
    reason: {
      ru: 'Жена Павла в 1908, 1912 и 1913 годах. Осталось проверить 1922 год.',
      en: 'Pavel’s wife in 1908, 1912 and 1913. The year 1922 remains to be checked.',
    },
    status: 'maybe',
    sources: ['reg-1908-marriage-2', 'reg-1908-birth-84', 'reg-1912-birth-21', 'reg-1913-birth-53'],
  },
  {
    parents: ['timofey'],
    child: 'paraskeva',
    reason: {
      ru: 'Вывод из отчества и девичьей фамилии Параскевы в акте о браке.',
      en: 'Inferred from Paraskeva’s patronymic and maiden name in the marriage record.',
    },
    status: 'maybe',
    sources: ['reg-1908-marriage-2'],
  },
  {
    couple: ['pavel', 'paraskeva'],
    reason: {
      ru: 'Акт о браке и ещё две записи, где она названа женой Павла.',
      en: 'The marriage record and two further records in which she is named as Pavel’s wife.',
    },
    status: 'ok',
    sources: ['reg-1908-marriage-2', 'reg-1908-birth-84', 'reg-1912-birth-21'],
  },
  {
    siblings: ['maria', 'klavdia'],
    reason: {
      ru: 'Совпадают имя, отец и село, и Мария старшая, как и по рассказам матери.',
      en: 'The first name, father and village match, and Maria is the elder, as in Natalya Yakovleva’s account.',
    },
    status: 'maybe',
    sources: ['reg-1908-birth-84', 'natalya-account'],
  },
  {
    siblings: ['konst', 'klavdia'],
    reason: {
      ru: 'По рассказам матери, брат Клавдии был лётчиком и погиб на войне. В базе место рождения указано как «Украина».',
      en: 'According to Natalya Yakovleva’s account, Klavdia’s brother was a pilot and was killed in the war. The database gives the place of birth as “Украина” (Ukraine).',
    },
    status: 'maybe',
    sources: ['natalya-account', 'konstantin-road-of-memory'],
  },
  {
    siblings: ['ekat', 'klavdia'],
    reason: { ru: 'Известна по рассказам матери.', en: 'Known from Natalya Yakovleva’s account.' },
    status: 'fam',
    sources: ['natalya-account'],
  },
  {
    parents: ['rodion'],
    child: 'pavel',
    reason: {
      ru: 'Вывод из отчества: «Родионов» в акте о браке и в записи 1918 года.',
      en: 'Inferred from the patronymic: “Родионов” (Rodionov, meaning son of Rodion) in the marriage record and in a record of 1918.',
    },
    status: 'maybe',
    sources: ['reg-1908-marriage-2', 'reg-1918-birth-67'],
  },
  {
    parents: ['iuliania'],
    child: 'pavel',
    reason: {
      ru: 'Записана женой Родиона в 1890, 1891 и 1906 годах. Могла быть и его второй женой.',
      en: 'Recorded as Rodion’s wife in 1890, 1891 and 1906. She may have been his second wife.',
    },
    status: 'maybe',
    sources: ['reg-1891-birth-3', 'reg-1906-death-48', 'reg-1890-birth-37'],
  },
  {
    title: { ru: 'Отчество Родиона — Иванович', en: 'Rodion’s patronymic is Ivanovich' },
    reason: { ru: 'Семь записей 1889–1910 годов.', en: 'Seven records from 1889–1910.' },
    status: 'ok',
    sources: ['reg-1906-death-48', 'reg-1910-death-33', 'rodion-witness'],
  },
  {
    parents: ['ivan', 'pelageya'],
    child: 'rodion',
    reason: {
      ru: '8 апреля 1842 года у них родился Иродион, крещён в той же церкви. Расходится возраст: в записи о смерти 71 год вместо 68.',
      en: 'On 8 April 1842 a son, Irodion, was born to them and was baptised in the same church. The age differs: the death record gives 71 instead of 68.',
    },
    status: 'hyp',
    sources: ['reg-1910-death-33', 'reg-1842-birth-22', 'reg-1864-death-12'],
  },
  {
    title: { ru: 'Скриниченко = Скрыница', en: 'Skrynychenko = Skrynytsia' },
    reason: {
      ru: 'У двух семей фамилия одинаково сменилась между 1842–1851 и 1864 годами.',
      en: 'In two families the surname changed in the same way between 1842–1851 and 1864.',
    },
    status: 'ok',
    sources: ['reg-1842-birth-22', 'reg-1864-death-12', 'reg-1851-marriage', 'reg-1864-marriage-22'],
  },
  {
    parents: ['gavrilo', 'leta'],
    child: 'ivan',
    reason: {
      ru: 'Крещение 8 мая 1802 года. Имя, отчество, фамилия, село и возраст сходятся с Иваном, который женился в 1821-м.',
      en: 'Baptism on 8 May 1802. The first name, patronymic, surname, village and age agree with those of the Ivan who married in 1821.',
    },
    status: 'ok',
    sources: ['reg-1794-marriage-18', 'reg-1802-baptism-29', 'reg-1799-baptism-52'],
  },
  {
    parents: ['matvey'],
    child: 'pelageya',
    reason: {
      ru: 'Назван отцом невесты в акте о браке 1821 года.',
      en: 'Named as the bride’s father in the marriage record of 1821.',
    },
    status: 'ok',
    sources: ['reg-1821-marriage-11', 'ivan-children', 'pilipas-godparents'],
  },
  {
    siblings: ['feodosia', 'ivan'],
    reason: {
      ru: 'В записи о её браке прямо названа сестрой Ивана.',
      en: 'The record of her marriage directly names her as the sister of Ivan.',
    },
    status: 'doc',
    sources: ['reg-1826-marriage-10'],
  },
  {
    siblings: ['dionisiy', 'rodion'],
    reason: {
      ru: 'Вывод из совпадений: одно отчество, фамилия в обеих формах, одно село и церковь.',
      en: 'Inferred from matching details: the same patronymic, the surname in both forms, the same village and church.',
    },
    status: 'maybe',
    sources: ['reg-1851-marriage', 'reg-1864-marriage-22'],
  },
  {
    siblings: ['akilina', 'pavel'],
    reason: {
      ru: 'У них одна фамилия и одно отчество. Она крестила его дочь, её муж был поручителем на его свадьбе.',
      en: 'They share a surname and a patronymic. She was godmother to his daughter, and her husband was a marriage witness at his wedding.',
    },
    status: 'maybe',
    sources: ['reg-1908-marriage-2', 'reg-1908-birth-84', 'reg-1905-marriage-42'],
  },
  {
    siblings: ['maxim', 'pavel'],
    reason: {
      ru: 'У них одна фамилия, одно отчество и одно село.',
      en: 'They share a surname, a patronymic and a village.',
    },
    status: 'hyp',
    sources: ['reg-1895-birth-53', 'reg-1898-birth-39'],
  },
  {
    parents: ['natalya'],
    child: 'vasily',
    reason: {
      ru: 'Мать названа в списке 1945 года, то же имя помнит его дочь. Девичья фамилия известна с её слов.',
      en: 'His mother is named in a list of 1945, and his daughter remembers the same name. The maiden name is known from the daughter’s account.',
    },
    status: 'ok',
    sources: ['natalya-account', 'repatriated-1945'],
  },
  {
    parents: ['yakov'],
    child: 'vasily',
    reason: {
      ru: 'Вывод из совпадений: редчайшая фамилия, отчество и возраст. Хутор Якова был в солошинском приходе и сельсовете, избирателей там было всего тридцать.',
      en: 'Inferred from matching details: an extremely rare surname, the patronymic and the age. Yakov’s hamlet belonged to the Soloshyne parish and village council, and had only thirty voters.',
    },
    status: 'maybe',
    sources: [
      'natalya-account',
      'yakov-hospital-1915',
      'repatriated-1945',
      'soloshyne-parish',
      'soloshyne-council-1923',
      'soloshyne-resettlement',
    ],
  },
  {
    siblings: ['vladimir', 'vasily'],
    reason: {
      ru: 'У них редкая фамилия, одно отчество и похожие таблички на памятниках.',
      en: 'They share a rare surname and a patronymic, and the plaques on their gravestones are similar.',
    },
    status: 'maybe',
    sources: ['gravestones'],
  },
  {
    parents: ['vasst', 'efros'],
    child: 'natalya',
    reason: {
      ru: 'Вывод из совпадений: редкая фамилия, отчество, возраст и сельсовет. Василиев Серооких в округе могло быть несколько.',
      en: 'Inferred from matching details: a rare surname, the patronymic, the age and the village council. There may have been several men named Vasily Serooki in the area.',
    },
    status: 'maybe',
    sources: ['natalya-account', 'repatriated-1945', 'soloshyne-council-1923', 'rights-1930'],
  },
  {
    couple: ['vasst', 'efros'],
    reason: {
      ru: 'В 1927 году женой названа Пріська Максимовна. Та же Ефросинья Максимовна записана матерью Григория.',
      en: 'In 1927 Priska Maksimovna is named as his wife. The same Efrosinya Maksimovna is recorded as the mother of Grigory.',
    },
    status: 'ok',
    sources: ['grigory-losses', 'rights-1927'],
  },
  {
    parents: ['vasst', 'efros'],
    child: 'grigory',
    reason: {
      ru: 'В протоколе 1930 года Григорий жил на содержании отца, а следующим вопросом разбирают Василия Степановича.',
      en: 'In the minutes of 1930 Grigory was supported by his father, and the next item considers Vasily Stepanovich.',
    },
    status: 'ok',
    sources: ['grigory-losses', 'rights-1927', 'rights-1929', 'rights-1930'],
  },
  {
    title: { ru: 'Леонид (1899) и Захар (1900) ↔ Григорий', en: 'Leonid (1899) and Zakhar (1900) ↔ Grigory' },
    reason: {
      ru: 'Оба Васильевичи Сероокие из того же села, обоих призвал один военкомат в Павлодарской области. Возможно, братья.',
      en: 'Both bore the surname Serooki and the patronymic Vasilievich and came from the same village, and both were called up by the same military registration office in Pavlodar region. Possibly brothers.',
    },
    status: 'open',
    sources: ['leonid-1942'],
  },
]
