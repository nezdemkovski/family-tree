import { Status } from 'family-engine'
import type { SelectHTMLAttributes, ReactNode } from 'react'
import { statusNames } from '../tree/labels'
import { useTree } from '../tree/tree'
import type { Source } from '../tree/types'
import { LinkedText } from './LinkedText'

const tagStyles: Record<Status, string> = {
  [Status.Confirmed]: 'border-ink bg-ink text-linen',
  [Status.Document]: 'border-ink bg-ink text-linen',
  [Status.Family]: 'text-blue',
  [Status.Likely]: 'text-red',
  [Status.Hypothesis]: 'border-dashed text-soft',
  [Status.Open]: 'border-dashed text-soft',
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

/** Where a list of sources stands: at the end of the page or in the card of a person. */
export enum SourceList {
  Page = 'source',
  Card = 'card-source',
}
/** Source numbers linking to a list of sources. */
export function Refs({ ids, list = SourceList.Page }: { ids: string[]; list?: SourceList }) {
  const { sourceIds } = useTree()
  return ids.map((id) => (
    <a key={id} href={`#${list}-${id}`} className="ml-1 underline underline-offset-3">
      [{sourceIds.indexOf(id) + 1}]
    </a>
  ))
}

export function SourceText({ source }: { source: Source }) {
  return (
    <>
      <LinkedText text={source.text} />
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

/** A native select with our own arrow. */
export function Select({ className = '', ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <span className={`relative block text-ink ${className}`}>
      <select
        {...props}
        className="min-h-11 w-full appearance-none truncate rounded-[3px] border-[1.5px] border-line bg-linen py-2 pr-10 pl-3 text-base"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 12 8"
        className="pointer-events-none absolute top-1/2 right-3.5 w-3 -translate-y-1/2 fill-none stroke-current stroke-[1.6]"
      >
        <path d="M1 1.5l5 5 5-5" />
      </svg>
    </span>
  )
}
