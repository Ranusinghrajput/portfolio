import { education } from '../data'
import { SectionHeading, Stagger, StaggerItem } from './Reveal'
import { onCardMove, onCardLeave } from '../pointerGlow'
import './Education.css'

function Education() {
  return (
    <section id="education" className="section">
      <SectionHeading label="Education" title="Academic background" />

      <Stagger className="edu-grid">
        {education.map((item) => (
          <StaggerItem key={item.degree}>
            <article
              className="edu-card glass glass-tilt"
              onPointerMove={onCardMove}
              onPointerLeave={onCardLeave}
            >
              <p className="edu-period">{item.period}</p>
              <h3 className="edu-degree">{item.degree}</h3>
              <p className="edu-school">{item.school}</p>
              <span className="edu-score">{item.score}</span>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}

export default Education