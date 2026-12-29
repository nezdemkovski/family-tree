import type { ReactNode } from 'react'
import { statusNames } from '../data/labels'
import { sources } from '../data/sources'
import type { Source, Status } from '../data/types'

const tagStyles: Record<Status, string> = {
  ok: 'border-ink bg-ink text-linen',
  doc: 'border-ink bg-ink text-linen',
  fam: 'text-blue',
  maybe: 'text-red',
  hyp: 'border-dashed text-soft',
  open: 'border-dashed text-soft',
}

export function Tag({ status }: { status: Status }) {
  return (
    <span
      className={`inline-block rounded-[3px] border-[1.5px] px-[9px] py-1 text-[13px] leading-[1.3] font-semibold whitespace-nowrap ${tagStyles[status]}`}
    >
      {statusNames[status]}
    </span>
  )
}

/** Source numbers linking to the list at the end of the page. */
export function Refs({ ids }: { ids: number[] }) {
  return ids.map((n) => (
    <a key={n} href={`#s${n}`} className="ml-1 underline underline-offset-3">
      [{n}]
    </a>
  ))
}

export function SourceText({ source }: { source: Source }) {
  return (
    <>
      {source.text}
      {source.links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noreferrer"
          className="ml-1 break-words underline underline-offset-3"
        >
          {l.label}
        </a>
      ))}
    </>
  )
}
export const sourceByNumber = (n: number) => sources[n - 1]

type ChipsProps<K extends string> = {
  label: string
  options: Record<K, string>
  value: K
  onChange: (value: K) => void
}
export function Chips<K extends string>({ label, options, value, onChange }: ChipsProps<K>) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {(Object.keys(options) as K[]).map((k) => (
        <button
          key={k}
          type="button"
          aria-pressed={k === value}
          onClick={() => onChange(k)}
          className="min-h-11 rounded-[3px] border-[1.5px] border-line px-4 py-2 text-[15px] font-medium aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-linen"
        >
          {options[k]}
        </button>
      ))}
    </div>
  )
}

export function SectionHead({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-[26px] grid items-end gap-x-12 gap-y-3.5 min-[821px]:grid-cols-2">
      <h2 className="heading">{title}</h2>
      <p className="max-w-[58ch] text-soft">{children}</p>
    </div>
  )
}

export const Rushnyk = () => <div aria-hidden="true" className="rushnyk" />
