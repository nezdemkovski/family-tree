import { useState } from 'react'
import type { Status } from '../data/types'
import { relations } from '../family/relations'
import { Row, Table } from './Table'
import { Chips, Refs, SectionHead, Tag } from './ui'
import { ui } from '../i18n/ui'

const filters = { all: ui.proof.all, sure: ui.proof.sure, likely: ui.proof.likely, open: ui.proof.open }
type Filter = keyof typeof filters
const groups: Record<Exclude<Filter, 'all'>, Status[]> = {
  sure: ['ok', 'doc'],
  likely: ['maybe', 'fam'],
  open: ['hyp', 'open'],
}

export function Proof() {
  const [filter, setFilter] = useState<Filter>('all')
  return (
    <section id="proof" className="band">
      <div className="content">
        <SectionHead title={ui.proof.title}>{ui.proof.intro}</SectionHead>
        <Chips label={ui.proof.filter} options={filters} value={filter} onChange={setFilter} />
        <Table heads={[ui.proof.link, ui.proof.reason, ui.proof.certainty]}>
          {relations
            .filter((r) => filter === 'all' || groups[filter].includes(r.status))
            .map((r) => (
              <Row
                key={r.title}
                cells={[
                  r.title,
                  <>
                    {r.reason}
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
