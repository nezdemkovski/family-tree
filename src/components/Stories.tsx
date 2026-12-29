import { families } from '../data/labels'
import { scans } from '../data/scans'
import { stories } from '../data/stories'
import { Section, ui } from '../i18n/ui'
import { scanAlt, scanIndex, scanUrl } from '../lib/scans'

export function Stories({ onScan }: { onScan: (index: number) => void }) {
  return (
    <div id={Section.Stories}>
      {stories.map((story) => {
        const index = scanIndex(story.scan)
        const scan = scans[index]
        return (
          <section key={story.family} className={`band text-white ${families[story.family].field}`}>
            <div className="content grid items-start gap-x-16 gap-y-7 min-[821px]:grid-cols-[1fr_1.15fr]">
              <div>
                <h2 className="heading">{story.title}</h2>
                <p className="mt-[18px] text-[clamp(20px,2.3vw,27px)] leading-[1.35]">{story.lead}</p>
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
                    {scan.year}. {scan.caption}
                  </figcaption>
                </figure>
              </div>
              <ol>
                {story.steps.map((step) => (
                  <li
                    key={step.year}
                    className="grid grid-cols-[76px_1fr] gap-4 border-t border-white/30 py-[13px] sm:grid-cols-[92px_1fr]"
                  >
                    <b className="font-display text-[21px] leading-tight font-normal">{step.year}</b>
                    <span>{step.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )
      })}
    </div>
  )
}
