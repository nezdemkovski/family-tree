import type { ReactNode } from 'react'

/** A table that collapses into cards on phones. */
export function Table({ heads, children }: { heads: string[]; children: ReactNode }) {
  return (
    <table className="mt-[22px] w-full border-collapse max-[600px]:block">
      <thead className="max-[600px]:sr-only">
        <tr>
          {heads.map((h) => (
            <th key={h} scope="col" className="py-2 pr-4 text-start text-sm font-medium text-soft">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="max-[600px]:block">{children}</tbody>
    </table>
  )
}

export function Row({ cells }: { cells: ReactNode[] }) {
  return (
    <tr className="border-t border-line max-[600px]:grid max-[600px]:gap-1.5 max-[600px]:py-3.5">
      {cells.map((c, i) => (
        <td
          key={i}
          className="align-top first:w-[27%] first:font-semibold max-[600px]:w-auto! min-[601px]:py-3.5 min-[601px]:pr-4"
        >
          {c}
        </td>
      ))}
    </tr>
  )
}
