import type { Both } from '../../i18n'
import type { DoubtData, TodoData } from '../../tree/types'
import { SourceId, type Ids } from './ids'

export const questions: Both[] = [
  {
    ru: 'Чьи родители жили в Кривом Роге: Василия (Яков и Наталья Нездемковские) или Клавдии (Павел и Параскева Скриницы)? В какие годы и где они похоронены?',
    en: 'Whose parents lived in Kryvyi Rih: Vasily’s (Yakov and Natalya Nezdemkovski) or Klavdia’s (Pavel and Paraskeva Skrynytsia)? In which years, and where are they buried?',
  },
  {
    ru: 'Известны ли в семье Василий Степанович Сероокий, торговец, и его жена Ефросинья Максимовна? В документе 1927 года она названа Пріськой, дома её могли звать и Фросей.',
    en: 'Does the family know of Vasily Stepanovich Serooki, a trader, and his wife Efrosinya Maksimovna? A document of 1927 calls her Priska, and at home she may also have been called Frosya.',
  },
  {
    ru: 'Что известно о семье сына Василия Скриницы? Сохранились ли фотографии, письма, анкеты?',
    en: 'What is known about the family of Vasily Skrynytsia’s son? Have any photographs, letters or personal record forms survived?',
  },
  {
    ru: 'Кто жил в Белгороде-Днестровском: Василий Скриница или его сын?',
    en: 'Who lived in Bilhorod-Dnistrovskyi: Vasily Skrynytsia or his son?',
  },
  {
    ru: 'Упоминалась ли в семье Параскева Литвинова, жена Павла Скриницы? Её могли звать Прасковьей, Параской или Пашей.',
    en: 'Was Paraskeva Litvinova, the wife of Pavel Skrynytsia, ever mentioned in the family? She may have been called Praskovya, Paraska or Pasha.',
  },
  {
    ru: 'Когда и откуда Василий и Клавдия приехали в Сарыагач?',
    en: 'When did Vasily and Klavdia come to Saryagach, and from where?',
  },
  {
    ru: 'Сохранились ли их свидетельства о рождении, браке и смерти, военный билет?',
    en: 'Have their birth, marriage and death certificates or his military service book survived?',
  },
  {
    ru: 'Откуда Яковлевы и Мельниковы приехали в Ракитинку? Из какого документа известны даты рождения Александра Павловича и Варвары Сергеевны?',
    en: 'Where did the Yakovlev and Melnikov families come to Rakitinka from? Which document gave the dates of birth of Aleksandr Pavlovich and Varvara Sergeevna?',
  },
]

export const todos: TodoData[] = [
  {
    title: { ru: 'Госархив Полтавской области', en: 'State Archives of Poltava Region' },
    text: {
      ru: 'Фильтрационное дело Василия Яковлевича, 1919 года рождения. В анкетах там обычно указывали родителей. Там же книги Солошинского сельсовета за 1939–1959 годы, фонд Р-5237.',
      en: 'The filtration (screening) file of Vasily Yakovlevich, born in 1919. The questionnaires in such files usually named the parents. The same archive holds the books of the Soloshyne village council for 1939–1959, fond R-5237.',
    },
  },
  {
    title: {
      ru: 'Военкомат, где Василий стоял на учёте',
      en: 'The military registration office where Vasily was registered',
    },
    text: {
      ru: 'В учётной карточке должны быть место рождения, родители и откуда его призвали.',
      en: 'His registration card should give his place of birth, his parents and the place from which he was called up.',
    },
  },
  {
    title: { ru: 'Госархив Кировоградской области', en: 'State Archives of Kirovohrad Region' },
    text: {
      ru: 'Запись о рождении Клавдии 16 февраля 1922 года покажет, кто её родители. Ревизские сказки Верблюжки могут подтвердить связь Ивана и Родиона.',
      en: 'The record of Klavdia’s birth on 16 February 1922 will show who her parents were. The census revision lists for Verbliuzhka may confirm the link between Ivan and Rodion.',
    },
  },
  {
    title: { ru: 'ЦАМО', en: 'Central Archives of the Russian Ministry of Defence (TsAMO)' },
    text: {
      ru: 'Личные дела Василия и Константина Скриниц. В анкетах там указаны родители.',
      en: 'The personal files of Vasily and Konstantin Skrynytsia. The questionnaires in them name the parents.',
    },
  },
  {
    title: { ru: 'ЗАГС Омской области', en: 'Civil registry of Omsk Region' },
    text: {
      ru: 'Запись о рождении Николая Яковлева 18 июля 1931 года в Ракитинке назовёт его родителей. Архив хранит такие записи только по 1925 год.',
      en: 'The record of Nikolai Yakovlev’s birth on 18 July 1931 in Rakitinka will name his parents. The archive holds such records only up to 1925.',
    },
  },
  {
    title: { ru: 'Исторический архив Омской области', en: 'Historical Archive of Omsk Region' },
    text: {
      ru: 'Личное дело Александра Павловича Яковлева с омского паровозовагоноремонтного завода, 1938–1941 годы, фонд Р-1211, опись 2, дело 12468. По году рождения станет ясно, о нём ли оно.',
      en: 'The personal file of an Aleksandr Pavlovich Yakovlev from the Omsk locomotive and carriage repair works, 1938–1941, fond R-1211, inv. 2, file 12468. The year of birth will show whether it is his.',
    },
    link: {
      href: 'https://lk.iaoo.ru/archive1/unit/1143861',
      label: { ru: 'Дело в каталоге архива', en: 'The file in the archive catalogue' },
    },
  },
  {
    title: { ru: 'ЗАГС Алматы', en: 'Civil registry of Almaty' },
    text: {
      ru: 'Записи о рождении Александра Яковлева в 1958 году и о браке его родителей. В них могут быть возраст и место рождения Валентины Степановны, урождённой Есиной. В свидетельстве сына она записана украинкой, поэтому её семья могла приехать из Украины.',
      en: 'The records of Aleksandr Yakovlev’s birth in 1958 and of his parents’ marriage. They may give the age and place of birth of Valentina Stepanovna, née Esina. Her son’s certificate records her as Ukrainian, so her family may have come from Ukraine.',
    },
  },
  {
    title: { ru: 'Автор страницы Василия', en: 'The author of Vasily’s page' },
    text: {
      ru: 'ведёт женщина по фамилии Скриница. Связаться с ней можно через сайт.',
      en: 'is maintained by a woman with the surname Skrynytsia. She can be contacted through the website.',
    },
    link: {
      href: 'https://www.moypolk.ru/soldier/skrinica-vasiliy-pavlovich-1',
      label: { ru: 'Страницу на «Бессмертном полку»', en: 'The page on the Immortal Regiment website' },
    },
  },
]

export const doubts: DoubtData<Ids>[] = [
  {
    title: { ru: 'Кривой Рог.', en: 'Kryvyi Rih.' },
    text: {
      ru: 'По рассказам матери, там жили дед и бабушка, вероятно, её собственные. Если это Нездемковские, версия о Серооких получит подтверждение: оттуда Ефросинья Максимовна разыскивала сына. В Кривом Роге был призван и Василий Скриница, поэтому речь может идти о Павле и Параскеве.',
      en: 'According to Natalya Yakovleva’s account, a grandfather and grandmother lived there, probably her own. If they were the Nezdemkovski grandparents, the Serooki theory gains support: it was from there that Efrosinya Maksimovna searched for her son. Vasily Skrynytsia was also called up in Kryvyi Rih, so the account may refer to Pavel and Paraskeva.',
    },
    sources: [SourceId.NatalyaAccount, SourceId.VasilyPavlovichImmortalRegiment, SourceId.GrigoryLosses],
  },
  {
    title: { ru: 'Плен или угон.', en: 'Captivity or forced labour.' },
    text: {
      ru: 'На сайте «Память народа» у Василия Яковлевича написано «попал в плен», а в самом списке стоит «угнан немцами».',
      en: 'The Memory of the People database says of Vasily Yakovlevich “попал в плен” (taken prisoner), while the list itself says “угнан немцами” (taken away by the Germans).',
    },
    sources: [SourceId.Repatriated1945],
  },
  {
    title: { ru: 'Где родился Василий Яковлевич.', en: 'Where Vasily Yakovlevich was born.' },
    text: {
      ru: 'В картотеке 1985 года — Сарыагач, в списке 1945 года — Солошино. Список надёжнее: он составлен на 40 лет раньше, и мать в нём названа верно. Солошино упоминается и в рассказах матери.',
      en: 'The 1985 card index gives Saryagach, the 1945 list Soloshyne. The list is more reliable: it was drawn up 40 years earlier and names his mother correctly. Soloshyne is also mentioned in Natalya Yakovleva’s account.',
    },
    sources: [SourceId.Gravestones, SourceId.NatalyaAccount, SourceId.VasilyJubilee1985, SourceId.Repatriated1945],
  },
  {
    title: { ru: 'Медаль «За победу над Германией».', en: 'Medal “For the Victory over Germany”.' },
    text: {
      ru: 'Её получил «Нездамковский» из 203-й дивизии, а в списке 1945 года дивизия названа 223-й.',
      en: 'It was awarded to “Нездамковский” (Nezdamkovski) of the 203rd Division, while the 1945 list gives the division as the 223rd.',
    },
    sources: [SourceId.Repatriated1945, SourceId.Medal1945],
  },
  {
    title: { ru: 'Где родился Василий Скриница.', en: 'Where Vasily Skrynytsia was born.' },
    text: {
      ru: 'Карточка называет Верблюжку, страница «Бессмертного полка» — Кривой Рог. В метрике Верблюжки за 1912 год его нет.',
      en: 'The officer’s card names Verbliuzhka, the Immortal Regiment page Kryvyi Rih. He does not appear in the Verbliuzhka parish register for 1912.',
    },
    sources: [SourceId.VasilyPavlovichOfficerCard, SourceId.VasilyPavlovichImmortalRegiment],
  },
  {
    title: { ru: 'Возраст Родиона.', en: 'Rodion’s age.' },
    text: {
      ru: 'В 1910 году ему записали 71 год, а Иродиону 1842 года рождения было бы 68. Возраст пожилых людей часто записывали приблизительно.',
      en: 'In 1910 his age was recorded as 71, while Irodion, born in 1842, would have been 68. The ages of elderly people were often recorded approximately.',
    },
    sources: [SourceId.Reg1910Death33, SourceId.Reg1842Birth22],
  },
  {
    title: { ru: 'Другая семья Скриниц.', en: 'Another Skrynytsia family.' },
    text: {
      ru: 'В Верблюжке жил ещё Парфений Степанович с женой Марфой. Отчество другое, вероятно, это отдельная ветвь.',
      en: 'Parfeny Stepanovich and his wife Marfa also lived in Verbliuzhka. The patronymic is different, and this is probably a separate branch.',
    },
    sources: [SourceId.ParfenyChildren],
  },
]
