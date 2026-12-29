import { lang, Lang } from '../i18n'
import type { Scan } from '../tree/types'

export const scanTitle = (s: Scan) => (s.year ? `${s.year}. ${s.title}` : s.title)
export const scanAlt = (s: Scan) => (s.year ? `${s.title}, ${s.year}${lang === Lang.Ru ? ' год' : ''}` : s.title)
