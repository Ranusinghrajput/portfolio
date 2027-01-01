import { m } from 'motion/react'
import { viewport, fadeUp, slideLeft, slideRight, scaleIn, stagger } from '../animations'

const styles = {
  up: fadeUp,
  left: slideLeft,
  right: slideRight,
  scale: scaleIn,
}

// One element that animates in when it scrolls into view.
// from: "up" (default) | "left" | "right" | "scale"
export function Reveal({ as = 'div', from = 'up', delay = 0, children, ...props }) {
  const Tag = m[as]

  return (
    <Tag
      variants={styles[from]}
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      {...props}
    >
      {children}
    </Tag>
  )
}

// A group whose StaggerItem children appear one after another.
// Use immediate for content that is already on screen when the page loads.
export function Stagger({ as = 'div', immediate = false, children, ...props }) {
  const Tag = m[as]
  const trigger = immediate ? { animate: 'visible' } : { whileInView: 'visible', viewport }

  return (
    <Tag variants={stagger} initial="hidden" {...trigger} {...props}>
      {children}
    </Tag>
  )
}

export function StaggerItem({ as = 'div', from = 'up', children, ...props }) {
  const Tag = m[as]

  return (
    <Tag variants={styles[from]} {...props}>
      {children}
    </Tag>
  )
}

// The small label + title pair at the top of every section
export function SectionHeading({ label, title }) {
  return (
    <Reveal className="section-heading">
      <p className="section-label">{label}</p>
      <h2 className="section-title">{title}</h2>
    </Reveal>
  )
}