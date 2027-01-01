import { useState } from 'react'
import { Reveal, SectionHeading } from './Reveal'
import { onCardMove } from '../pointerGlow'
import './Contact.css'

const EMAIL = 'ranusinghrajput1405@gmail.com'

const details = [
  { label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
  {
    label: 'GitHub',
    value: 'github.com/Ranusinghrajput',
    href: 'https://github.com/Ranusinghrajput',
  },
  { label: 'Location', value: 'Vashi, Navi Mumbai' },
]

function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard not available: the email is still shown and clickable.
    }
  }

  return (
    <section id="contact" className="section">
      <SectionHeading label="Contact" title="Let's talk" />

      <Reveal delay={0.1}>
        <div className="contact-card glass" onPointerMove={onCardMove}>
          <p className="contact-text">
            Open to Front-End, Full Stack, and Java Developer roles. The quickest
            way to reach me is by email, and my résumé is one click away.
          </p>

          <div className="contact-details">
            {details.map((item) => {
              const Tag = item.href ? 'a' : 'div'
              const external = item.href && item.href.startsWith('http')

              return (
                <Tag
                  className="contact-detail"
                  href={item.href}
                  {...(external && { target: '_blank', rel: 'noreferrer' })}
                  key={item.label}
                >
                  <span className="contact-label">{item.label}</span>
                  <span className="contact-value">{item.value}</span>
                </Tag>
              )
            })}
          </div>

          <div className="contact-actions">
            <a href={`mailto:${EMAIL}`} className="btn btn-primary">
              Email me
            </a>
            <button type="button" className="btn btn-outline" onClick={copyEmail}>
              {copied ? 'Copied ✓' : 'Copy email'}
            </button>
            <a href="/Ranusingh_Rajput_Resume.pdf" download className="btn btn-outline">
              Download résumé
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export default Contact