export enum Family {
  Shipko = 'shipko',
  Nezdemkovski = 'nezdemkovski',
}

export enum PersonId {
  Ekaterina = 'ekaterina',
  Yuri = 'yuri',
}

export type Ids = { person: PersonId; family: Family; source: never; scan: never; place: never }
