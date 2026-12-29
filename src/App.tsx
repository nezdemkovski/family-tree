import { useState } from 'react'
import { Ask } from './components/Ask'
import { Doubts } from './components/Doubts'
import { FamilyMap } from './components/FamilyMap'
import { PersonDialog } from './components/PersonDialog'
import { Proof } from './components/Proof'
import { ScanDialog } from './components/ScanDialog'
import { Scans } from './components/Scans'
import { Sources } from './components/Sources'
import { Stories } from './components/Stories'
import { Timeline } from './components/Timeline'
import { Tree } from './components/Tree'
import { Rushnyk } from './components/ui'
import type { PersonId } from './data/types'

const nav = [
  ['tree', 'Древо'],
  ['stories', 'Истории семей'],
  ['map', 'Карта'],
  ['years', 'Хронология'],
  ['scans', 'Документы'],
  ['proof', 'Доказательства'],
  ['ask', 'Вопросы'],
  ['doubts', 'Расхождения'],
  ['sources', 'Источники'],
]

export function App() {
  const [person, setPerson] = useState<PersonId | null>(null)
  const [scan, setScan] = useState<number | null>(null)

  return (
    <>
      <nav aria-label="Разделы" className="sticky top-0 z-10 border-b border-line bg-linen">
        <div className="flex gap-1 overflow-x-auto px-[max(5vw-12px,4px)] [scrollbar-width:none]">
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="flex-none px-3 py-3.5 text-[15px] font-medium hover:text-red">
              {label}
            </a>
          ))}
        </div>
      </nav>
      <Tree onPerson={setPerson} />
      <main>
        <Stories onScan={setScan} />
        <FamilyMap onPerson={setPerson} />
        <Rushnyk />
        <Timeline />
        <Rushnyk />
        <Scans onScan={setScan} />
        <Rushnyk />
        <Proof />
        <Rushnyk />
        <Ask />
        <Rushnyk />
        <Doubts />
        <Rushnyk />
        <Sources />
      </main>
      <footer className="band pt-0! text-sm text-soft">
        <p className="content">
          Исследование продолжается: отдельные записи могли быть пропущены и на просмотренных страницах. О ныне живущих
          родственниках указаны только имя и родство. По состоянию на 29 декабря 2026 года.
        </p>
      </footer>

      {person && <PersonDialog id={person} onPerson={setPerson} onScan={setScan} onClose={() => setPerson(null)} />}
      {scan !== null && <ScanDialog index={scan} onChange={setScan} onClose={() => setScan(null)} />}
    </>
  )
}
