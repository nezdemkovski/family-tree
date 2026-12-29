import { useState } from 'react'
import { families } from '../data/labels'
import { getPerson, rootId } from '../data/people'
import type { PersonId } from '../data/types'
import { family, kinshipOf } from '../family'
import { ui } from '../i18n/ui'
import { PersonRow } from './PersonRow'
import { PersonSelect } from './PersonSelect'

const Thread = ({ to, className }: { to: PersonId; className: string }) => (
  <span
    aria-hidden="true"
    className={`thread absolute left-[17.5px] ${families[getPerson(to).family].text} ${className}`}
  />
)

/** What this person is to anyone else on the tree, and the thread of people between them. */
export function Kinship({ id, onPerson }: { id: PersonId; onPerson: (id: PersonId) => void }) {
  const [other, setOther] = useState<PersonId>(id === rootId ? family.parentsOf(rootId)[0] : rootId)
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
