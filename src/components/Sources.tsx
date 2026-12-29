import { sources } from '../data/sources'
import { SourceText } from './ui'
import { ui } from '../i18n/ui'

export function Sources() {
  return (
    <section id="sources" className="band">
      <div className="content">
        <h2 className="heading">{ui.sources}</h2>
        <ol className="mt-[22px] list-decimal gap-x-14 pl-7 text-sm min-[821px]:columns-2">
          {sources.map((s, i) => (
            <li key={i} id={`s${i + 1}`} className="break-inside-avoid py-1.5 pl-1 target:bg-sun target:text-[#1c1719]">
              <SourceText source={s} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
