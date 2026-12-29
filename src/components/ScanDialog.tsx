import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { ui } from '../i18n/ui'
import { scanAlt, scanTitle } from '../lib/scans'
import { firstMentions } from '../lib/personLinks'
import { useTree } from '../tree/tree'
import { LinkedText } from './LinkedText'
import { SourceText } from './ui'

type Props = { index: number; onChange: (index: number) => void; onClose: () => void }

enum Key {
  Left = 'ArrowLeft',
  Right = 'ArrowRight',
}

export function ScanDialog({ index, onChange, onClose }: Props) {
  const { scans, sources, scanUrl, pageUrl } = useTree()
  const ref = useRef<HTMLDialogElement>(null)
  const [zoomed, setZoomed] = useState(false)
  const [whole, setWhole] = useState(false)
  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  const scan = scans[index]
  const page = pageUrl(scan.file)
  const go = (step: number) => {
    setZoomed(false)
    setWhole(false)
    onChange((index + step + scans.length) % scans.length)
  }
  const onKeyDown = (e: KeyboardEvent) => {
    if (zoomed) return // arrows pan a zoomed scan
    if (e.key === Key.Left) go(-1)
    if (e.key === Key.Right) go(1)
  }
  const button =
    'min-h-11 grow rounded-[3px] border-[1.5px] border-white/40 px-[9px] py-2 text-sm font-semibold sm:grow-0 sm:px-3.5 sm:text-base'

  const first = firstMentions()
  return (
    <dialog
      ref={ref}
      aria-label={ui.scans.dialog}
      onCancel={onClose}
      onKeyDown={onKeyDown}
      className="fixed inset-0 h-dvh w-screen grid-rows-[auto_minmax(0,1fr)_auto] bg-[#0f0b0c] text-white open:grid"
    >
      <div className="flex flex-wrap items-center gap-1.5 px-3 py-1.5">
        <button type="button" className={button} onClick={() => go(-1)}>
          {ui.scans.previous}
        </button>
        <button type="button" className={button} onClick={() => go(1)}>
          {ui.scans.next}
        </button>
        <button type="button" className={button} onClick={() => setZoomed(!zoomed)}>
          {zoomed ? ui.scans.zoomOut : ui.scans.zoomIn}
        </button>
        {page && (
          <button type="button" className={button} onClick={() => setWhole(!whole)}>
            {whole ? ui.scans.entryOnly : ui.scans.wholePage}
          </button>
        )}
        <button type="button" className={`${button} sm:ml-auto`} onClick={onClose}>
          {ui.person.close}
        </button>
      </div>
      <div
        className={`overflow-auto ${zoomed ? '' : 'grid grid-rows-[100%] place-items-center'}`}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <img
          key={`${scan.file}${whole}`}
          src={whole && page ? page : scanUrl(scan.file)}
          alt={scanAlt(scan)}
          onClick={() => setZoomed(!zoomed)}
          className={
            zoomed
              ? `max-w-none cursor-zoom-out ${scan.kind ? 'mx-auto w-[max(100vw,900px)] max-w-[1400px]' : 'w-[max(180vw,1600px)]'}`
              : 'max-h-full max-w-full cursor-zoom-in'
          }
        />
      </div>
      <p className="max-w-[90ch] px-[18px] pt-3.5 pb-5">
        <b>{scanTitle(scan)}.</b> <LinkedText text={first(scan.caption)} />
        <br />
        <SourceText text={first(sources[scan.source].text)} links={sources[scan.source].links} />
      </p>
    </dialog>
  )
}
