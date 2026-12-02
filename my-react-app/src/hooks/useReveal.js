import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Adds `is-revealed` to every [data-reveal] element as it scrolls into view.
// Re-runs on every route change so newly-mounted pages get fresh observation.
// Has a hard safety net: anything still hidden after 1.2s is force-revealed so
// a missed IntersectionObserver callback can never leave content invisible.
export default function useReveal() {
  const location = useLocation()

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-revealed'))
      return
    }

    // Small delay so React has committed the new route before we query.
    const startId = setTimeout(() => {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed')
              io.unobserve(entry.target)
            }
          }
        },
        { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
      )
      document.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((el) => io.observe(el))

      // Safety net: whatever didn't fire gets force-revealed. Users must never
      // be left looking at opacity:0 content because the observer missed.
      const safetyId = setTimeout(() => {
        document.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((el) => {
          el.classList.add('is-revealed')
        })
        io.disconnect()
      }, 1200)

      cleanupRef.current = () => {
        clearTimeout(safetyId)
        io.disconnect()
      }
    }, 40)

    const cleanupRef = { current: null }
    return () => {
      clearTimeout(startId)
      cleanupRef.current?.()
    }
  }, [location.pathname])
}
