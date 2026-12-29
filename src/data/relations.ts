import { localize } from '../i18n'
import type { Relation, RelationData } from './types'

export const relations: Relation[] = localize<RelationData[]>([
  {
    title: { ru: 'Василий и Клавдия → Наталья Яковлева', en: 'Vasily and Klavdia → Natalya Yakovleva' },
    reason: {
      ru: 'По рассказу самой Натальи Яковлевой. Подтвердить родство могут документы о рождении и браке.',
      en: 'From the account of Natalya Yakovleva herself. Birth and marriage documents could confirm the relationship.',
    },
    status: 'fam',
    sources: [8],
  },
  {
    title: { ru: 'Николай и Валентина → Александр Яковлев', en: 'Nikolai and Valentina → Aleksandr Yakovlev' },
    reason: {
      ru: 'По данным семьи. Подтвердить родство могут документы о рождении и браке.',
      en: 'According to the family. Birth and marriage documents could confirm the relationship.',
    },
    status: 'fam',
    sources: [],
  },
  {
    title: { ru: 'Василий Павлович ↔ Клавдия', en: 'Vasily Pavlovich ↔ Klavdia' },
    reason: {
      ru: 'Наталья Яковлева, дочь Клавдии, узнала его на фотографии и подтвердила, что знала его сына, своего двоюродного брата. В офицерской карточке место рождения — Верблюжка.',
      en: 'Natalya Yakovleva, Klavdia’s daughter, recognised him in a photograph and confirmed that she had known his son, her cousin. His officer’s record card gives Verbliuzhka as the place of birth.',
    },
    status: 'ok',
    sources: [8, 11, 12],
  },
  {
    title: { ru: 'Павел → Клавдия', en: 'Pavel → Klavdia' },
    reason: {
      ru: 'Сходятся отчество, фамилия, Верблюжка и старшая сестра Мария. Запись о рождении Клавдии в 1922 году предстоит найти.',
      en: 'The patronymic, the surname, Verbliuzhka and the elder sister Maria all agree. The record of Klavdia’s birth in 1922 has yet to be found.',
    },
    status: 'maybe',
    sources: [2, 7, 8],
  },
  {
    title: { ru: 'Параскева → Клавдия', en: 'Paraskeva → Klavdia' },
    reason: {
      ru: 'Жена Павла в 1908, 1912 и 1913 годах. Осталось проверить 1922 год.',
      en: 'Pavel’s wife in 1908, 1912 and 1913. The year 1922 remains to be checked.',
    },
    status: 'maybe',
    sources: [1, 2, 4, 5],
  },
  {
    title: { ru: 'Павел ↔ Параскева, муж и жена', en: 'Pavel ↔ Paraskeva, husband and wife' },
    reason: {
      ru: 'Акт о браке и ещё две записи, где она названа женой Павла.',
      en: 'The marriage record and two further records in which she is named as Pavel’s wife.',
    },
    status: 'ok',
    sources: [1, 2, 4],
  },
  {
    title: { ru: 'Мария ↔ Клавдия', en: 'Maria ↔ Klavdia' },
    reason: {
      ru: 'Совпадают имя, отец и село, и Мария старшая, как и по рассказам матери.',
      en: 'The first name, father and village match, and Maria is the elder, as in Natalya Yakovleva’s account.',
    },
    status: 'maybe',
    sources: [2, 8],
  },
  {
    title: { ru: 'Константин ↔ Клавдия', en: 'Konstantin ↔ Klavdia' },
    reason: {
      ru: 'По рассказам матери, брат Клавдии был лётчиком и погиб на войне. В базе место рождения указано как «Украина».',
      en: 'According to Natalya Yakovleva’s account, Klavdia’s brother was a pilot and was killed in the war. The database gives the place of birth as “Украина” (Ukraine).',
    },
    status: 'maybe',
    sources: [8, 13],
  },
  {
    title: { ru: 'Родион → Павел', en: 'Rodion → Pavel' },
    reason: {
      ru: 'Вывод из отчества: «Родионов» в акте о браке и в записи 1918 года.',
      en: 'Inferred from the patronymic: “Родионов” (Rodionov, meaning son of Rodion) in the marriage record and in a record of 1918.',
    },
    status: 'maybe',
    sources: [1, 6],
  },
  {
    title: { ru: 'Отчество Родиона — Иванович', en: 'Rodion’s patronymic is Ivanovich' },
    reason: { ru: 'Семь записей 1889–1910 годов.', en: 'Seven records from 1889–1910.' },
    status: 'ok',
    sources: [18, 19, 20],
  },
  {
    title: { ru: 'Иван и Пелагея → Родион', en: 'Ivan and Pelageya → Rodion' },
    reason: {
      ru: '8 апреля 1842 года у них родился Иродион, крещён в той же церкви. Расходится возраст: в записи о смерти 71 год вместо 68.',
      en: 'On 8 April 1842 a son, Irodion, was born to them and was baptised in the same church. The age differs: the death record gives 71 instead of 68.',
    },
    status: 'hyp',
    sources: [19, 21, 37],
  },
  {
    title: { ru: 'Скриниченко = Скрыница', en: 'Skrynychenko = Skrynytsia' },
    reason: {
      ru: 'У двух семей фамилия одинаково сменилась между 1842–1851 и 1864 годами.',
      en: 'In two families the surname changed in the same way between 1842–1851 and 1864.',
    },
    status: 'ok',
    sources: [21, 37, 38, 39],
  },
  {
    title: { ru: 'Гаврило и Мария → Иван', en: 'Gavrilo and Maria → Ivan' },
    reason: {
      ru: 'Крещение 8 мая 1802 года. Имя, отчество, фамилия, село и возраст сходятся с Иваном, который женился в 1821-м.',
      en: 'Baptism on 8 May 1802. The first name, patronymic, surname, village and age agree with those of the Ivan who married in 1821.',
    },
    status: 'ok',
    sources: [30, 35, 36],
  },
  {
    title: { ru: 'Матвей Пилипас → Пелагея', en: 'Matvey Pilipas → Pelageya' },
    reason: {
      ru: 'Назван отцом невесты в акте о браке 1821 года.',
      en: 'Named as the bride’s father in the marriage record of 1821.',
    },
    status: 'ok',
    sources: [26, 28, 29],
  },
  {
    title: { ru: 'Феодосия ↔ Иван', en: 'Feodosia ↔ Ivan' },
    reason: {
      ru: 'В записи о её браке прямо названа сестрой Ивана.',
      en: 'The record of her marriage directly names her as the sister of Ivan.',
    },
    status: 'doc',
    sources: [27],
  },
  {
    title: { ru: 'Дионисий ↔ Родион', en: 'Dionisy ↔ Rodion' },
    reason: {
      ru: 'Вывод из совпадений: одно отчество, фамилия в обеих формах, одно село и церковь.',
      en: 'Inferred from matching details: the same patronymic, the surname in both forms, the same village and church.',
    },
    status: 'maybe',
    sources: [38, 39],
  },
  {
    title: { ru: 'Акилина ↔ Павел', en: 'Akilina ↔ Pavel' },
    reason: {
      ru: 'У них одна фамилия и одно отчество. Она крестила его дочь, её муж был поручителем на его свадьбе.',
      en: 'They share a surname and a patronymic. She was godmother to his daughter, and her husband was a marriage witness at his wedding.',
    },
    status: 'maybe',
    sources: [1, 2, 3],
  },
  {
    title: { ru: 'Наталья Сироока → Василий', en: 'Natalya Sirooka → Vasily' },
    reason: {
      ru: 'Мать названа в списке 1945 года, то же имя помнит его дочь. Девичья фамилия известна с её слов.',
      en: 'His mother is named in a list of 1945, and his daughter remembers the same name. The maiden name is known from the daughter’s account.',
    },
    status: 'ok',
    sources: [8, 40],
  },
  {
    title: { ru: 'Яков → Василий', en: 'Yakov → Vasily' },
    reason: {
      ru: 'Вывод из совпадений: редчайшая фамилия, отчество и возраст. Хутор Якова был в солошинском приходе и сельсовете, избирателей там было всего тридцать.',
      en: 'Inferred from matching details: an extremely rare surname, the patronymic and the age. Yakov’s hamlet belonged to the Soloshyne parish and village council, and had only thirty voters.',
    },
    status: 'maybe',
    sources: [8, 14, 40, 41, 50, 56],
  },
  {
    title: { ru: 'Владимир ↔ Василий', en: 'Vladimir ↔ Vasily' },
    reason: {
      ru: 'У них редкая фамилия, одно отчество и похожие таблички на памятниках.',
      en: 'They share a rare surname and a patronymic, and the plaques on their gravestones are similar.',
    },
    status: 'maybe',
    sources: [7],
  },
  {
    title: {
      ru: 'Василий Степанович и Ефросинья → Наталья Васильевна',
      en: 'Vasily Stepanovich and Efrosinya → Natalya Vasilievna',
    },
    reason: {
      ru: 'Вывод из совпадений: редкая фамилия, отчество, возраст и сельсовет. Василиев Серооких в округе могло быть несколько.',
      en: 'Inferred from matching details: a rare surname, the patronymic, the age and the village council. There may have been several men named Vasily Serooki in the area.',
    },
    status: 'maybe',
    sources: [8, 40, 50, 54],
  },
  {
    title: { ru: 'Василий Степанович ↔ Ефросинья, муж и жена', en: 'Vasily Stepanovich ↔ Efrosinya, husband and wife' },
    reason: {
      ru: 'В 1927 году женой названа Пріська Максимовна. Та же Ефросинья Максимовна записана матерью Григория.',
      en: 'In 1927 Priska Maksimovna is named as his wife. The same Efrosinya Maksimovna is recorded as the mother of Grigory.',
    },
    status: 'ok',
    sources: [44, 52],
  },
  {
    title: { ru: 'Василий Степанович → Григорий', en: 'Vasily Stepanovich → Grigory' },
    reason: {
      ru: 'В протоколе 1930 года Григорий жил на содержании отца, а следующим вопросом разбирают Василия Степановича.',
      en: 'In the minutes of 1930 Grigory was supported by his father, and the next item considers Vasily Stepanovich.',
    },
    status: 'ok',
    sources: [44, 52, 53, 54],
  },
  {
    title: { ru: 'Леонид (1899) и Захар (1900) ↔ Григорий', en: 'Leonid (1899) and Zakhar (1900) ↔ Grigory' },
    reason: {
      ru: 'Оба Васильевичи Сероокие из того же села, обоих призвал один военкомат в Павлодарской области. Возможно, братья.',
      en: 'Both bore the surname Serooki and the patronymic Vasilievich and came from the same village, and both were called up by the same military registration office in Pavlodar region. Possibly brothers.',
    },
    status: 'open',
    sources: [45],
  },
])
