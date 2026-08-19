import { skillGroups } from '../data'
import './Skills.css'

function Skills() {
  return (
    <section id="skills" className="skills">
      <p className="section-label">Skills</p>
      <h2 className="section-title">What I work with</h2>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-group" key={group.category}>
            <h3 className="skill-category">{group.category}</h3>
            <div className="skill-pills">
              {group.skills.map((skill) => (
                <span className="pill" key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills