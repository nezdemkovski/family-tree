import '@fontsource-variable/golos-text'
import '@fontsource/prata'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import './index.css'
import { createTree, TreeContext, type Images } from './tree/tree'
import type { TreeData } from './tree/types'

/** Shows one tree on the page. Each page loads only the data of its own tree. */
export function render(data: TreeData, images?: Images) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <TreeContext value={createTree(data, images)}>
        <App />
      </TreeContext>
    </StrictMode>,
  )
}
