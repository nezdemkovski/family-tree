import '@fontsource-variable/golos-text'
import '@fontsource/prata'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import './index.css'
import type { Images } from './tree/tree'
import { TreeProvider } from './tree/TreeProvider'
import type { TreeData } from './tree/types'

/** Shows one tree on the page. Each page loads only the data of its own tree. */
export function render(data: TreeData, images?: Images) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <TreeProvider data={data} images={images}>
        <App />
      </TreeProvider>
    </StrictMode>,
  )
}
