/** The page is built twice: Russian at the root, English in /en/. The language comes from <html lang>. */
export enum Lang {
  Ru = 'ru',
  En = 'en',
}
export const lang = globalThis.document?.documentElement.lang === Lang.En ? Lang.En : Lang.Ru

/** A text in both languages. A missing translation is a type error. */
export type Both = { ru: string; en: string }

/** The same data with every pair of texts replaced by a single string. */
export type Localized<T> = T extends Both ? string : T extends object ? { [Key in keyof T]: Localized<T[Key]> } : T

const isBoth = (value: object): value is Both => Lang.Ru in value && Lang.En in value

export function localize<T>(data: T): Localized<T> {
  const pick = (value: unknown): unknown => {
    if (Array.isArray(value)) return value.map(pick)
    if (typeof value !== 'object' || value === null) return value
    if (isBoth(value)) return value[lang]
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, pick(item)]))
  }
  return pick(data) as Localized<T>
}
