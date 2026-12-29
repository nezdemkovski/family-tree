import { useEffect, useRef, type ReactNode } from 'react'
import { events } from '../data/events'
import { families } from '../data/labels'
import { getPerson } from '../data/people'
import { scans } from '../data/scans'
import type { PersonId } from '../data/types'
import { kinOf } from '../lib/kin'
import { scanAlt, scanUrl } from '../lib/scans'
import { sourceByNumber, SourceText, Tag } from './ui'
import { ui } from '../i18n/ui'

function Part({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className="border-b border-line px-6 py-5">
      {title && <h3 className="mb-2.5 text-[22px] leading-tight">{title}</h3>}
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
  const kin = kinOf(id)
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
      <header className={`px-6 pt-5 pb-6 text-white ${families[p.family].field}`}>
        <button
          type="button"
          onClick={onClose}
          className="ml-auto block min-h-11 min-w-11 text-[15px] font-semibold underline underline-offset-4 outline-white!"
        >
          {ui.person.close}
        </button>
        <h2 id="person-name" className="mt-2 text-[32px]">
          {p.name}
        </h2>
        {(p.years || p.role) && <p className="mt-1.5">{[p.years, p.role].filter(Boolean).join(' · ')}</p>}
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
        {(p.sources.length > 0 || p.status === 'fam') && (
          <p className="mb-3">
            <Tag status={p.status} />
          </p>
        )}
        <p>{p.text}</p>
      </Part>
      {kin.length > 0 && (
        <Part title={ui.person.relatives}>
          <div className="flex flex-wrap gap-2">
            {kin.map((k) => (
              <button
                key={k.id}
                type="button"
                onClick={() => onPerson(k.id)}
                className="min-h-11 rounded-[3px] border-[1.5px] border-line px-3.5 py-2 text-start text-[15px]"
              >
                {getPerson(k.id).name}
                <small className="block text-[13px] text-soft">{k.label}</small>
              </button>
            ))}
          </div>
        </Part>
      )}
      {life.length > 0 && (
        <Part title={ui.person.timeline}>
          <ul>
            {life.map((e) => (
              <li key={e.year + e.text} className="py-[7px]">
                <b>{e.year}</b>, {e.date}. {e.text}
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
          <ul>
            {p.sources.map((n) => (
              <li key={n} className="py-[7px]">
                <SourceText source={sourceByNumber(n)} />
              </li>
            ))}
          </ul>
        </Part>
      )}
    </dialog>
  )
}
