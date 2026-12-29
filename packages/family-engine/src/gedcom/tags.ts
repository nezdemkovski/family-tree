/** The part of GEDCOM 5.5.1 that we write and read. */
export enum Tag {
  Birth = 'BIRT',
  Charset = 'CHAR',
  Child = 'CHIL',
  ChildInFamily = 'FAMC',
  Concatenation = 'CONC',
  Continuation = 'CONT',
  Date = 'DATE',
  Death = 'DEAT',
  Divorce = 'DIV',
  End = 'TRLR',
  Event = 'EVEN',
  Family = 'FAM',
  Form = 'FORM',
  Gedcom = 'GEDC',
  Head = 'HEAD',
  Husband = 'HUSB',
  Individual = 'INDI',
  Language = 'LANG',
  Marriage = 'MARR',
  MarriedName = '_MARNM',
  Name = 'NAME',
  Note = 'NOTE',
  ParentInFamily = 'FAMS',
  Pedigree = 'PEDI',
  Publication = 'PUBL',
  Sex = 'SEX',
  Source = 'SOUR',
  Submitter = 'SUBM',
  Title = 'TITL',
  Type = 'TYPE',
  Version = 'VERS',
  Wife = 'WIFE',
}

export enum NameType {
  Birth = 'birth',
  Married = 'married',
}

export enum Pedigree {
  Birth = 'birth',
  Adopted = 'adopted',
}

/** Facts that GEDCOM has no tag for. */
export enum EventType {
  Missing = 'Missing',
  Mentioned = 'Mentioned',
  Other = 'Event',
}

export enum GedcomLanguage {
  Russian = 'Russian',
  English = 'English',
}
