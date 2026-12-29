import { localize, type Both, type Localized } from '../i18n'
import { MapView } from '../lib/geo'
import { Family, PersonId, PlaceId, SourceId } from './ids'

export enum Side {
  Left = 'left',
  Right = 'right',
  Top = 'top',
  Bottom = 'bottom',
}
type PlaceData = {
  id: PlaceId
  name: Both
  /** where it is today */
  now: Both
  years: Both
  lat: number
  lon: number
  family: Family
  /** a document names the place; otherwise it is known from the family or only approximately */
  isDocumented: boolean
  text: Both
  people: PersonId[]
  sources: SourceId[]
  /** which map shows it, label side, and how many cells to nudge the flower */
  on: Partial<Record<MapView, { side: Side; nudge?: [number, number] }>>
}

export type Place = Localized<PlaceData>

export const places: Place[] = localize<PlaceData[]>([
  {
    id: PlaceId.Verblyuzhka,
    name: { ru: 'Верблюжка', en: 'Verbliuzhka' },
    now: { ru: 'Кировоградская область, Украина', en: 'Kirovohrad region, Ukraine' },
    years: { ru: 'с 1794 года', en: 'from 1794' },
    lat: 48.3614,
    lon: 32.8842,
    family: Family.Skrynytsia,
    isDocumented: true,
    text: {
      ru: 'Родное село Скриниц. Все метрики семьи отсюда: свадьбы, крестины и похороны с 1794 года. По рассказам матери, отсюда родом и Клавдия. С 1980 по 1988 год село называлось Погребняково.',
      en: 'The home village of the Skrynytsia family. All the family’s parish register entries come from here: weddings, baptisms and burials from 1794 onwards. According to Natalya Yakovleva’s account, Klavdia also came from here. From 1980 to 1988 the village was called Pohrebniakove.',
    },
    people: [
      PersonId.Gavrilo,
      PersonId.Leta,
      PersonId.Ivan,
      PersonId.Pelageya,
      PersonId.Rodion,
      PersonId.Pavel,
      PersonId.Paraskeva,
      PersonId.Maria,
      PersonId.Klavdia,
    ],
    sources: [SourceId.Reg1908Marriage2, SourceId.NatalyaAccount, SourceId.Reg1794Marriage18],
    on: { [MapView.Home]: { side: Side.Left } },
  },
  {
    id: PlaceId.Soloshyno,
    name: { ru: 'Солошино и хутор Исаевка', en: 'Soloshyne and Isaivka' },
    now: { ru: 'Полтавская область, Украина', en: 'Poltava region, Ukraine' },
    years: { ru: '1915–1942', en: '1915–1942' },
    lat: 48.9533,
    lon: 33.9456,
    family: Family.Nezdemkovski,
    isDocumented: true,
    text: {
      ru: 'В списке 1945 года Солошино названо родным селом Василия, а его отец Яков записан с хутора Исаевка. Солошино упоминается и в рассказах матери. Хутор был в солошинском приходе. Старое Солошино затопило водохранилище, и в начале 1960-х село построили заново у Исаевки. Отмечено современное село.',
      en: 'The 1945 list names Soloshyne as Vasily’s home village, while his father Yakov is recorded as coming from the hamlet of Isaivka. Soloshyne is also mentioned in Natalya Yakovleva’s account. The hamlet belonged to the parish of Soloshyne. Old Soloshyne was flooded by a reservoir, and in the early 1960s the village was rebuilt near Isaivka. The present-day village is marked.',
    },
    people: [PersonId.Yakov, PersonId.Natalya, PersonId.Vasily],
    sources: [
      SourceId.NatalyaAccount,
      SourceId.YakovHospital1915,
      SourceId.Repatriated1945,
      SourceId.SoloshyneResettlement,
    ],
    on: { [MapView.Home]: { side: Side.Right, nudge: [3, 1] } },
  },
  {
    id: PlaceId.Bryhadyrivka,
    name: { ru: 'Григоро-Бригадировка', en: 'Hryhoro-Bryhadyrivka' },
    now: { ru: 'Полтавская область, Украина', en: 'Poltava region, Ukraine' },
    years: { ru: '1923–1930', en: '1923–1930' },
    lat: 48.9669,
    lon: 33.8864,
    family: Family.Serooki,
    isDocumented: true,
    text: {
      ru: 'Село Сирооких, соседнее с Солошином. Здесь Василий Степанович держал лавку и скупал зерно, и здесь его семью лишали избирательных прав.',
      en: 'The village of the Sirooki family, next to Soloshyne. Here Vasily Stepanovich kept a shop and bought up grain, and here his family was deprived of voting rights.',
    },
    people: [PersonId.VasilyStepanovich, PersonId.Efrosinya, PersonId.Grigory],
    sources: [SourceId.SoloshyneCouncil1923, SourceId.Rights1930],
    on: { [MapView.Home]: { side: Side.Left, nudge: [-3, -1] } },
  },
  {
    id: PlaceId.KryvyiRih,
    name: { ru: 'Кривой Рог', en: 'Kryvyi Rih' },
    now: { ru: 'Днепропетровская область, Украина', en: 'Dnipropetrovsk region, Ukraine' },
    years: { ru: '1941–1944', en: '1941–1944' },
    lat: 47.91,
    lon: 33.39,
    family: Family.Serooki,
    isDocumented: true,
    text: {
      ru: 'Отсюда 22 июня 1941 года призвали Василия Скриницу, а в марте 1944-го Григория Сероокого. Здесь же Ефросинья Максимовна ждала вестей о пропавшем сыне. По рассказам матери, в Кривом Роге жили её дед и бабушка. Предстоит установить, Нездемковские или Скриницы.',
      en: 'Vasily Skrynytsia was called up from here on 22 June 1941, and Grigory Serooki in March 1944. Here too Efrosinya Maksimovna waited for news of her missing son. According to Natalya Yakovleva’s account, her grandfather and grandmother lived in Kryvyi Rih. It remains to be established whether they were the Nezdemkovski or the Skrynytsia grandparents.',
    },
    people: [PersonId.VasilyPavlovich, PersonId.Grigory, PersonId.Efrosinya],
    sources: [SourceId.NatalyaAccount, SourceId.VasilyPavlovichImmortalRegiment, SourceId.GrigoryLosses],
    on: { [MapView.Home]: { side: Side.Right } },
  },
  {
    id: PlaceId.Odesa,
    name: { ru: 'Одесса', en: 'Odesa' },
    now: { ru: 'Украина', en: 'Ukraine' },
    years: { ru: 'война', en: 'wartime' },
    lat: 46.4856,
    lon: 30.7435,
    family: Family.Skrynytsia,
    isDocumented: true,
    text: {
      ru: 'По данным «Бессмертного полка», Василий Скриница участвовал в боях за Одессу.',
      en: 'According to the Immortal Regiment website, Vasily Skrynytsia took part in the fighting for Odesa.',
    },
    people: [PersonId.VasilyPavlovich],
    sources: [SourceId.VasilyPavlovichImmortalRegiment],
    on: { [MapView.Home]: { side: Side.Right }, [MapView.Far]: { side: Side.Left } },
  },
  {
    id: PlaceId.Bilhorod,
    name: { ru: 'Белгород-Днестровский', en: 'Bilhorod-Dnistrovskyi' },
    now: { ru: 'Одесская область, Украина', en: 'Odesa region, Ukraine' },
    years: { ru: 'после войны', en: 'after the war' },
    lat: 46.1939,
    lon: 30.3411,
    family: Family.Skrynytsia,
    isDocumented: false,
    text: {
      ru: 'Известен по рассказам матери. Здесь жил Василий Скриница или его сын.',
      en: 'Known from Natalya Yakovleva’s account. Vasily Skrynytsia or his son lived here.',
    },
    people: [PersonId.VasilyPavlovich],
    sources: [SourceId.NatalyaAccount],
    on: { [MapView.Home]: { side: Side.Left } },
  },
  {
    id: PlaceId.Stalingrad,
    name: { ru: 'Сталинград', en: 'Stalingrad' },
    now: { ru: 'Волгоград, Россия', en: 'Volgograd, Russia' },
    years: { ru: 'война', en: 'wartime' },
    lat: 48.7086,
    lon: 44.5147,
    family: Family.Skrynytsia,
    isDocumented: true,
    text: {
      ru: 'По данным «Бессмертного полка», Василий Скриница участвовал в боях за Сталинград и лечился в госпитале в Астрахани.',
      en: 'According to the Immortal Regiment website, Vasily Skrynytsia took part in the fighting for Stalingrad and was treated in a hospital in Astrakhan.',
    },
    people: [PersonId.VasilyPavlovich],
    sources: [SourceId.VasilyPavlovichImmortalRegiment],
    on: { [MapView.Far]: { side: Side.Right } },
  },
  {
    id: PlaceId.Prague,
    name: { ru: 'Прага', en: 'Prague' },
    now: { ru: 'Чехия', en: 'Czech Republic' },
    years: { ru: '1945 и наши дни', en: '1945 and the present day' },
    lat: 50.0875,
    lon: 14.4214,
    family: Family.Skrynytsia,
    isDocumented: true,
    text: {
      ru: 'Здесь Василий Скриница закончил войну. Сейчас в Праге живёт Юрий Нездемковский.',
      en: 'Vasily Skrynytsia ended the war here. Yuri Nezdemkovski now lives in Prague.',
    },
    people: [PersonId.VasilyPavlovich, PersonId.Yuri],
    sources: [SourceId.VasilyPavlovichImmortalRegiment],
    on: { [MapView.Far]: { side: Side.Top } },
  },
  {
    id: PlaceId.Austria,
    name: { ru: 'Австрия', en: 'Austria' },
    now: {
      ru: 'отмечено условно, в списке указана только страна',
      en: 'approximate position, as the list gives only the country',
    },
    years: { ru: '1945', en: '1945' },
    lat: 47.9,
    lon: 16.4,
    family: Family.Nezdemkovski,
    isDocumented: false,
    text: {
      ru: 'Василий Нездемковский угнан на принудительные работы 17 марта 1942 года. Освобождён в Австрии 7 апреля 1945 года и зачислен рядовым.',
      en: 'Vasily Nezdemkovski was taken for forced labour on 17 March 1942. He was liberated in Austria on 7 April 1945 and enlisted as a private.',
    },
    people: [PersonId.Vasily],
    sources: [SourceId.Repatriated1945],
    on: { [MapView.Far]: { side: Side.Bottom } },
  },
  {
    id: PlaceId.Saryagash,
    name: { ru: 'Сарыагач', en: 'Saryagach' },
    now: { ru: 'Сарыагаш, Казахстан', en: 'Saryagash, Kazakhstan' },
    years: { ru: 'с 1961 года или раньше', en: 'from 1961 or earlier' },
    lat: 41.4667,
    lon: 69.1667,
    family: Family.Nezdemkovski,
    isDocumented: true,
    text: {
      ru: 'Здесь жили Василий и Клавдия. Здесь же похоронены они и Владимир. Год и причину переезда предстоит установить.',
      en: 'Vasily and Klavdia lived here. They and Vladimir are also buried here. The year of the move and the reason for it remain to be established.',
    },
    people: [PersonId.Vasily, PersonId.Klavdia, PersonId.Vladimir],
    sources: [SourceId.Gravestones, SourceId.NatalyaAccount, SourceId.VasilyJubilee1985],
    on: { [MapView.Far]: { side: Side.Top } },
  },
  {
    id: PlaceId.Rakitinka,
    name: { ru: 'Ракитинка', en: 'Rakitinka' },
    now: { ru: 'Омский район, Омская область, Россия', en: 'Omsk district, Omsk region, Russia' },
    years: { ru: '1931', en: '1931' },
    lat: 55.0981,
    lon: 73.4189,
    family: Family.Yakovlev,
    isDocumented: false,
    text: {
      ru: 'По данным семьи, здесь у Александра Павловича и Варвары Сергеевны Яковлевых родился сын Николай. Деревню основали в 1922 году.',
      en: 'According to the family, Nikolai, the son of Aleksandr Pavlovich and Varvara Sergeevna Yakovlev, was born here. The village was founded in 1922.',
    },
    people: [PersonId.AleksandrPavlovich, PersonId.Varvara, PersonId.Nikolai],
    sources: [SourceId.OmskApplication2017, SourceId.Rakitinka],
    on: { [MapView.Far]: { side: Side.Left } },
  },
  {
    id: PlaceId.Almaty,
    name: { ru: 'Алматы', en: 'Almaty' },
    now: { ru: 'Казахстан, до 1993 года Алма-Ата', en: 'Kazakhstan, called Alma-Ata until 1993' },
    years: { ru: 'с 1958 года или раньше', en: 'from 1958 or earlier' },
    lat: 43.2567,
    lon: 76.9286,
    family: Family.Yakovlev,
    isDocumented: true,
    text: {
      ru: 'Здесь жили Николай Александрович и Валентина Степановна Яковлевы. В 1958 году у них родился сын Александр. В 1982 году здесь умер Николай Александрович, а в 1989 году родился Юрий Нездемковский.',
      en: 'Nikolai Aleksandrovich and Valentina Stepanovna Yakovlev lived here. Their son Aleksandr was born in 1958. Nikolai Aleksandrovich died here in 1982, and Yuri Nezdemkovski was born here in 1989.',
    },
    people: [PersonId.Nikolai, PersonId.Valentina, PersonId.Aleksandr, PersonId.Yuri],
    sources: [SourceId.AleksandrBirth1958, SourceId.NikolaiDeath1982],
    on: { [MapView.Far]: { side: Side.Top } },
  },
])

/** Centre of the home villages: on the far map they merge into one flower. */
export const homeland = { lat: 48.45, lon: 33.5 }

type RouteData = {
  view: MapView
  family: Family
  label: Both
  /** which arc carries the label, and how far along it */
  labelOn: number
  labelAt?: number
  stops: PlaceId[]
  bend: number
}
type Route = Localized<RouteData>

export const routes: Route[] = localize<RouteData[]>([
  {
    view: MapView.Home,
    family: Family.Skrynytsia,
    label: { ru: 'Василий Скриница', en: 'Vasily Skrynytsia' },
    labelOn: 1,
    stops: [PlaceId.Verblyuzhka, PlaceId.KryvyiRih, PlaceId.Odesa],
    bend: 0.16,
  },
  {
    view: MapView.Home,
    family: Family.Serooki,
    label: { ru: 'Ефросинья и Григорий', en: 'Efrosinya and Grigory' },
    labelOn: 0,
    labelAt: 0.36,
    stops: [PlaceId.Bryhadyrivka, PlaceId.KryvyiRih],
    bend: 0.14,
  },
  {
    view: MapView.Far,
    family: Family.Skrynytsia,
    label: { ru: 'Василий Скриница', en: 'Vasily Skrynytsia' },
    labelOn: 1,
    labelAt: 0.6,
    stops: [PlaceId.Homeland, PlaceId.Odesa, PlaceId.Stalingrad, PlaceId.Prague],
    bend: 0.22,
  },
  {
    view: MapView.Far,
    family: Family.Nezdemkovski,
    label: { ru: 'Василий Нездемковский', en: 'Vasily Nezdemkovski' },
    labelOn: 1,
    labelAt: 0.5,
    stops: [PlaceId.Homeland, PlaceId.Austria, PlaceId.Saryagash],
    bend: -0.2,
  },
  {
    view: MapView.Far,
    family: Family.Skrynytsia,
    label: { ru: 'Клавдия', en: 'Klavdia' },
    labelOn: 0,
    labelAt: 0.55,
    stops: [PlaceId.Homeland, PlaceId.Saryagash],
    bend: -0.12,
  },
  {
    view: MapView.Far,
    family: Family.Yakovlev,
    label: { ru: 'Николай Яковлев', en: 'Nikolai Yakovlev' },
    labelOn: 0,
    labelAt: 0.45,
    stops: [PlaceId.Rakitinka, PlaceId.Almaty],
    bend: 0.12,
  },
])

type MapLabelData = { text: Both; lat: number; lon: number; water?: boolean }
export const mapLabels = localize<Record<MapView, MapLabelData[]>>({
  [MapView.Home]: [
    { text: { ru: 'Чёрное море', en: 'Black Sea' }, lat: 46.0, lon: 32.0, water: true },
    { text: { ru: 'Азовское море', en: 'Sea of Azov' }, lat: 46.25, lon: 36.3, water: true },
    { text: { ru: 'Днепр', en: 'Dnipro' }, lat: 48.0, lon: 35.45, water: true },
    { text: { ru: 'Молдавия', en: 'Moldova' }, lat: 47.3, lon: 28.5 },
    { text: { ru: 'Украина', en: 'Ukraine' }, lat: 49.35, lon: 30.6 },
  ],
  [MapView.Far]: [
    { text: { ru: 'Чёрное море', en: 'Black Sea' }, lat: 43.2, lon: 34.5, water: true },
    { text: { ru: 'Каспий', en: 'Caspian Sea' }, lat: 41.5, lon: 51, water: true },
    { text: { ru: 'Украина', en: 'Ukraine' }, lat: 50.6, lon: 30 },
    { text: { ru: 'Россия', en: 'Russia' }, lat: 54.5, lon: 45 },
    { text: { ru: 'Казахстан', en: 'Kazakhstan' }, lat: 48.5, lon: 65 },
    { text: { ru: 'Польша', en: 'Poland' }, lat: 52.3, lon: 19.5 },
  ],
})
