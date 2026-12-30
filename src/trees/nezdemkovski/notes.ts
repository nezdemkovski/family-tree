import type { DoubtData, TodoData } from '../../tree/types'
import { OutsiderId, PersonId, SourceId, type Ids } from './ids'

export const todos: TodoData[] = [
  {
    title: { ru: 'Госархив Полтавской области', en: 'State Archives of Poltava Region' },
    text: {
      ru: `Фильтрационное дело [Василия Яковлевича](${PersonId.Vasily}), 1919 года рождения. В анкетах там обычно указывали родителей. Там же книги Солошинского сельсовета за 1939–1959 годы, фонд Р-5237.`,
      en: `The filtration (screening) file of [Vasily Yakovlevich](${PersonId.Vasily}), born in 1919. The questionnaires in such files usually named the parents. The same archive holds the books of the Soloshyne village council for 1939–1959, fond R-5237.`,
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
      ru: `Запись о рождении [Клавдии](${PersonId.Klavdia}) 16 февраля 1922 года покажет, кто её родители. Ревизские сказки Верблюжки могут подтвердить связь [Ивана](${PersonId.Ivan}) и [Родиона](${PersonId.Rodion}).`,
      en: `The record of [Klavdia](${PersonId.Klavdia})’s birth on 16 February 1922 will show who her parents were. The census revision lists for Verbliuzhka may confirm the link between [Ivan](${PersonId.Ivan}) and [Rodion](${PersonId.Rodion}).`,
    },
  },
  {
    title: { ru: 'ЦАМО', en: 'Central Archives of the Russian Ministry of Defence (TsAMO)' },
    text: {
      ru: `Личные дела [Василия](${PersonId.VasilyPavlovich}) и [Константина Скриниц](${PersonId.Konstantin}). В анкетах там указаны родители.`,
      en: `The personal files of [Vasily](${PersonId.VasilyPavlovich}) and [Konstantin Skrynytsia](${PersonId.Konstantin}). The questionnaires in them name the parents.`,
    },
  },
  {
    title: { ru: 'Служебные карточки Виктора в ЦАМО', en: 'Viktor’s service record cards at TsAMO' },
    text: {
      ru: `Учётно-послужные карточки [Виктора Нездийковского](${PersonId.ViktorYakovlevich}). Они могут прояснить дату и место рождения и назвать родных. Снимков на сайте «Память народа» нет.`,
      en: `The service record cards of [Viktor Nezdiykovski](${PersonId.ViktorYakovlevich}). They may settle his date and place of birth and name his relatives. The Memory of the People website has no images of them.`,
    },
    link: {
      href: 'https://pamyat-naroda.ru/heroes/person-hero93442938/',
      label: { ru: 'Страница на сайте «Память народа»', en: 'The page on the Memory of the People website' },
    },
  },
  {
    title: { ru: 'ЗАГС Омской области', en: 'Civil registry of Omsk Region' },
    text: {
      ru: `Запись о рождении [Николая Яковлева](${PersonId.Nikolai}) 18 июля 1931 года в Ракитинке назовёт его родителей. Архив хранит такие записи только по 1925 год.`,
      en: `The record of [Nikolai Yakovlev](${PersonId.Nikolai})’s birth on 18 July 1931 in Rakitinka will name his parents. The archive holds such records only up to 1925.`,
    },
  },
  {
    title: { ru: 'Исторический архив Омской области', en: 'Historical Archive of Omsk Region' },
    text: {
      ru: `Личное дело [Александра Павловича Яковлева](${PersonId.AleksandrPavlovich}) с омского паровозовагоноремонтного завода, 1938–1941 годы, фонд Р-1211, опись 2, дело 12468. По году рождения станет ясно, о нём ли оно.`,
      en: `The personal file of an [Aleksandr Pavlovich Yakovlev](${PersonId.AleksandrPavlovich}) from the Omsk locomotive and carriage repair works, 1938–1941, fond R-1211, inv. 2, file 12468. The year of birth will show whether it is his.`,
    },
    link: {
      href: 'https://lk.iaoo.ru/archive1/unit/1143861',
      label: { ru: 'Дело в каталоге архива', en: 'The file in the archive catalogue' },
    },
  },
  {
    title: { ru: 'ЗАГС Алматы', en: 'Civil registry of Almaty' },
    text: {
      ru: `Записи о рождении [Александра Яковлева](${PersonId.Aleksandr}) в 1958 году и о браке его родителей. В них могут быть возраст и место рождения [Валентины Степановны](${PersonId.Valentina}), урождённой Есиной. В свидетельстве сына она записана украинкой, поэтому её семья могла приехать из Украины.`,
      en: `The records of [Aleksandr Yakovlev](${PersonId.Aleksandr})’s birth in 1958 and of his parents’ marriage. They may give the age and place of birth of [Valentina Stepanovna](${PersonId.Valentina}), née Esina. Her son’s certificate records her as Ukrainian, so her family may have come from Ukraine.`,
    },
  },
  {
    title: { ru: 'Дело о высылке семьи Есиных', en: 'The Esin family’s exile file' },
    text: {
      ru: `По рассказам [Натальи Яковлевой](${PersonId.NatalyaYakovleva}), семью [Валентины Степановны](${PersonId.Valentina}) сослали как кулаков в табаксовхоз недалеко от Алматы. Дело назвало бы её родителей и село, откуда их выслали. Первый табаксовхоз под Алматы основали в 1930 году, теперь это село Панфилово, и речь, вероятно, о нём. Дела спецпереселенцев хранит алматинское управление Комитета по правовой статистике и специальным учётам. Ранние дела могли не сохраниться: в Акмолинской области дела 1930–1935 годов уничтожили.`,
      en: `According to [Natalya Yakovleva](${PersonId.NatalyaYakovleva})’s account, [Valentina Stepanovna](${PersonId.Valentina})’s family were exiled as kulaks to a tobacco state farm near Almaty. The file would name her parents and the village they were exiled from. The first tobacco farm near Almaty was founded in 1930 and is now the village of Panfilovo, which is probably the one meant. Files on exiled settlers are held by the Almaty department of the Committee on Legal Statistics and Special Records. The early files may be lost: in Akmola region those of 1930–1935 were destroyed.`,
    },
    link: {
      href: 'https://kazpravda.kz/n/rassekrechivanie-soten-tysyach-dokumentov-stalo-ishodnym-momentom-dlya-protsedury-reabilitatsii-repressirovannyh/',
      label: { ru: 'О рассекреченных делах', en: 'About the declassified files' },
    },
  },
  {
    title: { ru: 'Архивы Пахтаарала и Сарыагаша', en: 'Archives of Pakhtaaral and Saryagash' },
    text: {
      ru: `Личное дело [Василия Яковлевича](${PersonId.Vasily}), агронома. В нём могут быть место рождения, родители и год приезда в Казахстан. По сведениям форума ВГД, документы совхоза «Пахта-Арал» есть в областном архиве в Шымкенте и районном архиве в Жетысае.`,
      en: `The personnel file of [Vasily Yakovlevich](${PersonId.Vasily}), an agronomist. It may give his place of birth, his parents and the year he came to Kazakhstan. According to the VGD genealogy forum, papers of the Pakhta-Aral state farm are held in the regional archive in Shymkent and the district archive in Zhetysai.`,
    },
    link: {
      href: 'https://forum.vgd.ru/post/485/23488/p2201957.htm',
      label: { ru: 'Обсуждение на форуме ВГД', en: 'The discussion on the VGD forum' },
    },
  },
  {
    title: { ru: 'ЗАГС Кривого Рога', en: 'Civil registry of Kryvyi Rih' },
    text: {
      ru: `Записи о смерти [Якова](${PersonId.Yakov}) и [Натальи Нездемковских](${PersonId.Natalya}). Они подтвердили бы, что супруги жили в городе. Годы смерти неизвестны.`,
      en: `The death records of [Yakov](${PersonId.Yakov}) and [Natalya Nezdemkovskiy](${PersonId.Natalya}). They would confirm that the couple lived in the city. The years of their deaths are unknown.`,
    },
  },
  {
    title: { ru: 'Автор страницы Василия', en: 'The author of Vasily’s page' },
    text: {
      ru: 'Страницу на «Бессмертном полку» ведёт женщина по фамилии Скриница. Связаться с ней можно через сайт.',
      en: 'The page on the Immortal Regiment website is maintained by a woman with the surname Skrynytsia. She can be contacted through the website.',
    },
    link: {
      href: 'https://www.moypolk.ru/soldier/skrinica-vasiliy-pavlovich-1',
      label: { ru: 'Страница на «Бессмертном полку»', en: 'The page on the Immortal Regiment website' },
    },
  },
]

export const doubts: DoubtData<Ids>[] = [
  {
    title: { ru: 'Плен или угон.', en: 'Captivity or forced labour.' },
    text: {
      ru: `На сайте «Память народа» у [Василия Яковлевича](${PersonId.Vasily}) написано «попал в плен», а в самом списке стоит «угнан немцами».`,
      en: `The Memory of the People database says of [Vasily Yakovlevich](${PersonId.Vasily}) “попал в плен” (taken prisoner), while the list itself says “угнан немцами” (taken away by the Germans).`,
    },
    sources: [SourceId.Repatriated1945],
  },
  {
    title: {
      ru: `Где родился [Василий Яковлевич](${PersonId.Vasily}).`,
      en: `Where [Vasily Yakovlevich](${PersonId.Vasily}) was born.`,
    },
    text: {
      ru: `В картотеке 1985 года — Сарыагач, в списке 1945 года — Солошино. Список надёжнее: он составлен на 40 лет раньше, и мать [Василия](${PersonId.Vasily}) в нём названа верно. Солошино упоминается и в рассказах [Натальи Яковлевой](${PersonId.NatalyaYakovleva}).`,
      en: `The 1985 card index gives Saryagach, the 1945 list Soloshyne. The list is more reliable: it was drawn up 40 years earlier and names [Vasily](${PersonId.Vasily})’s mother correctly. Soloshyne is also mentioned in [Natalya Yakovleva](${PersonId.NatalyaYakovleva})’s account.`,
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
    title: { ru: 'Нездымковский 1925 года рождения.', en: 'A Nezdymkovski born in 1925.' },
    text: {
      ru: `2 мая 1945 года из 235-го запасного полка в 49-ю дивизию отправили рядового по фамилии «Нездымковский», украинца 1925 года рождения. Имя и адрес не записаны. В том же полку и под той же фамилией числился [Василий Яковлевич](${PersonId.Vasily}), но его направили в 223-ю дивизию только 4 июня. Значит, это, скорее всего, другой человек, возможно, родственник. Братьев, по рассказам [Натальи Яковлевой](${PersonId.NatalyaYakovleva}), было трое, и родившегося в 1925 году среди них нет.`,
      en: `On 2 May 1945 a private named “Нездымковский” (Nezdymkovski), a Ukrainian born in 1925, was sent from the 235th Reserve Regiment to the 49th Division. His first name and address were not recorded. [Vasily Yakovlevich](${PersonId.Vasily}) was listed in the same regiment under the same spelling, but he was sent to the 223rd Division only on 4 June. This is therefore most likely someone else, possibly a relative. According to [Natalya Yakovleva](${PersonId.NatalyaYakovleva})’s account there were three brothers, none of them born in 1925.`,
    },
    sources: [SourceId.ReserveList1945, SourceId.Repatriated1945, SourceId.NatalyaAccount],
  },
  {
    title: {
      ru: `Дата рождения [Василия](${PersonId.Vasily}) или [Виктора](${PersonId.ViktorYakovlevich}).`,
      en: `The date of birth of [Vasily](${PersonId.Vasily}) or [Viktor](${PersonId.ViktorYakovlevich}).`,
    },
    text: {
      ru: `По рассказам [Натальи Яковлевой](${PersonId.NatalyaYakovleva}), они братья. Но [Василий](${PersonId.Vasily}) записан родившимся 20 февраля 1919 года, а [Виктор](${PersonId.ViktorYakovlevich}) 25 июня того же года. У одной матери так быть не могло, значит, одна из дат неверна. С местом рождения Виктора тоже не всё ясно: в письме 1950 года и в карточке награждения это Солошино, а в одной из служебных карточек Сахновщинский район Харьковской области.`,
      en: `According to [Natalya Yakovleva](${PersonId.NatalyaYakovleva})’s account, they were brothers. But [Vasily](${PersonId.Vasily}) is recorded as born on 20 February 1919 and [Viktor](${PersonId.ViktorYakovlevich}) on 25 June of the same year. One mother could not have had both, so one of the dates is wrong. Viktor’s birthplace is not quite clear either: the letter of 1950 and the award card give Soloshyne, while one of his service record cards gives Sakhnovshchyna district of Kharkiv region.`,
    },
    sources: [
      SourceId.NatalyaAccount,
      SourceId.ViktorNezdiykovskiRecords,
      SourceId.VasilyJubilee1985,
      SourceId.Gravestones,
    ],
  },
  {
    title: {
      ru: `Где родился [Василий Скриница](${PersonId.VasilyPavlovich}).`,
      en: `Where [Vasily Skrynytsia](${PersonId.VasilyPavlovich}) was born.`,
    },
    text: {
      ru: 'Карточка называет Верблюжку, страница «Бессмертного полка» — Кривой Рог. В метрике Верблюжки за 1912 год его нет.',
      en: 'The officer’s card names Verbliuzhka, the Immortal Regiment page Kryvyi Rih. He does not appear in the Verbliuzhka parish register for 1912.',
    },
    sources: [SourceId.VasilyPavlovichOfficerCard, SourceId.VasilyPavlovichImmortalRegiment],
  },
  {
    title: { ru: `Возраст [Родиона](${PersonId.Rodion}).`, en: `[Rodion](${PersonId.Rodion})’s age.` },
    text: {
      ru: 'В 1910 году ему записали 71 год, а Иродиону 1842 года рождения было бы 68. Возраст пожилых людей часто записывали приблизительно.',
      en: 'In 1910 his age was recorded as 71, while Irodion, born in 1842, would have been 68. The ages of elderly people were often recorded approximately.',
    },
    sources: [SourceId.Reg1910Death33, SourceId.Reg1842Birth22],
  },
  {
    title: { ru: 'Другая семья Скриниц.', en: 'Another Skrynytsia family.' },
    text: {
      ru: `В Верблюжке жил ещё [Парфений Степанович](${OutsiderId.ParfenySkrynytsia}) с женой Марфой. Отчество другое, вероятно, это отдельная ветвь.`,
      en: `[Parfeny Stepanovich](${OutsiderId.ParfenySkrynytsia}) and his wife Marfa also lived in Verbliuzhka. The patronymic is different, and this is probably a separate branch.`,
    },
    sources: [SourceId.ParfenyChildren],
  },
]
