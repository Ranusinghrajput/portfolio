import { skillGroups } from '../data'
import useReveal from '../useReveal'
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
  const ref = useReveal()

  return (
    <section id="skills" className="section" ref={ref}>
      <p className="section-label reveal-item">Skills</p>
      <h2 className="section-title reveal-item">What I work with</h2>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <div
            className="skill-card glass glass-tilt reveal-item"
            style={{ '--i': index + 1 }}
            onPointerMove={onCardMove}
            onPointerLeave={onCardLeave}
            key={group.category}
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
        ))}
      </div>
    </section>
  )
}

export default Skills