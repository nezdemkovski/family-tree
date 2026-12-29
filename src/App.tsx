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
import type { PersonId } from './data/ids'
import { lang, Lang } from './i18n'
import { ui } from './i18n/ui'

const otherLanguage = lang === Lang.Ru ? { code: Lang.En, href: './en/' } : { code: Lang.Ru, href: '../' }

export function App() {
  const [person, setPerson] = useState<PersonId | null>(null)
  const [scan, setScan] = useState<number | null>(null)

  return (
    <>
      <nav aria-label={ui.sections} className="sticky top-0 z-10 flex border-b border-line bg-linen">
        <div className="flex min-w-0 flex-1 gap-1 overflow-x-auto pl-[max(5vw-12px,4px)] [scrollbar-width:none]">
          {Object.entries(ui.nav).map(([id, label]) => (
            <a key={id} href={`#${id}`} className="flex-none px-3 py-3.5 text-[15px] font-medium hover:text-red">
              {label}
            </a>
          ))}{' '}
        </div>
        <a
          href={otherLanguage.href}
          hrefLang={otherLanguage.code}
          lang={otherLanguage.code}
          className="flex-none border-l border-line px-4 py-3.5 text-[15px] font-medium hover:text-red min-[821px]:pr-[5vw]"
        >
          {ui.otherLanguage}
        </a>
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
        <p className="content">{ui.footer}</p>
      </footer>

      {person && <PersonDialog id={person} onPerson={setPerson} onScan={setScan} onClose={() => setPerson(null)} />}
      {scan !== null && <ScanDialog index={scan} onChange={setScan} onClose={() => setScan(null)} />}
    </>
  )
}
