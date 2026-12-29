/** «Имя Отчество Фамилия (Девичья)». Some people are known without a surname, some have two. */
export function nameParts(name: string): { given: string; surname: string; birthSurname?: string } {
  const [, now, before] = /^(.*?)(?:\s*\((?:née\s)?(.*)\))?$/u.exec(name)!
  const words = now.split(' ')
  const last = words.at(-1)!
  const isPatronymic = words.length === 2 && /(вич|вна|ична|vich|vna|ichna)$/.test(last)
  const surname = words.length > 1 && !isPatronymic ? last : ''
  return { given: (surname ? words.slice(0, -1) : words).join(' '), surname, birthSurname: before }
}
