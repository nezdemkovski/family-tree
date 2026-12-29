import type { FamilyEventData } from './types'

// Births and deaths of people on the tree are added from `life` in people.ts. An event marked with
// `birthOf` or `deathOf` says more and takes the place of the automatic one.
export const eventData: FamilyEventData[] = [
  {
    date: '1794-05-23',
    text: {
      ru: 'Вдовец Гаврило Скриниченко обвенчался с Марией Летой в Верблюжке',
      en: 'The widower Gavrilo Skrynychenko married Maria Leta in Verbliuzhka',
    },
    family: 'skrynytsia',
    people: ['gavrilo', 'leta'],
  },
  {
    date: '1796-01-31',
    text: { ru: 'Крестили их дочь Евдокию', en: 'Their daughter Evdokia was baptised' },
    family: 'skrynytsia',
    people: ['gavrilo', 'leta'],
  },
  {
    date: '1799-07-06',
    text: { ru: 'Крестили их дочь Анну', en: 'Their daughter Anna was baptised' },
    family: 'skrynytsia',
    people: ['gavrilo', 'leta'],
  },
  {
    date: '1802-05-08',
    birthOf: 'ivan',
    text: { ru: 'Крестили их сына Ивана', en: 'Their son Ivan was baptised' },
    family: 'skrynytsia',
    people: ['ivan', 'gavrilo', 'leta'],
  },
  {
    date: '1808-05-17',
    text: { ru: 'Гаврило стал крёстным у соседей', en: 'Gavrilo became godfather to a neighbour’s child' },
    family: 'skrynytsia',
    people: ['gavrilo'],
  },
  {
    date: '1821-02-06?',
    text: { ru: 'Иван Скриниченко обвенчался с Пелагеей Пилипас', en: 'Ivan Skrynychenko married Pelageya Pilipas' },
    family: 'skrynytsia',
    people: ['ivan', 'pelageya'],
  },
  {
    date: '1826-01-29',
    text: {
      ru: 'Феодосия, сестра Ивана, вышла замуж за Онуфрия Безродного',
      en: 'Feodosia, Ivan’s sister, married Onufry Bezrodny',
    },
    family: 'skrynytsia',
    people: ['feodosia'],
  },
  {
    date: '1829-07-25',
    text: {
      ru: 'У Ивана и Пелагеи родилась Анна. Она умерла в 1831 году',
      en: 'Anna was born to Ivan and Pelageya. She died in 1831',
    },
    family: 'skrynytsia',
    people: ['ivan', 'pelageya'],
  },
  {
    date: '1833-09-17',
    text: { ru: 'Родилась их дочь Любовь', en: 'Their daughter Lyubov was born' },
    family: 'skrynytsia',
    people: ['ivan', 'pelageya'],
  },
  {
    date: '1836-01-20',
    text: { ru: 'Родилась дочь Ксения', en: 'Their daughter Ksenia was born' },
    family: 'skrynytsia',
    people: ['ivan', 'pelageya'],
  },
  {
    date: '1842-04-08',
    text: { ru: 'Родился Иродион, возможно, Родион Иванович', en: 'Irodion was born, possibly Rodion Ivanovich' },
    family: 'skrynytsia',
    people: ['rodion', 'ivan', 'pelageya'],
  },
  {
    date: '1851-11-04',
    text: {
      ru: 'Дионисий Скриниченко, 20 лет, обвенчался с Александрой Кучер',
      en: 'Dionisy Skrynychenko, aged 20, married Aleksandra Kucher',
    },
    family: 'skrynytsia',
    people: ['dionisiy'],
  },
  {
    date: '1864-07-03',
    deathOf: 'pelageya',
    text: {
      ru: 'Умерла Пелагея Матвеевна. Фамилию мужа теперь пишут «Скринныця»',
      en: 'Pelageya Matveevna died. Her husband’s surname was by now written “Скринныця” (Skrynnytsia)',
    },
    family: 'skrynytsia',
    people: ['pelageya', 'ivan'],
  },
  {
    date: '1889-10-20',
    text: {
      ru: 'Родион был поручителем на свадьбе. В ноябре умерла его дочь София, 7 лет',
      en: 'Rodion was a marriage witness. In November his daughter Sofia died, aged 7',
    },
    family: 'skrynytsia',
    people: ['rodion'],
  },
  {
    date: '1895-07-06',
    text: { ru: 'У Максима Родионовича родилась дочь Евдокия', en: 'Maksim Rodionovich’s daughter Evdokia was born' },
    family: 'skrynytsia',
    people: ['maxim'],
  },
  {
    date: '1905-10-26',
    text: { ru: 'Акилина вышла замуж за Карпа Поворознюка', en: 'Akilina married Karp Povorozniuk' },
    family: 'skrynytsia',
    people: ['akilina'],
  },
  {
    date: '1908-01-16',
    text: {
      ru: 'Павел Скриница обвенчался с Параскевой Литвиновой',
      en: 'Pavel Skrynytsia married Paraskeva Litvinova',
    },
    family: 'skrynytsia',
    people: ['pavel', 'paraskeva'],
  },
  {
    date: '1908-11-16',
    birthOf: 'maria',
    text: { ru: 'Родилась их дочь Мария', en: 'Their daughter Maria was born' },
    family: 'skrynytsia',
    people: ['maria', 'pavel', 'paraskeva'],
  },
  {
    date: '1912-03',
    text: {
      ru: 'Павел служил рядовым, Параскева стала крёстной сыну Литвиновых',
      en: 'Pavel was serving as a private, and Paraskeva became godmother to a son of the Litvinov family',
    },
    family: 'skrynytsia',
    people: ['pavel', 'paraskeva'],
  },
  {
    date: '1915-10-04',
    text: {
      ru: 'Рядовой Яков Нездемковский с хутора Исаевка попал в госпиталь с тифом',
      en: 'Private Yakov Nezdemkovski from the hamlet of Isaivka was admitted to hospital with typhoid fever',
    },
    family: 'nezdemkovski',
    people: ['yakov'],
  },
  {
    date: '1919-02-20',
    birthOf: 'vasily',
    text: {
      ru: 'Родился Василий Яковлевич. По списку 1945 года, в Солошине',
      en: 'Vasily Yakovlevich was born. According to the 1945 list, this was in Soloshyne',
    },
    family: 'nezdemkovski',
    people: ['vasily'],
  },
  {
    date: '1923-10-21',
    text: {
      ru: 'Торговца Василия Степановича Сероокого лишили избирательных прав',
      en: 'The trader Vasily Stepanovich Serooki was deprived of voting rights',
    },
    family: 'serooki',
    people: ['vasst'],
  },
  {
    date: '1927-05-31',
    text: {
      ru: 'Василию Степановичу вернули избирательные права, позже и его жене',
      en: 'Voting rights were restored to Vasily Stepanovich, and later to his wife',
    },
    family: 'serooki',
    people: ['vasst', 'efros'],
  },
  {
    date: '1930-09-11',
    text: {
      ru: 'Василия Степановича и Григория с женой оставили без избирательных прав',
      en: 'Vasily Stepanovich, Grigory and Grigory’s wife were left without voting rights',
    },
    family: 'serooki',
    people: ['vasst', 'grigory'],
  },
  {
    date: '1941-06-22',
    text: { ru: 'Василия Скриницу призвали в Кривом Роге', en: 'Vasily Skrynytsia was called up in Kryvyi Rih' },
    family: 'skrynytsia',
    people: ['vasp'],
  },
  {
    date: '1942-03-17',
    text: {
      ru: 'Василий Нездемковский угнан немцами на принудительные работы',
      en: 'Vasily Nezdemkovski was taken by the Germans for forced labour',
    },
    family: 'nezdemkovski',
    people: ['vasily'],
  },
  {
    date: '1944-06',
    deathOf: 'grigory',
    text: {
      ru: 'Григорий Сероокий пропал без вести. Его разыскивала мать из Кривого Рога',
      en: 'Grigory Serooki went missing in action. His mother searched for him from Kryvyi Rih',
    },
    family: 'serooki',
    people: ['grigory', 'efros'],
  },
  {
    date: '1945-04-07',
    text: {
      ru: 'Василия освободили в Австрии и зачислили в 235-й запасной стрелковый полк',
      en: 'Vasily was liberated in Austria and enlisted in the 235th Reserve Rifle Regiment',
    },
    family: 'nezdemkovski',
    people: ['vasily'],
  },
  {
    date: '1985-04-06',
    text: {
      ru: 'Василия Нездемковского наградили орденом Отечественной войны II степени',
      en: 'Vasily Nezdemkovski was awarded the Order of the Patriotic War, 2nd Class',
    },
    family: 'nezdemkovski',
    people: ['vasily'],
  },
]
