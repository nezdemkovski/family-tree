import { getPerson } from '../data/people'
import type { PersonId } from '../data/types'
import { lifeOf } from '../family'
import { PersonMark } from './PersonMark'

/** Someone else in the card: their mark from the tree, their name and one more line. */
export function PersonRow({ id, note, onPerson }: { id: PersonId; note?: string; onPerson: (id: PersonId) => void }) {
  return (
    <button
      type="button"
      onClick={() => onPerson(id)}
      className="group relative grid w-full grid-cols-[40px_1fr] items-center gap-x-3.5 py-2 text-start sm:grid-cols-[40px_1fr_auto]"
    >
      <PersonMark id={id} />
      <span className="min-w-0 leading-snug">
        <span className="block font-medium underline-offset-3 group-hover:underline">{getPerson(id).name}</span>
        <span className="block text-sm text-soft">
          {note && <span className="sm:hidden">{note} · </span>}
          {lifeOf(id)}
        </span>
      </span>
      {note && <span className="max-w-[170px] text-end text-sm text-soft max-sm:hidden">{note}</span>}
    </button>
  )
}
