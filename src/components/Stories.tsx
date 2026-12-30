import { Section, ui } from '../i18n/ui'
import { firstMentions } from '../lib/personLinks'
import { scanAlt } from '../lib/scans'
import { useTree } from '../tree/tree'
import { LinkedText } from './LinkedText'

export function Stories({ onScan }: { onScan: (index: number) => void }) {
  const { families, scans, stories, scanUrl } = useTree()
  const first = firstMentions()
  return (
    <div id={Section.Stories}>
      {stories.map((story) => {
        const index = scans.findIndex((s) => s.file === story.scan)
        const scan = scans[index]
        return (
          <section key={story.family} className={`band text-white ${families[story.family].field}`}>
            <div className="content grid items-start gap-x-16 gap-y-7 min-[821px]:grid-cols-[1fr_1.15fr]">
              <div>
                <h2 className="heading">{story.title}</h2>
                <p className="mt-[18px] text-[clamp(20px,2.3vw,27px)] leading-[1.35]">
                  <LinkedText text={first(story.lead)} />
                </p>
                {scan && (
                  <figure className="mt-7">
                    <button
                      type="button"
                      onClick={() => onScan(index)}
                      aria-label={`${ui.stories.openScan} ${scan.title}`}
                      className="block w-full"
                    >
                      <img src={scanUrl(scan.file)} alt={scanAlt(scan)} className="w-full" />
                    </button>
                    <figcaption className="mt-2 text-sm opacity-90">
                      {scan.year}. <LinkedText text={first(scan.caption)} />
                    </figcaption>
                  </figure>
                )}
              </div>
              {story.steps.length > 0 && (
                <ol>
                  {story.steps.map((step) => (
                    <li
                      key={step.year}
                      className="grid grid-cols-[76px_1fr] gap-4 border-t border-white/30 py-[13px] sm:grid-cols-[92px_1fr]"
                    >
                      <b className="font-display text-[21px] leading-tight font-normal">{step.year}</b>
                      <span>
                        <LinkedText text={first(step.text)} />
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </section>
        )
      })}
    </div>
  )
}
