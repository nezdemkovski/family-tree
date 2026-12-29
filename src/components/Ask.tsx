import { useState } from 'react'
import { Section, ui } from '../i18n/ui'
import { firstMentions, withoutLinks } from '../lib/personLinks'
import { useStoredList } from '../lib/useStoredList'
import { useTree } from '../tree/tree'
import { LinkedText } from './LinkedText'

export function Ask() {
  const tree = useTree()
  const { todos } = tree
  // ticks are stored under the plain question, so links can be added without losing them
  const questions = tree.questions.map((text) => ({ text, plain: withoutLinks(text) }))
  const [done, toggle] = useStoredList(Section.Ask)
  const [message, setMessage] = useState('')

  const copy = async () => {
    const left = questions.filter((q) => !done.includes(q.plain))
    try {
      await navigator.clipboard.writeText(left.map((q, i) => `${i + 1}. ${q.plain}`).join('\n'))
      setMessage(ui.ask.copied)
    } catch {
      setMessage(ui.ask.copyFailed)
    }
  }

  const first = firstMentions()
  return (
    <section id={Section.Ask} className="band">
      <div className="content grid gap-x-16 gap-y-9 min-[821px]:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="heading">{ui.ask.title}</h2>
          <p className="mt-3.5 mb-[18px] text-soft">{ui.ask.intro}</p>
          {questions.map((q, i) => (
            <label
              key={q.plain}
              htmlFor={`q${i}`}
              className="grid cursor-pointer grid-cols-[28px_1fr] gap-3 border-t border-line py-3.5"
            >
              <input
                id={`q${i}`}
                type="checkbox"
                checked={done.includes(q.plain)}
                onChange={() => toggle(q.plain)}
                className="peer size-6 accent-red"
              />
              <span className="peer-checked:text-soft peer-checked:line-through">
                <LinkedText text={first(q.text)} />
              </span>
            </label>
          ))}
          <button
            type="button"
            onClick={copy}
            className="mt-[18px] mr-3 min-h-12 rounded-[3px] bg-field-red px-[22px] py-3 font-semibold text-white"
          >
            {ui.ask.copy}
          </button>
          <span role="status">{message}</span>
        </div>
        <div>
          <h3 className="text-[22px] leading-tight">{ui.ask.todos}</h3>
          <ul className="mt-[18px]">
            {todos.map((t) => (
              <li key={t.title} className="border-t border-line py-3.5">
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
      </div>
    </section>
  )
}
