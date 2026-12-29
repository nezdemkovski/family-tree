import { ClaimKind, Status } from 'family-engine'
import type { EvidenceData } from '../../tree/types'
import { OutsiderId, PersonId, SourceId, type Ids } from './ids'

// Why we believe that two people are related. The certainty shown on the tree, in the cards and in
// the table of evidence all comes from here. An entry without a kind is about something else.
export const evidence: EvidenceData<Ids>[] = [
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Vasily, PersonId.Klavdia],
    child: PersonId.NatalyaYakovleva,
    reason: {
      ru: `По рассказу самой [Натальи Яковлевой](${PersonId.NatalyaYakovleva}). Подтвердить родство могут документы о рождении и браке.`,
      en: `From the account of [Natalya Yakovleva](${PersonId.NatalyaYakovleva}) herself. Birth and marriage documents could confirm the relationship.`,
    },
    status: Status.Family,
    sources: [SourceId.NatalyaAccount],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Nikolai, PersonId.Valentina],
    child: PersonId.Aleksandr,
    reason: {
      ru: 'Оба родителя названы в свидетельстве о рождении сына.',
      en: 'Both parents are named in their son’s birth certificate.',
    },
    status: Status.Document,
    sources: [SourceId.AleksandrBirth1958],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.AleksandrPavlovich, PersonId.Varvara],
    child: PersonId.Nikolai,
    reason: {
      ru: `Названы в заявлении, которое семья подала в Исторический архив Омской области в 2017 году. Отчество и возраст [Николая](${PersonId.Nikolai}) совпадают со свидетельством о смерти. Подтвердить родителей может запись о его рождении.`,
      en: `Named in the application the family made to the Historical Archive of Omsk Region in 2017. [Nikolai](${PersonId.Nikolai})’s patronymic and age agree with his death certificate. The record of his birth could confirm the parents.`,
    },
    status: Status.Family,
    sources: [SourceId.OmskApplication2017, SourceId.NikolaiDeath1982],
  },
  {
    kind: ClaimKind.Siblings,
    siblings: [PersonId.VasilyPavlovich, PersonId.Klavdia],
    reason: {
      ru: `[Наталья Яковлева](${PersonId.NatalyaYakovleva}), дочь [Клавдии](${PersonId.Klavdia}), узнала его на фотографии и подтвердила, что знала его сына, своего двоюродного брата. В офицерской карточке место рождения — Верблюжка.`,
      en: `[Natalya Yakovleva](${PersonId.NatalyaYakovleva}), [Klavdia](${PersonId.Klavdia})’s daughter, recognised him in a photograph and confirmed that she had known his son, her cousin. His officer’s record card gives Verbliuzhka as the place of birth.`,
    },
    status: Status.Confirmed,
    sources: [SourceId.NatalyaAccount, SourceId.VasilyPavlovichOfficerCard, SourceId.VasilyPavlovichImmortalRegiment],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Pavel],
    child: PersonId.Klavdia,
    reason: {
      ru: `Сходятся отчество, фамилия, Верблюжка и старшая сестра [Мария](${PersonId.Maria}). Запись о рождении [Клавдии](${PersonId.Klavdia}) в 1922 году предстоит найти.`,
      en: `The patronymic, the surname, Verbliuzhka and the elder sister [Maria](${PersonId.Maria}) all agree. The record of [Klavdia](${PersonId.Klavdia})’s birth in 1922 has yet to be found.`,
    },
    status: Status.Likely,
    sources: [SourceId.Reg1908Birth84, SourceId.Gravestones, SourceId.NatalyaAccount],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Paraskeva],
    child: PersonId.Klavdia,
    reason: {
      ru: `Жена [Павла](${PersonId.Pavel}) в 1908, 1912 и 1913 годах. Осталось проверить 1922 год.`,
      en: `[Pavel](${PersonId.Pavel})’s wife in 1908, 1912 and 1913. The year 1922 remains to be checked.`,
    },
    status: Status.Likely,
    sources: [SourceId.Reg1908Marriage2, SourceId.Reg1908Birth84, SourceId.Reg1912Birth21, SourceId.Reg1913Birth53],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Timofey],
    child: PersonId.Paraskeva,
    reason: {
      ru: `Вывод из отчества и девичьей фамилии [Параскевы](${PersonId.Paraskeva}) в акте о браке.`,
      en: `Inferred from [Paraskeva](${PersonId.Paraskeva})’s patronymic and maiden name in the marriage record.`,
    },
    status: Status.Likely,
    sources: [SourceId.Reg1908Marriage2],
  },
  {
    kind: ClaimKind.Couple,
    couple: [PersonId.Pavel, PersonId.Paraskeva],
    reason: {
      ru: `Акт о браке и ещё две записи, где она названа женой [Павла](${PersonId.Pavel}).`,
      en: `The marriage record and two further records in which she is named as [Pavel](${PersonId.Pavel})’s wife.`,
    },
    status: Status.Confirmed,
    sources: [SourceId.Reg1908Marriage2, SourceId.Reg1908Birth84, SourceId.Reg1912Birth21],
  },
  {
    kind: ClaimKind.Siblings,
    siblings: [PersonId.Maria, PersonId.Klavdia],
    reason: {
      ru: `Совпадают имя, отец и село, и [Мария](${PersonId.Maria}) старшая, как и по рассказам [Натальи Яковлевой](${PersonId.NatalyaYakovleva}).`,
      en: `The first name, father and village match, and [Maria](${PersonId.Maria}) is the elder, as in [Natalya Yakovleva](${PersonId.NatalyaYakovleva})’s account.`,
    },
    status: Status.Likely,
    sources: [SourceId.Reg1908Birth84, SourceId.NatalyaAccount],
  },
  {
    kind: ClaimKind.Siblings,
    siblings: [PersonId.Konstantin, PersonId.Klavdia],
    reason: {
      ru: `По рассказам [Натальи Яковлевой](${PersonId.NatalyaYakovleva}), брат [Клавдии](${PersonId.Klavdia}) был лётчиком и погиб на войне. В базе место рождения указано как «Украина».`,
      en: `According to [Natalya Yakovleva](${PersonId.NatalyaYakovleva})’s account, [Klavdia](${PersonId.Klavdia})’s brother was a pilot and was killed in the war. The database gives the place of birth as “Украина” (Ukraine).`,
    },
    status: Status.Likely,
    sources: [SourceId.NatalyaAccount, SourceId.KonstantinRoadOfMemory],
  },
  {
    kind: ClaimKind.Siblings,
    siblings: [PersonId.Ekaterina, PersonId.Klavdia],
    reason: {
      ru: `Известна по рассказам [Натальи Яковлевой](${PersonId.NatalyaYakovleva}).`,
      en: `Known from [Natalya Yakovleva](${PersonId.NatalyaYakovleva})’s account.`,
    },
    status: Status.Family,
    sources: [SourceId.NatalyaAccount],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Rodion],
    child: PersonId.Pavel,
    reason: {
      ru: 'Вывод из отчества: «Родионов» в акте о браке и в записи 1918 года.',
      en: 'Inferred from the patronymic: “Родионов” (Rodionov, meaning son of Rodion) in the marriage record and in a record of 1918.',
    },
    status: Status.Likely,
    sources: [SourceId.Reg1908Marriage2, SourceId.Reg1918Birth67],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Iuliania],
    child: PersonId.Pavel,
    reason: {
      ru: `Записана женой [Родиона](${PersonId.Rodion}) в 1890, 1891 и 1906 годах. Могла быть и его второй женой.`,
      en: `Recorded as [Rodion](${PersonId.Rodion})’s wife in 1890, 1891 and 1906. She may have been his second wife.`,
    },
    status: Status.Likely,
    sources: [SourceId.Reg1891Birth3, SourceId.Reg1906Death48, SourceId.Reg1890Birth37],
  },
  {
    title: {
      ru: `Отчество [Родиона](${PersonId.Rodion}) — Иванович`,
      en: `[Rodion](${PersonId.Rodion})’s patronymic is Ivanovich`,
    },
    reason: { ru: 'Семь записей 1889–1910 годов.', en: 'Seven records from 1889–1910.' },
    status: Status.Confirmed,
    sources: [SourceId.Reg1906Death48, SourceId.Reg1910Death33, SourceId.RodionWitness],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Ivan, PersonId.Pelageya],
    child: PersonId.Rodion,
    reason: {
      ru: '8 апреля 1842 года у них родился Иродион, крещён в той же церкви. Расходится возраст: в записи о смерти 71 год вместо 68.',
      en: 'On 8 April 1842 a son, Irodion, was born to them and was baptised in the same church. The age differs: the death record gives 71 instead of 68.',
    },
    status: Status.Hypothesis,
    sources: [SourceId.Reg1910Death33, SourceId.Reg1842Birth22, SourceId.Reg1864Death12],
  },
  {
    title: { ru: 'Скриниченко = Скрыница', en: 'Skrynychenko = Skrynytsia' },
    reason: {
      ru: 'У двух семей фамилия одинаково сменилась между 1842–1851 и 1864 годами.',
      en: 'In two families the surname changed in the same way between 1842–1851 and 1864.',
    },
    status: Status.Confirmed,
    sources: [SourceId.Reg1842Birth22, SourceId.Reg1864Death12, SourceId.Reg1851Marriage, SourceId.Reg1864Marriage22],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Gavrilo, PersonId.Leta],
    child: PersonId.Ivan,
    reason: {
      ru: `Крещение 8 мая 1802 года. Имя, отчество, фамилия, село и возраст сходятся с [Иваном](${PersonId.Ivan}), который женился в 1821-м.`,
      en: `Baptism on 8 May 1802. The first name, patronymic, surname, village and age agree with those of the [Ivan](${PersonId.Ivan}) who married in 1821.`,
    },
    status: Status.Confirmed,
    sources: [SourceId.Reg1794Marriage18, SourceId.Reg1802Baptism29, SourceId.Reg1799Baptism52],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Matvey],
    child: PersonId.Pelageya,
    reason: {
      ru: 'Назван отцом невесты в акте о браке 1821 года.',
      en: 'Named as the bride’s father in the marriage record of 1821.',
    },
    status: Status.Confirmed,
    sources: [SourceId.Reg1821Marriage11, SourceId.IvanChildren, SourceId.PilipasGodparents],
  },
  {
    kind: ClaimKind.Siblings,
    siblings: [PersonId.Feodosia, PersonId.Ivan],
    reason: {
      ru: `В записи о её браке прямо названа сестрой [Ивана](${PersonId.Ivan}).`,
      en: `The record of her marriage directly names her as the sister of [Ivan](${PersonId.Ivan}).`,
    },
    status: Status.Document,
    sources: [SourceId.Reg1826Marriage10],
  },
  {
    kind: ClaimKind.Siblings,
    siblings: [PersonId.Dionisiy, PersonId.Rodion],
    reason: {
      ru: 'Вывод из совпадений: одно отчество, фамилия в обеих формах, одно село и церковь.',
      en: 'Inferred from matching details: the same patronymic, the surname in both forms, the same village and church.',
    },
    status: Status.Likely,
    sources: [SourceId.Reg1851Marriage, SourceId.Reg1864Marriage22],
  },
  {
    kind: ClaimKind.Siblings,
    siblings: [PersonId.Akilina, PersonId.Pavel],
    reason: {
      ru: 'У них одна фамилия и одно отчество. Она крестила его дочь, её муж был поручителем на его свадьбе.',
      en: 'They share a surname and a patronymic. She was godmother to his daughter, and her husband was a marriage witness at his wedding.',
    },
    status: Status.Likely,
    sources: [SourceId.Reg1908Marriage2, SourceId.Reg1908Birth84, SourceId.Reg1905Marriage42],
  },
  {
    kind: ClaimKind.Siblings,
    siblings: [PersonId.Maxim, PersonId.Pavel],
    reason: {
      ru: 'У них одна фамилия, одно отчество и одно село.',
      en: 'They share a surname, a patronymic and a village.',
    },
    status: Status.Hypothesis,
    sources: [SourceId.Reg1895Birth53, SourceId.Reg1898Birth39],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Natalya],
    child: PersonId.Vasily,
    reason: {
      ru: `Мать [Василия](${PersonId.Vasily}) названа в списке 1945 года, то же имя помнит его дочь, [Наталья Яковлева](${PersonId.NatalyaYakovleva}). Девичья фамилия известна с её слов.`,
      en: `[Vasily](${PersonId.Vasily})’s mother is named in a list of 1945, and his daughter, [Natalya Yakovleva](${PersonId.NatalyaYakovleva}), remembers the same name. The maiden name is known from her account.`,
    },
    status: Status.Confirmed,
    sources: [SourceId.NatalyaAccount, SourceId.Repatriated1945],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.Yakov],
    child: PersonId.Vasily,
    reason: {
      ru: `Вывод из совпадений: редчайшая фамилия, отчество и возраст. Хутор [Якова](${PersonId.Yakov}) был в солошинском приходе и сельсовете, избирателей там было всего тридцать.`,
      en: `Inferred from matching details: an extremely rare surname, the patronymic and the age. [Yakov](${PersonId.Yakov})’s hamlet belonged to the Soloshyne parish and village council, and had only thirty voters.`,
    },
    status: Status.Likely,
    sources: [
      SourceId.NatalyaAccount,
      SourceId.YakovHospital1915,
      SourceId.Repatriated1945,
      SourceId.SoloshyneParish,
      SourceId.SoloshyneCouncil1923,
      SourceId.SoloshyneResettlement,
    ],
  },
  {
    kind: ClaimKind.Siblings,
    siblings: [PersonId.Vladimir, PersonId.Vasily],
    reason: {
      ru: 'У них редкая фамилия, одно отчество и похожие таблички на памятниках.',
      en: 'They share a rare surname and a patronymic, and the plaques on their gravestones are similar.',
    },
    status: Status.Likely,
    sources: [SourceId.Gravestones],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.VasilyStepanovich, PersonId.Efrosinya],
    child: PersonId.Natalya,
    reason: {
      ru: 'Вывод из совпадений: редкая фамилия, отчество, возраст и сельсовет. Василиев Серооких в округе могло быть несколько.',
      en: 'Inferred from matching details: a rare surname, the patronymic, the age and the village council. There may have been several men named Vasily Serooki in the area.',
    },
    status: Status.Likely,
    sources: [SourceId.NatalyaAccount, SourceId.Repatriated1945, SourceId.SoloshyneCouncil1923, SourceId.Rights1930],
  },
  {
    kind: ClaimKind.Couple,
    couple: [PersonId.VasilyStepanovich, PersonId.Efrosinya],
    reason: {
      ru: `В 1927 году женой названа Пріська Максимовна. Та же [Ефросинья Максимовна](${PersonId.Efrosinya}) записана матерью [Григория](${PersonId.Grigory}).`,
      en: `In 1927 Priska Maksimovna is named as his wife. The same [Efrosinya Maksimovna](${PersonId.Efrosinya}) is recorded as the mother of [Grigory](${PersonId.Grigory}).`,
    },
    status: Status.Confirmed,
    sources: [SourceId.GrigoryLosses, SourceId.Rights1927],
  },
  {
    kind: ClaimKind.Parents,
    parents: [PersonId.VasilyStepanovich, PersonId.Efrosinya],
    child: PersonId.Grigory,
    reason: {
      ru: `В протоколе 1930 года [Григорий](${PersonId.Grigory}) жил на содержании отца, а следующим вопросом разбирают [Василия Степановича](${PersonId.VasilyStepanovich}).`,
      en: `In the minutes of 1930 [Grigory](${PersonId.Grigory}) was supported by his father, and the next item considers [Vasily Stepanovich](${PersonId.VasilyStepanovich}).`,
    },
    status: Status.Confirmed,
    sources: [SourceId.GrigoryLosses, SourceId.Rights1927, SourceId.Rights1929, SourceId.Rights1930],
  },
  {
    title: {
      ru: `[Леонид](${OutsiderId.LeonidSerooki}) (1899) и [Захар](${OutsiderId.ZakharSerooki}) (1900) ↔ [Григорий](${PersonId.Grigory})`,
      en: `[Leonid](${OutsiderId.LeonidSerooki}) (1899) and [Zakhar](${OutsiderId.ZakharSerooki}) (1900) ↔ [Grigory](${PersonId.Grigory})`,
    },
    reason: {
      ru: 'Оба Васильевичи Сероокие из того же села, обоих призвал один военкомат в Павлодарской области. Возможно, братья.',
      en: 'Both bore the surname Serooki and the patronymic Vasilievich and came from the same village, and both were called up by the same military registration office in Pavlodar region. Possibly brothers.',
    },
    status: Status.Open,
    sources: [SourceId.Leonid1942],
  },
]
