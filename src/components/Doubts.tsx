import { Section, ui } from '../i18n/ui'
import { firstMentions } from '../lib/personLinks'
import { useTree } from '../tree/tree'
import { LinkedText } from './LinkedText'
import { Row, Table } from './Table'
import { Refs } from './ui'

export function Doubts() {
  const { doubts, searches } = useTree()
  const first = firstMentions()
  // folded under a heading of its own
  const firstInSearches = firstMentions()
  return (
    <section id={Section.Doubts} className="band">
      <div className="content">
        <h2 className="heading">{ui.doubts.title}</h2>
        <ul className="mt-[22px] gap-x-14 min-[821px]:columns-2">
          {doubts.map((d) => (
            <li key={d.title} className="break-inside-avoid border-t border-line py-[13px]">
              <b>
                <LinkedText text={first(d.title)} />
              </b>{' '}
              <LinkedText text={first(d.text)} />
              <Refs ids={d.sources} />
            </li>
          ))}
        </ul>
        <details className="group mt-16">
          <summary className="flex cursor-pointer list-none items-center gap-4 [&::-webkit-details-marker]:hidden">
            <h2 className="heading">{ui.doubts.searches}</h2>
            <svg
              aria-hidden="true"
              viewBox="0 0 12 8"
              className="w-5 shrink-0 fill-none stroke-current stroke-[1.6] group-open:rotate-180"
            >
              <path d="M1 1.5l5 5 5-5" />
            </svg>
          </summary>
          <Table heads={[ui.doubts.where, ui.doubts.what, ui.doubts.result]}>
            {searches.map((s) => (
              <Row
                key={s.where + s.what}
                cells={[
                  s.link ? (
                    <a href={s.link} target="_blank" rel="noreferrer" className="underline underline-offset-3">
                      {s.where}
                    </a>
                  ) : (
                    s.where
                  ),
                  <LinkedText text={firstInSearches(s.what)} />,
                  <>
                    <LinkedText text={firstInSearches(s.result)} />
                    {s.left && (
                      <p className="mt-1.5 text-soft">
                        <b>{ui.doubts.left}</b> <LinkedText text={firstInSearches(s.left)} />
                      </p>
                    )}
                  </>,
                ]}
              />
            ))}
          </Table>
        </details>
      </div>
    </section>
  )
}
