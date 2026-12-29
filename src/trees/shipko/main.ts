import { shipko } from '.'
import { render } from '../../render'

render(shipko, {
  scans: import.meta.glob<string>('./images/scans/*.jpg', { eager: true, query: '?url', import: 'default' }),
  pages: {},
  faces: {},
})
