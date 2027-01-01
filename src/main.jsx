import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { LazyMotion, MotionConfig } from 'motion/react'
import './index.css'
import App from './App.jsx'

// The animation engine loads as a separate file after the page appears
const loadFeatures = () => import('./motionFeatures').then((module) => module.default)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* LazyMotion loads only the animation features we use (smaller bundle).
        reducedMotion="user" turns off movement for visitors who ask for it. */}
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </LazyMotion>
  </StrictMode>,
)