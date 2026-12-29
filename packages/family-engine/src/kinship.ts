import { Certainty, certaintyOf, type Status } from './evidence'
import { StepKind, type Graph, type Step } from './graph'
import type { Bilingual } from './text'
import { bloodTerm, chain, qualify, Sex, words, type Term } from './words'

enum SegmentKind {
  Blood = 'blood',
  Partner = 'partner',
}
type Segment<Id> =
  | { kind: SegmentKind.Blood; from: Id; up: number; down: number; near: Id; adopted: boolean }
  | { kind: SegmentKind.Partner; from: Id; former: boolean }

/** Splits a path at marriages. */
function split<Id>(from: Id, steps: Step<Id>[]): Segment<Id>[] {
  const segments: Segment<Id>[] = []
  let at = from
  for (const step of steps) {
    if (step.kind === StepKind.Partner) segments.push({ kind: SegmentKind.Partner, from: at, former: step.divorced })
    else {
      let segment = segments.at(-1)
      if (segment?.kind !== SegmentKind.Blood) {
        segment = { kind: SegmentKind.Blood, from: at, up: 0, down: 0, near: at, adopted: false }
        segments.push(segment)
      }
      segment.adopted ||= step.adopted
      if (step.kind === StepKind.Up) segment.up++
      else if (!segment.down++) segment.near = step.to
    }
    at = step.to
  }
  return segments
}

/** What the first person of the path is to the last one. */
function describe<Id>(from: Id, steps: Step<Id>[], sexOf: (id: Id) => Sex, graph: Graph<Id>): Bilingual {
  const segments = split(from, steps)
  const isLink = (s: Segment<Id> | undefined, up: number, down: number) =>
    s?.kind === SegmentKind.Blood && s.up === up && s.down === down && !s.adopted
  const terms: Term[] = []
  let byAdoption = false

  for (let i = 0; i < segments.length; i++) {
    const segment = segments[i]
    const sex = sexOf(segment.from)
    const next = segments[i + 1]
    if (segment.kind === SegmentKind.Partner) {
      const partner = words.partner[sex]
      if (segment.former) terms.push(qualify(partner, sex, 'бывш', `former ${partner.en}`))
      else if (isLink(next, 0, 1)) {
        terms.push(words.stepParent[sex])
        i++
      } else terms.push(partner)
      continue
    }
    if (isLink(segment, 1, 0) && next?.kind === SegmentKind.Partner && !next.former) {
      const isStepSibling = isLink(segments[i + 2], 0, 1)
      const sibling = words.sibling[sex]
      terms.push(isStepSibling ? qualify(sibling, sex, 'сводн', `step${sibling.en}`) : words.stepChild[sex])
      i += isStepSibling ? 2 : 1
      continue
    }
    const { up, down, near, adopted } = segment
    const plain = bloodTerm(up, down, sex, sexOf(near))
    const areSiblings = up === 1 && down === 1
    if (adopted && (areSiblings || up + down === 1))
      terms.push(qualify(plain, sex, 'приёмн', `${down === 0 ? 'adopted' : 'adoptive'} ${plain.en}`))
    else if (areSiblings && graph.areHalfSiblings(segment.from, near)) {
      // Russian tells a common father from a common mother
      const common = graph.parentsOf(segment.from).find((p) => graph.parentsOf(near).includes(p))!
      terms.push(qualify(plain, sex, sexOf(common) === Sex.Male ? 'единокровн' : 'единоутробн', `half-${plain.en}`))
    } else {
      byAdoption ||= adopted
      terms.push(plain)
    }
  }
  const { ru, en } = terms.reduceRight((of, t) => chain(t, of))
  return byAdoption ? { ru: `${ru} (по усыновлению)`, en: `${en} (by adoption)` } : { ru, en }
}

const hedges: Record<Certainty, Bilingual> = {
  [Certainty.Sure]: { ru: '', en: '' },
  [Certainty.Likely]: { ru: 'вероятно, ', en: 'probably ' },
  [Certainty.Guess]: { ru: 'возможно, ', en: 'possibly ' },
}

export type Kinship<Id> = {
  /** «вероятно, прадед» */
  label: Bilingual
  /** both people and everyone between them */
  path: Id[]
}

type Links<Id> = {
  parent: (parentId: Id, childId: Id) => Status | undefined
  /** brothers and sisters are linked to each other directly, whatever is known about their parents */
  siblings: (a: Id, b: Id) => Status | undefined
}

/** What any person is to any other. Nothing when they are not related or are the same person. */
export function createKinship<Id>(
  graph: Graph<Id>,
  sexOf: (id: Id) => Sex,
  links: Links<Id>,
): (from: Id, to: Id) => Kinship<Id> | null {
  return (from, to) => {
    if (from === to) return null
    const steps = graph.pathBetween(from, to)
    if (!steps) return null
    const path = [from, ...steps.map((s) => s.to)]
    const statuses = steps.map(({ kind }, i) => {
      const [here, next] = [path[i], path[i + 1]]
      if (kind === StepKind.Partner) return undefined
      if (kind === StepKind.Up)
        return steps[i + 1]?.kind === StepKind.Down ? links.siblings(here, path[i + 2]) : links.parent(next, here)
      // the step up to the common parent has already counted this one
      return steps[i - 1]?.kind === StepKind.Up ? undefined : links.parent(here, next)
    })
    const hedge = hedges[certaintyOf(...statuses)]
    const { ru, en } = describe(from, steps, sexOf, graph)
    return { label: { ru: hedge.ru + ru, en: hedge.en + en }, path }
  }
}
