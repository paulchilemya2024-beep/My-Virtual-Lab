import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Adds `is-revealed` to every [data-reveal] element as it scrolls into view.
// Re-runs on route OR query-string change so filter-driven re-renders (e.g.
// /labs?subject=Chemistry) also get fresh observation. A MutationObserver
// catches nodes added AFTER the effect runs — e.g. labs fetched asynchronously
// when the filter changes — so they never get left at opacity:0. A 1.2s hard
// safety net force-reveals anything the observer may have missed.
export default function useReveal() {
  const location = useLocation()

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-revealed'))
      return
    }

    const cleanupRef = { current: null }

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

      const observe = (root) => {
        const els = root.nodeType === 1 && root.matches?.('[data-reveal]')
          ? [root]
          : root.querySelectorAll?.('[data-reveal]:not(.is-revealed)') || []
        els.forEach((el) => io.observe(el))
      }
      observe(document)

      // Pick up nodes React mounts later (e.g. async-fetched lab cards after
      // the filter changes) so they can't sit stuck at opacity:0.
      const mo = new MutationObserver((muts) => {
        for (const m of muts) {
          m.addedNodes.forEach((n) => observe(n))
        }
      })
      mo.observe(document.body, { childList: true, subtree: true })

      // Safety net: whatever still hasn't fired after 1.2s gets force-revealed.
      const safetyId = setTimeout(() => {
        document.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((el) => {
          el.classList.add('is-revealed')
        })
      }, 1200)

      cleanupRef.current = () => {
        clearTimeout(safetyId)
        io.disconnect()
        mo.disconnect()
      }
    }, 40)

    return () => {
      clearTimeout(startId)
      cleanupRef.current?.()
    }
  }, [location.pathname, location.search])
}
