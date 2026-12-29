import { doubts, searches } from '../data/notes'
import { Row, Table } from './Table'
import { Refs } from './ui'

export function Doubts() {
  return (
    <section id="doubts" className="band">
      <div className="content">
        <h2 className="heading">Расхождения в источниках</h2>
        <ul className="mt-[22px] gap-x-14 min-[821px]:columns-2">
          {doubts.map((d) => (
            <li key={d.title} className="break-inside-avoid border-t border-line py-[13px]">
              <b>{d.title}</b> {d.text}
              <Refs ids={d.sources} />
            </li>
          ))}
        </ul>
        <h2 className="heading mt-16">Результаты поисков</h2>
        <Table heads={['Источник', 'Предмет поиска', 'Результат']}>
          {searches.map((s) => (
            <Row key={s.where} cells={[s.where, s.what, s.result]} />
          ))}
        </Table>
      </div>
    </section>
  )
}
