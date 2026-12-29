import { useEffect, useRef, type ReactNode } from 'react'
import type { PersonId } from '../data/ids'
import { families } from '../data/labels'
import { getPerson, rootId } from '../data/people'
import { scans } from '../data/scans'
import { sources } from '../data/sources'
import { ScanKind } from '../data/types'
import { family, isClosest, kinshipOf, lifeOf } from '../family'
import { events } from '../family/events'
import { ui } from '../i18n/ui'
import { scanAlt, scanUrl } from '../lib/scans'
import { Kinship } from './Kinship'
import { PersonRow } from './PersonRow'
import { SourceText, Tag } from './ui'

function Part({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className="border-b border-line px-6 py-6 last:border-0">
      {title && <h3 className="mb-3.5 text-[22px] leading-tight">{title}</h3>}
      {children}
    </section>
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
  const status = family.statusOf(id)
  const kin = family.closeKinOf(id)
  const role = isClosest(id) ? null : kinshipOf(id, rootId)?.label
  const life = events.filter((e) => e.people.includes(id))
  const own = scans.map((s, index) => ({ ...s, index })).filter((s) => s.people.includes(id))
  const portrait = own.find((s) => s.kind === ScanKind.Portrait)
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
      <Part title={ui.person.kinship}>
        <Kinship key={id} id={id} onPerson={onPerson} />
      </Part>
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
