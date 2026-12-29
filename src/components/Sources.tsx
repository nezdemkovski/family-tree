import { sourceIds, sources } from '../data/sources'
import { SourceText } from './ui'
import { ui } from '../i18n/ui'

export function Sources() {
  return (
    <section id="sources" className="band">
      <div className="content">
        <h2 className="heading">{ui.sources}</h2>
        <ol className="mt-[22px] list-decimal gap-x-14 pl-7 text-sm min-[821px]:columns-2">
          {sourceIds.map((id) => (
            <li
              key={id}
              id={`source-${id}`}
              className="break-inside-avoid py-1.5 pl-1 target:bg-sun target:text-[#1c1719]"
            >
              <SourceText source={sources[id]} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
