import { createFamily, lifeLabel } from 'family-engine'
import { createContext, use } from 'react'
import { lang, localize } from '../i18n'
import { colours, type ColourClasses } from '../lib/colours'
import { linkTo } from '../lib/pages'
import { weave } from './cloth'
import { eventsOf } from './events'
import { labelOf } from './label'
import { relationsOf } from './relations'
import { storiesOf } from './stories'
import type { Outsider, Person, Source, TreeData } from './types'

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
  const outsiders: Record<string, Outsider> = localize(data.outsiders ?? {})
  const events = eventsOf(data)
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

  const closest = [root, ...family.mainParentsOf(root), ...family.partnersOf(root)]
  /** The root, their parents and partners are shown larger. */
  const isClosest = (id: string) => closest.includes(id)

  /** «1912–1958», «р. ок. 1870», «упомянут в 1895» */
  function lifeOf(id: string): string {
    const { life, sex, mayBeLiving } = people[id]
    if (mayBeLiving && !Object.keys(life).length) return ''
    return localize(lifeLabel(life, sex, id === root))
  }
  /** Where a person has a page of their own. */
  function linkOf(id: string): string | undefined {
    const { page } = people[id]
    return page === undefined ? undefined : linkTo(page, data.page)
  }

  const labels = Object.fromEntries(personIds.map((id) => [id, labelOf(people[id].name, lifeOf(id), isClosest(id))]))

  return {
    data,
    back: localize(data.back?.label),
    title: localize(data.title),
    intro: localize(data.intro),
    footer: localize(data.footer),
    root,
    family,
    families,
    people,
    outsiders,
    personIds,
    byName: personIds.toSorted((a, b) => people[a].name.localeCompare(people[b].name, lang)),
    isClosest,
    lifeOf,
    linkOf,
    /** The text under a flower. */
    labelOf: (id: string) => labels[id],
    /** What one person is to another, with the chain of people between them. */
    kinshipOf: (from: string, to: string) => localize(family.kinshipOf(from, to)),
    cloth: weave({ root, family, families, people, personIds, isClosest, labelOf: (id) => labels[id] }),

    events,
    relations: relationsOf(evidence, people),
    stories: storiesOf(data.stories ?? [], events),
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
