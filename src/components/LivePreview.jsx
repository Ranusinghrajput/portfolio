import { useState } from 'react'
import './LivePreview.css'

function LivePreview({ src, address, title }) {
  const [active, setActive] = useState(false)

  return (
    <div className="preview-frame">
      <div className="preview-bar">
        <span className="preview-dot" />
        <span className="preview-dot" />
        <span className="preview-dot" />
        <span className="preview-address">{address}</span>
      </div>

      <div className="preview-body" onMouseLeave={() => setActive(false)}>
        <iframe src={`${src}?embed`} title={title} loading="lazy" />

        {!active && (
          <button
            className="preview-overlay"
            onClick={() => setActive(true)}
            aria-label={`Activate ${title}`}
          >
            <span>Click to interact</span>
          </button>
        )}
      </div>
    </div>
  )
}

export default LivePreview