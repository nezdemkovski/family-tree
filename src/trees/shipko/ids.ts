// Permanent names of everything the data refers to. The values end up in links and file names.

/** Families, in the order of the filter buttons. */
export enum Family {
  Shipko = 'shipko',
  Shentyabin = 'shentyabin',
  Todorov = 'todorov',
  Zaryankin = 'zaryankin',
  Lebedev = 'lebedev',
  Nezdemkovski = 'nezdemkovski',
}

export enum PersonId {
  KonstantinShipka = 'konstantin-shipka',
  Nikolay = 'nikolay',
  Lidia = 'lidia',
  Pyotr = 'pyotr',
  Fedot = 'fedot',
  Fyodor = 'fyodor',
  Daniil = 'daniil',
  Vasily = 'vasily',
  Emelyan = 'emelyan',
  Georgy = 'georgy',
  Dmitry = 'dmitry',
  FyodorFyodorovich = 'fyodor-fyodorovich',
  Leonid = 'leonid',
  AntonShentyapin = 'anton-shentyapin',
  Ermolay = 'ermolay',
  Evfrosinia = 'evfrosinia',
  PyotrAvdeev = 'pyotr-avdeev',
  AnnaAvdeeva = 'anna-avdeeva',
  Kornily = 'kornily',
  MariaPopova = 'maria-popova',
  Konstantin = 'konstantin',
  Agrippina = 'agrippina',
  AnnaErmolaevna = 'anna-ermolaevna',
  GeorgyErmolaevich = 'georgy-ermolaevich',
  FyodorErmolaevich = 'fyodor-ermolaevich',
  Tamara = 'tamara',
  Ekaterina1909 = 'ekaterina-1909',
  Nadezhda = 'nadezhda',
  Maria1912 = 'maria-1912',
  Aleksandr = 'aleksandr',
  Nikolay1915 = 'nikolay-1915',
  Egor = 'egor',
  Efrem = 'efrem',
  Maria = 'maria',
  Anatoly = 'anatoly',
  Alla = 'alla',
  FyodorZaryankin = 'fyodor-zaryankin',
  Elena = 'elena',
  Andrey = 'andrey',
  Natalya = 'natalya',
  Ekaterina = 'ekaterina',
  Yuri = 'yuri',
}

/** The number of a source on the page comes from the order in sources.ts. */
export enum SourceId {
  FamilyAccount = 'family-account',
  Birth1897Georgy = 'birth-1897-georgy',
  Birth1902Dmitry = 'birth-1902-dmitry',
  Birth1902Emelyan = 'birth-1902-emelyan',
  Birth1916Klavdia = 'birth-1916-klavdia',
  IndexShipka = 'index-shipka',
  CrimeaMemoryBook = 'crimea-memory-book',
  GeorgyLosses = 'georgy-losses',
  DmitryCaptivity = 'dmitry-captivity',
  FyodorLosses = 'fyodor-losses',
  Marriage1893Nikolay = 'marriage-1893-nikolay',
  Death1905Lidia = 'death-1905-lidia',
  Marriage1906Nikolay = 'marriage-1906-nikolay',
  IndexShibka = 'index-shibka',
  AkimLosses = 'akim-losses',
  IvanLosses = 'ivan-losses',
  Order1943 = 'order-1943',
  Award1944 = 'award-1944',
  Award1945 = 'award-1945',
  EmelyanRoadOfMemory = 'emelyan-road-of-memory',
  Birth1844Yakov = 'birth-1844-yakov',
  Birth1857Agafia = 'birth-1857-agafia',
  Birth1873Anna = 'birth-1873-anna',
  Birth1875Agrippina = 'birth-1875-agrippina',
  Marriage1877Artemy = 'marriage-1877-artemy',
  Birth1881Konstantin = 'birth-1881-konstantin',
  Birth1890Agrippina = 'birth-1890-agrippina',
  Birth1863Lyubov = 'birth-1863-lyubov',
  Marriage1871Yakov = 'marriage-1871-yakov',
  Birth1878Konstantin = 'birth-1878-konstantin',
  Marriage1878Pyotr = 'marriage-1878-pyotr',
  Birth1879Ioann = 'birth-1879-ioann',
  Marriage1881Maria = 'marriage-1881-maria',
  Birth1881Lyubov = 'birth-1881-lyubov',
  Birth1888Georgy = 'birth-1888-georgy',
  Birth1896Anna = 'birth-1896-anna',
  Deaths1899 = 'deaths-1899',
  IndexAvdeev = 'index-avdeev',
  IndexKovaleridze = 'index-kovaleridze',
  SculptorKavaleridze = 'sculptor-kavaleridze',
  Marriage1909 = 'marriage-1909',
  Birth1909Ekaterina = 'birth-1909-ekaterina',
  Birth1911Nadezhda = 'birth-1911-nadezhda',
  Birth1912Maria = 'birth-1912-maria',
  Birth1913Aleksandr = 'birth-1913-aleksandr',
  Birth1915Nikolay = 'birth-1915-nikolay',
  IndexShentyapin = 'index-shentyapin',
  IndexShentyapinMelitopol = 'index-shentyapin-melitopol',
  KonstantinAntonovich = 'konstantin-antonovich',
  NobleFamilies = 'noble-families',
  ArsenLosses = 'arsen-losses',
  BelRadzima = 'bel-radzima',
  AlekseyZhivzhir = 'aleksey-zhivzhir',
  IndexZhivzhir = 'index-zhivzhir',
}

/** The value is the file name in images/scans. */
export enum ScanId {
  Anna1873 = '1873-anna-kupecheskiy-syn',
  Maria1881 = '1881-maria-kovaleridze-brak',
  Pyotr1881 = '1881-pyotr-avdeev-poruchitel',
  Nikolay1893 = '1893-nikolay-lidia-brak',
  Emelyan1902 = '1902-emelyan-rozhdenie',
  Lidia1905 = '1905-lidia-smert',
  Nikolay1906 = '1906-nikolay-anastasia-brak',
  Marriage1909 = '1909-konstantin-agrippina-brak',
  Klavdia1916 = '1916-klavdia-shvedovka',
  Emelyan1943 = '1943-emelyan-za-otvagu',
  Emelyan1945 = '1945-emelyan-berlin',
}

/** Places on the map. The homeland is the centre of the home villages. */
export enum PlaceId {
  SemKolodezei = 'sem-kolodezei',
  KopKipchak = 'kop-kipchak',
  Karangit = 'karangit',
  SheikhEli = 'sheikh-eli',
  Saly = 'saly',
  Melitopol = 'melitopol',
  Shvedovka = 'shvedovka',
  Novopetrivka = 'novopetrivka',
  Bel = 'bel',
  Horlivka = 'horlivka',
  Gulkevichi = 'gulkevichi',
  Berlin = 'berlin',
  Homeland = 'homeland',
}

/** People outside the tree who are named in the texts. */
export enum OutsiderId {
  KlavdiaShipka = 'klavdia-shipka',
  PyotrPopov = 'pyotr-popov',
  IvanAvdeev = 'ivan-avdeev',
  YakovAvdeev = 'yakov-avdeev',
  PyotrIvanovichAvdeev = 'pyotr-ivanovich-avdeev',
  AlekseyZhivzhir = 'aleksey-zhivzhir',
  KonstantinAntonovich = 'konstantin-antonovich',
  FyodorPetrovich = 'fyodor-petrovich',
  ArtemyAndreevich = 'artemy-andreevich',
  IlyaFyodorovich = 'ilya-fyodorovich',
  IvanKavaleridze = 'ivan-kavaleridze',
}

/** Events told in full. Family stories refer to them. */
export enum EventId {
  MariaMarriage1881 = 'maria-marriage-1881',
  AvdeevDeaths1899 = 'avdeev-deaths-1899',
  KonstantinMarriage1909 = 'konstantin-marriage-1909',
  KlavdiaBirth1916 = 'klavdia-birth-1916',
  EmelyanCallUp1941 = 'emelyan-call-up-1941',
  GeorgyCallUp1941 = 'georgy-call-up-1941',
  EmelyanDonets1943 = 'emelyan-donets-1943',
  EmelyanVistula1944 = 'emelyan-vistula-1944',
  EmelyanBerlin1945 = 'emelyan-berlin-1945',
}

export type Ids = {
  person: PersonId
  outsider: OutsiderId
  event: EventId
  family: Family
  source: SourceId
  scan: ScanId
  place: PlaceId
}
