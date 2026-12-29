import { useEffect, useRef, useState, type ReactNode } from 'react'
import { families } from '../data/labels'
import { getPerson, personIds, rootId } from '../data/people'
import { scans } from '../data/scans'
import { sources } from '../data/sources'
import type { PersonId } from '../data/types'
import { closeKin, events, family, isClosest, kinshipOf, lifeOf, statusOf } from '../family'
import { scanAlt, scanUrl } from '../lib/scans'
import { PersonMark } from './PersonMark'
import { Select, SourceText, Tag } from './ui'
import { lang } from '../i18n'
import { ui } from '../i18n/ui'

function Part({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className="border-b border-line px-6 py-6 last:border-0">
      {title && <h3 className="mb-3.5 text-[22px] leading-tight">{title}</h3>}
      {children}
    </section>
  )
}

const byName = personIds.toSorted((a, b) => getPerson(a).name.localeCompare(getPerson(b).name, lang))

/** Someone else in the card: their mark from the tree, their name and one more line. */
function PersonRow({ id, note, onPerson }: { id: PersonId; note?: string; onPerson: (id: PersonId) => void }) {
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

const Thread = ({ to, className }: { to: PersonId; className: string }) => (
  <span
    aria-hidden="true"
    className={`thread absolute left-[17.5px] ${families[getPerson(to).family].text} ${className}`}
  />
)

/** What this person is to anyone else on the tree, and the thread of people between them. */
function Kinship({ id, onPerson }: { id: PersonId; onPerson: (id: PersonId) => void }) {
  const [other, setOther] = useState<PersonId>(id === rootId ? family.parentsOf(rootId)[0] : rootId)
  const kinship = kinshipOf(id, other)
  return (
    <Part title={ui.person.kinship}>
      <label className="block text-sm text-soft">
        {ui.person.kinshipWith}
        <Select value={other} onChange={(e) => setOther(e.target.value as PersonId)} className="mt-1.5">
          {byName
            .filter((p) => p !== id)
            .map((p) => (
              <option key={p} value={p}>
                {getPerson(p).name}, {lifeOf(p)}
              </option>
            ))}
        </Select>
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
    </Part>
  )
}

type Props = {
  id: PersonId
  onPerson: (id: PersonId) => void
  onScan: (index: number) => void
  onClose: () => void
}
export function PersonDialog({ id, onPerson, onScan, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])
  useEffect(() => {
    ref.current?.scrollTo(0, 0)
  }, [id])

  const p = getPerson(id)
  const status = statusOf(id)
  const kin = closeKin(id)
  const role = isClosest(id) ? null : kinshipOf(id, rootId)?.label
  const life = events.filter((e) => e.people.includes(id))
  const own = scans.map((s, index) => ({ ...s, index })).filter((s) => s.people.includes(id))
  const portrait = own.find((s) => s.kind === 'portrait')
  const papers = own.filter((s) => s !== portrait)

  return (
    <dialog
      ref={ref}
      aria-labelledby="person-name"
      onCancel={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-y-0 right-0 left-auto h-dvh w-[min(560px,100vw)] overflow-y-auto bg-linen"
    >
      {/* the way out stays in sight in a long card */}
      <div className={`sticky top-0 z-10 flex justify-end px-6 pt-2 text-white ${families[p.family].field}`}>
        <button
          type="button"
          onClick={onClose}
          className="min-h-11 min-w-11 text-[15px] font-semibold underline underline-offset-4 outline-white! outline-offset-[-3px]!"
        >
          {ui.person.close}
        </button>
      </div>
      <header className={`px-6 pb-6 text-white ${families[p.family].field}`}>
        <h2 id="person-name" className="text-[32px]">
          {p.name}
        </h2>
        <p className="mt-1.5">{[lifeOf(id), role].filter(Boolean).join(' · ')}</p>
      </header>
      <Part>
        {portrait && (
          <button
            type="button"
            onClick={() => onScan(portrait.index)}
            aria-label={ui.person.openPhoto}
            className="mb-5 block"
          >
            <img src={scanUrl(portrait.file)} alt={scanAlt(portrait)} className="max-h-[420px] max-w-full" />
          </button>
        )}
        {status && (
          <p className="mb-3">
            <Tag status={status} />
          </p>
        )}
        <p>{p.text}</p>
      </Part>
      {kin.length > 0 && (
        <Part title={ui.person.relatives}>
          <ul className="-my-1 divide-y divide-line">
            {kin.map((k) => (
              <li key={k}>
                <PersonRow id={k} note={kinshipOf(k, id)?.label} onPerson={onPerson} />
              </li>
            ))}
          </ul>
        </Part>
      )}
      <Kinship key={id} id={id} onPerson={onPerson} />
      {life.length > 0 && (
        <Part title={ui.person.timeline}>
          <ul className="-my-1 divide-y divide-line">
            {life.map((e) => (
              <li key={e.year + e.text} className="grid grid-cols-[54px_1fr] gap-x-3 py-3">
                <b className={`font-display text-xl leading-[1.2] font-normal ${families[p.family].text}`}>{e.year}</b>
                <span>
                  {e.text}
                  {e.day && <small className="block text-sm text-soft">{e.day}</small>}
                </span>
              </li>
            ))}
          </ul>
        </Part>
      )}
      {papers.length > 0 && (
        <Part title={ui.person.papers}>
          <div className="grid gap-[18px]">
            {papers.map((s) => (
              <button key={s.file} type="button" onClick={() => onScan(s.index)} className="text-start">
                <img
                  src={scanUrl(s.file)}
                  alt={scanAlt(s)}
                  className={`w-full object-cover ${s.kind ? 'max-h-[340px] object-top' : 'max-h-[220px] object-left-top'}`}
                />
                <span className="mt-1.5 block text-sm text-soft">
                  {s.year && `${s.year}. `}
                  {s.caption}
                </span>
              </button>
            ))}
          </div>
        </Part>
      )}
      {p.sources.length > 0 && (
        <Part title={ui.sources}>
          <ul className="-my-1 divide-y divide-line text-[15px]">
            {p.sources.map((n) => (
              <li key={n} className="py-3">
                <SourceText source={sources[n]} />
              </li>
            ))}
          </ul>
        </Part>
      )}
    </dialog>
  )
}
