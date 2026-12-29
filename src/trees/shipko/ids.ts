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
  Order1943 = 'order-1943',
  Award1944 = 'award-1944',
  Award1945 = 'award-1945',
  EmelyanRoadOfMemory = 'emelyan-road-of-memory',
  Birth1873Anna = 'birth-1873-anna',
  Birth1881Konstantin = 'birth-1881-konstantin',
  Birth1890Agrippina = 'birth-1890-agrippina',
  Marriage1909 = 'marriage-1909',
  Birth1909Ekaterina = 'birth-1909-ekaterina',
  Birth1911Nadezhda = 'birth-1911-nadezhda',
  Birth1912Maria = 'birth-1912-maria',
  Birth1913Aleksandr = 'birth-1913-aleksandr',
  Birth1915Nikolay = 'birth-1915-nikolay',
  IndexShentyapin = 'index-shentyapin',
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
  Emelyan1902 = '1902-emelyan-rozhdenie',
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
  Melitopol = 'melitopol',
  Shvedovka = 'shvedovka',
  Bel = 'bel',
  Horlivka = 'horlivka',
  Gulkevichi = 'gulkevichi',
  Berlin = 'berlin',
  Homeland = 'homeland',
}

export type Ids = { person: PersonId; family: Family; source: SourceId; scan: ScanId; place: PlaceId }
