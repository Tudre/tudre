/// <reference lib="dom" />
import { decide, preferenceToStore } from './decide'
import { match } from '../enhance/match'

function readStored(): 'static' | 'enhanced' | null {
  try {
    const value = localStorage.getItem('view')
    if (value === 'static' || value === 'enhanced') return value
    return null
  } catch {
    return null
  }
}

const search = location.search
const stored = readStored()
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const saveData = Boolean(
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData,
)
const mode = decide({ search, stored, reducedMotion, saveData, match })
const next = preferenceToStore(search)
if (next !== null) {
  try {
    localStorage.setItem('view', next)
  } catch {
    /* ignore */
  }
}
document.documentElement.dataset.view = mode
