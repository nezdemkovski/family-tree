import type { PersonId, ScanId } from '../data/ids'
import { scans } from '../data/scans'
import type { Scan } from '../data/types'
import { lang, Lang } from '../i18n'

const urls = import.meta.glob<string>('../assets/scans/*.jpg', { eager: true, query: '?url', import: 'default' })
const pages = import.meta.glob<string>('../assets/pages/*.jpg', { eager: true, query: '?url', import: 'default' })
const faces = import.meta.glob<string>('../assets/faces/*.jpg', { eager: true, query: '?url', import: 'default' })

export const scanUrl = (file: ScanId) => urls[`../assets/scans/${file}.jpg`]
/** The whole archive page, when we have it. */
export const pageUrl = (file: ScanId): string | undefined => pages[`../assets/pages/${file}.jpg`]
/** Face crop shown on the tree. */
export const faceUrl = (id: PersonId): string | undefined => faces[`../assets/faces/${id}.jpg`]

export const scanIndex = (file: ScanId) => scans.findIndex((s) => s.file === file)
export const scanTitle = (s: Scan) => (s.year ? `${s.year}. ${s.title}` : s.title)
export const scanAlt = (s: Scan) => (s.year ? `${s.title}, ${s.year}${lang === Lang.Ru ? ' год' : ''}` : s.title)
