import type { MapView } from '../lib/geo'
import type { Family, PersonId } from './types'

type Side = 'left' | 'right' | 'top' | 'bottom'
export type Place = {
  id: string
  name: string
  /** where it is today */
  now: string
  years: string
  lat: number
  lon: number
  family: Family
  /** sure: a document names the place; guess: family memory or an approximate point */
  certainty: 'sure' | 'guess'
  text: string
  people: PersonId[]
  sources: number[]
  /** which map shows it, label side, and how many cells to nudge the flower */
  on: Partial<Record<MapView, { side: Side; nudge?: [number, number] }>>
}

export const places: Place[] = [
  {
    id: 'verblyuzhka',
    name: 'Верблюжка',
    now: 'Кировоградская область, Украина',
    years: 'с 1794 года',
    lat: 48.3614,
    lon: 32.8842,
    family: 'skrynytsia',
    certainty: 'sure',
    text: 'Родное село Скриниц. Все метрики семьи отсюда: свадьбы, крестины и похороны с 1794 года. По рассказам матери, отсюда родом и Клавдия. С 1980 по 1988 год село называлось Погребняково.',
    people: ['gavrilo', 'leta', 'ivan', 'pelageya', 'rodion', 'pavel', 'paraskeva', 'maria', 'klavdia'],
    sources: [1, 8, 30],
    on: { home: { side: 'left' } },
  },
  {
    id: 'soloshyno',
    name: 'Солошино и хутор Исаевка',
    now: 'Полтавская область, Украина',
    years: '1915–1942',
    lat: 48.9533,
    lon: 33.9456,
    family: 'nezdemkovski',
    certainty: 'sure',
    text: 'В списке 1945 года Солошино названо родным селом Василия, а его отец Яков записан с хутора Исаевка. Солошино упоминается и в рассказах матери. Хутор был в солошинском приходе. Старое Солошино затопило водохранилище, и в начале 1960-х село построили заново у Исаевки. Отмечено современное село.',
    people: ['yakov', 'natalya', 'vasily'],
    sources: [8, 14, 40, 56],
    on: { home: { side: 'right', nudge: [3, 1] } },
  },
  {
    id: 'bryhadyrivka',
    name: 'Григоро-Бригадировка',
    now: 'Полтавская область, Украина',
    years: '1923–1930',
    lat: 48.9669,
    lon: 33.8864,
    family: 'serooki',
    certainty: 'sure',
    text: 'Село Сирооких, соседнее с Солошином. Здесь Василий Степанович держал лавку и скупал зерно, и здесь его семью лишали избирательных прав.',
    people: ['vasst', 'efros', 'grigory'],
    sources: [50, 54],
    on: { home: { side: 'left', nudge: [-3, -1] } },
  },
  {
    id: 'kryvyi-rih',
    name: 'Кривой Рог',
    now: 'Днепропетровская область, Украина',
    years: '1941–1944',
    lat: 47.91,
    lon: 33.39,
    family: 'serooki',
    certainty: 'sure',
    text: 'Отсюда 22 июня 1941 года призвали Василия Скриницу, а в марте 1944-го Григория Сероокого. Здесь же Ефросинья Максимовна ждала вестей о пропавшем сыне. По рассказам матери, в Кривом Роге жили её дед и бабушка. Предстоит установить, Нездемковские или Скриницы.',
    people: ['vasp', 'grigory', 'efros'],
    sources: [8, 12, 44],
    on: { home: { side: 'right' } },
  },
  {
    id: 'odesa',
    name: 'Одесса',
    now: 'Украина',
    years: 'война',
    lat: 46.4856,
    lon: 30.7435,
    family: 'skrynytsia',
    certainty: 'sure',
    text: 'По данным «Бессмертного полка», Василий Скриница участвовал в боях за Одессу.',
    people: ['vasp'],
    sources: [12],
    on: { home: { side: 'right' }, far: { side: 'left' } },
  },
  {
    id: 'bilhorod',
    name: 'Белгород-Днестровский',
    now: 'Одесская область, Украина',
    years: 'после войны',
    lat: 46.1939,
    lon: 30.3411,
    family: 'skrynytsia',
    certainty: 'guess',
    text: 'Известен по рассказам матери. Здесь жил Василий Скриница или его сын.',
    people: ['vasp'],
    sources: [8],
    on: { home: { side: 'left' } },
  },
  {
    id: 'stalingrad',
    name: 'Сталинград',
    now: 'Волгоград, Россия',
    years: 'война',
    lat: 48.7086,
    lon: 44.5147,
    family: 'skrynytsia',
    certainty: 'sure',
    text: 'По данным «Бессмертного полка», Василий Скриница участвовал в боях за Сталинград и лечился в госпитале в Астрахани.',
    people: ['vasp'],
    sources: [12],
    on: { far: { side: 'right' } },
  },
  {
    id: 'prague',
    name: 'Прага',
    now: 'Чехия',
    years: '1945 и наши дни',
    lat: 50.0875,
    lon: 14.4214,
    family: 'skrynytsia',
    certainty: 'sure',
    text: 'Здесь Василий Скриница закончил войну. Сейчас в Праге живёт Юрий Нездемковский.',
    people: ['vasp', 'me'],
    sources: [12],
    on: { far: { side: 'top' } },
  },
  {
    id: 'austria',
    name: 'Австрия',
    now: 'отмечено условно, в списке указана только страна',
    years: '1945',
    lat: 47.9,
    lon: 16.4,
    family: 'nezdemkovski',
    certainty: 'guess',
    text: 'Василий Нездемковский угнан на принудительные работы 17 марта 1942 года. Освобождён в Австрии 7 апреля 1945 года и зачислен рядовым.',
    people: ['vasily'],
    sources: [40],
    on: { far: { side: 'bottom' } },
  },
  {
    id: 'saryagash',
    name: 'Сарыагач',
    now: 'Сарыагаш, Казахстан',
    years: 'с 1961 года или раньше',
    lat: 41.4667,
    lon: 69.1667,
    family: 'nezdemkovski',
    certainty: 'sure',
    text: 'Здесь жили Василий и Клавдия. Здесь же похоронены они и Владимир. Год и причину переезда предстоит установить.',
    people: ['vasily', 'klavdia', 'vladimir'],
    sources: [7, 8, 17],
    on: { far: { side: 'top' } },
  },
]

/** Centre of the home villages: on the far map they merge into one flower. */
export const homeland = { lat: 48.45, lon: 33.5 }

type Stop = Place['id'] | 'homeland'
export type Route = {
  view: MapView
  family: Family
  label: string
  /** which arc carries the label, and how far along it */
  labelOn: number
  labelAt?: number
  stops: Stop[]
  bend: number
}
export const routes: Route[] = [
  {
    view: 'home',
    family: 'skrynytsia',
    label: 'Василий Скриница',
    labelOn: 1,
    stops: ['verblyuzhka', 'kryvyi-rih', 'odesa'],
    bend: 0.16,
  },
  {
    view: 'home',
    family: 'serooki',
    label: 'Ефросинья и Григорий',
    labelOn: 0,
    labelAt: 0.36,
    stops: ['bryhadyrivka', 'kryvyi-rih'],
    bend: 0.14,
  },
  {
    view: 'far',
    family: 'skrynytsia',
    label: 'Василий Скриница',
    labelOn: 1,
    labelAt: 0.6,
    stops: ['homeland', 'odesa', 'stalingrad', 'prague'],
    bend: 0.22,
  },
  {
    view: 'far',
    family: 'nezdemkovski',
    label: 'Василий Нездемковский',
    labelOn: 1,
    labelAt: 0.5,
    stops: ['homeland', 'austria', 'saryagash'],
    bend: -0.2,
  },
  {
    view: 'far',
    family: 'skrynytsia',
    label: 'Клавдия',
    labelOn: 0,
    labelAt: 0.55,
    stops: ['homeland', 'saryagash'],
    bend: -0.12,
  },
]

export const mapLabels: Record<MapView, { text: string; lat: number; lon: number; water?: boolean }[]> = {
  home: [
    { text: 'Чёрное море', lat: 46.0, lon: 32.0, water: true },
    { text: 'Азовское море', lat: 46.25, lon: 36.3, water: true },
    { text: 'Днепр', lat: 48.0, lon: 35.45, water: true },
    { text: 'Молдавия', lat: 47.3, lon: 28.5 },
    { text: 'Украина', lat: 49.35, lon: 30.6 },
  ],
  far: [
    { text: 'Чёрное море', lat: 43.2, lon: 34.5, water: true },
    { text: 'Каспий', lat: 41.5, lon: 51, water: true },
    { text: 'Украина', lat: 50.6, lon: 30 },
    { text: 'Россия', lat: 54.5, lon: 45 },
    { text: 'Казахстан', lat: 48.5, lon: 65 },
    { text: 'Польша', lat: 52.3, lon: 19.5 },
  ],
}
