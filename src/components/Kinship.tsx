import { useState } from 'react'
import { ui } from '../i18n/ui'
import { useTree } from '../tree/tree'
import { PersonRow } from './PersonRow'
import { PersonSelect } from './PersonSelect'

function Thread({ to, className }: { to: string; className: string }) {
  const { families, people } = useTree()
  return (
    <span
      aria-hidden="true"
      className={`thread absolute left-[17.5px] ${families[people[to].family].text} ${className}`}
    />
  )
}

/** What this person is to anyone else on the tree, and the thread of people between them. */
export function Kinship({ id, onPerson }: { id: string; onPerson: (id: string) => void }) {
  const { root, family, kinshipOf } = useTree()
  const [other, setOther] = useState<string>(id === root ? family.closeKinOf(root)[0] : root)
  const kinship = kinshipOf(id, other)
  return (
    <>
      <label className="block text-sm text-soft">
        {ui.person.kinshipWith}
        <PersonSelect value={other} onPerson={setOther} except={id} className="mt-1.5" />
      </label>
      <p aria-live="polite" className="mt-4 font-display text-[26px] leading-tight first-letter:uppercase">
        {kinship?.label ?? ui.person.noKinship}
      </p>
      {kinship && (
        <ol className="mt-2">
          {kinship.path.map((step, i, path) => (
            <li key={step} className="relative">
              {/* half of the thread above each flower and half below, whatever the height of the row */}
              {i > 0 && <Thread to={step} className="top-0 bottom-1/2" />}
              {i < path.length - 1 && <Thread to={path[i + 1]} className="top-1/2 bottom-0" />}
              <PersonRow id={step} onPerson={onPerson} />
            </li>
          ))}
        </ol>
      )}
    </>
  )
}
