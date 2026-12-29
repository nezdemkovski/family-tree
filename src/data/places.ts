import { localize, type Both, type Localized } from '../i18n'
import type { MapView } from '../lib/geo'
import type { SourceId } from './sources'
import type { Family, PersonId } from './types'

type Side = 'left' | 'right' | 'top' | 'bottom'
type PlaceData = {
  id: string
  name: Both
  /** where it is today */
  now: Both
  years: Both
  lat: number
  lon: number
  family: Family
  /** sure: a document names the place; guess: family memory or an approximate point */
  certainty: 'sure' | 'guess'
  text: Both
  people: PersonId[]
  sources: SourceId[]
  /** which map shows it, label side, and how many cells to nudge the flower */
  on: Partial<Record<MapView, { side: Side; nudge?: [number, number] }>>
}

export type Place = Localized<PlaceData>

export const places: Place[] = localize<PlaceData[]>([
  {
    id: 'verblyuzhka',
    name: { ru: 'Верблюжка', en: 'Verbliuzhka' },
    now: { ru: 'Кировоградская область, Украина', en: 'Kirovohrad region, Ukraine' },
    years: { ru: 'с 1794 года', en: 'from 1794' },
    lat: 48.3614,
    lon: 32.8842,
    family: 'skrynytsia',
    certainty: 'sure',
    text: {
      ru: 'Родное село Скриниц. Все метрики семьи отсюда: свадьбы, крестины и похороны с 1794 года. По рассказам матери, отсюда родом и Клавдия. С 1980 по 1988 год село называлось Погребняково.',
      en: 'The home village of the Skrynytsia family. All the family’s parish register entries come from here: weddings, baptisms and burials from 1794 onwards. According to Natalya Yakovleva’s account, Klavdia also came from here. From 1980 to 1988 the village was called Pohrebniakove.',
    },
    people: ['gavrilo', 'leta', 'ivan', 'pelageya', 'rodion', 'pavel', 'paraskeva', 'maria', 'klavdia'],
    sources: ['reg-1908-marriage-2', 'natalya-account', 'reg-1794-marriage-18'],
    on: { home: { side: 'left' } },
  },
  {
    id: 'soloshyno',
    name: { ru: 'Солошино и хутор Исаевка', en: 'Soloshyne and Isaivka' },
    now: { ru: 'Полтавская область, Украина', en: 'Poltava region, Ukraine' },
    years: { ru: '1915–1942', en: '1915–1942' },
    lat: 48.9533,
    lon: 33.9456,
    family: 'nezdemkovski',
    certainty: 'sure',
    text: {
      ru: 'В списке 1945 года Солошино названо родным селом Василия, а его отец Яков записан с хутора Исаевка. Солошино упоминается и в рассказах матери. Хутор был в солошинском приходе. Старое Солошино затопило водохранилище, и в начале 1960-х село построили заново у Исаевки. Отмечено современное село.',
      en: 'The 1945 list names Soloshyne as Vasily’s home village, while his father Yakov is recorded as coming from the hamlet of Isaivka. Soloshyne is also mentioned in Natalya Yakovleva’s account. The hamlet belonged to the parish of Soloshyne. Old Soloshyne was flooded by a reservoir, and in the early 1960s the village was rebuilt near Isaivka. The present-day village is marked.',
    },
    people: ['yakov', 'natalya', 'vasily'],
    sources: ['natalya-account', 'yakov-hospital-1915', 'repatriated-1945', 'soloshyne-resettlement'],
    on: { home: { side: 'right', nudge: [3, 1] } },
  },
  {
    id: 'bryhadyrivka',
    name: { ru: 'Григоро-Бригадировка', en: 'Hryhoro-Bryhadyrivka' },
    now: { ru: 'Полтавская область, Украина', en: 'Poltava region, Ukraine' },
    years: { ru: '1923–1930', en: '1923–1930' },
    lat: 48.9669,
    lon: 33.8864,
    family: 'serooki',
    certainty: 'sure',
    text: {
      ru: 'Село Сирооких, соседнее с Солошином. Здесь Василий Степанович держал лавку и скупал зерно, и здесь его семью лишали избирательных прав.',
      en: 'The village of the Sirooki family, next to Soloshyne. Here Vasily Stepanovich kept a shop and bought up grain, and here his family was deprived of voting rights.',
    },
    people: ['vasst', 'efros', 'grigory'],
    sources: ['soloshyne-council-1923', 'rights-1930'],
    on: { home: { side: 'left', nudge: [-3, -1] } },
  },
  {
    id: 'kryvyi-rih',
    name: { ru: 'Кривой Рог', en: 'Kryvyi Rih' },
    now: { ru: 'Днепропетровская область, Украина', en: 'Dnipropetrovsk region, Ukraine' },
    years: { ru: '1941–1944', en: '1941–1944' },
    lat: 47.91,
    lon: 33.39,
    family: 'serooki',
    certainty: 'sure',
    text: {
      ru: 'Отсюда 22 июня 1941 года призвали Василия Скриницу, а в марте 1944-го Григория Сероокого. Здесь же Ефросинья Максимовна ждала вестей о пропавшем сыне. По рассказам матери, в Кривом Роге жили её дед и бабушка. Предстоит установить, Нездемковские или Скриницы.',
      en: 'Vasily Skrynytsia was called up from here on 22 June 1941, and Grigory Serooki in March 1944. Here too Efrosinya Maksimovna waited for news of her missing son. According to Natalya Yakovleva’s account, her grandfather and grandmother lived in Kryvyi Rih. It remains to be established whether they were the Nezdemkovski or the Skrynytsia grandparents.',
    },
    people: ['vasp', 'grigory', 'efros'],
    sources: ['natalya-account', 'vasily-pavlovich-immortal-regiment', 'grigory-losses'],
    on: { home: { side: 'right' } },
  },
  {
    id: 'odesa',
    name: { ru: 'Одесса', en: 'Odesa' },
    now: { ru: 'Украина', en: 'Ukraine' },
    years: { ru: 'война', en: 'wartime' },
    lat: 46.4856,
    lon: 30.7435,
    family: 'skrynytsia',
    certainty: 'sure',
    text: {
      ru: 'По данным «Бессмертного полка», Василий Скриница участвовал в боях за Одессу.',
      en: 'According to the Immortal Regiment website, Vasily Skrynytsia took part in the fighting for Odesa.',
    },
    people: ['vasp'],
    sources: ['vasily-pavlovich-immortal-regiment'],
    on: { home: { side: 'right' }, far: { side: 'left' } },
  },
  {
    id: 'bilhorod',
    name: { ru: 'Белгород-Днестровский', en: 'Bilhorod-Dnistrovskyi' },
    now: { ru: 'Одесская область, Украина', en: 'Odesa region, Ukraine' },
    years: { ru: 'после войны', en: 'after the war' },
    lat: 46.1939,
    lon: 30.3411,
    family: 'skrynytsia',
    certainty: 'guess',
    text: {
      ru: 'Известен по рассказам матери. Здесь жил Василий Скриница или его сын.',
      en: 'Known from Natalya Yakovleva’s account. Vasily Skrynytsia or his son lived here.',
    },
    people: ['vasp'],
    sources: ['natalya-account'],
    on: { home: { side: 'left' } },
  },
  {
    id: 'stalingrad',
    name: { ru: 'Сталинград', en: 'Stalingrad' },
    now: { ru: 'Волгоград, Россия', en: 'Volgograd, Russia' },
    years: { ru: 'война', en: 'wartime' },
    lat: 48.7086,
    lon: 44.5147,
    family: 'skrynytsia',
    certainty: 'sure',
    text: {
      ru: 'По данным «Бессмертного полка», Василий Скриница участвовал в боях за Сталинград и лечился в госпитале в Астрахани.',
      en: 'According to the Immortal Regiment website, Vasily Skrynytsia took part in the fighting for Stalingrad and was treated in a hospital in Astrakhan.',
    },
    people: ['vasp'],
    sources: ['vasily-pavlovich-immortal-regiment'],
    on: { far: { side: 'right' } },
  },
  {
    id: 'prague',
    name: { ru: 'Прага', en: 'Prague' },
    now: { ru: 'Чехия', en: 'Czech Republic' },
    years: { ru: '1945 и наши дни', en: '1945 and the present day' },
    lat: 50.0875,
    lon: 14.4214,
    family: 'skrynytsia',
    certainty: 'sure',
    text: {
      ru: 'Здесь Василий Скриница закончил войну. Сейчас в Праге живёт Юрий Нездемковский.',
      en: 'Vasily Skrynytsia ended the war here. Yuri Nezdemkovski now lives in Prague.',
    },
    people: ['vasp', 'me'],
    sources: ['vasily-pavlovich-immortal-regiment'],
    on: { far: { side: 'top' } },
  },
  {
    id: 'austria',
    name: { ru: 'Австрия', en: 'Austria' },
    now: {
      ru: 'отмечено условно, в списке указана только страна',
      en: 'approximate position, as the list gives only the country',
    },
    years: { ru: '1945', en: '1945' },
    lat: 47.9,
    lon: 16.4,
    family: 'nezdemkovski',
    certainty: 'guess',
    text: {
      ru: 'Василий Нездемковский угнан на принудительные работы 17 марта 1942 года. Освобождён в Австрии 7 апреля 1945 года и зачислен рядовым.',
      en: 'Vasily Nezdemkovski was taken for forced labour on 17 March 1942. He was liberated in Austria on 7 April 1945 and enlisted as a private.',
    },
    people: ['vasily'],
    sources: ['repatriated-1945'],
    on: { far: { side: 'bottom' } },
  },
  {
    id: 'saryagash',
    name: { ru: 'Сарыагач', en: 'Saryagach' },
    now: { ru: 'Сарыагаш, Казахстан', en: 'Saryagash, Kazakhstan' },
    years: { ru: 'с 1961 года или раньше', en: 'from 1961 or earlier' },
    lat: 41.4667,
    lon: 69.1667,
    family: 'nezdemkovski',
    certainty: 'sure',
    text: {
      ru: 'Здесь жили Василий и Клавдия. Здесь же похоронены они и Владимир. Год и причину переезда предстоит установить.',
      en: 'Vasily and Klavdia lived here. They and Vladimir are also buried here. The year of the move and the reason for it remain to be established.',
    },
    people: ['vasily', 'klavdia', 'vladimir'],
    sources: ['gravestones', 'natalya-account', 'vasily-jubilee-1985'],
    on: { far: { side: 'top' } },
  },
])

/** Centre of the home villages: on the far map they merge into one flower. */
export const homeland = { lat: 48.45, lon: 33.5 }

type Stop = Place['id'] | 'homeland'
type RouteData = {
  view: MapView
  family: Family
  label: Both
  /** which arc carries the label, and how far along it */
  labelOn: number
  labelAt?: number
  stops: Stop[]
  bend: number
}
export type Route = Localized<RouteData>

export const routes: Route[] = localize<RouteData[]>([
  {
    view: 'home',
    family: 'skrynytsia',
    label: { ru: 'Василий Скриница', en: 'Vasily Skrynytsia' },
    labelOn: 1,
    stops: ['verblyuzhka', 'kryvyi-rih', 'odesa'],
    bend: 0.16,
  },
  {
    view: 'home',
    family: 'serooki',
    label: { ru: 'Ефросинья и Григорий', en: 'Efrosinya and Grigory' },
    labelOn: 0,
    labelAt: 0.36,
    stops: ['bryhadyrivka', 'kryvyi-rih'],
    bend: 0.14,
  },
  {
    view: 'far',
    family: 'skrynytsia',
    label: { ru: 'Василий Скриница', en: 'Vasily Skrynytsia' },
    labelOn: 1,
    labelAt: 0.6,
    stops: ['homeland', 'odesa', 'stalingrad', 'prague'],
    bend: 0.22,
  },
  {
    view: 'far',
    family: 'nezdemkovski',
    label: { ru: 'Василий Нездемковский', en: 'Vasily Nezdemkovski' },
    labelOn: 1,
    labelAt: 0.5,
    stops: ['homeland', 'austria', 'saryagash'],
    bend: -0.2,
  },
  {
    view: 'far',
    family: 'skrynytsia',
    label: { ru: 'Клавдия', en: 'Klavdia' },
    labelOn: 0,
    labelAt: 0.55,
    stops: ['homeland', 'saryagash'],
    bend: -0.12,
  },
])

type MapLabelData = { text: Both; lat: number; lon: number; water?: boolean }
export const mapLabels = localize<Record<MapView, MapLabelData[]>>({
  home: [
    { text: { ru: 'Чёрное море', en: 'Black Sea' }, lat: 46.0, lon: 32.0, water: true },
    { text: { ru: 'Азовское море', en: 'Sea of Azov' }, lat: 46.25, lon: 36.3, water: true },
    { text: { ru: 'Днепр', en: 'Dnipro' }, lat: 48.0, lon: 35.45, water: true },
    { text: { ru: 'Молдавия', en: 'Moldova' }, lat: 47.3, lon: 28.5 },
    { text: { ru: 'Украина', en: 'Ukraine' }, lat: 49.35, lon: 30.6 },
  ],
  far: [
    { text: { ru: 'Чёрное море', en: 'Black Sea' }, lat: 43.2, lon: 34.5, water: true },
    { text: { ru: 'Каспий', en: 'Caspian Sea' }, lat: 41.5, lon: 51, water: true },
    { text: { ru: 'Украина', en: 'Ukraine' }, lat: 50.6, lon: 30 },
    { text: { ru: 'Россия', en: 'Russia' }, lat: 54.5, lon: 45 },
    { text: { ru: 'Казахстан', en: 'Kazakhstan' }, lat: 48.5, lon: 65 },
    { text: { ru: 'Польша', en: 'Poland' }, lat: 52.3, lon: 19.5 },
  ],
})
