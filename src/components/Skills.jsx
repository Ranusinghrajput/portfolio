import { skillGroups } from '../data'
import { SectionHeading, Stagger, StaggerItem } from './Reveal'
import { onCardMove, onCardLeave } from '../pointerGlow'
import './Skills.css'

const icons = {
  Frontend: '</>',
  Java: '{ }',
  'Java Technologies': 'API',
  Database: 'DB',
  Frameworks: '[ ]',
  Tools: '>_',
}

function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeading label="Skills" title="What I work with" />

      <Stagger className="skills-grid">
        {skillGroups.map((group) => (
          <StaggerItem key={group.category}>
            <div
              className="skill-card glass glass-tilt"
              onPointerMove={onCardMove}
              onPointerLeave={onCardLeave}
            >
              <div className="skill-head">
                <span className="skill-icon" aria-hidden="true">
                  {icons[group.category]}
                </span>
                <h3 className="skill-category">{group.category}</h3>
              </div>

              <ul className="skill-pills">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}

export default Skills