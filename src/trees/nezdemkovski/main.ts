import { render } from '../../render'
import { nezdemkovski } from '.'

render(nezdemkovski, {
  scans: import.meta.glob<string>('./images/scans/*.jpg', { eager: true, query: '?url', import: 'default' }),
  pages: import.meta.glob<string>('./images/pages/*.jpg', { eager: true, query: '?url', import: 'default' }),
  faces: import.meta.glob<string>('./images/faces/*.jpg', { eager: true, query: '?url', import: 'default' }),
})
