import { useEffect, useState } from 'react'

// The five themes available to users via ThemePicker. Each one only needs to
// retune the CSS custom properties that drive the whole palette -- everything
// else (layouts, animations, components) stays identical. Keeping the catalog
// here lets the picker and the <select> stay in sync automatically.
export const THEMES = [
  { id: 'forest',   label: 'Forest',    swatch: '#5a7a3a' },
  { id: 'ocean',    label: 'Ocean',     swatch: '#3a7aa8' },
  { id: 'sunset',   label: 'Sunset',    swatch: '#c25a3a' },
  { id: 'plum',     label: 'Plum',      swatch: '#8a4a7a' },
  { id: 'midnight', label: 'Midnight',  swatch: '#2d3a5a' },
]

const STORAGE_KEY = 'stem-lab-theme'
const DEFAULT = 'forest'

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || DEFAULT
    } catch {
      return DEFAULT
    }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem(STORAGE_KEY, theme) } catch { /* ignore */ }
  }, [theme])

  return [theme, setTheme]
}
