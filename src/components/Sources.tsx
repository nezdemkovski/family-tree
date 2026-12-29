import { Section, ui } from '../i18n/ui'
import { firstMentions } from '../lib/personLinks'
import { useTree, type FamilyTree } from '../tree/tree'
import { SourceList, SourceText } from './ui'

async function download(tree: FamilyTree) {
  const { gedcomOf } = await import('../tree/gedcom')
  const url = URL.createObjectURL(new Blob([gedcomOf(tree)], { type: 'text/plain;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'family-tree.ged'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function Sources() {
  const tree = useTree()
  const { sources, sourceIds } = tree
  const first = firstMentions()
  return (
    <section id={Section.Sources} className="band">
      <div className="content">
        <h2 className="heading">{ui.sources}</h2>
        <ol className="mt-[22px] list-decimal gap-x-14 pl-7 text-sm min-[821px]:columns-2">
          {sourceIds.map((id) => (
            <li
              key={id}
              id={`${SourceList.Page}-${id}`}
              className="break-inside-avoid py-1.5 pl-1 target:bg-sun target:text-[#1c1719]"
            >
              <SourceText text={first(sources[id].text)} links={sources[id].links} />
            </li>
          ))}
        </ol>
        <p className="mt-9 text-sm text-soft">
          <button
            type="button"
            onClick={() => download(tree)}
            className="mr-3 min-h-11 rounded-[3px] border-[1.5px] border-line px-4 py-2 text-[15px] font-medium text-ink"
          >
            {ui.download}
          </button>
          {ui.downloadNote}
        </p>
      </div>
    </section>
  )
}
