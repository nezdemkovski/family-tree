import { Section, ui } from '../i18n/ui'
import { firstMentions } from '../lib/personLinks'
import { useTree } from '../tree/tree'
import { LinkedText } from './LinkedText'

export function Todos() {
  const { todos } = useTree()
  const first = firstMentions()
  return (
    <section id={Section.Todos} className="band">
      <div className="content">
        <h2 className="heading">{ui.todos}</h2>
        <ul className="mt-[22px] gap-x-14 min-[821px]:columns-2">
          {todos.map((t) => (
            <li key={t.title} className="break-inside-avoid border-t border-line py-[13px]">
              <b>{t.title}.</b>{' '}
              {t.link && (
                <a href={t.link.href} target="_blank" rel="noreferrer" className="underline underline-offset-3">
                  {t.link.label}
                </a>
              )}{' '}
              <LinkedText text={first(t.text)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
