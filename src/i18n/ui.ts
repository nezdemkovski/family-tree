import { localize, type Both } from '.'

/** Parts of the page. The values are their addresses. */
export enum Section {
  Tree = 'tree',
  Stories = 'stories',
  Map = 'map',
  Years = 'years',
  Scans = 'scans',
  Proof = 'proof',
  Ask = 'ask',
  Doubts = 'doubts',
  Sources = 'sources',
}

/** Everything the interface says. Texts about the family live in src/data. */
export const ui = localize({
  otherLanguage: { ru: 'English', en: 'Русский' },
  sections: { ru: 'Разделы', en: 'Sections' },
  nav: {
    [Section.Tree]: { ru: 'Древо', en: 'Tree' },
    [Section.Stories]: { ru: 'Истории семей', en: 'Family stories' },
    [Section.Map]: { ru: 'Карта', en: 'Map' },
    [Section.Years]: { ru: 'Хронология', en: 'Timeline' },
    [Section.Scans]: { ru: 'Документы', en: 'Documents' },
    [Section.Proof]: { ru: 'Доказательства', en: 'Evidence' },
    [Section.Ask]: { ru: 'Вопросы', en: 'Questions' },
    [Section.Doubts]: { ru: 'Расхождения', en: 'Discrepancies' },
    [Section.Sources]: { ru: 'Источники', en: 'Sources' },
  } satisfies Record<Section, Both>,
  footer: {
    ru: 'Исследование продолжается: отдельные записи могли быть пропущены и на просмотренных страницах. О ныне живущих родственниках указаны только имя, год рождения и родство. По состоянию на 29 декабря 2026 года.',
    en: 'The research continues: single entries may have been missed even on the pages already examined. For living relatives, only the name, year of birth and relationship are given. As of 29 December 2026.',
  },
  tree: {
    title: { ru: 'Семейное древо', en: 'Family Tree' },
    intro: {
      ru: 'Родословная составлена по архивным документам с 1794 года. Нажмите на цветок, чтобы открыть биографию, документы и источники.',
      en: 'A genealogy based on archive records dating back to 1794. Select a flower to open a biography with its documents and sources.',
    },
    sure: { ru: 'подтверждено', en: 'confirmed' },
    likely: { ru: 'вероятно', en: 'likely' },
    guess: { ru: 'предположение', en: 'hypothesis' },
    filter: { ru: 'Показать семью', en: 'Show family' },
    find: { ru: 'Найти человека', en: 'Find a person' },
    label: { ru: 'Семейное древо, прокручивается вбок', en: 'Family tree, scrolls sideways' },
  },
  stories: {
    openScan: { ru: 'Открыть скан:', en: 'Open scan:' },
  },
  map: {
    title: { ru: 'География семьи', en: 'Family Places' },
    intro: {
      ru: 'Нажмите на цветок, чтобы узнать, как место связано с семьёй. Линии условные: они соединяют места, где жили и служили члены семьи. Границы и названия стран современные.',
      en: 'Select a flower to see how a place is connected with the family. The lines are schematic: they link places where family members lived and served. Borders and country names are modern.',
    },
    filter: { ru: 'Какая карта', en: 'Choose a map' },
    home: { ru: 'Родные места', en: 'Home region' },
    far: { ru: 'Все места', en: 'All places' },
    label: { ru: 'Карта, прокручивается вбок', en: 'Map, scrolls sideways' },
    openStreetMap: { ru: 'Открыть на карте OpenStreetMap', en: 'Open in OpenStreetMap' },
  },
  timeline: {
    title: { ru: 'Хронология', en: 'Timeline' },
    intro: {
      ru: 'Даты до февраля 1918 года приведены по старому стилю.',
      en: 'Dates before February 1918 follow the Old Style (Julian) calendar.',
    },
    filter: { ru: 'События семьи', en: 'Events of the family' },
  },
  scans: {
    title: { ru: 'Фотографии и документы', en: 'Photographs and Documents' },
    intro: {
      ru: 'Нажмите на изображение, чтобы открыть его, и ещё раз, чтобы увеличить. Для многих записей доступна вся страница книги. Листать можно стрелками.',
      en: 'Select an image to open it, and again to enlarge it. For many entries the whole page of the register is available. Use the arrow keys to move between images.',
    },
    filter: { ru: 'Документы семьи', en: 'Documents of the family' },
    dialog: { ru: 'Скан документа', en: 'Document scan' },
    previous: { ru: 'Назад', en: 'Previous' },
    next: { ru: 'Вперёд', en: 'Next' },
    zoomIn: { ru: 'Приблизить', en: 'Zoom in' },
    zoomOut: { ru: 'Уменьшить', en: 'Zoom out' },
    wholePage: { ru: 'Вся страница', en: 'Whole page' },
    entryOnly: { ru: 'Только запись', en: 'Entry only' },
  },
  proof: {
    title: { ru: 'Доказательства родства', en: 'Evidence of Kinship' },
    intro: {
      ru: '«Подтверждено»: совпадают несколько независимых источников. «Документ»: родство прямо указано в одном источнике. «Вероятно»: вывод сделан по косвенным признакам.',
      en: '“Confirmed”: several independent sources agree. “Document”: one source states the relationship directly. “Likely”: concluded from indirect evidence.',
    },
    filter: { ru: 'Степень надёжности', en: 'Level of certainty' },
    all: { ru: 'Все связи', en: 'All links' },
    sure: { ru: 'Подтверждено', en: 'Confirmed' },
    likely: { ru: 'Вероятно', en: 'Likely' },
    open: { ru: 'Открытые вопросы', en: 'Open questions' },
    link: { ru: 'Связь', en: 'Link' },
    reason: { ru: 'Основание', en: 'Grounds' },
    certainty: { ru: 'Надёжность', en: 'Certainty' },
  },
  ask: {
    title: { ru: 'Вопросы для уточнения', en: 'Questions to Clarify' },
    intro: {
      ru: 'Сведения, которые могли сохраниться в семье. Отметки хранятся только в этом браузере.',
      en: 'Details that may still be remembered in the family. Ticks are stored only in this browser.',
    },
    copy: { ru: 'Скопировать вопросы', en: 'Copy the questions' },
    copied: { ru: 'Скопировано', en: 'Copied' },
    copyFailed: {
      ru: 'Не удалось скопировать, выделите текст вручную',
      en: 'Could not copy, please select the text manually',
    },
    todos: { ru: 'Документы, которые предстоит запросить', en: 'Records Still to Be Requested' },
  },
  doubts: {
    title: { ru: 'Расхождения в источниках', en: 'Discrepancies Between Sources' },
    searches: { ru: 'Результаты поисков', en: 'Search Results' },
    where: { ru: 'Источник', en: 'Source' },
    what: { ru: 'Предмет поиска', en: 'Searched for' },
    result: { ru: 'Результат', en: 'Result' },
  },
  sources: { ru: 'Источники', en: 'Sources' },
  download: { ru: 'Скачать древо в формате GEDCOM', en: 'Download the tree as GEDCOM' },
  downloadNote: {
    ru: 'Файл открывают программы и сайты для родословных.',
    en: 'Genealogy programs and websites can open this file.',
  },
  person: {
    close: { ru: 'Закрыть', en: 'Close' },
    openPhoto: { ru: 'Открыть фотографию', en: 'Open the photograph' },
    relatives: { ru: 'Родственники', en: 'Relatives' },
    timeline: { ru: 'Хронология', en: 'Timeline' },
    papers: { ru: 'Документы и фотографии', en: 'Documents and photographs' },
    kinship: { ru: 'Степень родства', en: 'Kinship' },
    kinshipWith: { ru: 'По отношению к кому', en: 'In relation to' },
    noKinship: { ru: 'Связь не найдена', en: 'No connection found' },
  },
})
