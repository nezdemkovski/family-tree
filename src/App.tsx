import { Fragment, useState, type ReactNode } from 'react'
import { Doubts } from './components/Doubts'
import { FamilyMap } from './components/FamilyMap'
import { PersonDialog } from './components/PersonDialog'
import { OpenPersonContext } from './components/PersonLink'
import { Proof } from './components/Proof'
import { ScanDialog } from './components/ScanDialog'
import { Scans } from './components/Scans'
import { Sources } from './components/Sources'
import { Stories } from './components/Stories'
import { Timeline } from './components/Timeline'
import { Todos } from './components/Todos'
import { Tree } from './components/Tree'
import { Rushnyk } from './components/ui'
import { lang, Lang } from './i18n'
import { Section, ui } from './i18n/ui'
import { linkTo } from './lib/pages'
import { usePersonAddress } from './lib/usePersonAddress'
import { useTree, type FamilyTree } from './tree/tree'

const otherLanguage = lang === Lang.Ru ? Lang.En : Lang.Ru

/** What there is to show in each part of the page. An empty part is left out. */
const contentOf = (tree: FamilyTree): Record<Section, unknown[]> => ({
  [Section.Tree]: tree.personIds,
  [Section.Stories]: tree.stories,
  [Section.Map]: tree.map?.places ?? [],
  [Section.Years]: tree.events,
  [Section.Scans]: tree.scans,
  [Section.Proof]: tree.relations,
  [Section.Todos]: tree.todos,
  [Section.Doubts]: tree.doubts,
  [Section.Sources]: tree.sourceIds,
})

export function App() {
  const tree = useTree()
  const { page, back } = tree.data
  const content = contentOf(tree)
  const has = (section: Section) => content[section].length > 0
  const sections = Object.values(Section).filter(has)
  const link = 'flex-none px-3 py-3.5 text-[15px] font-medium hover:text-red'
  const [scan, setScan] = useState<number | null>(null)
  const card = usePersonAddress(
    // whoever has a page of their own has no card
    (id) => tree.personIds.includes(id) && !tree.linkOf(id),
    () => setScan(null),
  )

  const openPerson = (id: string) => {
    const href = tree.linkOf(id)
    if (href) location.assign(href)
    else {
      // the card would open under a scan
      setScan(null)
      card.open(id)
    }
  }

  const parts: [Section, ReactNode][] = [
    [Section.Years, <Timeline />],
    [Section.Scans, <Scans onScan={setScan} />],
    [Section.Proof, <Proof />],
    [Section.Todos, <Todos />],
    [Section.Doubts, <Doubts />],
    [Section.Sources, <Sources />],
  ]

  return (
    <OpenPersonContext value={openPerson}>
      <nav aria-label={ui.sections} className="sticky top-0 z-10 flex border-b border-line bg-linen">
        <div className="flex min-w-0 flex-1 gap-1 overflow-x-auto pl-[max(5vw-12px,4px)] [scrollbar-width:none]">
          {back && (
            <a href={linkTo(back.page, page)} className={link}>
              {tree.back}
            </a>
          )}
          {sections.length > 1 &&
            sections.map((id) => (
              <a key={id} href={`#${id}`} className={link}>
                {ui.nav[id]}
              </a>
            ))}{' '}
        </div>
        <a
          href={linkTo(page, page, otherLanguage)}
          hrefLang={otherLanguage}
          lang={otherLanguage}
          className="flex-none border-l border-line px-4 py-3.5 text-[15px] font-medium hover:text-red min-[821px]:pr-[5vw]"
        >
          {ui.otherLanguage}
        </a>
      </nav>
      <Tree onPerson={openPerson} />
      <main>
        {has(Section.Stories) && <Stories onScan={setScan} />}
        {tree.map && <FamilyMap map={tree.map} />}
        {parts
          .filter(([section]) => has(section))
          .map(([section, part]) => (
            <Fragment key={section}>
              <Rushnyk />
              {part}
            </Fragment>
          ))}
      </main>
      <footer className={`band text-sm text-soft ${sections.length > 1 ? 'pt-0!' : 'pt-6!'}`}>
        <p className="content">{tree.footer}</p>
      </footer>

      {card.person && <PersonDialog id={card.person} onScan={setScan} onClose={card.close} />}
      {scan !== null && <ScanDialog index={scan} onChange={setScan} onClose={() => setScan(null)} />}
    </OpenPersonContext>
  )
}
