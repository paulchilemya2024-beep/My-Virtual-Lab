import { useEffect } from 'react'

// Adds `is-revealed` to every [data-reveal] element as it scrolls into view.
// One shared IntersectionObserver per page -- cheaper than attaching one per
// element and lets us keep the CSS in charge of the actual animation. Elements
// added later (route changes) are picked up because we re-run when the path
// changes; the hook is safe to call from a page component or the layout.
export default function useReveal() {
  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-revealed'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            io.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )

    const observe = () => {
      document.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((el) => io.observe(el))
    }
    observe()

    // Catch nodes mounted after navigation (SPA route changes) without having
    // to hook into the router.
    const mo = new MutationObserver(observe)
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])
}
