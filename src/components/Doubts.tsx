import { Section, ui } from '../i18n/ui'
import { useTree } from '../tree/tree'
import { Row, Table } from './Table'
import { Refs } from './ui'

export function Doubts() {
  const { doubts, searches } = useTree()
  return (
    <section id={Section.Doubts} className="band">
      <div className="content">
        <h2 className="heading">{ui.doubts.title}</h2>
        <ul className="mt-[22px] gap-x-14 min-[821px]:columns-2">
          {doubts.map((d) => (
            <li key={d.title} className="break-inside-avoid border-t border-line py-[13px]">
              <b>{d.title}</b> {d.text}
              <Refs ids={d.sources} />
            </li>
          ))}
        </ul>
        <h2 className="heading mt-16">{ui.doubts.searches}</h2>
        <Table heads={[ui.doubts.where, ui.doubts.what, ui.doubts.result]}>
          {searches.map((s) => (
            <Row key={s.where + s.what} cells={[s.where, s.what, s.result]} />
          ))}
        </Table>
      </div>
    </section>
  )
}
