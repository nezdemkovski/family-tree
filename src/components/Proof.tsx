import { Status } from 'family-engine'
import { useState } from 'react'
import { Section, ui } from '../i18n/ui'
import { firstMentions } from '../lib/personLinks'
import { useTree } from '../tree/tree'
import { LinkedText } from './LinkedText'
import { Row, Table } from './Table'
import { Chips, Refs, SectionHead, Tag } from './ui'

enum Filter {
  All = 'all',
  Sure = 'sure',
  Likely = 'likely',
  Open = 'open',
}
const filters: Record<Filter, string> = {
  [Filter.All]: ui.proof.all,
  [Filter.Sure]: ui.proof.sure,
  [Filter.Likely]: ui.proof.likely,
  [Filter.Open]: ui.proof.open,
}
const groups: Record<Exclude<Filter, Filter.All>, Status[]> = {
  [Filter.Sure]: [Status.Confirmed, Status.Document],
  [Filter.Likely]: [Status.Likely, Status.Family],
  [Filter.Open]: [Status.Hypothesis, Status.Open],
}

export function Proof() {
  const { relations } = useTree()
  const [filter, setFilter] = useState<Filter>(Filter.All)
  const first = firstMentions()
  return (
    <section id={Section.Proof} className="band">
      <div className="content">
        <SectionHead title={ui.proof.title}>{ui.proof.intro}</SectionHead>
        <Chips label={ui.proof.filter} options={filters} value={filter} onChange={setFilter} />
        <Table heads={[ui.proof.link, ui.proof.reason, ui.proof.certainty]}>
          {relations
            .filter((r) => filter === Filter.All || groups[filter].includes(r.status))
            .map((r) => (
              <Row
                key={r.title}
                cells={[
                  <LinkedText text={first(r.title)} />,
                  <>
                    <LinkedText text={first(r.reason)} />
                    <Refs ids={r.sources} />
                  </>,
                  <Tag status={r.status} />,
                ]}
              />
            ))}
        </Table>
      </div>
    </section>
  )
}
