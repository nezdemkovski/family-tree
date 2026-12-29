import { patternPath } from '../lib/embroidery'
import { useTree } from '../tree/tree'

const STITCH = 4

/** The same flower or face a person has on the tree, for lists. */
export function PersonMark({ id }: { id: string }) {
  const { cloth, families, people, faceUrl } = useTree()
  const { stroke, border } = families[people[id].family]
  const face = faceUrl(id)
  if (face) return <img src={face} alt="" className={`size-10 border-[1.5px] object-cover object-top ${border}`} />
  const pattern = cloth.patternFor(id)
  const size = pattern.length * STITCH
  return (
    <span aria-hidden="true" className="grid size-10 place-items-center">
      <svg
        width={size}
        height={size}
        className={`rounded-full bg-linen fill-none stroke-[1.5] [stroke-linecap:round] ${stroke}`}
      >
        <path d={patternPath(pattern, STITCH, 0.7)} />
      </svg>
    </span>
  )
}
