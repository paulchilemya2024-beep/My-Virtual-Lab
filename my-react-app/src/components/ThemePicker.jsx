import { useState } from 'react'
import { THEMES, useTheme } from '../hooks/useTheme.js'

// A floating pill in the right margin that expands into a vertical column of
// color swatches. One click repaints the whole app and persists the choice.
// Sits above the floating decor but below any modal / tutor panel.
export default function ThemePicker() {
  const [theme, setTheme] = useTheme()
  const [open, setOpen] = useState(false)

  return (
    <div className={`theme-picker ${open ? 'is-open' : ''}`}>
      <button
        type="button"
        className="theme-picker-toggle"
        aria-label="Change theme"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="13.5" cy="6.5" r="2.5" />
          <circle cx="19" cy="11.5" r="2.5" />
          <circle cx="17" cy="18.5" r="2.5" />
          <circle cx="7" cy="18" r="2.5" />
          <circle cx="4.5" cy="10" r="2.5" />
          <path d="M12 3a9 9 0 1 0 5 16.5c.9-.5 1-1.8.2-2.5-1-.8-1.1-2.3-.2-3.2.8-.8 2.1-.8 3 0 .7.6 1.8.3 2-.6A9 9 0 0 0 12 3z" />
        </svg>
      </button>

      <div className="theme-picker-panel" role="group" aria-label="Color themes">
        <p className="theme-picker-label">Theme</p>
        {THEMES.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`theme-swatch ${theme === t.id ? 'is-active' : ''}`}
            style={{ '--swatch': t.swatch }}
            onClick={() => setTheme(t.id)}
            aria-label={t.label}
            aria-pressed={theme === t.id}
            title={t.label}
          >
            <span className="theme-swatch-dot" />
            <span className="theme-swatch-name">{t.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
