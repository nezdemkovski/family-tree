import { useEffect, useRef, type ReactNode } from 'react'
import { ui } from '../i18n/ui'
import { firstMentions } from '../lib/personLinks'
import { scanAlt } from '../lib/scans'
import { useTree } from '../tree/tree'
import { ScanKind } from '../tree/types'
import { Kinship } from './Kinship'
import { LinkedText } from './LinkedText'
import { PersonRow } from './PersonRow'
import { Refs, SourceList, SourceText, Tag } from './ui'

function Part({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className="border-b border-line px-6 py-6 last:border-0">
      {title && <h3 className="mb-3.5 text-[22px] leading-tight">{title}</h3>}
      {children}
    </section>
  )
}

type Props = {
  id: string
  onScan: (index: number) => void
  onClose: () => void
}
export function PersonDialog({ id, onScan, onClose }: Props) {
  const { root, families, family, people, events, scans, sources, sourceIds, scanUrl, isClosest, kinshipOf, lifeOf } =
    useTree()
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])
  useEffect(() => {
    ref.current?.scrollTo(0, 0)
  }, [id])

  const p = people[id]
  // names the card in tabs, bookmarks and the history
  useEffect(() => {
    const { title } = document
    document.title = `${p.name} · ${title}`
    return () => {
      document.title = title
    }
  }, [p.name])
  const status = family.statusOf(id)
  const kin = family.closeKinOf(id)
  const role = isClosest(id) ? null : kinshipOf(id, root)?.label
  const life = events.filter((e) => e.people.includes(id))
  const from = [...new Set([...p.sources, ...life.flatMap((e) => e.sources)])]
  const own = scans.map((s, index) => ({ ...s, index })).filter((s) => s.people.includes(id))
  const portrait = own.find((s) => s.kind === ScanKind.Portrait)
  const papers = own.filter((s) => s !== portrait)

  const first = firstMentions()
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
        <p>
          <LinkedText text={first(p.text)} except={id} />
        </p>
      </Part>
      {kin.length > 0 && (
        <Part title={ui.person.relatives}>
          <ul className="-my-1 divide-y divide-line">
            {kin.map((k) => (
              <li key={k}>
                <PersonRow id={k} note={kinshipOf(k, id)?.label} />
              </li>
            ))}
          </ul>
        </Part>
      )}
      <Part title={ui.person.kinship}>
        <Kinship key={id} id={id} />
      </Part>
      {life.length > 0 && (
        <Part title={ui.person.timeline}>
          <ul className="-my-1 divide-y divide-line">
            {life.map((e) => (
              <li key={e.year + e.text} className="grid grid-cols-[54px_1fr] gap-x-3 py-3">
                <b className={`font-display text-xl leading-[1.2] font-normal ${families[p.family].text}`}>{e.year}</b>
                <span>
                  <LinkedText text={first(e.text)} except={id} />
                  <Refs ids={e.sources} list={SourceList.Card} />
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
              <figure key={s.file}>
                <button type="button" onClick={() => onScan(s.index)} className="block w-full">
                  <img
                    src={scanUrl(s.file)}
                    alt={scanAlt(s)}
                    className={`w-full object-cover ${s.kind ? 'max-h-[340px] object-top' : 'max-h-[220px] object-left-top'}`}
                  />
                </button>
                <figcaption className="mt-1.5 text-sm text-soft">
                  {s.year && `${s.year}. `}
                  <LinkedText text={first(s.caption)} except={id} />
                </figcaption>
              </figure>
            ))}
          </div>
        </Part>
      )}
      {from.length > 0 && (
        <Part title={ui.sources}>
          <ul className="-my-1 divide-y divide-line text-[15px]">
            {from.map((n) => (
              <li
                key={n}
                id={`${SourceList.Card}-${n}`}
                className="scroll-mt-14 py-3 target:bg-sun target:text-[#1c1719]"
              >
                [{sourceIds.indexOf(n) + 1}] <SourceText text={first(sources[n].text)} links={sources[n].links} />
              </li>
            ))}
          </ul>
        </Part>
      )}
    </dialog>
  )
}
