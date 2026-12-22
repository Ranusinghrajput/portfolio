import { useEffect, useRef } from 'react'

// Returns a ref. When the element scrolls into view it gets the class
// "is-visible" (once), which starts the .reveal-item animations inside it.
export default function useReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('is-visible')
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return ref
}