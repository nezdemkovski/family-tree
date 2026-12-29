import { useState } from 'react'
import { relations } from '../data/relations'
import type { Status } from '../data/types'
import { Row, Table } from './Table'
import { Chips, Refs, SectionHead, Tag } from './ui'

const filters = { all: 'Все связи', sure: 'Подтверждено', likely: 'Вероятно', open: 'Открытые вопросы' }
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
        <SectionHead title="Доказательства родства">
          «Подтверждено»: совпадают несколько независимых источников. «Документ»: родство прямо указано в одном
          источнике. «Вероятно»: вывод сделан по косвенным признакам.
        </SectionHead>
        <Chips label="Степень надёжности" options={filters} value={filter} onChange={setFilter} />
        <Table heads={['Связь', 'Основание', 'Надёжность']}>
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
