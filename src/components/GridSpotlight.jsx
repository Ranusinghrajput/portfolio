import { useEffect, useRef } from 'react'
import './GridSpotlight.css'

// A faint grid with a spotlight that follows the cursor.
// Nothing animates by itself, so it is also fine for reduced-motion visitors.
function GridSpotlight() {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    const host = element.parentElement

    const onMove = (e) => {
      const rect = host.getBoundingClientRect()
      element.style.setProperty('--mx', `${e.clientX - rect.left}px`)
      element.style.setProperty('--my', `${e.clientY - rect.top}px`)
    }

    host.addEventListener('pointermove', onMove)
    return () => host.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <div ref={ref} className="grid-spotlight" aria-hidden="true">
      <div className="grid-base" />
      <div className="grid-lit" />
      <div className="grid-glow" />
    </div>
  )
}

export default GridSpotlight