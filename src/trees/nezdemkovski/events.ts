import type { FamilyEventData } from '../../tree/types'
import { EventId, Family, OutsiderId, PersonId, SourceId, type Ids } from './ids'

// Births and deaths of people on the tree are added from `life` in people.ts. An event marked with
// `birthOf` or `deathOf` says more and takes the place of the automatic one.
export const events: Record<EventId, FamilyEventData<Ids>> = {
  [EventId.GavriloMarriage1794]: {
    date: '1794-05-23',
    text: {
      ru: `Вдовец [Гаврило Скриниченко](${PersonId.Gavrilo}) обвенчался с [Марией Летой](${PersonId.Leta}) в Верблюжке`,
      en: `The widower [Gavrilo Skrynychenko](${PersonId.Gavrilo}) married [Maria Leta](${PersonId.Leta}) in Verbliuzhka`,
    },
    family: Family.Skrynytsia,
    people: [PersonId.Gavrilo, PersonId.Leta],
    sources: [SourceId.Reg1794Marriage18],
  },
  [EventId.EvdokiaBaptism1796]: {
    date: '1796-01-31',
    text: { ru: 'Крестили их дочь Евдокию', en: 'Their daughter Evdokia was baptised' },
    family: Family.Skrynytsia,
    people: [PersonId.Gavrilo, PersonId.Leta],
    sources: [SourceId.Reg1799Baptism52],
  },
  [EventId.AnnaBaptism1799]: {
    date: '1799-07-06',
    text: { ru: 'Крестили их дочь Анну', en: 'Their daughter Anna was baptised' },
    family: Family.Skrynytsia,
    people: [PersonId.Gavrilo, PersonId.Leta],
    sources: [SourceId.Reg1799Baptism52],
  },
  [EventId.IvanBaptism1802]: {
    date: '1802-05-08',
    birthOf: PersonId.Ivan,
    text: { ru: `Крестили их сына [Ивана](${PersonId.Ivan})`, en: `Their son [Ivan](${PersonId.Ivan}) was baptised` },
    family: Family.Skrynytsia,
    people: [PersonId.Ivan, PersonId.Gavrilo, PersonId.Leta],
    sources: [SourceId.Reg1802Baptism29],
  },
  [EventId.GavriloGodfather1808]: {
    date: '1808-05-17',
    text: {
      ru: `[Гаврило](${PersonId.Gavrilo}) стал крёстным у соседей`,
      en: `[Gavrilo](${PersonId.Gavrilo}) became godfather to a neighbour’s child`,
    },
    family: Family.Skrynytsia,
    people: [PersonId.Gavrilo],
    sources: [SourceId.Reg1808Godfather],
  },
  [EventId.IvanMarriage1821]: {
    date: '1821-02-06?',
    text: {
      ru: `[Иван Скриниченко](${PersonId.Ivan}) обвенчался с [Пелагеей Пилипас](${PersonId.Pelageya})`,
      en: `[Ivan Skrynychenko](${PersonId.Ivan}) married [Pelageya Pilipas](${PersonId.Pelageya})`,
    },
    family: Family.Skrynytsia,
    people: [PersonId.Ivan, PersonId.Pelageya],
    sources: [SourceId.Reg1821Marriage11],
  },
  [EventId.FeodosiaMarriage1826]: {
    date: '1826-01-29',
    text: {
      ru: `[Феодосия](${PersonId.Feodosia}), сестра [Ивана](${PersonId.Ivan}), вышла замуж за [Онуфрия Безродного](${OutsiderId.OnufryBezrodny})`,
      en: `[Feodosia](${PersonId.Feodosia}), [Ivan](${PersonId.Ivan})’s sister, married [Onufry Bezrodny](${OutsiderId.OnufryBezrodny})`,
    },
    family: Family.Skrynytsia,
    people: [PersonId.Feodosia],
    sources: [SourceId.Reg1826Marriage10],
  },
  [EventId.AnnaBirth1829]: {
    date: '1829-07-25',
    text: {
      ru: `У [Ивана](${PersonId.Ivan}) и [Пелагеи](${PersonId.Pelageya}) родилась Анна. Она умерла в 1831 году`,
      en: `Anna was born to [Ivan](${PersonId.Ivan}) and [Pelageya](${PersonId.Pelageya}). She died in 1831`,
    },
    family: Family.Skrynytsia,
    people: [PersonId.Ivan, PersonId.Pelageya],
    sources: [SourceId.IvanChildren],
  },
  [EventId.LyubovBirth1833]: {
    date: '1833-09-17',
    text: { ru: 'Родилась их дочь Любовь', en: 'Their daughter Lyubov was born' },
    family: Family.Skrynytsia,
    people: [PersonId.Ivan, PersonId.Pelageya],
    sources: [SourceId.IvanChildren],
  },
  [EventId.KseniaBirth1836]: {
    date: '1836-01-20',
    text: { ru: 'Родилась дочь Ксения', en: 'Their daughter Ksenia was born' },
    family: Family.Skrynytsia,
    people: [PersonId.Ivan, PersonId.Pelageya],
    sources: [SourceId.Reg1836Birth3],
  },
  [EventId.IrodionBirth1842]: {
    date: '1842-04-08',
    text: {
      ru: `Родился Иродион, возможно, [Родион Иванович](${PersonId.Rodion})`,
      en: `Irodion was born, possibly [Rodion Ivanovich](${PersonId.Rodion})`,
    },
    family: Family.Skrynytsia,
    people: [PersonId.Rodion, PersonId.Ivan, PersonId.Pelageya],
    sources: [SourceId.Reg1842Birth22],
  },
  [EventId.DionisiyMarriage1851]: {
    date: '1851-11-04',
    text: {
      ru: `[Дионисий Скриниченко](${PersonId.Dionisiy}), 20 лет, обвенчался с [Александрой Кучер](${OutsiderId.AleksandraKucher})`,
      en: `[Dionisy Skrynychenko](${PersonId.Dionisiy}), aged 20, married [Aleksandra Kucher](${OutsiderId.AleksandraKucher})`,
    },
    family: Family.Skrynytsia,
    people: [PersonId.Dionisiy],
    sources: [SourceId.Reg1851Marriage],
  },
  [EventId.PelageyaDeath1864]: {
    date: '1864-07-03',
    deathOf: PersonId.Pelageya,
    text: {
      ru: `Умерла [Пелагея Матвеевна](${PersonId.Pelageya}). Фамилию мужа теперь пишут «Скринныця»`,
      en: `[Pelageya Matveevna](${PersonId.Pelageya}) died. Her husband’s surname was by now written “Скринныця” (Skrynnytsia)`,
    },
    family: Family.Skrynytsia,
    people: [PersonId.Pelageya, PersonId.Ivan],
    sources: [SourceId.Reg1864Death12],
  },
  [EventId.RodionWitness1889]: {
    date: '1889-10-20',
    text: {
      ru: `[Родион](${PersonId.Rodion}) был поручителем на свадьбе. В ноябре умерла его дочь София, 7 лет`,
      en: `[Rodion](${PersonId.Rodion}) was a marriage witness. In November his daughter Sofia died, aged 7`,
    },
    family: Family.Skrynytsia,
    people: [PersonId.Rodion],
    sources: [SourceId.RodionWitness, SourceId.Reg1889DeathSofia],
  },
  [EventId.EvdokiaBirth1895]: {
    date: '1895-07-06',
    text: {
      ru: `У [Максима Родионовича](${PersonId.Maxim}) родилась дочь Евдокия`,
      en: `[Maksim Rodionovich](${PersonId.Maxim})’s daughter Evdokia was born`,
    },
    family: Family.Skrynytsia,
    people: [PersonId.Maxim],
    sources: [SourceId.Reg1895Birth53],
  },
  [EventId.AkilinaMarriage1905]: {
    date: '1905-10-26',
    text: {
      ru: `[Акилина](${PersonId.Akilina}) вышла замуж за [Карпа Поворознюка](${OutsiderId.KarpPovorozniuk})`,
      en: `[Akilina](${PersonId.Akilina}) married [Karp Povorozniuk](${OutsiderId.KarpPovorozniuk})`,
    },
    family: Family.Skrynytsia,
    people: [PersonId.Akilina],
    sources: [SourceId.Reg1905Marriage42],
  },
  [EventId.PavelMarriage1908]: {
    date: '1908-01-16',
    text: {
      ru: `[Павел Скриница](${PersonId.Pavel}) обвенчался с [Параскевой Литвиновой](${PersonId.Paraskeva})`,
      en: `[Pavel Skrynytsia](${PersonId.Pavel}) married [Paraskeva Litvinova](${PersonId.Paraskeva})`,
    },
    family: Family.Skrynytsia,
    people: [PersonId.Pavel, PersonId.Paraskeva],
    sources: [SourceId.Reg1908Marriage2],
  },
  [EventId.MariaBirth1908]: {
    date: '1908-11-16',
    birthOf: PersonId.Maria,
    text: {
      ru: `Родилась их дочь [Мария](${PersonId.Maria})`,
      en: `Their daughter [Maria](${PersonId.Maria}) was born`,
    },
    family: Family.Skrynytsia,
    people: [PersonId.Maria, PersonId.Pavel, PersonId.Paraskeva],
    sources: [SourceId.Reg1908Birth84],
  },
  [EventId.PavelService1912]: {
    date: '1912-03',
    text: {
      ru: `[Павел](${PersonId.Pavel}) служил рядовым, [Параскева](${PersonId.Paraskeva}) стала крёстной сыну Литвиновых`,
      en: `[Pavel](${PersonId.Pavel}) was serving as a private, and [Paraskeva](${PersonId.Paraskeva}) became godmother to a son of the Litvinov family`,
    },
    family: Family.Skrynytsia,
    people: [PersonId.Pavel, PersonId.Paraskeva],
    sources: [SourceId.Reg1912Birth21],
  },
  [EventId.YakovHospital1915]: {
    date: '1915-10-04',
    text: {
      ru: `Рядовой [Яков Нездемковский](${PersonId.Yakov}) с хутора Исаевка попал в госпиталь с тифом`,
      en: `Private [Yakov Nezdemkovskiy](${PersonId.Yakov}) from the hamlet of Isaivka was admitted to hospital with typhoid fever`,
    },
    family: Family.Nezdemkovski,
    people: [PersonId.Yakov],
    sources: [SourceId.YakovHospital1915],
  },
  [EventId.VasilyBirth1919]: {
    date: '1919-02-20',
    birthOf: PersonId.Vasily,
    text: {
      ru: `Родился [Василий Яковлевич](${PersonId.Vasily}). По списку 1945 года, в Солошине`,
      en: `[Vasily Yakovlevich](${PersonId.Vasily}) was born. According to the 1945 list, this was in Soloshyne`,
    },
    family: Family.Nezdemkovski,
    people: [PersonId.Vasily],
    sources: [SourceId.Gravestones, SourceId.Repatriated1945],
  },
  [EventId.RightsLost1923]: {
    date: '1923-10-21',
    text: {
      ru: `Торговца [Василия Степановича Сероокого](${PersonId.VasilyStepanovich}) лишили избирательных прав`,
      en: `The trader [Vasily Stepanovich Serooki](${PersonId.VasilyStepanovich}) was deprived of voting rights`,
    },
    family: Family.Serooki,
    people: [PersonId.VasilyStepanovich],
    sources: [SourceId.SoloshyneCouncil1923],
  },
  [EventId.RightsRestored1927]: {
    date: '1927-05-31',
    text: {
      ru: `[Василию Степановичу](${PersonId.VasilyStepanovich}) вернули избирательные права, позже и его жене`,
      en: `Voting rights were restored to [Vasily Stepanovich](${PersonId.VasilyStepanovich}), and later to his wife`,
    },
    family: Family.Serooki,
    people: [PersonId.VasilyStepanovich, PersonId.Efrosinya],
    sources: [SourceId.Rights1927],
  },
  [EventId.RightsLost1930]: {
    date: '1930-09-11',
    text: {
      ru: `[Василия Степановича](${PersonId.VasilyStepanovich}) и [Григория](${PersonId.Grigory}) с женой оставили без избирательных прав`,
      en: `[Vasily Stepanovich](${PersonId.VasilyStepanovich}), [Grigory](${PersonId.Grigory}) and [Grigory](${PersonId.Grigory})’s wife were left without voting rights`,
    },
    family: Family.Serooki,
    people: [PersonId.VasilyStepanovich, PersonId.Grigory],
    sources: [SourceId.Rights1930],
  },
  [EventId.VasilyPavlovichCallUp1941]: {
    date: '1941-06-22',
    text: {
      ru: `[Василия Скриницу](${PersonId.VasilyPavlovich}) призвали в Кривом Роге`,
      en: `[Vasily Skrynytsia](${PersonId.VasilyPavlovich}) was called up in Kryvyi Rih`,
    },
    family: Family.Skrynytsia,
    people: [PersonId.VasilyPavlovich],
    sources: [SourceId.VasilyPavlovichImmortalRegiment],
  },
  [EventId.VasilyForcedLabour1942]: {
    date: '1942-03-17',
    text: {
      ru: `[Василий Нездемковский](${PersonId.Vasily}) угнан немцами на принудительные работы`,
      en: `[Vasily Nezdemkovskiy](${PersonId.Vasily}) was taken by the Germans for forced labour`,
    },
    family: Family.Nezdemkovski,
    people: [PersonId.Vasily],
    sources: [SourceId.Repatriated1945],
  },
  [EventId.GrigoryMissing1944]: {
    date: '1944-06',
    deathOf: PersonId.Grigory,
    text: {
      ru: `[Григорий Сероокий](${PersonId.Grigory}) пропал без вести. Его разыскивала мать из Кривого Рога`,
      en: `[Grigory Serooki](${PersonId.Grigory}) went missing in action. His mother searched for him from Kryvyi Rih`,
    },
    family: Family.Serooki,
    people: [PersonId.Grigory, PersonId.Efrosinya],
    sources: [SourceId.GrigoryLosses],
  },
  [EventId.VasilyLiberated1945]: {
    date: '1945-04-07',
    text: {
      ru: `[Василия](${PersonId.Vasily}) освободили в Австрии и зачислили в 235-й запасной стрелковый полк`,
      en: `[Vasily](${PersonId.Vasily}) was liberated in Austria and enlisted in the 235th Reserve Rifle Regiment`,
    },
    family: Family.Nezdemkovski,
    people: [PersonId.Vasily],
    sources: [SourceId.Repatriated1945],
  },
  [EventId.VasilyOrder1985]: {
    date: '1985-04-06',
    text: {
      ru: `[Василия Нездемковского](${PersonId.Vasily}) наградили орденом Отечественной войны II степени`,
      en: `[Vasily Nezdemkovskiy](${PersonId.Vasily}) was awarded the Order of the Patriotic War, 2nd Class`,
    },
    family: Family.Nezdemkovski,
    people: [PersonId.Vasily],
    sources: [SourceId.VasilyJubilee1985],
  },
}
