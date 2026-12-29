import { createFamily, lifeLabel } from 'family-engine'
import { createContext, use } from 'react'
import { lang, localize } from '../i18n'
import { colours, type ColourClasses } from '../lib/colours'
import { weave } from './cloth'
import { eventsOf } from './events'
import { relationsOf } from './relations'
import type { Person, Source, TreeData } from './types'

/** Addresses of pictures by path, from `import.meta.glob`. */
export type Images = { scans: Record<string, string>; pages: Record<string, string>; faces: Record<string, string> }
const noImages: Images = { scans: {}, pages: {}, faces: {} }
const find = (images: Record<string, string>, name: string): string | undefined =>
  Object.entries(images).find(([path]) => path.endsWith(`/${name}.jpg`))?.[1]

export type FamilyInfo = ColourClasses & { name: string }
export type FamilyTree = ReturnType<typeof createTree>

/** The facts of one tree, worked out by the engine and put into the language of the page. */
export function createTree(data: TreeData, images = noImages) {
  const { root, unions, evidence = [] } = data
  const personIds = Object.keys(data.people)
  const people: Record<string, Person> = localize(data.people)
  const families: Record<string, FamilyInfo> = Object.fromEntries(
    Object.entries(data.families).map(([id, { name, colour }]) => [id, { name: localize(name), ...colours[colour] }]),
  )
  const sources: Record<string, Source> = localize(data.sources ?? {})
  const family = createFamily<string>({
    root,
    people: data.people,
    unions,
    evidence: evidence.filter((e) => e.kind !== undefined),
  })

  /** The root and their parents are shown larger. */
  const isClosest = (id: string) => id === root || family.mainParentsOf(root).includes(id)
  /** «1912–1958», «р. ок. 1870», «упомянут в 1895» */
  const lifeOf = (id: string): string => localize(lifeLabel(people[id].life, people[id].sex, id === root))

  return {
    data,
    title: localize(data.title),
    intro: localize(data.intro),
    footer: localize(data.footer),
    root,
    family,
    families,
    people,
    personIds,
    byName: personIds.toSorted((a, b) => people[a].name.localeCompare(people[b].name, lang)),
    isClosest,
    lifeOf,
    /** What one person is to another, with the chain of people between them. */
    kinshipOf: (from: string, to: string) => localize(family.kinshipOf(from, to)),
    cloth: weave({ root, family, families, people, personIds, isClosest }),

    events: eventsOf(data),
    relations: relationsOf(evidence, people),
    stories: localize(data.stories ?? []),
    map: localize(data.map),
    scans: localize(data.scans ?? []),
    sources,
    sourceIds: Object.keys(sources),
    questions: localize(data.questions ?? []),
    todos: localize(data.todos ?? []),
    doubts: localize(data.doubts ?? []),
    searches: localize(data.searches ?? []),

    scanUrl: (file: string) => find(images.scans, file),
    /** The whole archive page, when we have it. */
    pageUrl: (file: string) => find(images.pages, file),
    /** Face crop shown on the tree. */
    faceUrl: (id: string) => find(images.faces, id),
  }
}

export const TreeContext = createContext<FamilyTree | null>(null)
/** The tree of this page. */
export function useTree(): FamilyTree {
  const tree = use(TreeContext)
  if (!tree) throw new Error('No tree on this page')
  return tree
}
